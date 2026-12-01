


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("sportUser") || "{}");

  const [darkMode, setDarkMode] = useState(true);
  const [active, setActive] = useState("home");
  const [search, setSearch] = useState("");

  function logout() {
    localStorage.removeItem("sportLoggedIn");
    navigate("/login");
  }

  const players = [
    { name: "Kylian Mbappe", number: 9, team: "Real Madrid" },
    { name: "Vinicius Junior", number: 7, team: "Real Madrid" },
    { name: "Erling Haaland", number: 9, team: "Manchester City" },
    { name: "Mohamed Salah", number: 11, team: "Liverpool" },
    { name: "Lamine Yamal", number: 10, team: "Barcelona" }
  ];

  const filteredPlayers = players.filter(player =>
    player.name.toLowerCase().includes(search.toLowerCase())
  );

  const menu = [
    { id: "home", icon: "🏠", name: "Dashboard" },
    { id: "live", icon: "⚽", name: "Live Scores" },
    { id: "news", icon: "📰", name: "News" },
    { id: "players", icon: "👤", name: "Players", link: "/players" },
    { id: "teams", icon: "🏆", name: "Teams", link: "/teams" },
    { id: "tournaments", icon: "🏆", name: "Tournaments" },
    { id: "statistics", icon: "📊", name: "Statistics" },
    { id: "favorites", icon: "❤️", name: "Favorites", link: "/favorites" },
    { id: "matches", icon: "⚽", name: "Match Center", link: "/matches" },
    { id: "profile", icon: "⚙️", name: "My Profile", link: "/profile" }
  ];

  function handleMenu(item) {
    setActive(item.id);

    if (item.link) {
      navigate(item.link);
    } else {
      document.getElementById(item.id)?.scrollIntoView({
        behavior: "smooth"
      });
    }
  }

  return (
    <div className={`dashboard ${darkMode ? "dark-mode" : "light-mode"}`}>
      <aside className="sport-sidebar">
        <h2 className="sidebar-logo">⚽ SPORT</h2>
        <p className="sidebar-label">MENU</p>

        {menu.map(item => (
          <button
            key={item.id}
            className={active === item.id ? "sidebar-link active" : "sidebar-link"}
            onClick={() => handleMenu(item)}
          >
            <span>{item.icon}</span>
            {item.name}
          </button>
        ))}

        <div className="sidebar-bottom">
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
          <button onClick={logout}>🚪 Logout</button>
        </div>
      </aside>

      <main className="sport-main">
        <header className="sport-topbar">
          <h2>SPORT DASHBOARD</h2>
          <p>Welcome, {user.name || "Sport Fan"} 👋</p>
        </header>

        <section className="sport-hero" id="home">
          <p>WELCOME TO SPORT WORLD</p>
          <h1>THE WORLD OF SPORTS</h1>
          <span>All sports information in one place.</span>
        </section>

        <section className="sport-section" id="live">
          <h2>🔴 LIVE SCORES</h2>
          <div className="sport-cards">
            <article className="sport-card">
              <span>DEMO</span>
              <h3>REAL MADRID 2 - 1 BARCELONA</h3>
              <p>Example match score</p>
            </article>
            <article className="sport-card">
              <span>DEMO</span>
              <h3>MAN CITY 1 - 1 ARSENAL</h3>
              <p>Example match score</p>
            </article>
          </div>
        </section>

        <section className="sport-section" id="news">
          <h2>📰 LATEST NEWS</h2>
          <div className="sport-cards">
            <article className="sport-card">
              <h3>Football News</h3>
              <p>Futbol olamidagi yangiliklar.</p>
            </article>
            <article className="sport-card">
              <h3>Champions League</h3>
              <p>Yevropa futboli haqida.</p>
            </article>
          </div>
        </section>

        <section className="sport-section" id="players">
          <h2>⭐ PLAYER PROFILES</h2>
          <input
            className="player-search"
            placeholder="O‘yinchini qidirish..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <div className="sport-cards">
            {filteredPlayers.map(player => (
              <article className="sport-card" key={player.number + player.name}>
                <h3>#{player.number} {player.name}</h3>
                <p>🏆 {player.team}</p>
              </article>
            ))}
          </div>

          <button className="sidebar-link" onClick={() => navigate("/players")}>
            ⚽ Barcha futbolchilar
          </button>
        </section>

        <section className="sport-section" id="tournaments">
          <h2>🏆 TOURNAMENTS</h2>
          <div className="sport-cards">
            <article className="sport-card"><h3>Champions League</h3></article>
            <article className="sport-card"><h3>World Cup</h3></article>
            <article className="sport-card"><h3>Premier League</h3></article>
          </div>
        </section>

        <section className="sport-section" id="statistics">
          <h2>📊 STATISTICS</h2>
          <div className="sport-cards">
            <article className="sport-card"><h3>12+</h3><p>Teams</p></article>
            <article className="sport-card"><h3>20+</h3><p>Players</p></article>
            <article className="sport-card"><h3>5</h3><p>Leagues</p></article>
          </div>
        </section>

        <footer className="sport-footer">
          <h2>⚽ SPORT</h2>
          <p>© 2026 SPORT WEBSITE</p>
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;