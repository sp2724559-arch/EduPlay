
import { getLevelInfo } from "./playerLevel";

export const LEVEL_REWARDS = [
  {
    id: "avatar-pack",
    level: 2,
    title: "Avatar Pack",
    icon: "🎨",
    description: "Unlock new avatars to customize your player profile.",
  },
  {
    id: "explorer-badge",
    level: 3,
    title: "Explorer Badge",
    icon: "🧭",
    description: "Show that you are a curious explorer!",
  },
  {
    id: "champion-reward",
    level: 5,
    title: "Champion Reward",
    icon: "👑",
    description: "A special reward for reaching Champion level.",
  },
  {
    id: "legend-reward",
    level: 7,
    title: "Legend Reward",
    icon: "🏆",
    description: "The ultimate reward for reaching Legend level!",
  },
];

export const getUnlockedRewards = () => {
  const levelInfo = getLevelInfo();

  return LEVEL_REWARDS.filter(
    (reward) => levelInfo.level >= reward.level
  );
};

export const getLockedRewards = () => {
  const levelInfo = getLevelInfo();

  return LEVEL_REWARDS.filter(
    (reward) => levelInfo.level < reward.level
  );
};

export const getRewardProgress = (reward) => {
  const levelInfo = getLevelInfo();

  return {
    ...reward,
    unlocked: levelInfo.level >= reward.level,
    currentLevel: levelInfo.level,
    levelsRemaining: Math.max(0, reward.level - levelInfo.level),
  };
};
