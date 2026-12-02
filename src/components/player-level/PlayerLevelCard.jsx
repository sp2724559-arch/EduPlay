
import { useEffect, useState } from "react";
import { getXP, getLevelInfo } from "../../services/playerLevel";
import "./PlayerLevelCard.css";
import PlayerAvatar from "../player-avatar/PlayerAvatar";


function PlayerLevelCard() {
  const [xp, setXp] = useState(0);
  const [levelInfo, setLevelInfo] = useState(() => getLevelInfo(0));

  useEffect(() => {
    const updatePlayerLevel = () => {
      const currentXP = getXP();

      setXp(currentXP);
      setLevelInfo(getLevelInfo(currentXP));
    };

    // Load initial XP
    updatePlayerLevel();

    // Listen for XP/progress changes
    window.addEventListener("eduplay-progress-updated", updatePlayerLevel);

    // Update when the user returns to the window
    window.addEventListener("focus", updatePlayerLevel);

    return () => {
      window.removeEventListener(
        "eduplay-progress-updated",
        updatePlayerLevel
      );

      window.removeEventListener("focus", updatePlayerLevel);
    };
  }, []);

  const nextLevelName =
    levelInfo.level + 1 === 2
      ? "Learner"
      : levelInfo.level + 1 === 3
      ? "Explorer"
      : levelInfo.level + 1 === 4
      ? "Achiever"
      : levelInfo.level + 1 === 5
      ? "Champion"
      : levelInfo.level + 1 === 6
      ? "Master"
      : "Legend";

  return (
    <div className="player-level-card">
      <div className="player-level-header">
        <div>
          <p className="player-level-label">YOUR PLAYER LEVEL</p>
          <h2>Level {levelInfo.level}</h2>
          <span className="player-level-title">{levelInfo.title}</span>
        </div>

       <div className="player-level-icon">
  <PlayerAvatar size={65} />
</div>
      </div>

      <div className="player-xp-total">
        <span>⭐ Total Experience</span>
        <strong>{xp} XP</strong>
      </div>

      <div className="player-xp-progress-info">
        <span>
          {levelInfo.isMaxLevel
            ? "Maximum Level Reached!"
            : `${levelInfo.remainingXP} XP to next level`}
        </span>

        <span>{levelInfo.progressPercentage}%</span>
      </div>

      <div
        className="player-xp-progress-track"
        role="progressbar"
        aria-valuenow={levelInfo.progressPercentage}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label="Progress toward next player level"
      >
        <div
          className="player-xp-progress-fill"
          style={{
            width: `${levelInfo.progressPercentage}%`,
          }}
        />
      </div>

      <p className="player-xp-message">
        {levelInfo.isMaxLevel
          ? "Amazing! You have reached the highest rank!"
          : `Keep playing games to become a ${nextLevelName}!`}
      </p>
    </div>
  );
}

export default PlayerLevelCard;
