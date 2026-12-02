
import { useState, useEffect } from "react";
import {
  LEVEL_REWARDS,
  getRewardProgress,
} from "../../services/levelRewards";
import { getLevelInfo } from "../../services/playerLevel";
import "./Rewards.css";

function Rewards() {
  const [levelInfo, setLevelInfo] = useState(getLevelInfo());

  useEffect(() => {
    const updateRewards = () => {
      setLevelInfo(getLevelInfo());
    };

    window.addEventListener("eduplay-progress-updated", updateRewards);
    window.addEventListener("eduplay-level-up", updateRewards);

    return () => {
      window.removeEventListener("eduplay-progress-updated", updateRewards);
      window.removeEventListener("eduplay-level-up", updateRewards);
    };
  }, []);

  const rewards = LEVEL_REWARDS.map((reward) =>
    getRewardProgress(reward)
  );

  const unlockedRewards = rewards.filter((reward) => reward.unlocked);
  const lockedRewards = rewards.filter((reward) => !reward.unlocked);

  return (
    <div className="rewards-page">
      <div className="rewards-header">
        <span className="rewards-header-icon">🎁</span>
        <h1>My Rewards</h1>
        <p>Play games, earn XP, and unlock amazing rewards!</p>
      </div>

      <div className="rewards-level-card">
        <div className="rewards-level-icon">⭐</div>

        <div className="rewards-level-info">
          <h2>Level {levelInfo.level}</h2>
          <p>{levelInfo.title}</p>
        </div>

        <div className="rewards-level-xp">
          <span>Experience Points</span>
          <strong>{levelInfo.currentLevelXP} XP</strong>
        </div>
      </div>

      <div className="rewards-summary">
        <div className="rewards-summary-card">
          <span>🔓</span>
          <strong>{unlockedRewards.length}</strong>
          <p>Unlocked</p>
        </div>

        <div className="rewards-summary-card">
          <span>🔒</span>
          <strong>{lockedRewards.length}</strong>
          <p>Remaining</p>
        </div>
      </div>

      <section className="rewards-section">
        <h2>Unlocked Rewards 🎉</h2>

        <div className="rewards-grid">
          {unlockedRewards.length > 0 ? (
            unlockedRewards.map((reward) => (
              <div className="reward-card unlocked" key={reward.id}>
                <div className="reward-icon">{reward.icon}</div>

                <div className="reward-status">UNLOCKED</div>

                <h3>{reward.title}</h3>

                <p>{reward.description}</p>

                <div className="reward-level">
                  Unlocked at Level {reward.level}
                </div>
              </div>
            ))
          ) : (
            <div className="rewards-empty">
              <span>🔐</span>
              <p>Play games to unlock your first reward!</p>
            </div>
          )}
        </div>
      </section>

      <section className="rewards-section">
        <h2>Upcoming Rewards 🔒</h2>

        <div className="rewards-grid">
          {lockedRewards.map((reward) => (
            <div className="reward-card locked" key={reward.id}>
              <div className="reward-icon grayscale">
                {reward.icon}
              </div>

              <div className="reward-status">LOCKED</div>

              <h3>{reward.title}</h3>

              <p>{reward.description}</p>

              <div className="reward-level">
                Unlock at Level {reward.level}
              </div>

              <div className="reward-progress">
                <span>
                  {reward.levelsRemaining} level
                  {reward.levelsRemaining !== 1 ? "s" : ""} to go
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Rewards;
