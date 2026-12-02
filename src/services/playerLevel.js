
const XP_STORAGE_KEY = "eduplayPlayerXP";

export const LEVELS = [
  { level: 1, xpRequired: 0, title: "Beginner" },
  { level: 2, xpRequired: 100, title: "Learner" },
  { level: 3, xpRequired: 250, title: "Explorer" },
  { level: 4, xpRequired: 450, title: "Achiever" },
  { level: 5, xpRequired: 700, title: "Champion" },
  { level: 6, xpRequired: 1000, title: "Master" },
  { level: 7, xpRequired: 1400, title: "Legend" },
];

// Get saved XP
export const getXP = () => {
  try {
    const savedXP = localStorage.getItem(XP_STORAGE_KEY);

    if (savedXP === null) return 0;

    const parsedXP = Number(savedXP);

    return Number.isFinite(parsedXP) && parsedXP >= 0
      ? parsedXP
      : 0;
  } catch (error) {
    console.error("Error reading XP:", error);
    return 0;
  }
};

// Save XP
const saveXP = (xp) => {
  try {
    localStorage.setItem(XP_STORAGE_KEY, String(xp));
    return true;
  } catch (error) {
    console.error("Error saving XP:", error);
    return false;
  }
};

// Add XP to player
export const addXP = (amount) => {
  const parsedAmount = Number(amount);

  const safeAmount =
    Number.isFinite(parsedAmount) && parsedAmount > 0
      ? Math.floor(parsedAmount)
      : 0;

  const currentXP = getXP();
  const updatedXP = currentXP + safeAmount;

  const previousLevelInfo = getLevelInfo(currentXP);
  const updatedLevelInfo = getLevelInfo(updatedXP);

  // Stop if XP could not be saved
  const saved = saveXP(updatedXP);

  if (!saved) {
    return {
      previousXP: currentXP,
      totalXP: currentXP,
      earnedXP: 0,
      ...previousLevelInfo,
    };
  }

  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("eduplay-progress-updated"));

    if (updatedLevelInfo.level > previousLevelInfo.level) {
      window.dispatchEvent(
        new CustomEvent("eduplay-level-up", {
          detail: {
            ...updatedLevelInfo,
            previousLevel: previousLevelInfo.level,
            earnedXP: safeAmount,
            totalXP: updatedXP,
          },
        })
      );
    }
  }

  return {
    previousXP: currentXP,
    totalXP: updatedXP,
    earnedXP: safeAmount,
    ...updatedLevelInfo,
  };
};

// Calculate level and rank
export const getLevelInfo = (xp = getXP()) => {
  const safeXP = Math.max(0, Number(xp) || 0);

  let currentLevel = LEVELS[0];

  for (const levelInfo of LEVELS) {
    if (safeXP >= levelInfo.xpRequired) {
      currentLevel = levelInfo;
    } else {
      break;
    }
  }

  const nextLevel = LEVELS.find(
    (levelInfo) => levelInfo.level === currentLevel.level + 1
  );

  const progressXP = safeXP - currentLevel.xpRequired;

  const requiredForNextLevel = nextLevel
    ? nextLevel.xpRequired - currentLevel.xpRequired
    : 0;

  const remainingXP = nextLevel
    ? Math.max(0, nextLevel.xpRequired - safeXP)
    : 0;

  const progressPercentage = nextLevel
    ? Math.min(
        100,
        Math.max(
          0,
          Math.round(
            (progressXP / requiredForNextLevel) * 100
          )
        )
      )
    : 100;

  return {
    level: currentLevel.level,
    title: currentLevel.title,
    currentLevelXP: currentLevel.xpRequired,
    nextLevelXP: nextLevel?.xpRequired ?? null,
    remainingXP,
    progressPercentage,
    isMaxLevel: !nextLevel,
  };
};

// Reset XP
export const resetXP = () => {
  try {
    localStorage.removeItem(XP_STORAGE_KEY);
    return true;
  } catch (error) {
    console.error("Error resetting XP:", error);
    return false;
  }
};
