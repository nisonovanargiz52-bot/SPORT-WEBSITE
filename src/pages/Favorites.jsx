
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Favorites.css";

function Favorites() {
  const navigate = useNavigate();

  const teams = [
    { name: "Real Madrid", country: "Spain", logo: "⚪" },
    { name: "Barcelona", country: "Spain", logo: "🔵🔴" },
    { name: "Manchester City", country: "England", logo: "🔵" },
    { name: "Liverpool", country: "England", logo: "🔴" },
    { name: "Arsenal", country: "England", logo: "🔴⚪" },
    { name: "Bayern Munich", country: "Germany", logo: "🔴" }
  ];

  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("sportFavorites") || "[]");
  });

  function toggleFavorite(team) {
    const updated = favorites.includes(team)
      ? favorites.filter(item => item !== team)
      : [...favorites, team];

    setFavorites(updated);
    localStorage.setItem("sportFavorites", JSON.stringify(updated));
  }

  return (
    <div className="favorites-page">
      <div className="favorites-container">

        <button className="favorites-back" onClick={() => navigate("/dashboard")}>
          ← Dashboard
        </button>

        <header className="favorites-header">
          <h1>❤️ MY FAVORITE TEAMS</h1>
          <p>O‘zingiz yoqtirgan futbol jamoalarini tanlang</p>
          <h3>Tanlangan jamoalar: {favorites.length}</h3>
        </header>

        <div className="favorites-grid">
          {teams.map(team => {
            const selected = favorites.includes(team.name);

            return (
              <div className="favorite-card" key={team.name}>
                <div className="favorite-logo">{team.logo}</div>
                <h2>{team.name}</h2>
                <p>{team.country}</p>

                <button
                  className={selected ? "favorite-active" : ""}
                  onClick={() => toggleFavorite(team.name)}
                >
                  {selected ? "❤️ Tanlangan" : "♡ Tanlash"}
                </button>
              </div>
            );
          })}
        </div>

        <section className="selected-teams">
          <h2>⭐ MY TEAMS</h2>

          {favorites.length === 0 ? (
            <p>Hali jamoa tanlanmagan.</p>
          ) : (
            favorites.map(team => (
              <div className="selected-team" key={team}>
                ❤️ {team}
              </div>
            ))
          )}
        </section>

      </div>
    </div>
  );
}

export default Favorites;
