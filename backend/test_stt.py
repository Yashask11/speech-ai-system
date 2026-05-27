from app.stt.audio_stream import record_audio
from app.stt.transcriber import transcribe_audio

print("Recording for 5 seconds...")

audio_path = record_audio(duration=5)

print("Audio saved:", audio_path)

text = transcribe_audio(audio_path)

print("\nFINAL TRANSCRIPTION:")
print(text)