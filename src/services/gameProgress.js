
import { updateDailyChallenges } from "./dailyChallengeService";
import { checkAchievements } from "./achievementService";
import { addXP } from "./playerLevel";

const STORAGE_KEY = "eduplayGameProgress";

const DEFAULT_PROGRESS = {
  totalStars: 0,
  totalGamesPlayed: 0,
  games: {},
  history: [],
  lastPlayed: null,
};

// Read saved progress
export const getProgress = () => {
  try {
    const savedProgress = localStorage.getItem(STORAGE_KEY);

    if (!savedProgress) {
      return { ...DEFAULT_PROGRESS };
    }

    const parsed = JSON.parse(savedProgress);

    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      games: parsed.games || {},
      history: Array.isArray(parsed.history) ? parsed.history : [],
      totalStars: Number(parsed.totalStars) || 0,
      totalGamesPlayed: Number(parsed.totalGamesPlayed) || 0,
    };
  } catch (error) {
    console.error("Error reading game progress:", error);
    return { ...DEFAULT_PROGRESS };
  }
};

// Save progress
const saveProgress = (progress) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch (error) {
    console.error("Error saving game progress:", error);
    return false;
  }
};

// Record a completed game
export const saveGameResult = ({
  gameId,
  gameName,
  score,
  maxScore = 100,
}) => {
  if (!gameId || !gameName) {
    console.error("Game ID and game name are required.");
    return false;
  }

  const validMaxScore = Math.max(1, Number(maxScore) || 100);

  const safeScore = Math.max(
    0,
    Math.min(Number(score) || 0, validMaxScore)
  );

  const progress = getProgress();

  const previousGame = progress.games[gameId] || {
    gamesPlayed: 0,
    bestScore: 0,
    totalScore: 0,
    lastScore: 0,
  };

  const playedAt = new Date().toISOString();

  const gameResult = {
    id: `${Date.now()}-${gameId}`,
    gameId,
    gameName,
    score: safeScore,
    maxScore: validMaxScore,
    percentage: Math.round((safeScore / validMaxScore) * 100),
    playedAt,
  };

  const updatedProgress = {
    ...progress,

    totalStars: progress.totalStars + safeScore,

    totalGamesPlayed: progress.totalGamesPlayed + 1,

    lastPlayed: playedAt,

    games: {
      ...progress.games,

      [gameId]: {
        gameName,
        gamesPlayed: (Number(previousGame.gamesPlayed) || 0) + 1,
        bestScore: Math.max(
          Number(previousGame.bestScore) || 0,
          safeScore
        ),
        totalScore: (Number(previousGame.totalScore) || 0) + safeScore,
        lastScore: safeScore,
      },
    },

    history: [
      gameResult,
      ...progress.history,
    ].slice(0, 100),
  };

  // Save progress first
  const saved = saveProgress(updatedProgress);

  if (!saved) {
    return false;
  }

  try {
    // Award XP for completing the game
    const earnedXP = Math.max(10, safeScore);
    addXP(earnedXP);

    // Update daily challenges
    updateDailyChallenges(safeScore);

    // Check achievements after progress and XP have been updated
    // Achievement service handles notification dispatch
    checkAchievements();
  } catch (error) {
    console.error("Error updating game rewards:", error);
  }

  // Notify Statistics and other listeners
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new Event("eduplay-progress-updated")
    );
  }

  return true;
};

// Get the score of a particular game
export const getGameProgress = (gameId) => {
  const progress = getProgress();
  return progress.games[gameId] || null;
};

// Get total stars
export const getTotalStars = () => {
  return getProgress().totalStars;
};

// Get total games completed
export const getTotalGamesPlayed = () => {
  return getProgress().totalGamesPlayed;
};

// Get game history
export const getGameHistory = () => {
  return getProgress().history;
};

// Get best score for a game
export const getBestScore = (gameId) => {
  const game = getGameProgress(gameId);
  return game ? game.bestScore : 0;
};

// Reset all EduPlay progress
export const resetGameProgress = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error("Error resetting progress:", error);
    return false;
  }
};
