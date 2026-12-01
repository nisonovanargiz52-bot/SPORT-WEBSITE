
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Teams.css";

const teams = [
  { name: "Real Madrid", country: "Spain", league: "La Liga", logo: "https://placehold.co/120x120/ffffff/111111?text=REAL" },
  { name: "Barcelona", country: "Spain", league: "La Liga", logo: "https://placehold.co/120x120/ffffff/111111?text=BARCA" },
  { name: "Manchester City", country: "England", league: "Premier League", logo: "https://placehold.co/120x120/ffffff/111111?text=MCI" },
  { name: "Manchester United", country: "England", league: "Premier League", logo: "https://placehold.co/120x120/ffffff/111111?text=MU" },
  { name: "Liverpool", country: "England", league: "Premier League", logo: "https://placehold.co/120x120/ffffff/111111?text=LFC" },
  { name: "Arsenal", country: "England", league: "Premier League", logo: "https://placehold.co/120x120/ffffff/111111?text=ARS" },
  { name: "Chelsea", country: "England", league: "Premier League", logo: "https://placehold.co/120x120/ffffff/111111?text=CHELSEA" },
  { name: "PSG", country: "France", league: "Ligue 1", logo: "https://placehold.co/120x120/ffffff/111111?text=PSG" },
  { name: "Bayern Munich", country: "Germany", league: "Bundesliga", logo: "https://placehold.co/120x120/ffffff/111111?text=FCB" },
  { name: "Juventus", country: "Italy", league: "Serie A", logo: "https://placehold.co/120x120/ffffff/111111?text=JUV" },
  { name: "Inter Milan", country: "Italy", league: "Serie A", logo: "https://placehold.co/120x120/ffffff/111111?text=INTER" },
  { name: "AC Milan", country: "Italy", league: "Serie A", logo: "https://placehold.co/120x120/ffffff/111111?text=AC MILAN" }
];

function Teams() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [league, setLeague] = useState("All");

  const filteredTeams = teams.filter(team => {
    const matchesSearch = team.name.toLowerCase().includes(search.toLowerCase());
    const matchesLeague = league === "All" || team.league === league;
    return matchesSearch && matchesLeague;
  });

  return (
    <div className="teams-page">
      <button className="teams-back" onClick={() => navigate("/dashboard")}>
        ← Dashboard
      </button>

      <header className="teams-header">
        <p>THE WORLD OF FOOTBALL</p>
        <h1>🏆 FOOTBALL CLUBS</h1>
        <span>Discover the biggest football clubs in the world</span>
      </header>

      <div className="teams-tools">
        <input
          type="text"
          placeholder="🔎 Klub qidirish..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select value={league} onChange={e => setLeague(e.target.value)}>
          <option value="All">Barcha ligalar</option>
          <option value="Premier League">Premier League</option>
          <option value="La Liga">La Liga</option>
          <option value="Ligue 1">Ligue 1</option>
          <option value="Bundesliga">Bundesliga</option>
          <option value="Serie A">Serie A</option>
        </select>
      </div>

      <p className="teams-count">
        {filteredTeams.length} ta klub topildi
      </p>

      <div className="teams-grid">
        {filteredTeams.map((team, index) => (
          <article className="team-card" key={team.name}>
            <img src={team.logo} alt={team.name} />

            <div className="team-info">
              <span>CLUB #{index + 1}</span>
              <h2>{team.name}</h2>
              <p>🌍 {team.country}</p>
              <p>🏆 {team.league}</p>
            </div>
          </article>
        ))}
      </div>

      {filteredTeams.length === 0 && (
        <p className="teams-empty">Klub topilmadi!</p>
      )}
    </div>
  );
}

export default Teams;
