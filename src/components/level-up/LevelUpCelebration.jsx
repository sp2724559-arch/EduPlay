
import "./LevelUpCelebration.css";

function LevelUpCelebration({ levelInfo, onClose }) {
  if (!levelInfo) return null;

  return (
    <div className="level-up-overlay" onClick={onClose}>
      <div
        className="level-up-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="level-up-stars">✨ ⭐ ✨</div>

        <div className="level-up-trophy">🏆</div>

        <h1>LEVEL UP!</h1>

        <p className="level-up-subtitle">
          Amazing! You reached a new level!
        </p>

        <div className="level-up-number">
          Level {levelInfo.level}
        </div>

        <div className="level-up-rank">
          {levelInfo.title}
        </div>

        <p className="level-up-message">
          Keep learning, keep playing, and keep shining! 🚀
        </p>

        <button
          className="level-up-button"
          onClick={onClose}
        >
          Awesome! 🎉
        </button>
      </div>
    </div>
  );
}

export default LevelUpCelebration;
