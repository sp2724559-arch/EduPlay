import { addXP } from "./playerLevel";

const STORAGE_KEY = "eduplayDailyChallenges";

const getToday = () => {
  return new Date().toLocaleDateString("en-CA");
};

// Daily challenge definitions
const CHALLENGES = [
  {
    id: "play-two-games",
    title: "Game Explorer",
    description: "Complete any 2 games today.",
    icon: "🎮",
    target: 2,
    rewardXP: 30,
    type: "games",
  },
  {
    id: "earn-100-points",
    title: "Star Collector",
    description: "Earn 100 points today.",
    icon: "⭐",
    target: 100,
    rewardXP: 25,
    type: "score",
  },
  {
    id: "complete-one-game",
    title: "Learning Champion",
    description: "Complete at least 1 game today.",
    icon: "🧠",
    target: 1,
    rewardXP: 20,
    type: "games",
  },
];

// Get today's challenge progress
export const getDailyChallenges = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const data = JSON.parse(saved);

      // Return today's saved challenges
      if (data.date === getToday()) {
        return data;
      }
    }

    // Create fresh challenges for a new day
    const newDailyData = {
      date: getToday(),
      challenges: CHALLENGES.map((challenge) => ({
        ...challenge,
        progress: 0,
        completed: false,
        claimed: false,
      })),
    };

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(newDailyData)
    );

    return newDailyData;
  } catch (error) {
    console.error("Error loading daily challenges:", error);

    return {
      date: getToday(),
      challenges: CHALLENGES.map((challenge) => ({
        ...challenge,
        progress: 0,
        completed: false,
        claimed: false,
      })),
    };
  }
};

// Update challenge progress after a game is completed
export const updateDailyChallenges = (score) => {
  const dailyData = getDailyChallenges();

  let bonusXP = 0;

  const updatedChallenges = dailyData.challenges.map((challenge) => {
    if (challenge.completed) {
      return challenge;
    }

    let updatedProgress = challenge.progress;

    if (challenge.type === "games") {
      updatedProgress += 1;
    }

    if (challenge.type === "score") {
      updatedProgress += score;
    }

    const completed = updatedProgress >= challenge.target;

    if (completed && !challenge.claimed) {
      bonusXP += challenge.rewardXP;
    }

    return {
      ...challenge,
      progress: Math.min(updatedProgress, challenge.target),
      completed,
      claimed: completed,
    };
  });

  const updatedData = {
    ...dailyData,
    challenges: updatedChallenges,
  };

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedData)
  );

  // Award bonus XP for completed challenges
  if (bonusXP > 0) {
    addXP(bonusXP);
  }

  return updatedData;
};

// Reset daily challenges manually (for testing)
export const resetDailyChallenges = () => {
  localStorage.removeItem(STORAGE_KEY);
  return getDailyChallenges();
};