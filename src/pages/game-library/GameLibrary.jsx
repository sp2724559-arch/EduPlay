import { useNavigate } from "react-router-dom";
import React, { useMemo, useState } from "react";
import "./GameLibrary.css";

const games = [
  {
    id: 1,
    title: "Number Ninja",
    category: "Maths",
    difficulty: "Easy",
    duration: "10 min",
    icon: "🥷",
    description: "Improve your number skills through exciting challenges.",
    color: "#EEEAFE",
    tag: "Popular",
  },
  {
    id: 2,
    title: "Science Explorer",
    category: "Science",
    difficulty: "Medium",
    duration: "15 min",
    icon: "🔬",
    description: "Discover science through fun experiments and questions.",
    color: "#E4F8EF",
    tag: "Recommended",
  },
  {
    id: 3,
    title: "Word Wizard",
    category: "English",
    difficulty: "Easy",
    duration: "8 min",
    icon: "🧙",
    description: "Explore vocabulary, spelling, and exciting new words.",
    color: "#FFF0E3",
    tag: "Popular",
  },
  {
    id: 4,
    title: "Puzzle Master",
    category: "Puzzles",
    difficulty: "Hard",
    duration: "12 min",
    icon: "🧩",
    description: "Solve tricky puzzles and improve your logical thinking.",
    color: "#FFE9EF",
    tag: "New",
  },
  {
    id: 5,
    title: "Space Adventure",
    category: "Science",
    difficulty: "Medium",
    duration: "15 min",
    icon: "🚀",
    description: "Travel through space and learn about planets.",
    color: "#E8F0FF",
    tag: "Recommended",
  },
  {
    id: 6,
    title: "Math Galaxy",
    category: "Maths",
    difficulty: "Hard",
    duration: "12 min",
    icon: "🪐",
    description: "Practice mathematical thinking with galaxy missions.",
    color: "#F2E8FF",
    tag: "New",
  },
  {
    id: 7,
    title: "Animal Kingdom",
    category: "General Knowledge",
    difficulty: "Easy",
    duration: "10 min",
    icon: "🐼",
    description: "Learn interesting facts about animals and nature.",
    color: "#E8F8E8",
    tag: "Popular",
  },
  {
    id: 8,
    title: "Story Builder",
    category: "English",
    difficulty: "Medium",
    duration: "10 min",
    icon: "📖",
    description: "Build your own stories and develop creative thinking.",
    color: "#FFF2E8",
    tag: "New",
  },
];

const categories = [
  "All Games",
  "Maths",
  "Science",
  "English",
  "Puzzles",
  "General Knowledge",
];

const difficulties = ["All Levels", "Easy", "Medium", "Hard"];

function GameLibrary() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Games");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All Levels");
  const [selectedGame, setSelectedGame] = useState(null);
  const navigate = useNavigate();

  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      const matchesSearch =
        game.title.toLowerCase().includes(search.toLowerCase()) ||
        game.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All Games" ||
        game.category === selectedCategory;

      const matchesDifficulty =
        selectedDifficulty === "All Levels" ||
        game.difficulty === selectedDifficulty;

      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [search, selectedCategory, selectedDifficulty]);

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("All Games");
    setSelectedDifficulty("All Levels");
  };

  return (
    <div className="library-page">
      <header className="library-header">
        <div className="library-brand">
          <span>🎮</span>
          <strong>EduPlay</strong>
        </div>
        <div className="library-user">
          ⭐ 1,250 <span>👦 Alex</span>
        </div>
      </header>

      <main className="library-container">
        <section className="library-hero">
          <div>
            <span className="library-eyebrow">YOUR GAME UNIVERSE</span>
            <h1>Explore & Play! 🎮</h1>
            <p>
              Discover exciting games, learn new things,
              and have fun along the way.
            </p>
          </div>
          <div className="library-hero-art">🧑‍🚀</div>
        </section>

        <section className="library-search-section">
          <div className="library-search">
            <span>🔍</span>
            <input
              type="search"
              placeholder="Search games or topics..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            {search && (
              <button onClick={() => setSearch("")} aria-label="Clear search">
                ✕
              </button>
            )}
          </div>
        </section>

        <section className="library-filters">
          <div className="filter-heading">
            <h2>Categories</h2>
          </div>

          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  selectedCategory === category
                    ? "library-filter active"
                    : "library-filter"
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="difficulty-filter">
            <label htmlFor="difficulty-select">Difficulty:</label>
            <select
              id="difficulty-select"
              value={selectedDifficulty}
              onChange={(event) => setSelectedDifficulty(event.target.value)}
            >
              {difficulties.map((difficulty) => (
                <option key={difficulty} value={difficulty}>
                  {difficulty}
                </option>
              ))}
            </select>
          </div>
        </section>

        <section className="library-games-section">
          <div className="library-results-heading">
            <div>
              <h2>All Educational Games 🚀</h2>
              <p>{filteredGames.length} games found</p>
            </div>
            <button className="reset-filters" onClick={resetFilters}>
              Reset Filters
            </button>
          </div>

          {filteredGames.length > 0 ? (
            <div className="library-games-grid">
              {filteredGames.map((game) => (
                <article className="library-game-card" key={game.id}>
                  <div
                    className="library-game-art"
                    style={{ backgroundColor: game.color }}
                  >
                    <span>{game.icon}</span>
                    <small>{game.tag}</small>
                  </div>

                  <div className="library-game-content">
                    <div className="game-meta">
                      <span>{game.category}</span>
                      <span>{game.duration}</span>
                    </div>

                    <h3>{game.title}</h3>
                    <p>{game.description}</p>

                    <div className="game-card-footer">
                      <span className={`difficulty ${game.difficulty.toLowerCase()}`}>
                        {game.difficulty}
                      </span>

                      <button onClick={() => setSelectedGame(game)}>
                        Play Now →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="no-games">
              <span>🔎</span>
              <h3>No games found!</h3>
              <p>Try a different search or change your filters.</p>
              <button onClick={resetFilters}>Show All Games</button>
            </div>
          )}
        </section>
      </main>

      {selectedGame && (
        <div className="game-modal-overlay" onClick={() => setSelectedGame(null)}>
          <div
            className="game-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedGame(null)}
              aria-label="Close"
            >
              ✕
            </button>

            <div className="modal-game-icon" style={{ background: selectedGame.color }}>
              {selectedGame.icon}
            </div>

            <span className="modal-category">{selectedGame.category}</span>
            <h2>{selectedGame.title}</h2>
            <p>{selectedGame.description}</p>

            <div className="modal-game-details">
              <span>📊 {selectedGame.difficulty}</span>
              <span>⏱️ {selectedGame.duration}</span>
            </div>

            <button
  className="modal-start-button"
  onClick={() => {
    if (selectedGame.id === 1) {
      navigate("/games/number-ninja");
    }
     else if (selectedGame.id === 2) {
    navigate("/games/science-explorer");
   }
     else if (selectedGame.id === 3) {
    navigate("/games/word-wizard");
  }
  else if (selectedGame.id === 4) {
    navigate("/games/puzzle-master");
  }
  else if (selectedGame.id === 5) {
  navigate("/games/space-adventure");
  }
   else if (selectedGame.id === 6) {
  navigate("/games/math-galaxy");
   }
  else if (selectedGame.id === 7) {
    navigate("/games/animal-kingdom");
  }
    else if (selectedGame.id === 8) {
  navigate("/games/story-builder");
    }
   else {
      alert("This game will be available soon! 🚀");
    }
  }}
>
  Start Game 🚀
</button>
          </div>
        </div>
      )}

      <footer className="library-footer">
        Made with 💜 for curious young minds · EduPlay
      </footer>
    </div>
  );
}

export default GameLibrary;
