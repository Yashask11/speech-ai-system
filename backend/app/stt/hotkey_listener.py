from pynput import keyboard

from app.stt.audio_stream import record_audio
from app.stt.transcriber import transcribe_audio

print("Press SPACE to record")
print("Press ESC to exit")


def on_press(key):

    try:

        if key == keyboard.Key.space:

            print("\nRecording for 5 seconds...")

            audio_path = record_audio(duration=5)

            text = transcribe_audio(audio_path)

            print("\nTRANSCRIPTION:")
            print(text)

        elif key == keyboard.Key.esc:

            return False

    except Exception as e:

        print("ERROR:", e)


with keyboard.Listener(on_press=on_press) as listener:
    listener.join()