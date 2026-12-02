
import React, { useState, useEffect } from "react";
import {
  getAvailableAvatars,
  getLockedAvatars,
  validateAvatar,
} from "../../services/avatarRewards";
import PlayerLevelCard from "../../components/player-level/PlayerLevelCard";
import "./ProfileSetup.css";

const subjects = [
  "Maths",
  "Science",
  "English",
  "Art",
  "Puzzles",
  "General Knowledge",
];

const interests = [
  "Space 🚀",
  "Animals 🐼",
  "Technology 💻",
  "Nature 🌳",
  "Sports ⚽",
  "Stories 📖",
];

const colors = [
  "#8B7CFF",
  "#FF8A9E",
  "#47CFA0",
  "#65B9FF",
  "#FFB84D",
  "#A88AEF",
];

const DEFAULT_PROFILE = {
  name: "",
  ageGroup: "8-10",
  avatar: "🧑‍🎓",
  subject: "Science",
  interests: [],
  favoriteColor: "#8B7CFF",
};

function getInitialProfile() {
  try {
    const savedProfile = JSON.parse(
      localStorage.getItem("eduplayProfile") || "null"
    );

    if (savedProfile) {
      return {
        ...DEFAULT_PROFILE,
        ...savedProfile,
        interests: Array.isArray(savedProfile.interests)
          ? savedProfile.interests
          : [],
      };
    }
  } catch (error) {
    console.error("Failed to load profile:", error);
  }

  return DEFAULT_PROFILE;
}

function ProfileSetup() {
  const [profile, setProfile] = useState(getInitialProfile);
  const [saved, setSaved] = useState(false);

  const [availableAvatars, setAvailableAvatars] = useState(
    getAvailableAvatars
  );

  const [lockedAvatars, setLockedAvatars] = useState(
    getLockedAvatars
  );

  // Refresh avatar unlocks whenever XP or level changes
  useEffect(() => {
    const updateAvatars = () => {
      setAvailableAvatars(getAvailableAvatars());
      setLockedAvatars(getLockedAvatars());
    };

    updateAvatars();

    window.addEventListener(
      "eduplay-progress-updated",
      updateAvatars
    );

    window.addEventListener(
      "eduplay-level-up",
      updateAvatars
    );

    return () => {
      window.removeEventListener(
        "eduplay-progress-updated",
        updateAvatars
      );

      window.removeEventListener(
        "eduplay-level-up",
        updateAvatars
      );
    };
  }, []);

  useEffect(() => {
  const refreshAvatars = () => {
    const available = getAvailableAvatars();
    const locked = getLockedAvatars();

    setAvailableAvatars(available);
    setLockedAvatars(locked);

    setProfile((previous) => {
      const validAvatar = validateAvatar(previous.avatar);

      if (validAvatar === previous.avatar) {
        return previous;
      }

      return {
        ...previous,
        avatar: validAvatar,
      };
    });
  };

  window.addEventListener("eduplay-progress-updated", refreshAvatars);
  window.addEventListener("eduplay-level-up", refreshAvatars);

  refreshAvatars();

  return () => {
    window.removeEventListener("eduplay-progress-updated", refreshAvatars);
    window.removeEventListener("eduplay-level-up", refreshAvatars);
  };
}, []);

  const updateProfile = (field, value) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));

    setSaved(false);
  };

  const toggleInterest = (interest) => {
    setProfile((previous) => ({
      ...previous,
      interests: previous.interests.includes(interest)
        ? previous.interests.filter((item) => item !== interest)
        : [...previous.interests, interest],
    }));

    setSaved(false);
  };

  const selectAvatar = (avatar) => {
  const validAvatar = validateAvatar(avatar);

  setProfile((previous) => ({
    ...previous,
    avatar: validAvatar,
  }));

  setSaved(false);
};

  const saveProfile = (event) => {
    event.preventDefault();

    if (!profile.name.trim()) {
      alert("Please enter your display name.");
      return;
    }

    const avatarUnlocked = availableAvatars.some(
      (item) => item.avatar === profile.avatar
    );

      const validatedProfile = {
  ...profile,
  avatar: validateAvatar(profile.avatar),
};  

    if (!avatarUnlocked) {
      alert("This avatar is locked! Play games to unlock it.");
      return;
    }

    try {
     localStorage.setItem(
  "eduplayProfile",
  JSON.stringify(validatedProfile)
);

setProfile(validatedProfile);

      setSaved(true);
      window.dispatchEvent(
  new Event("eduplay-profile-updated")
);
    } catch (error) {
      console.error("Failed to save profile:", error);
      alert("Unable to save your profile. Please try again.");
    }
  };

  return (
    <div className="profile-setup-page">
      <header className="profile-setup-header">
        <div className="profile-brand">
          <span>🎮</span>
          <strong>EduPlay</strong>
        </div>

        <span className="setup-step">
          PROFILE SETUP · 1 OF 1
        </span>
      </header>

      <main className="profile-setup-container">
        <div className="profile-intro">
          <span>✨</span>
          <h1>Let's Make It Yours!</h1>
          <p>
            Create your learning identity and make your EduPlay
            adventure special.
          </p>
        </div>

        <div className="profile-setup-layout">
          <PlayerLevelCard />

          <form className="profile-form" onSubmit={saveProfile}>
            {/* AVATAR SELECTION */}
            <section className="profile-section">
              <h2>1. Choose Your Avatar 🎭</h2>

              <p>
                Unlock new avatars by playing games and leveling up!
              </p>

              <div className="avatar-grid">
                {availableAvatars.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    title={`${item.name} - Unlocked`}
                    className={
                      profile.avatar === item.avatar
                        ? "avatar-option selected"
                        : "avatar-option"
                    }
                    onClick={() => selectAvatar(item.avatar)}
                  >
                    <span>{item.avatar}</span>
                    <small>{item.name}</small>
                    <span className="avatar-unlocked-label">
                      ✓ Unlocked
                    </span>
                  </button>
                ))}

                {lockedAvatars.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    disabled
                    className="avatar-option locked"
                    title={`Unlock at Level ${item.unlockLevel}`}
                  >
                    <span>{item.avatar}</span>
                    <small>{item.name}</small>

                    <span className="avatar-lock">
                      🔒 Level {item.unlockLevel}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* NAME */}
            <section className="profile-section">
              <h2>2. Your Display Name ✏️</h2>

              <label htmlFor="child-name">
                What should we call you?
              </label>

              <input
                id="child-name"
                type="text"
                placeholder="Enter your nickname"
                maxLength={30}
                value={profile.name}
                onChange={(event) =>
                  updateProfile("name", event.target.value)
                }
              />
            </section>

            {/* AGE */}
            <section className="profile-section">
              <h2>3. Select Your Age Group 🎂</h2>

              <div className="age-options">
                {["5-7", "8-10", "11-13", "14-16"].map((age) => (
                  <button
                    type="button"
                    key={age}
                    className={
                      profile.ageGroup === age
                        ? "age-option selected"
                        : "age-option"
                    }
                    onClick={() => updateProfile("ageGroup", age)}
                  >
                    {age} years
                  </button>
                ))}
              </div>
            </section>

            {/* SUBJECT */}
            <section className="profile-section">
              <h2>4. Favorite Subject 📚</h2>

              <div className="subject-options">
                {subjects.map((subject) => (
                  <button
                    type="button"
                    key={subject}
                    className={
                      profile.subject === subject
                        ? "subject-option selected"
                        : "subject-option"
                    }
                    onClick={() => updateProfile("subject", subject)}
                  >
                    {subject}
                  </button>
                ))}
              </div>
            </section>

            {/* INTERESTS */}
            <section className="profile-section">
              <h2>5. Your Interests 🌈</h2>
              <p>Choose the topics you enjoy.</p>

              <div className="interest-options">
                {interests.map((interest) => (
                  <button
                    type="button"
                    key={interest}
                    className={
                      profile.interests.includes(interest)
                        ? "interest-option selected"
                        : "interest-option"
                    }
                    onClick={() => toggleInterest(interest)}
                  >
                    {interest}
                    {profile.interests.includes(interest) && " ✓"}
                  </button>
                ))}
              </div>
            </section>

            {/* COLOR */}
            <section className="profile-section">
              <h2>6. Pick Your Favorite Color 🎨</h2>

              <div className="color-options">
                {colors.map((color) => (
                  <button
                    type="button"
                    key={color}
                    aria-label={`Select color ${color}`}
                    className={
                      profile.favoriteColor === color
                        ? "color-option selected"
                        : "color-option"
                    }
                    style={{ backgroundColor: color }}
                    onClick={() =>
                      updateProfile("favoriteColor", color)
                    }
                  />
                ))}
              </div>
            </section>

            <button type="submit" className="save-profile-btn">
              Save My Profile 🚀
            </button>

            {saved && (
              <p className="profile-success">
                🎉 Your profile has been saved successfully!
              </p>
            )}
          </form>

          {/* PROFILE PREVIEW */}
          <aside className="profile-preview">
            <span className="preview-label">
              YOUR PROFILE PREVIEW
            </span>

            <div
              className="preview-avatar"
              style={{ backgroundColor: profile.favoriteColor }}
            >
              {profile.avatar}
            </div>

            <h2>{profile.name.trim() || "Your Name"}</h2>
            <p>Young Explorer 🌟</p>

            <div className="preview-detail">
              <span>🎂 Age Group</span>
              <strong>{profile.ageGroup} years</strong>
            </div>

            <div className="preview-detail">
              <span>📚 Favorite Subject</span>
              <strong>{profile.subject}</strong>
            </div>

            <div className="preview-interests">
              <strong>My Interests</strong>

              <div>
                {profile.interests.length > 0
                  ? profile.interests.map((interest) => (
                      <span key={interest}>{interest}</span>
                    ))
                  : <small>Select some interests!</small>}
              </div>
            </div>

            <div className="preview-message">
              💜 Every great adventure starts with curiosity!
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default ProfileSetup;
