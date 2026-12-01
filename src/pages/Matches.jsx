
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Matches.css";

function Matches() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const matches = [
    { id: 1, home: "Real Madrid", away: "Barcelona", score: "2 - 1", date: "01 Dec 2026", time: "20:00", league: "La Liga", status: "Finished" },
    { id: 2, home: "Man City", away: "Arsenal", score: "1 - 1", date: "02 Dec 2026", time: "21:00", league: "Premier League", status: "Live" },
    { id: 3, home: "Liverpool", away: "Chelsea", score: "0 - 0", date: "03 Dec 2026", time: "19:30", league: "Premier League", status: "Upcoming" },
    { id: 4, home: "Bayern Munich", away: "Dortmund", score: "0 - 0", date: "04 Dec 2026", time: "22:00", league: "Bundesliga", status: "Upcoming" },
    { id: 5, home: "PSG", away: "Inter Milan", score: "0 - 0", date: "05 Dec 2026", time: "20:45", league: "Champions League", status: "Upcoming" }
  ];

  const filteredMatches = matches.filter(match => {
    const matchesSearch =
      match.home.toLowerCase().includes(search.toLowerCase()) ||
      match.away.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || match.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="matches-page">
      <div className="matches-container">

        <button className="matches-back" onClick={() => navigate("/dashboard")}>
          ← Dashboard
        </button>

        <header className="matches-header">
          <span>⚽ SPORT WORLD</span>
          <h1>MATCH CENTER</h1>
          <p>All football matches in one place</p>
        </header>

        <div className="matches-stats">
          <div><h2>{matches.length}</h2><p>Total Matches</p></div>
          <div><h2>{matches.filter(m => m.status === "Live").length}</h2><p>Live Matches</p></div>
          <div><h2>{matches.filter(m => m.status === "Upcoming").length}</h2><p>Upcoming</p></div>
        </div>

        <div className="matches-tools">
          <input
            placeholder="🔍 Search team..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="All">All Matches</option>
            <option value="Live">Live</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Finished">Finished</option>
          </select>
        </div>

        <div className="matches-list">
          {filteredMatches.map(match => (
            <article className="match-card" key={match.id}>
              <div className="match-league">
                🏆 {match.league}
                <span className={`match-status ${match.status.toLowerCase()}`}>
                  {match.status === "Live" ? "🔴 LIVE" : match.status}
                </span>
              </div>

              <div className="match-content">
                <div className="match-team">
                  <span>⚽</span>
                  <h3>{match.home}</h3>
                </div>

                <div className="match-score">
                  <h2>{match.score}</h2>
                  <p>{match.date}</p>
                  <small>{match.time}</small>
                </div>

                <div className="match-team">
                  <span>⚽</span>
                  <h3>{match.away}</h3>
                </div>
              </div>
            </article>
          ))}

          {filteredMatches.length === 0 && (
            <p className="matches-empty">No matches found.</p>
          )}
        </div>

        <footer className="matches-footer">
          © 2026 SPORT WEBSITE | MATCH CENTER
        </footer>

      </div>
    </div>
  );
}

export default Matches;