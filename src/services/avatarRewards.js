import { getLevelInfo } from "./playerLevel";

export const AVATAR_REWARDS = [
  {
    id: "default",
    avatar: "🧑‍🎓",
    name: "Student",
    unlockLevel: 1,
  },
  {
    id: "fox",
    avatar: "🦊",
    name: "Smart Fox",
    unlockLevel: 2,
  },
  {
    id: "explorer",
    avatar: "🧭",
    name: "Explorer",
    unlockLevel: 3,
  },
  {
    id: "astronaut",
    avatar: "👨‍🚀",
    name: "Astronaut",
    unlockLevel: 4,
  },
  {
    id: "champion",
    avatar: "🦸",
    name: "Champion",
    unlockLevel: 5,
  },
  {
    id: "dragon",
    avatar: "🐉",
    name: "Dragon",
    unlockLevel: 6,
  },
  {
    id: "legend",
    avatar: "👑",
    name: "Legend",
    unlockLevel: 7,
  },
];

// Get all avatars unlocked at the current level
export const getAvailableAvatars = () => {
  const levelInfo = getLevelInfo();

  return AVATAR_REWARDS.filter(
    (item) => levelInfo.level >= item.unlockLevel
  );
};

// Get avatars that are still locked
export const getLockedAvatars = () => {
  const levelInfo = getLevelInfo();

  return AVATAR_REWARDS.filter(
    (item) => levelInfo.level < item.unlockLevel
  );
};

// Check if a specific avatar is unlocked
export const isAvatarUnlocked = (avatarId) => {
  return getAvailableAvatars().some(
    (item) => item.id === avatarId
  );
};

// Find avatar using its emoji
export const getAvatarByEmoji = (emoji) => {
  return AVATAR_REWARDS.find(
    (item) => item.avatar === emoji
  );
};

// Validate selected avatar
export const validateAvatar = (avatarEmoji) => {
  const availableAvatars = getAvailableAvatars();

  const avatarExists = availableAvatars.some(
    (item) => item.avatar === avatarEmoji
  );

  if (avatarExists) {
    return avatarEmoji;
  }

  return availableAvatars[0]?.avatar || "🧑‍🎓";
};

// Get the default avatar for the current level
export const getDefaultAvatar = () => {
  const availableAvatars = getAvailableAvatars();

  return availableAvatars[0]?.avatar || "🧑‍🎓";
};