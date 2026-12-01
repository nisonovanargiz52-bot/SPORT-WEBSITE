
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    const savedUser = localStorage.getItem("sportUser");

    if (!savedUser) {
      setError("Avval ro‘yxatdan o‘ting!");
      return;
    }

    const user = JSON.parse(savedUser);

    if (
      user.email === email &&
      user.password === password
    ) {
      localStorage.setItem("sportLoggedIn", "true");
      navigate("/dashboard");
    } else {
      setError("Email yoki parol noto‘g‘ri!");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-glow glow-one"></div>
      <div className="auth-glow glow-two"></div>

      <div className="auth-card">
        <div className="auth-logo">⚽ SPORT<span>.</span></div>
        <div className="auth-icon">🏆</div>

        <h1>Xush kelibsiz!</h1>
        <p className="auth-subtitle">
          Hisobingizga kiring va sport olamiga qo‘shiling.
        </p>

        <form onSubmit={handleLogin}>
          <label>Email manzil</label>
          <input
            type="email"
            placeholder="example@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Parol</label>
          <div className="password-box">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Parolingizni kiriting"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Yashirish" : "Ko‘rsatish"}
            </button>
          </div>

          {error && <p style={{ color: "#ff5555" }}>{error}</p>}

          <button className="auth-submit" type="submit">
            KIRISH →
          </button>
        </form>

        <p className="auth-bottom">
          Hisobingiz yo‘qmi?{" "}
          <Link to="/register">Ro‘yxatdan o‘tish</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
