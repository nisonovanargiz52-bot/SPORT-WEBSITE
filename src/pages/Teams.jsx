
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Teams.css";

const teams = [
  { name: "Real Madrid", country: "Spain", league: "La Liga", logo: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg" },
  { name: "Barcelona", country: "Spain", league: "La Liga", logo: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg" },
  { name: "Manchester City", country: "England", league: "Premier League", logo: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg" },
  { name: "Manchester United", country: "England", league: "Premier League", logo: "https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg" },
  { name: "Liverpool", country: "England", league: "Premier League", logo: "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg" },
  { name: "Arsenal", country: "England", league: "Premier League", logo: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg" },
  { name: "Chelsea", country: "England", league: "Premier League", logo: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg" },
  { name: "PSG", country: "France", league: "Ligue 1", logo: "https://upload.wikimedia.org/wikipedia/en/a/a7/Paris_Saint-Germain_F.C..svg" },
  { name: "Bayern Munich", country: "Germany", league: "Bundesliga", logo: "https://upload.wikimedia.org/wikipedia/en/1/1f/FC_Bayern_München_logo_%282017%29.svg" },
  { name: "Juventus", country: "Italy", league: "Serie A", logo: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Juventus_FC_2017_logo.svg" },
  { name: "Inter Milan", country: "Italy", league: "Serie A", logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg" },
  { name: "AC Milan", country: "Italy", league: "Serie A", logo: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Logo_of_AC_Milan.svg" }
];

function Teams() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [league, setLeague] = useState("All");

  const filteredTeams = teams.filter((team) => {
    return (
      team.name.toLowerCase().includes(search.toLowerCase()) &&
      (league === "All" || team.league === league)
    );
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
          placeholder="🔎 Klub qidirish..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={league} onChange={(e) => setLeague(e.target.value)}>
          <option value="All">Barcha ligalar</option>
          <option value="Premier League">Premier League</option>
          <option value="La Liga">La Liga</option>
          <option value="Ligue 1">Ligue 1</option>
          <option value="Bundesliga">Bundesliga</option>
          <option value="Serie A">Serie A</option>
        </select>
      </div>

      <p className="teams-count">{filteredTeams.length} ta klub topildi</p>

      <div className="teams-grid">
        {filteredTeams.map((team, index) => (
          <article className="team-card" key={team.name}>
            <div className="team-logo">
              <img src={team.logo} alt={`${team.name} logotipi`} />
            </div>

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