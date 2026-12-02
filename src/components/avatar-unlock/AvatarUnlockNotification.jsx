import { useEffect, useState } from "react";
import "./AvatarUnlockNotification.css";

function AvatarUnlockNotification() {
  const [avatar, setAvatar] = useState(null);

  useEffect(() => {
    const handleLevelUp = (event) => {
      const newLevel = event.detail?.level;

      if (!newLevel) return;

      const unlockedAvatars = [
        { level: 2, avatar: "🦊", name: "Smart Fox" },
        { level: 3, avatar: "🧭", name: "Explorer" },
        { level: 4, avatar: "👨‍🚀", name: "Astronaut" },
        { level: 5, avatar: "🦸", name: "Champion" },
        { level: 6, avatar: "🐉", name: "Dragon" },
        { level: 7, avatar: "👑", name: "Legend" },
      ];

      const unlocked = unlockedAvatars.find(
        (item) => item.level === newLevel
      );

      if (!unlocked) return;

      const notifiedAvatars = JSON.parse(
        localStorage.getItem("eduplayAvatarNotifications") || "[]"
      );

      if (notifiedAvatars.includes(unlocked.name)) return;

      localStorage.setItem(
        "eduplayAvatarNotifications",
        JSON.stringify([...notifiedAvatars, unlocked.name])
      );

      setAvatar(unlocked);
    };

    window.addEventListener("eduplay-level-up", handleLevelUp);

    return () => {
      window.removeEventListener("eduplay-level-up", handleLevelUp);
    };
  }, []);

  if (!avatar) return null;

  return (
    <div className="avatar-unlock-overlay">
      <div className="avatar-unlock-card">
        <button
          className="avatar-unlock-close"
          onClick={() => setAvatar(null)}
        >
          ×
        </button>

        <div className="avatar-unlock-confetti">🎉✨🎊</div>

        <h2>New Avatar Unlocked!</h2>

        <div className="avatar-unlock-icon">
          {avatar.avatar}
        </div>

        <h3>{avatar.name}</h3>

        <p>
          You leveled up and earned a new avatar!
        </p>

        <button
          className="avatar-unlock-button"
          onClick={() => setAvatar(null)}
        >
          Awesome! 🎮
        </button>
      </div>
    </div>
  );
}

export default AvatarUnlockNotification;