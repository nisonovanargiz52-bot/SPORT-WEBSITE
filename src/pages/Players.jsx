
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Players.css";

const players = [
  { name: "Kylian Mbappe", team: "Real Madrid", position: "Forward", number: 9, country: "France", image: "https://placehold.co/300x300/14243a/ffffff?text=Mbappe" },
  { name: "Vinicius Junior", team: "Real Madrid", position: "Forward", number: 7, country: "Brazil", image: "https://placehold.co/300x300/14243a/ffffff?text=Vinicius" },
  { name: "Jude Bellingham", team: "Real Madrid", position: "Midfielder", number: 5, country: "England", image: "https://placehold.co/300x300/14243a/ffffff?text=Bellingham" },
  { name: "Erling Haaland", team: "Manchester City", position: "Forward", number: 9, country: "Norway", image: "https://placehold.co/300x300/14243a/ffffff?text=Haaland" },
  { name: "Phil Foden", team: "Manchester City", position: "Midfielder", number: 47, country: "England", image: "https://placehold.co/300x300/14243a/ffffff?text=Foden" },
  { name: "Mohamed Salah", team: "Liverpool", position: "Forward", number: 11, country: "Egypt", image: "https://placehold.co/300x300/14243a/ffffff?text=Salah" },
  { name: "Virgil van Dijk", team: "Liverpool", position: "Defender", number: 4, country: "Netherlands", image: "https://placehold.co/300x300/14243a/ffffff?text=Van+Dijk" },
  { name: "Bukayo Saka", team: "Arsenal", position: "Forward", number: 7, country: "England", image: "https://placehold.co/300x300/14243a/ffffff?text=Saka" },
  { name: "Declan Rice", team: "Arsenal", position: "Midfielder", number: 41, country: "England", image: "https://placehold.co/300x300/14243a/ffffff?text=Rice" },
  { name: "Lamine Yamal", team: "Barcelona", position: "Forward", number: 10, country: "Spain", image: "https://placehold.co/300x300/14243a/ffffff?text=Yamal" },
  { name: "Pedri", team: "Barcelona", position: "Midfielder", number: 8, country: "Spain", image: "https://placehold.co/300x300/14243a/ffffff?text=Pedri" },
  { name: "Robert Lewandowski", team: "Barcelona", position: "Forward", number: 9, country: "Poland", image: "https://placehold.co/300x300/14243a/ffffff?text=Lewandowski" },
  { name: "Harry Kane", team: "Bayern Munich", position: "Forward", number: 9, country: "England", image: "https://placehold.co/300x300/14243a/ffffff?text=Kane" },
  { name: "Jamal Musiala", team: "Bayern Munich", position: "Midfielder", number: 42, country: "Germany", image: "https://placehold.co/300x300/14243a/ffffff?text=Musiala" },
  { name: "Ousmane Dembele", team: "PSG", position: "Forward", number: 10, country: "France", image: "https://placehold.co/300x300/14243a/ffffff?text=Dembele" },
  { name: "Achraf Hakimi", team: "PSG", position: "Defender", number: 2, country: "Morocco", image: "https://placehold.co/300x300/14243a/ffffff?text=Hakimi" },
  { name: "Lautaro Martinez", team: "Inter Milan", position: "Forward", number: 10, country: "Argentina", image: "https://placehold.co/300x300/14243a/ffffff?text=Lautaro" },
  { name: "Rafael Leao", team: "AC Milan", position: "Forward", number: 10, country: "Portugal", image: "https://placehold.co/300x300/14243a/ffffff?text=Leao" },
  { name: "Cristiano Ronaldo", team: "Al Nassr", position: "Forward", number: 7, country: "Portugal", image: "https://placehold.co/300x300/14243a/ffffff?text=Ronaldo" },
  { name: "Lionel Messi", team: "Inter Miami", position: "Forward", number: 10, country: "Argentina", image: "https://placehold.co/300x300/14243a/ffffff?text=Messi" }
];

function Players() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [teamFilter, setTeamFilter] = useState("All");
  const [favorites, setFavorites] = useState(() =>
    JSON.parse(localStorage.getItem("playerFavorites") || "[]")
  );

  const teams = ["All", ...new Set(players.map(player => player.team))];

  const filteredPlayers = players.filter(player => {
    const text = `${player.name} ${player.team} ${player.country}`.toLowerCase();
    return text.includes(search.toLowerCase()) &&
      (teamFilter === "All" || player.team === teamFilter);
  });

  function toggleFavorite(name) {
    const updated = favorites.includes(name)
      ? favorites.filter(item => item !== name)
      : [...favorites, name];

    setFavorites(updated);
    localStorage.setItem("playerFavorites", JSON.stringify(updated));
  }

  return (
    <div className="players-page">
      <button className="players-back" onClick={() => navigate("/dashboard")}>
        ← Dashboard
      </button>

      <header className="players-header">
        <p>THE WORLD OF FOOTBALL</p>
        <h1>PLAYER <span>DATABASE</span></h1>
        <h3>{players.length} FOOTBALL STARS</h3>
      </header>

      <div className="players-tools">
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="🔍 Search player, team or country..."
        />

        <select value={teamFilter} onChange={e => setTeamFilter(e.target.value)}>
          {teams.map(team => <option key={team}>{team}</option>)}
        </select>
      </div>

      <p className="players-count">
        Showing {filteredPlayers.length} players · ❤️ {favorites.length} favorites
      </p>

      <div className="players-grid">
        {filteredPlayers.map(player => (
          <article className="player-card" key={player.name}>
            <img src={player.image} alt={player.name} />
            <div className="player-info">
              <span className="player-number">#{player.number}</span>
              <h2>{player.name}</h2>
              <p>🏆 {player.team}</p>
              <p>🌍 {player.country}</p>
              <p>⚽ {player.position}</p>
              <button onClick={() => toggleFavorite(player.name)}>
                {favorites.includes(player.name) ? "❤️ Favorite" : "♡ Add Favorite"}
              </button>
            </div>
          </article>
        ))}
      </div>

      {filteredPlayers.length === 0 && (
        <p className="players-empty">Futbolchi topilmadi.</p>
      )}
    </div>
  );
}

export default Players;
