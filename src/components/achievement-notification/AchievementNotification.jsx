
import { useEffect, useState } from "react";
import "./AchievementNotification.css";

function AchievementNotification({ achievement }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!achievement) return;

    setVisible(true);

    const timer = setTimeout(() => {
      setVisible(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, [achievement]);

  if (!achievement || !visible) return null;

  return (
    <div className="achievement-toast">
      <div className="achievement-toast-icon">
        {achievement.icon}
      </div>

      <div className="achievement-toast-content">
        <strong>🏆 Achievement Unlocked!</strong>
        <span>{achievement.title}</span>
        <small>{achievement.description}</small>
      </div>
    </div>
  );
}

export default AchievementNotification;
