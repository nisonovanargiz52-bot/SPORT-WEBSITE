
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();

  const savedUser = JSON.parse(localStorage.getItem("sportUser") || "{}");

  const [name, setName] = useState(savedUser.name || "");
  const [email, setEmail] = useState(savedUser.email || "");
  const [team, setTeam] = useState(savedUser.team || "Real Madrid");
  const [sport, setSport] = useState(savedUser.sport || "Football");

  function saveProfile(e) {
    e.preventDefault();

    const updatedUser = {
      ...savedUser,
      name,
      email,
      team,
      sport
    };

    localStorage.setItem("sportUser", JSON.stringify(updatedUser));

    alert("Profil muvaffaqiyatli saqlandi!");
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <button className="profile-back" onClick={() => navigate("/dashboard")}>
          ← Dashboard
        </button>

        <div className="profile-header">
          <div className="profile-avatar">👤</div>
          <h1>MY PROFILE</h1>
          <p>SPORT WEBSITE shaxsiy profilingiz</p>
        </div>

        <form className="profile-form" onSubmit={saveProfile}>
          <label>Ismingiz</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Ismingizni kiriting"
            required
          />

          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Email manzilingiz"
            required
          />

          <label>Sevimli jamoangiz</label>
          <select value={team} onChange={e => setTeam(e.target.value)}>
            <option>Real Madrid</option>
            <option>Barcelona</option>
            <option>Manchester City</option>
            <option>Liverpool</option>
            <option>Arsenal</option>
          </select>

          <label>Sevimli sportingiz</label>
          <select value={sport} onChange={e => setSport(e.target.value)}>
            <option>Football</option>
            <option>Basketball</option>
            <option>Tennis</option>
            <option>Volleyball</option>
            <option>Boxing</option>
          </select>

          <button type="submit" className="profile-save">
            💾 SAVE PROFILE
          </button>
        </form>
      </div>
    </div>
  );
}

export default Profile;
