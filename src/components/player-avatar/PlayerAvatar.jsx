import { useEffect, useState } from "react";
import "./PlayerAvatar.css";

function getSavedAvatar() {
  try {
    const profile = JSON.parse(
      localStorage.getItem("eduplayProfile") || "{}"
    );

    return profile.avatar || "🧑‍🎓";
  } catch {
    return "🧑‍🎓";
  }
}

function PlayerAvatar({ size = 60, className = "" }) {
  const [avatar, setAvatar] = useState(getSavedAvatar);

  useEffect(() => {
    const updateAvatar = () => {
      setAvatar(getSavedAvatar());
    };

    window.addEventListener("eduplay-profile-updated", updateAvatar);
    window.addEventListener("eduplay-progress-updated", updateAvatar);
    window.addEventListener("storage", updateAvatar);

    return () => {
      window.removeEventListener("eduplay-profile-updated", updateAvatar);
      window.removeEventListener("eduplay-progress-updated", updateAvatar);
      window.removeEventListener("storage", updateAvatar);
    };
  }, []);

  return (
    <div
      className={`player-avatar ${className}`}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.55,
      }}
      title="Player Avatar"
    >
      {avatar}
    </div>
  );
}

export default PlayerAvatar;