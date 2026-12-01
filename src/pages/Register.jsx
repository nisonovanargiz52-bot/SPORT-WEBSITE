
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function handleRegister(e) {
    e.preventDefault();

    const savedUser = localStorage.getItem("sportUser");

    if (savedUser) {
      setError("Bu brauzerda hisob mavjud. Login qiling!");
      return;
    }

    const user = { name, email, password };

    localStorage.setItem("sportUser", JSON.stringify(user));

    alert("Ro‘yxatdan muvaffaqiyatli o‘tdingiz!");

    navigate("/login");
  }

  return (
    <div className="auth-page">
      <div className="auth-glow glow-one"></div>
      <div className="auth-glow glow-two"></div>

      <div className="auth-card">
        <div className="auth-logo">⚽ SPORT<span>.</span></div>
        <div className="auth-icon">🏆</div>

        <h1>Hisob yarating!</h1>
        <p className="auth-subtitle">
          SPORT olamiga qo‘shiling!
        </p>

        <form onSubmit={handleRegister}>
          <label>Ismingiz</label>
          <input
            type="text"
            placeholder="Ismingiz"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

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
              placeholder="Kamida 6 ta belgi"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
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
            RO‘YXATDAN O‘TISH →
          </button>
        </form>

        <p className="auth-bottom">
          Hisobingiz bormi? <Link to="/login">Kirish</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
