
import { getProgress } from "./gameProgress";
import { getXP } from "./playerLevel";

const STORAGE_KEY = "eduplayAchievements";

export const ACHIEVEMENTS = [
  {
    id: "first-game",
    title: "First Game",
    description: "Complete your first game.",
    icon: "🎮",
    requirement: "Complete 1 game",
  },
  {
    id: "star-collector",
    title: "Star Collector",
    description: "Earn 100 total points.",
    icon: "⭐",
    requirement: "Earn 100 points",
  },
  {
    id: "score-master",
    title: "Score Master",
    description: "Score 90 or more in a game.",
    icon: "🏆",
    requirement: "Get a score of 90+",
  },
  {
    id: "game-explorer",
    title: "Game Explorer",
    description: "Complete 5 games.",
    icon: "🚀",
    requirement: "Complete 5 games",
  },
  {
    id: "xp-champion",
    title: "XP Champion",
    description: "Earn 500 XP.",
    icon: "👑",
    requirement: "Earn 500 XP",
  },
];

// Get saved unlocked achievements
export const getUnlockedAchievements = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return [];

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Could not load achievements:", error);
    return [];
  }
};

// Check achievement conditions
export const checkAchievements = () => {
  const progress = getProgress() || {};
  const xp = Number(getXP()) || 0;

  const totalPoints = Number(progress.totalStars) || 0;
  const totalGames = Number(progress.totalGamesPlayed) || 0;

  const bestScores = Object.values(progress.games || {}).map(
    (game) => Number(game?.bestScore) || 0
  );

  const hasHighScore = bestScores.some((score) => score >= 90);

  const unlocked = getUnlockedAchievements();

  const unlockedIds = new Set(
    unlocked.map((achievement) => achievement.id)
  );

  // Achievement conditions
  const conditions = {
    "first-game": totalGames >= 1,
    "star-collector": totalPoints >= 100,
    "score-master": hasHighScore,
    "game-explorer": totalGames >= 5,
    "xp-champion": xp >= 500,
  };

  // Find newly unlocked achievements
  const newlyUnlocked = ACHIEVEMENTS.filter(
    (achievement) =>
      conditions[achievement.id] &&
      !unlockedIds.has(achievement.id)
  );

  // Save newly unlocked achievements
  const updated = [
    ...unlocked,
    ...newlyUnlocked.map((achievement) => ({
      id: achievement.id,
      unlockedAt: new Date().toISOString(),
    })),
  ];

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error("Could not save achievements:", error);
  }

  // Notify the app only when a new achievement is unlocked
  if (newlyUnlocked.length > 0) {
    window.dispatchEvent(
      new CustomEvent("eduplay-achievement-unlocked", {
        detail: newlyUnlocked,
      })
    );
  }

  return {
    unlocked: updated,
    newlyUnlocked,
  };
};

// Reset achievement storage
export const resetAchievements = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Could not reset achievements:", error);
  }
};
