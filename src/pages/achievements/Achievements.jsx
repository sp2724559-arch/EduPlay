
import { useEffect, useState } from "react";
import {
  ACHIEVEMENTS,
  getUnlockedAchievements,
} from "../../services/achievementService";
import "./Achievements.css";

function Achievements() {
  const [unlocked, setUnlocked] = useState([]);

  useEffect(() => {
    setUnlocked(getUnlockedAchievements());
  }, []);

  const unlockedIds = new Set(unlocked.map((item) => item.id));
  const unlockedCount = unlocked.length;
  const percentage = Math.round(
    (unlockedCount / ACHIEVEMENTS.length) * 100
  );

  return (
    <main className="achievements-page">
      <section className="achievements-header">
        <div>
          <span className="achievements-eyebrow">YOUR COLLECTION</span>
          <h1>🏆 Achievement Badges</h1>
          <p>Keep learning, playing, and unlocking rewards!</p>
        </div>

        <div className="achievement-summary">
          <strong>{unlockedCount}/{ACHIEVEMENTS.length}</strong>
          <span>Badges Unlocked</span>
          <div className="achievement-summary-track">
            <div style={{ width: `${percentage}%` }} />
          </div>
          <small>{percentage}% completed</small>
        </div>
      </section>

      <section className="achievement-grid">
        {ACHIEVEMENTS.map((achievement) => {
          const isUnlocked = unlockedIds.has(achievement.id);

          return (
            <article
              className={`achievement-card ${
                isUnlocked ? "unlocked" : "locked"
              }`}
              key={achievement.id}
            >
              <div className="achievement-icon">
                {isUnlocked ? achievement.icon : "🔒"}
              </div>

              <span className={`achievement-status ${
                isUnlocked ? "status-unlocked" : "status-locked"
              }`}>
                {isUnlocked ? "UNLOCKED" : "LOCKED"}
              </span>

              <h2>{achievement.title}</h2>
              <p>{achievement.description}</p>

              <div className="achievement-requirement">
                {achievement.requirement}
              </div>

              {isUnlocked && (
                <small className="achievement-date">
                  Unlocked{" "}
                  {new Date(
                    unlocked.find((item) => item.id === achievement.id)
                      ?.unlockedAt
                  ).toLocaleDateString()}
                </small>
              )}
            </article>
          );
        })}
      </section>
    </main>
  );
}

export default Achievements;
