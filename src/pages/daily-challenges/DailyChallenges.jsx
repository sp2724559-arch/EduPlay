import { useState } from "react";
import { getDailyChallenges } from "../../services/dailyChallengeService";
import "./DailyChallenges.css";

function DailyChallenges() {
  const [dailyData, setDailyData] = useState(getDailyChallenges());

  const refreshChallenges = () => {
    setDailyData(getDailyChallenges());
  };

  const completedCount = dailyData.challenges.filter(
    (challenge) => challenge.completed
  ).length;

  const totalChallenges = dailyData.challenges.length;

  const totalRewards = dailyData.challenges.reduce(
    (total, challenge) => total + challenge.rewardXP,
    0
  );

  return (
    <div className="daily-challenges-page">
      <div className="daily-challenges-header">
        <div>
          <span className="daily-challenges-eyebrow">
            YOUR DAILY MISSIONS
          </span>

          <h1>Daily Challenges 🎯</h1>

          <p>
            Complete missions, earn bonus XP, and become a learning champion!
          </p>
        </div>

        <div className="daily-challenge-header-icon">🏆</div>
      </div>

      <div className="daily-challenge-summary">
        <div className="daily-summary-card">
          <span>🎯 Challenges</span>
          <strong>
            {completedCount}/{totalChallenges}
          </strong>
          <small>Completed today</small>
        </div>

        <div className="daily-summary-card">
          <span>⭐ XP Available</span>
          <strong>{totalRewards}</strong>
          <small>Bonus XP rewards</small>
        </div>

        <div className="daily-summary-card">
          <span>🔥 Daily Progress</span>
          <strong>
            {Math.round((completedCount / totalChallenges) * 100)}%
          </strong>
          <small>Mission completion</small>
        </div>
      </div>

      <div className="daily-challenge-list">
        {dailyData.challenges.map((challenge) => {
          const progressPercentage = Math.min(
            100,
            Math.round((challenge.progress / challenge.target) * 100)
          );

          return (
            <div
              key={challenge.id}
              className={`daily-challenge-card ${
                challenge.completed ? "challenge-completed" : ""
              }`}
            >
              <div className="daily-challenge-card-top">
                <div className="daily-challenge-icon">
                  {challenge.icon}
                </div>

                <div className="daily-challenge-info">
                  <h2>{challenge.title}</h2>
                  <p>{challenge.description}</p>
                </div>

                <div className="daily-challenge-reward">
                  ⭐ {challenge.rewardXP} XP
                </div>
              </div>

              <div className="daily-challenge-progress-info">
                <span>Progress</span>

                <strong>
                  {challenge.progress}/{challenge.target}
                </strong>
              </div>

              <div className="daily-challenge-progress-track">
                <div
                  className="daily-challenge-progress-fill"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>

              <div className="daily-challenge-card-footer">
                {challenge.completed ? (
                  <span className="challenge-status completed">
                    ✅ Challenge Completed
                  </span>
                ) : (
                  <span className="challenge-status pending">
                    🚀 Keep going!
                  </span>
                )}

                <span className="challenge-percentage">
                  {progressPercentage}%
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="daily-challenge-footer">
        <div>
          <h3>💡 Keep Learning Every Day!</h3>
          <p>
            Play educational games to complete missions and earn bonus XP.
            Your challenges refresh every new day.
          </p>
        </div>

        <button
          type="button"
          className="daily-refresh-button"
          onClick={refreshChallenges}
        >
          🔄 Refresh Progress
        </button>
      </div>
    </div>
  );
}

export default DailyChallenges;