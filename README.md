# Speech AI System

A real-time Speech-To-Text and Text-To-Speech system built using open-source tools.

## Features

- Real-time live transcription
- Text to Speech generation
- Keyboard hotkey support
- Windows & Linux compatible
- React frontend
- FastAPI backend
- Offline speech recognition using Vosk
- Future scope for Indic languages and dialect understanding

---

## Tech Stack

### Frontend
- React
- Vite
- CSS

### Backend
- FastAPI
- Python
- Vosk
- pyttsx3
- SpeechRecognition

---

## Installation

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Usage

Open:

http://localhost:5173

### Controls

- Start Recording button
- Stop Recording button
- SPACE → Start recording
- ESC → Stop recording

---

## Future Scope

- Indic language support
- Native dialect understanding
- Intent recognition
- Emotion-aware speech AI
- Low latency streaming models

---

## Author

Yashas
