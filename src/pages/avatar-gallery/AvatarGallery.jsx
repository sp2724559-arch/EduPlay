import { useEffect, useState } from "react";
import {
  AVATAR_REWARDS,
  getAvailableAvatars,
  getLockedAvatars,
} from "../../services/avatarRewards";

import "./AvatarGallery.css";

function AvatarGallery() {
  const [availableAvatars, setAvailableAvatars] = useState(
    getAvailableAvatars()
  );

  const [lockedAvatars, setLockedAvatars] = useState(
    getLockedAvatars()
  );

  const [selectedAvatar, setSelectedAvatar] = useState("🧑‍🎓");

  useEffect(() => {
    const savedProfile = JSON.parse(
      localStorage.getItem("eduplayProfile") || "{}"
    );

    setSelectedAvatar(savedProfile.avatar || "🧑‍🎓");

    const refresh = () => {
      setAvailableAvatars(getAvailableAvatars());
      setLockedAvatars(getLockedAvatars());
    };

    window.addEventListener("eduplay-progress-updated", refresh);
    window.addEventListener("eduplay-level-up", refresh);

    return () => {
      window.removeEventListener("eduplay-progress-updated", refresh);
      window.removeEventListener("eduplay-level-up", refresh);
    };
  }, []);

  const selectAvatar = (avatar) => {
    const savedProfile = JSON.parse(
      localStorage.getItem("eduplayProfile") || "{}"
    );

    const updatedProfile = {
      ...savedProfile,
      avatar: avatar.avatar,
    };

    localStorage.setItem(
      "eduplayProfile",
      JSON.stringify(updatedProfile)
    );

    setSelectedAvatar(avatar.avatar);

    window.dispatchEvent(
      new Event("eduplay-profile-updated")
    );
  };

  const totalUnlocked = availableAvatars.length;
  const totalAvatars = AVATAR_REWARDS.length;

  const progress = (totalUnlocked / totalAvatars) * 100;

  return (
    <div className="avatar-gallery-page">
      <div className="avatar-gallery-header">
        <h1>🏆 Avatar Collection</h1>
        <p>Collect avatars as you level up in EduPlay!</p>
      </div>

      <div className="avatar-collection-summary">
        <div className="avatar-summary-icon">🎨</div>

        <div className="avatar-summary-info">
          <h2>
            {totalUnlocked} / {totalAvatars} Avatars Unlocked
          </h2>

          <div className="avatar-progress-track">
            <div
              className="avatar-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p>
            {totalUnlocked === totalAvatars
              ? "Amazing! You collected every avatar! 🎉"
              : "Keep playing games to unlock more avatars!"}
          </p>
        </div>
      </div>

      <h2 className="avatar-section-title">
        ✨ Available Avatars
      </h2>

      <div className="avatar-gallery-grid">
        {availableAvatars.map((avatar) => (
          <div
            key={avatar.id}
            className={`avatar-gallery-card ${
              selectedAvatar === avatar.avatar ? "selected" : ""
            }`}
          >
            {selectedAvatar === avatar.avatar && (
              <span className="avatar-selected-badge">
                ✓ Selected
              </span>
            )}

            <div className="gallery-avatar-icon">
              {avatar.avatar}
            </div>

            <h3>{avatar.name}</h3>

            <p>Level {avatar.unlockLevel}</p>

            <button
              onClick={() => selectAvatar(avatar)}
              className={
                selectedAvatar === avatar.avatar
                  ? "avatar-gallery-button active"
                  : "avatar-gallery-button"
              }
            >
              {selectedAvatar === avatar.avatar
                ? "Selected"
                : "Use Avatar"}
            </button>
          </div>
        ))}
      </div>

      <h2 className="avatar-section-title locked-title">
        🔒 Locked Avatars
      </h2>

      <div className="avatar-gallery-grid">
        {lockedAvatars.map((avatar) => (
          <div
            key={avatar.id}
            className="avatar-gallery-card locked"
          >
            <div className="gallery-avatar-icon">
              {avatar.avatar}
            </div>

            <h3>{avatar.name}</h3>

            <p>🔒 Unlock at Level {avatar.unlockLevel}</p>

            <button
              disabled
              className="avatar-gallery-button locked-button"
            >
              Locked
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AvatarGallery;