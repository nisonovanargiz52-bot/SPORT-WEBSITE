


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Players.css";

const players = [
  ["Kylian Mbappe", "Real Madrid", "Forward", 9, "Kylian Mbappé"],
  ["Vinicius Junior", "Real Madrid", "Forward", 7, "Vinícius Júnior"],
  ["Jude Bellingham", "Real Madrid", "Midfielder", 5, "Jude Bellingham"],
  ["Erling Haaland", "Manchester City", "Forward", 9, "Erling Haaland"],
  ["Phil Foden", "Manchester City", "Midfielder", 47, "Phil Foden"],
  ["Mohamed Salah", "Liverpool", "Forward", 11, "Mohamed Salah"],
  ["Virgil van Dijk", "Liverpool", "Defender", 4, "Virgil van Dijk"],
  ["Bukayo Saka", "Arsenal", "Forward", 7, "Bukayo Saka"],
  ["Declan Rice", "Arsenal", "Midfielder", 41, "Declan Rice"],
  ["Lamine Yamal", "Barcelona", "Forward", 10, "Lamine Yamal"],
  ["Pedri", "Barcelona", "Midfielder", 8, "Pedri"],
  ["Robert Lewandowski", "Barcelona", "Forward", 9, "Robert Lewandowski"],
  ["Harry Kane", "Bayern Munich", "Forward", 9, "Harry Kane"],
  ["Jamal Musiala", "Bayern Munich", "Midfielder", 10, "Jamal Musiala"],
  ["Ousmane Dembele", "PSG", "Forward", 10, "Ousmane Dembélé"],
  ["Achraf Hakimi", "PSG", "Defender", 2, "Achraf Hakimi"],
  ["Lionel Messi", "Inter Miami", "Forward", 10, "Lionel Messi"],
  ["Cristiano Ronaldo", "Al Nassr", "Forward", 7, "Cristiano Ronaldo"],
  ["Rafael Leao", "AC Milan", "Forward", 10, "Rafael Leão"],
  ["Lautaro Martinez", "Inter Milan", "Forward", 10, "Lautaro Martínez"],
];

function Players() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [images, setImages] = useState({});
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("playerFavorites") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    async function loadImages() {
      const results = await Promise.all(
        players.map(async (player, index) => {
          try {
            const url =
              "https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&piprop=thumbnail&pithumbsize=600&redirects=1&origin=*&titles=" +
              encodeURIComponent(player[4]);

            const response = await fetch(url);
            const data = await response.json();
            const page = Object.values(data.query.pages)[0];

            return [index, page?.thumbnail?.source || null];
          } catch {
            return [index, null];
          }
        })
      );

      setImages(Object.fromEntries(results));
    }

    loadImages();
  }, []);

  function toggleFavorite(id) {
    const updated = favorites.includes(id)
      ? favorites.filter((item) => item !== id)
      : [...favorites, id];

    setFavorites(updated);
    localStorage.setItem("playerFavorites", JSON.stringify(updated));
  }

  const filtered = players
    .map((player, index) => ({ player, index }))
    .filter(({ player }) =>
      `${player[0]} ${player[1]}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <div className="players-page">
      <header className="players-header">
        <button className="back-btn" onClick={() => navigate("/dashboard")}>
          ← Dashboard
        </button>
        <h1>⚽ FOOTBALL STARS</h1>
        <p>20 ta mashhur futbolchi</p>
      </header>

      <section className="players-controls">
        <input
          placeholder="Futbolchi yoki klubni qidirish..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      <div className="players-count">
        <span>Futbolchilar: {filtered.length}</span>
        <span>❤️ Sevimlilar: {favorites.length}</span>
      </div>

      <main className="players-grid">
        {filtered.map(({ player, index }) => (
          <article className="player-card" key={index}>
            <div className="player-image">
              <img
                src={
                  images[index] ||
                  "https://placehold.co/400x400/111827/ffffff?text=Loading"
                }
                alt={player[0]}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/400x400/111827/ffffff?text=Football";
                }}
              />
              <span className="player-number">#{player[3]}</span>
            </div>

            <div className="player-info">
              <h2>{player[0]}</h2>
              <p>🏆 {player[1]}</p>
              <p>⚽ {player[2]}</p>

              <button
                className="favorite-btn"
                onClick={() => toggleFavorite(index)}
              >
                {favorites.includes(index)
                  ? "❤️ Sevimlilardan olish"
                  : "🤍 Sevimlilarga qo‘shish"}
              </button>
            </div>
          </article>
        ))}
      </main>
    </div>
  );
}

export default Players;
