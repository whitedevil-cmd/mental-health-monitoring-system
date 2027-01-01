"""Unit tests for lightweight Gemini emotion mode and NumPy VAD fallback."""

from __future__ import annotations

import io
import json
import wave
from pathlib import Path
from unittest.mock import MagicMock, patch

import numpy as np
import pytest

from backend.services import emotion_detector, gemini_emotion, text_emotion_detector, vad_service
from backend.utils import config as backend_config


def _make_wav_bytes(amplitude: float = 0.2, duration_sec: float = 0.5, sr: int = 16000) -> bytes:
    samples = (np.sin(np.linspace(0, 200, int(sr * duration_sec))) * amplitude * 32767).astype(np.int16)
    buf = io.BytesIO()
    with wave.open(buf, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(samples.tobytes())
    return buf.getvalue()


def _fake_gemini_resp(payload_obj: dict) -> MagicMock:
    resp = MagicMock()
    resp.status_code = 200
    resp.text = ""
    resp.json.return_value = {
        "candidates": [
            {
                "content": {
                    "parts": [{"text": json.dumps(payload_obj)}],
                }
            }
        ]
    }
    return resp


def test_text_emotion_gemini_mode_normalizes_scores(monkeypatch):
    monkeypatch.setenv("EMOTION_BACKEND", "gemini")
    monkeypatch.setenv("GEMINI_API_KEY", "AIzaFakeKey")
    backend_config.get_settings.cache_clear()

    fake_scores = {"neutral": 1, "happy": 1, "sad": 6, "angry": 0, "fear": 2, "surprise": 0, "disgust": 0}
    with patch.object(gemini_emotion.httpx, "Client") as mock_client_cls:
        mock_client = mock_client_cls.return_value.__enter__.return_value
        mock_client.post.return_value = _fake_gemini_resp(fake_scores)

        detector = text_emotion_detector.TextEmotionDetector()
        out = detector.detect("I feel overwhelmed and sad today.")

    assert sum(out.values()) == pytest.approx(1.0)
    assert out["sad"] == pytest.approx(0.6)
    assert out["fear"] == pytest.approx(0.2)
    backend_config.get_settings.cache_clear()


def test_audio_emotion_gemini_mode_and_guards(tmp_path: Path, monkeypatch):
    monkeypatch.setenv("EMOTION_BACKEND", "gemini")
    monkeypatch.setenv("GEMINI_API_KEY", "AIzaFakeKey")
    backend_config.get_settings.cache_clear()

    with pytest.raises(FileNotFoundError):
        emotion_detector.detect_emotion(tmp_path / "missing.wav")

    mp3 = tmp_path / "clip.mp3"
    mp3.write_bytes(b"not-wav")
    with pytest.raises(ValueError, match="Only WAV"):
        emotion_detector.detect_emotion(mp3)

    wav_path = tmp_path / "clip.wav"
    wav_path.write_bytes(_make_wav_bytes())

    fake_scores = {"neutral": 0.1, "happy": 0.05, "sad": 0.7, "angry": 0.05, "fear": 0.1, "surprise": 0.0}
    with patch.object(gemini_emotion.httpx, "Client") as mock_client_cls:
        mock_client = mock_client_cls.return_value.__enter__.return_value
        mock_client.post.return_value = _fake_gemini_resp(fake_scores)

        out = emotion_detector.detect_emotion(wav_path)

    assert sum(out.values()) == pytest.approx(1.0)
    assert out["sad"] == pytest.approx(0.7)
    backend_config.get_settings.cache_clear()


def test_vad_numpy_fallback_in_gemini_mode(monkeypatch):
    monkeypatch.setenv("EMOTION_BACKEND", "gemini")
    backend_config.get_settings.cache_clear()

    vad = vad_service.VADService()
    assert vad.is_speech(b"") is False
    assert vad.is_speech(_make_wav_bytes(amplitude=0.0, duration_sec=0.5)) is False
    assert vad.is_speech(_make_wav_bytes(amplitude=0.25, duration_sec=0.5)) is True
    backend_config.get_settings.cache_clear()
