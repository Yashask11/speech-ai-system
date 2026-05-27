import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {

  const [text, setText] = useState("");

  const [result, setResult] =
    useState("");

  const recognitionRef =
    useRef(null);

  // =========================
  // TEXT TO SPEECH
  // =========================

  const generateSpeech = () => {

    if (!text) return;

    const speech =
      new SpeechSynthesisUtterance(
        text
      );

    speech.lang = "en-US";

    speech.rate = 1;

    speech.pitch = 1;

    window.speechSynthesis.speak(
      speech
    );
  };

  // =========================
  // START RECORDING
  // =========================

  const startRecording = () => {

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

      alert(
        "Speech Recognition not supported"
      );

      return;
    }

    const recognition =
      new SpeechRecognition();

    recognition.continuous = true;

    recognition.interimResults = true;

    recognition.lang = "en-US";

    recognition.onresult = (
      event
    ) => {

      let transcript = "";

      for (
        let i = 0;
        i < event.results.length;
        i++
      ) {

        transcript +=
          event.results[i][0]
            .transcript + " ";
      }

      setResult(transcript);
    };

    recognition.start();

    recognitionRef.current =
      recognition;
  };

  // =========================
  // STOP RECORDING
  // =========================

  const stopRecording = () => {

    if (
      recognitionRef.current
    ) {

      recognitionRef.current.stop();
    }
  };

  // =========================
  // HOTKEYS
  // =========================

  useEffect(() => {

    const handleKeyDown = (
      e
    ) => {

      const active =
        document.activeElement;

      const isTyping =
        active.tagName ===
          "TEXTAREA" ||
        active.tagName ===
          "INPUT";

      // Disable shortcuts while typing

      if (isTyping) return;

      // SPACE => START

      if (
        e.code === "Space"
      ) {

        e.preventDefault();

        startRecording();
      }

      // ESC => STOP

      if (
        e.code === "Escape"
      ) {

        stopRecording();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };

  }, []);

  return (

    <div className="container">

      {/* HEADER */}

      <div className="hero">

        <h1>
          Speech AI System
        </h1>

        <p>
          Real-Time Speech To
          Text & Text To Speech
          using Open Source AI
        </p>

      </div>

      {/* TEXT TO SPEECH */}

      <div className="card">

        <h2>
          🔊 Text To Speech
        </h2>

        <textarea
          placeholder="Type your text here..."
          value={text}
          onChange={(e) =>
            setText(
              e.target.value
            )
          }
        />

        <div className="buttons">

          <button
            onClick={
              generateSpeech
            }
          >
            Generate Speech
          </button>

        </div>

      </div>

      {/* SPEECH TO TEXT */}

      <div className="card">

        <h2>
          🎙 Live Speech To
          Text
        </h2>

        <div className="buttons">

          <button
            onClick={
              startRecording
            }
          >
            Start Recording
          </button>

          <button
            onClick={
              stopRecording
            }
          >
            Stop Recording
          </button>

        </div>

        <div className="result-title">

          Result

        </div>

        <div className="result-box">

          {
            result ||
            "Speak something..."
          }

        </div>

        <div className="instructions">

          <p>
            ⌨ SPACE → Start
          </p>

          <p>
            ⌨ ESC → Stop
          </p>

        </div>

      </div>

      {/* FOOTER */}

      <div className="footer">

        Built using React +
        FastAPI + Open Source
        Speech Models

      </div>

    </div>
  );
}

export default App;