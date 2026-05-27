from fastapi import APIRouter
from pydantic import BaseModel
import pyttsx3

router = APIRouter()

engine = pyttsx3.init()


class TextRequest(BaseModel):
    text: str


@router.post("/text-to-speech")
def text_to_speech(request: TextRequest):

    engine.say(request.text)

    engine.runAndWait()

    return {
        "message": "Speech generated"
    }