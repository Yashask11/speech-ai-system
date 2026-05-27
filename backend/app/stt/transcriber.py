from fastapi import APIRouter, UploadFile, File
from vosk import Model, KaldiRecognizer
import wave
import json
import os
import subprocess
import shutil

router = APIRouter()

MODEL_PATH = "models/vosk-model-small-en-us-0.15"

model = Model(MODEL_PATH)


def convert_to_wav(input_file, output_file):

    command = [
        "ffmpeg",
        "-i",
        input_file,
        "-ar",
        "16000",
        "-ac",
        "1",
        output_file,
        "-y"
    ]

    subprocess.run(
        command,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL
    )


def transcribe_audio(audio_path):

    wf = wave.open(audio_path, "rb")

    recognizer = KaldiRecognizer(
        model,
        wf.getframerate()
    )

    text = ""

    while True:

        data = wf.readframes(4000)

        if len(data) == 0:
            break

        if recognizer.AcceptWaveform(data):

            result = json.loads(
                recognizer.Result()
            )

            text += result.get("text", "") + " "

    final_result = json.loads(
        recognizer.FinalResult()
    )

    text += final_result.get("text", "")

    return text.strip()


@router.post("/live-transcribe")
async def live_transcribe(
    audio: UploadFile = File(...)
):

    input_path = "temp.webm"
    output_path = "temp.wav"

    with open(input_path, "wb") as buffer:
        shutil.copyfileobj(audio.file, buffer)

    convert_to_wav(
        input_path,
        output_path
    )

    text = transcribe_audio(output_path)

    os.remove(input_path)
    os.remove(output_path)

    return {
        "text": text
    }