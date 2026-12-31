FROM python:3.11-slim

WORKDIR /app

# System dependency required by soundfile/librosa
RUN apt-get update && apt-get install -y --no-install-recommends libsndfile1 && rm -rf /var/lib/apt/lists/*

# Copy requirements and install dependencies
COPY backend/requirements.txt .
RUN python -m pip install --no-cache-dir -r requirements.txt

# Copy backend code
COPY backend/ ./backend/

# Non-root writable paths for Hugging Face Spaces (uid 1000)
RUN mkdir -p /tmp/hf /tmp/audio && chmod -R 777 /tmp/hf /tmp/audio

ENV PYTHONUNBUFFERED=1 \
    PORT=7860 \
    HF_HOME=/tmp/hf \
    TRANSFORMERS_CACHE=/tmp/hf \
    AUDIO_STORAGE_DIR=/tmp/audio

EXPOSE 7860

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
    CMD python -c "import os, urllib.request; port = os.getenv('PORT', '7860'); urllib.request.urlopen(f'http://127.0.0.1:{port}/health')" || exit 1

CMD ["sh", "-c", "uvicorn backend.main:app --host 0.0.0.0 --port ${PORT:-7860}"]
