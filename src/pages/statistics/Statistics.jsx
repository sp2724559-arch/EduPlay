
import { useEffect, useState } from "react";
import { getProgress } from "../../services/gameProgress";
import { getXP } from "../../services/playerLevel";
import { getUnlockedAchievements } from "../../services/achievementService";
import "./Statistics.css";

function Statistics() {
  const [stats, setStats] = useState({
    totalGames: 0,
    totalPoints: 0,
    averageScore: 0,
    totalXP: 0,
    achievements: 0,
  });
  const [gameStats, setGameStats] = useState([]);
const [recentGames, setRecentGames] = useState([]);
  const [chartData, setChartData] = useState([]);
useEffect(() => {
  const loadStatistics = () => {
    const progress = getProgress();

    setRecentGames(
  (progress.history || []).slice(0, 10)
);

setChartData(
  (progress.history || [])
    .slice(0, 7)
    .reverse()
    .map((game, index) => ({
      label: `Game ${index + 1}`,
      score: Number(game.percentage) || 0,
      name: game.gameName,
    }))
);

    const games = Object.entries(progress.games || {}).map(
  ([gameId, game]) => ({
    gameId,
    ...game,
  })
);

setGameStats(games);

    const scores = games.map((game) =>
      Number(game.bestScore) || 0
    );

    const totalGames = Number(progress.totalGamesPlayed) || 0;
    const totalPoints = Number(progress.totalStars) || 0;

    const averageScore = scores.length
      ? Math.round(
          scores.reduce((sum, score) => sum + score, 0) /
          scores.length
        )
      : 0;

    setStats({
      totalGames,
      totalPoints,
      averageScore,
      totalXP: getXP(),
      achievements: getUnlockedAchievements().length,
    });
  };

  // Load statistics when the page opens
  loadStatistics();

  // Refresh whenever game progress or XP changes
  window.addEventListener("eduplay-progress-updated", loadStatistics);

  // Refresh when achievements are unlocked
  window.addEventListener("eduplay-achievement-unlocked", loadStatistics);

  // Refresh when the browser tab becomes active
  window.addEventListener("focus", loadStatistics);

  return () => {
    window.removeEventListener("eduplay-progress-updated", loadStatistics);
    window.removeEventListener("eduplay-achievement-unlocked", loadStatistics);
    window.removeEventListener("focus", loadStatistics);
  };
}, []);


  const statCards = [
    {
      title: "Games Played",
      value: stats.totalGames,
      icon: "🎮",
      color: "blue",
    },
    {
      title: "Total Points",
      value: stats.totalPoints,
      icon: "⭐",
      color: "yellow",
    },
    {
      title: "Average Score",
      value: `${stats.averageScore}%`,
      icon: "🎯",
      color: "green",
    },
    {
      title: "Total XP",
      value: stats.totalXP,
      icon: "✨",
      color: "purple",
    },
    {
      title: "Achievements",
      value: stats.achievements,
      icon: "🏆",
      color: "pink",
    },
  ];

  return (
    <div className="statistics-page">
      <div className="statistics-header">
        <span>YOUR LEARNING JOURNEY</span>
        <h1>📊 Game Statistics</h1>
        <p>
          Track your progress and celebrate your learning achievements!
        </p>
      </div>

      <div className="statistics-grid">
        {statCards.map((stat) => (
          <div
            className={`statistics-card ${stat.color}`}
            key={stat.title}
          >
            <div className="statistics-card-icon">
              {stat.icon}
            </div>

            <div>
              <h2>{stat.value}</h2>
              <p>{stat.title}</p>
            </div>
          </div>
        ))}
      </div>


<section className="game-performance">
  <h2>🎮 Game-wise Performance</h2>

  {gameStats.length === 0 ? (
    <p className="no-game-stats">
      No games completed yet. Start playing to see your performance!
    </p>
  ) : (
    <div className="game-performance-list">
      {gameStats.map((game) => (
        <div className="game-performance-card" key={game.gameId}>
          <div className="game-performance-info">
            <h3>{game.gameName || game.gameId}</h3>
            <p>
              Played: {game.gamesPlayed || 0} times
            </p>
          </div>

          <div className="game-performance-score">
            <strong>{game.bestScore || 0}</strong>
            <span>Best Score</span>
          </div>

          <div className="game-performance-track">
            <div
              className="game-performance-fill"
              style={{
                width: `${Math.min(
                  Math.max(
                    ((Number(game.bestScore) || 0) /
                      (Number(game.maxScore) || 100)) * 100,
                    0
                  ),
                  100
                )}%`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )}
</section>


<section className="recent-history">
  <h2>🕒 Recent Gameplay History</h2>

  {recentGames.length === 0 ? (
    <p className="no-history">
      No gameplay history available yet. Complete a game to see it here!
    </p>
  ) : (
    <div className="history-list">
      {recentGames.map((game) => (
        <div className="history-card" key={game.id}>
          <div className="history-game-info">
            <h3>{game.gameName}</h3>
            <p>
              {game.playedAt
                ? new Date(game.playedAt).toLocaleString()
                : "Date unavailable"}
            </p>
          </div>

          <div className="history-score">
            <strong>{game.score}</strong>
            <span> / {game.maxScore}</span>
          </div>
        </div>
      ))}
    </div>
  )}
</section>


<section className="statistics-chart-section">
  <h2>📈 Recent Score Progress</h2>
  <p>Track your scores across your latest games.</p>

  {chartData.length === 0 ? (
    <p className="no-chart-data">
      Complete a game to start your progress chart!
    </p>
  ) : (
    <div className="score-chart">
      {chartData.map((item, index) => (
        <div className="score-chart-column" key={`${item.name}-${index}`}>
          <div className="score-chart-bar-wrapper">
            <span className="score-chart-value">
              {item.score}%
            </span>

            <div
              className="score-chart-bar"
              style={{
                height: `${Math.max(item.score, 5)}%`,
              }}
              title={`${item.name}: ${item.score}%`}
            />
          </div>

          <span className="score-chart-label">
            {item.label}
          </span>

          <span className="score-chart-game-name">
            {item.name}
          </span>
        </div>
      ))}
    </div>
  )}
</section>



      <section className="statistics-performance">
        <h2>🌟 Your Performance</h2>

        <div className="performance-row">
          <span>Average Best Score</span>
          <strong>{stats.averageScore}%</strong>
        </div>

        <div className="performance-track">
          <div
            className="performance-fill"
            style={{
              width: `${Math.min(stats.averageScore, 100)}%`,
            }}
          />
        </div>

        <p>
          Keep playing educational games to improve your performance!
        </p>
      </section>
    </div>
  );
}

export default Statistics;
