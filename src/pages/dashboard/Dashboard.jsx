import React from "react";
import { useNavigate } from "react-router-dom";
import PlayerAvatar from "../../components/player-avatar/PlayerAvatar";
import "./Dashboard.css";

const categories = [
  { icon: "🔢", name: "Maths", color: "#EEEAFE", games: "12 Games", path: "/games/number-ninja" },
  { icon: "🔬", name: "Science", color: "#E4F8EF", games: "8 Games", path: "/games/science-explorer" },
  { icon: "📚", name: "English", color: "#FFF0E3", games: "10 Games", path: "/games/word-wizard" },
  { icon: "🧩", name: "Puzzles", color: "#FFE9EF", games: "6 Games", path: "/games/puzzle-master" },
];

const games = [
  { icon: "🔢", title: "Number Ninja", category: "Maths", level: "Easy", color: "#EEEAFE", path: "/games/number-ninja" },
  { icon: "🧪", title: "Science Explorer", category: "Science", level: "Medium", color: "#E4F8EF", path: "/games/science-explorer" },
  { icon: "🔤", title: "Word Wizard", category: "English", level: "Easy", color: "#FFF0E3", path: "/games/word-wizard" },
];

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <aside className="dashboard-sidebar">
        <div className="dashboard-logo">
          <span>🎮</span>
          <h2>EduPlay</h2>
        </div>

        <nav className="dashboard-nav">
          <button className="nav-item active" onClick={() => navigate("/dashboard")}>
            🏠 <span>Home</span>
          </button>

          <button className="nav-item" onClick={() => navigate("/games")}>
            🎯 <span>My Games</span>
          </button>

          <button className="nav-item" onClick={() => navigate("/statistics")}>
            📊 <span>My Progress</span>
          </button>

          <button className="nav-item" onClick={() => navigate("/rewards")}>
            🏆 <span>Rewards</span>
          </button>

          <button className="nav-item" onClick={() => navigate("/achievements")}>
            🥇 <span>Achievements</span>
          </button>

          <button className="nav-item" onClick={() => navigate("/daily-challenges")}>
            🎯 <span>Daily Challenges</span>
          </button>

          <button className="nav-item" onClick={() => navigate("/profile")}>
            👤 <span>My Profile</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <span>💜</span>
          <strong>Keep Learning!</strong>
          <p>Every day is a new adventure.</p>
        </div>
      </aside>

      <main className="dashboard-main" id="home">
        <header className="dashboard-header">
          <div>
            <h1>My Learning Space 🚀</h1>
            <p>Let's make today an amazing learning adventure!</p>
          </div>

          <div className="profile-info">
            <button
              className="notification"
              onClick={() => navigate("/daily-challenges")}
              title="Daily Challenges"
            >
              🔔
            </button>

            <button
              className="dashboard-profile-button"
              onClick={() => navigate("/profile")}
            >
              <PlayerAvatar size={55} />
              <div>
                <strong>My Profile</strong>
                <small>View Profile</small>
              </div>
            </button>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span className="welcome-label">YOUR LEARNING JOURNEY</span>
            <h2>Ready to play and learn? 🌟</h2>
            <p>You're doing amazing. Keep exploring and earning rewards!</p>

            <button
              className="start-learning-btn"
              onClick={() => navigate("/games")}
            >
              Start Learning →
            </button>
          </div>

          <div className="welcome-illustration">🧑‍🚀</div>
        </section>

        <section className="stats-grid">
          <button className="stat-card" onClick={() => navigate("/rewards")}>
            <span>⭐</span>
            <div>
              <strong>My Rewards</strong>
              <small>Total Stars</small>
            </div>
          </button>

          <button className="stat-card" onClick={() => navigate("/statistics")}>
            <span>⚡</span>
            <div>
              <strong>My XP</strong>
              <small>Experience Points</small>
            </div>
          </button>

          <button className="stat-card" onClick={() => navigate("/statistics")}>
            <span>🔥</span>
            <div>
              <strong>My Streak</strong>
              <small>Learning Streak</small>
            </div>
          </button>

          <button className="stat-card" onClick={() => navigate("/achievements")}>
            <span>🏅</span>
            <div>
              <strong>Achievements</strong>
              <small>View Badges</small>
            </div>
          </button>
        </section>

        <section className="dashboard-section challenge-section">
          <div className="section-heading">
            <div>
              <h2>Today's Challenge 🎯</h2>
              <p>Complete a challenge and earn extra stars!</p>
            </div>
            <span className="challenge-tag">Daily Challenge</span>
          </div>

          <div className="challenge-card">
            <div className="challenge-icon">🧠</div>

            <div className="challenge-details">
              <h3>Brain Power Challenge</h3>
              <p>Solve fun questions and test your knowledge.</p>

              <div className="challenge-progress">
                <div>
                  <span>Daily Challenge</span>
                  <strong>Start today!</strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill"></div>
                </div>
              </div>
            </div>

            <button
              className="challenge-button"
              onClick={() => navigate("/daily-challenges")}
            >
              Continue →
            </button>
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <h2>Explore Categories 📚</h2>
              <p>Choose what you want to learn today.</p>
            </div>

            <button onClick={() => navigate("/games")}>View all →</button>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <button
                className="dashboard-category"
                key={category.name}
                onClick={() => navigate(category.path)}
              >
                <div
                  className="category-icon"
                  style={{ background: category.color }}
                >
                  {category.icon}
                </div>

                <h3>{category.name}</h3>
                <p>{category.games}</p>
                <span>Explore →</span>
              </button>
            ))}
          </div>
        </section>

        <section className="dashboard-section" id="games">
          <div className="section-heading">
            <div>
              <h2>Recommended Games 🎮</h2>
              <p>Handpicked activities for your learning journey.</p>
            </div>

            <button onClick={() => navigate("/games")}>View all →</button>
          </div>

          <div className="games-grid">
            {games.map((game) => (
              <div className="dashboard-game" key={game.title}>
                <div className="game-art" style={{ background: game.color }}>
                  <span>{game.icon}</span>
                  <small>{game.level}</small>
                </div>

                <div className="game-info">
                  <span>{game.category}</span>
                  <h3>{game.title}</h3>

                  <button onClick={() => navigate(game.path)}>
                    Play Now →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="dashboard-section" id="progress">
          <div className="section-heading">
            <div>
              <h2>My Learning Progress 📈</h2>
              <p>Look how much you've learned!</p>
            </div>

            <button onClick={() => navigate("/statistics")}>
              View Progress →
            </button>
          </div>

          <div className="learning-progress-card">
            <div>
              <h3>Weekly Learning Goal</h3>
              <p>Track your learning progress and keep going!</p>
            </div>

            <button
              className="weekly-progress-button"
              onClick={() => navigate("/statistics")}
            >
              View Statistics
            </button>

            <div className="progress-track">
              <div className="weekly-progress-fill"></div>
            </div>
          </div>
        </section>

        <footer className="dashboard-footer">
          Made with 💜 for curious young minds · EduPlay
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;