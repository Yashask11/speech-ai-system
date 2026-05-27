import sounddevice as sd
import soundfile as sf
import numpy as np
import tempfile

CHANNELS = 1
SAMPLE_RATE = 44100


def record_audio(duration=5):

    print("Recording started...")

    audio = sd.rec(
        int(duration * SAMPLE_RATE),
        samplerate=SAMPLE_RATE,
        channels=CHANNELS,
        dtype="float32"
    )

    sd.wait()

    print("Recording completed.")

    temp_file = tempfile.NamedTemporaryFile(
        delete=False,
        suffix=".wav"
    )

    sf.write(
        temp_file.name,
        np.squeeze(audio),
        SAMPLE_RATE
    )

    print("Saved:", temp_file.name)

    return temp_file.name