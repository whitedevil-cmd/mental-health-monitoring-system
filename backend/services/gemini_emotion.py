"""Lightweight Gemini-powered text and audio emotion detection service."""

from __future__ import annotations

import base64
import json
import logging
import re
from pathlib import Path
from typing import Any

import httpx

from backend.utils.config import get_settings

logger = logging.getLogger(__name__)

TEXT_LABELS = ("neutral", "happy", "sad", "angry", "fear", "surprise", "disgust")
AUDIO_LABELS = ("neutral", "happy", "sad", "angry", "fear", "surprise")


def _extract_json_object(raw_text: str) -> dict[str, Any]:
    """Parse JSON object from Gemini text output, tolerating markdown code fences."""
    cleaned = (raw_text or "").strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned, flags=re.IGNORECASE)
        cleaned = re.sub(r"\s*```$", "", cleaned)
    try:
        parsed = json.loads(cleaned)
        if isinstance(parsed, dict):
            return parsed
    except json.JSONDecodeError:
        match = re.search(r"\{[\s\S]*\}", cleaned)
        if match:
            parsed = json.loads(match.group(0))
            if isinstance(parsed, dict):
                return parsed
    raise ValueError("Gemini emotion response did not contain a valid JSON object.")


def _normalize_scores(raw_scores: dict[str, Any], allowed_labels: tuple[str, ...]) -> dict[str, float]:
    """Coerce and normalize probabilities over allowed_labels so values sum to 1.0."""
    scores: dict[str, float] = {}
    for label in allowed_labels:
        val = raw_scores.get(label, 0.0)
        try:
            num = max(0.0, float(val))
        except (TypeError, ValueError):
            num = 0.0
        scores[label] = num

    total = sum(scores.values())
    if total <= 0:
        uniform = 1.0 / float(len(allowed_labels))
        return {label: uniform for label in allowed_labels}
    return {label: val / total for label, val in scores.items()}


def _candidate_models(settings: Any) -> list[str]:
    ordered: list[str] = []
    for candidate in (
        getattr(settings, "EMOTION_GEMINI_MODEL", None),
        getattr(settings, "GEMINI_MODEL", None),
        "gemini-3.5-flash-lite",
    ):
        clean = (candidate or "").strip()
        if clean and clean not in ordered:
            ordered.append(clean)
    return ordered


def _call_gemini_emotion(parts: list[dict[str, Any]], allowed_labels: tuple[str, ...]) -> dict[str, float]:
    settings = get_settings()
    api_key = (settings.GEMINI_API_KEY or settings.LLM_API_KEY or "").strip()
    if not api_key:
        raise ValueError("GEMINI_API_KEY (or LLM_API_KEY) is required when EMOTION_BACKEND=gemini.")

    base_url = (settings.GEMINI_API_BASE_URL or "https://generativelanguage.googleapis.com/v1beta").rstrip("/")
    payload = {
        "contents": [{"role": "user", "parts": parts}],
        "generationConfig": {
            "responseMimeType": "application/json",
            "temperature": 0.1,
            "maxOutputTokens": 200,
        },
    }

    last_error = ""
    with httpx.Client(timeout=httpx.Timeout(25.0, connect=10.0)) as client:
        for model in _candidate_models(settings):
            url = f"{base_url}/models/{model}:generateContent"
            try:
                resp = client.post(url, params={"key": api_key}, json=payload)
                if resp.status_code >= 400:
                    last_error = f"{model} HTTP {resp.status_code}: {resp.text[:180]}"
                    logger.warning("Gemini emotion call failed: %s", last_error)
                    continue
                data = resp.json()
                candidates = data.get("candidates") or []
                text = ""
                if candidates:
                    content_parts = (candidates[0].get("content") or {}).get("parts") or []
                    text = "".join(str(p.get("text") or "") for p in content_parts if isinstance(p, dict))
                parsed = _extract_json_object(text)
                return _normalize_scores(parsed, allowed_labels)
            except Exception as exc:
                last_error = f"{model}: {exc}"
                logger.warning("Gemini emotion error: %s", last_error)

    raise RuntimeError(f"Gemini emotion detection failed across candidate models: {last_error}")


def detect_text_emotion_gemini(text: str) -> dict[str, float]:
    """Classify text emotion probabilities via Gemini API."""
    if not text or not text.strip():
        raise ValueError("Text input is required for emotion detection.")

    label_list = ", ".join(TEXT_LABELS)
    prompt = (
        f"Classify the emotional tone of the user's text. "
        f"Return ONLY a JSON object with float probabilities summing to 1.0 for these exact keys: {label_list}.\n\n"
        f"Text: {text.strip()}"
    )
    return _call_gemini_emotion([{"text": prompt}], TEXT_LABELS)


def detect_audio_emotion_gemini(audio_path: Path) -> dict[str, float]:
    """Classify WAV audio emotion probabilities via Gemini multimodal API."""
    audio_bytes = audio_path.read_bytes()
    b64_audio = base64.b64encode(audio_bytes).decode("ascii")
    label_list = ", ".join(AUDIO_LABELS)
    prompt = (
        f"Listen to the speaker's vocal tone, pitch, pace, and energy in this audio clip. "
        f"Return ONLY a JSON object with float probabilities summing to 1.0 for these exact keys: {label_list}."
    )
    parts: list[dict[str, Any]] = [
        {"text": prompt},
        {
            "inline_data": {
                "mime_type": "audio/wav",
                "data": b64_audio,
            }
        },
    ]
    return _call_gemini_emotion(parts, AUDIO_LABELS)
