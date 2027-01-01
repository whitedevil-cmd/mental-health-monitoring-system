FROM python:3.11-slim

WORKDIR /app

# System dependency required by soundfile
RUN apt-get update && apt-get install -y --no-install-recommends libsndfile1 && rm -rf /var/lib/apt/lists/*

# Copy lightweight requirements and install dependencies
COPY backend/requirements.txt .
RUN python -m pip install --no-cache-dir -r requirements.txt

# Copy backend code
COPY backend/ ./backend/

# Writable temp dirs for container runtimes
RUN mkdir -p /tmp/hf /tmp/audio && chmod -R 777 /tmp/hf /tmp/audio

ENV PYTHONUNBUFFERED=1 \
    PORT=8000 \
    EMOTION_BACKEND=gemini \
    EMOTION_GEMINI_MODEL=gemini-3.5-flash-lite \
    GEMINI_MODEL=gemini-4-helium \
    HF_HOME=/tmp/hf \
    TRANSFORMERS_CACHE=/tmp/hf \
    AUDIO_STORAGE_DIR=/tmp/audio

EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=10s --start-period=20s --retries=3 \
    CMD python -c "import os, urllib.request; port = os.getenv('PORT', '8000'); urllib.request.urlopen(f'http://127.0.0.1:{port}/health')" || exit 1

CMD ["sh", "-c", "uvicorn backend.main:app --host 0.0.0.0 --port ${PORT:-8000} --workers 1"]
