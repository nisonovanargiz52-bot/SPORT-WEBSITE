
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Welcome.css";

function Welcome() {
  const navigate = useNavigate();
  const [started, setStarted] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  function speakWelcome() {
    if (!("speechSynthesis" in window)) {
      alert("Brauzeringiz ovoz funksiyasini qo‘llab-quvvatlamaydi.");
      return;
    }

    window.speechSynthesis.cancel();

    const message = new SpeechSynthesisUtterance(
      "Assalomu alaykum! SPORT WEBSITE platformasiga xush kelibsiz! Futbol olamiga marhamat!"
    );

    message.lang = "uz-UZ";
    message.rate = 0.9;
    message.pitch = 1;
    message.onstart = () => setSpeaking(true);
    message.onend = () => setSpeaking(false);
    message.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(message);
  }

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), 500);
    return () => {
      clearTimeout(timer);
      window.speechSynthesis?.cancel();
    };
  }, []);

  return (
    <div className="welcome-page">
      <div className="welcome-glow"></div>

      <div className={`welcome-content ${started ? "show" : ""}`}>
        <div className="welcome-ball">⚽</div>

        <p className="welcome-small">THE FUTURE OF FOOTBALL</p>

        <h1>
          SPORT <span>WEBSITE</span>
        </h1>

        <p className="welcome-description">
          Football. Passion. Victory.
        </p>

        <div className="welcome-line"></div>

        <h2>Assalomu alaykum!</h2>

        <p className="welcome-text">
          SPORT WEBSITE platformasiga xush kelibsiz!
        </p>

        <button onClick={speakWelcome}>
          {speaking ? "🔊 Gapiryapman..." : "🔊 Ovozli salomlashish"}
        </button>

        <button
          className="welcome-enter"
          onClick={() => navigate("/dashboard")}
        >
          SAYTGA KIRISH →
        </button>

        <div className="welcome-bottom">
          © 2026 SPORT WEBSITE
        </div>
      </div>
    </div>
  );
}

export default Welcome;
