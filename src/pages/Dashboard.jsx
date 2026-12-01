




import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const players = [
  { name: "Cristiano Ronaldo", number: 7, team: "Al Nassr", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cristiano_Ronaldo_2018_(cropped).jpg" },
  { name: "Lionel Messi", number: 10, team: "Inter Miami", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lionel_Messi_20180626_(3x4_cropped).jpg" },
  { name: "Kylian Mbappe", number: 10, team: "Real Madrid", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kylian_Mbapp%C3%A9_2018.jpg" },
  { name: "Bukayo Saka", number: 7, team: "Arsenal", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bukayo_Saka_2022-11-21_1.jpg" },
  { name: "Erling Haaland", number: 9, team: "Manchester City", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Erling_Braut_Haaland_Norway.jpg" },
  { name: "Mohamed Salah", number: 11, team: "Liverpool", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mo_Salah.jpg" }
];

const teams = [
  { name: "Real Madrid", country: "Spain", image: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg" },
  { name: "Barcelona", country: "Spain", image: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg" },
  { name: "Arsenal", country: "England", image: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg" },
  { name: "Liverpool", country: "England", image: "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg" },
  { name: "Manchester City", country: "England", image: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg" }
];

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("sportUser") || "{}");

  const [darkMode, setDarkMode] = useState(true);
  const [active, setActive] = useState("home");
  const [search, setSearch] = useState("");

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sportFavorites") || "[]");
    } catch {
      return [];
    }
  });

  function logout() {
    localStorage.removeItem("sportLoggedIn");
    navigate("/login");
  }

  function toggleFavorite(name) {
    const updated = favorites.includes(name)
      ? favorites.filter(item => item !== name)
      : [...favorites, name];

    setFavorites(updated);
    localStorage.setItem("sportFavorites", JSON.stringify(updated));
  }

  const filteredPlayers = players.filter(player =>
    player.name.toLowerCase().includes(search.toLowerCase()) ||
    player.team.toLowerCase().includes(search.toLowerCase())
  );

  const favoritePlayers = players.filter(player =>
    favorites.includes(player.name)
  );

  const menu = [
    { id: "home", icon: "🏠", name: "Dashboard" },
    { id: "live", icon: "⚽", name: "Live Scores" },
    { id: "news", icon: "📰", name: "News" },
    { id: "players", icon: "👤", name: "Players", link: "/players" },
    { id: "teams", icon: "🏆", name: "Teams", link: "/teams" },
    { id: "videos", icon: "🎬", name: "Football Videos", link: "/videos" },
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
          <h2>⭐ WORLD FOOTBALL STARS</h2>
          <input
            className="player-search"
            placeholder="🔍 O‘yinchini yoki klubni qidirish..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <div className="sport-cards">
            {filteredPlayers.map(player => (
              <article className="sport-card player-card" key={player.name}>
                <button
                  onClick={() => toggleFavorite(player.name)}
                  title="Favorites"
                  style={{
                    position: "absolute",
                    top: "12px",
                    right: "12px",
                    zIndex: 2,
                    border: "none",
                    borderRadius: "50%",
                    padding: "10px",
                    cursor: "pointer",
                    background: "rgba(0,0,0,0.7)",
                    color: "white",
                    fontSize: "20px"
                  }}
                >
                  {favorites.includes(player.name) ? "❤️" : "🤍"}
                </button>

                <img
                  src={player.image}
                  alt={player.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{
                    width: "100%",
                    height: "230px",
                    objectFit: "cover",
                    objectPosition: "top",
                    borderRadius: "12px",
                    background: "#222"
                  }}
                  onError={e => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <h3>#{player.number} {player.name}</h3>
                <p>🏆 {player.team}</p>

                <button
                  className="sidebar-link"
                  onClick={() => toggleFavorite(player.name)}
                >
                  {favorites.includes(player.name) ? "❤️ Saved" : "🤍 Add to Favorites"}
                </button>
              </article>
            ))}
          </div>

          {filteredPlayers.length === 0 && <p>O‘yinchi topilmadi.</p>}

          <button className="sidebar-link" onClick={() => navigate("/players")}>
            ⚽ Barcha futbolchilar
          </button>
        </section>

        <section className="sport-section" id="teams">
          <h2>🏆 TOP FOOTBALL CLUBS</h2>
          <div className="sport-cards">
            {teams.map(team => (
              <article className="sport-card team-card" key={team.name}>
                <img
                  src={team.image}
                  alt={team.name}
                  loading="lazy"
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "contain",
                    margin: "10px auto",
                    display: "block"
                  }}
                  onError={e => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <h3>{team.name}</h3>
                <p>🌍 {team.country}</p>
              </article>
            ))}
          </div>

          <button className="sidebar-link" onClick={() => navigate("/teams")}>
            🏆 Barcha komandalar
          </button>
        </section>

        <section className="sport-section" id="favorites">
          <h2>❤️ MY FAVORITE PLAYERS</h2>
          <div className="sport-cards">
            {favoritePlayers.length > 0 ? (
              favoritePlayers.map(player => (
                <article className="sport-card" key={player.name}>
                  <img
                    src={player.image}
                    alt={player.name}
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "160px",
                      objectFit: "cover",
                      objectPosition: "top",
                      borderRadius: "12px"
                    }}
                  />
                  <h3>{player.name}</h3>
                  <p>{player.team}</p>
                  <button
                    className="sidebar-link"
                    onClick={() => toggleFavorite(player.name)}
                  >
                    💔 Remove
                  </button>
                </article>
              ))
            ) : (
              <p>Hali sevimli futbolchilar qo‘shilmagan. 🤍</p>
            )}
          </div>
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
