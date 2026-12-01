
import { useNavigate } from "react-router-dom";
import "./Videos.css";

const videos = [
  {
    title: "Best Football Goals",
    category: "🔥 TOP GOALS",
    id: "QdU1Yj7Qm4M",
  },
  {
    title: "Champions League Highlights",
    category: "🏆 CHAMPIONS LEAGUE",
    id: "X7b8q5Q8Q4E",
  },
  {
    title: "Cristiano Ronaldo Skills",
    category: "⭐ RONALDO",
    id: "1wVho3I0NtU",
  },
  {
    title: "Lionel Messi Magic",
    category: "🐐 MESSI",
    id: "8lK4g7W7W0U",
  },
  {
    title: "Amazing Goalkeeper Saves",
    category: "🧤 GOALKEEPERS",
    id: "j7Y2Q6M0Q9A",
  },
  {
    title: "Incredible Free Kicks",
    category: "🎯 FREE KICKS",
    id: "k1Q8R7M2L9A",
  },
];

function Videos() {
  const navigate = useNavigate();

  return (
    <div className="videos-page">
      <header className="videos-header">
        <button onClick={() => navigate("/dashboard")}>
          ← Dashboard
        </button>
        <h1>⚽ FOOTBALL VIDEOS</h1>
        <p>Eng qiziqarli futbol videolari</p>
      </header>

      <div className="videos-grid">
        {videos.map((video) => (
          <div className="video-card" key={video.id}>
            <div className="video-frame">
              <iframe
                src={`https://www.youtube.com/embed/${video.id}`}
                title={video.title}
                allowFullScreen
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              />
            </div>

            <div className="video-info">
              <span>{video.category}</span>
              <h2>{video.title}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Videos;
