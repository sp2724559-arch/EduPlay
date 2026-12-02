
import WordWizard from "./pages/games/word-wizard/WordWizard";
import ScienceExplorer from "./pages/games/science-explorer/ScienceExplorer";
import AnimalKingdom from "./pages/games/animal-kingdom/AnimalKingdom";
import SpaceAdventure from "./pages/games/space-adventure/SpaceAdventure";
import MathGalaxy from "./pages/games/math-galaxy/MathGalaxy";
import StoryBuilder from "./pages/games/story-builder/StoryBuilder";
import PuzzleMaster from "./pages/games/puzzle-master/PuzzleMaster";
import NumberNinja from "./pages/games/number-ninja/NumberNinja";

import DailyChallenges from "./pages/daily-challenges/DailyChallenges";
import Achievements from "./pages/achievements/Achievements";
import Statistics from "./pages/statistics/Statistics";
import AvatarGallery from "./pages/avatar-gallery/AvatarGallery";

import LevelUpCelebration from "./components/level-up/LevelUpCelebration";
import AvatarUnlockNotification from "./components/avatar-unlock/AvatarUnlockNotification";
import AchievementNotification from "./components/achievement-notification/AchievementNotification";
import BuddyAssistant from "./components/buddy/BuddyAssistant";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import LogoutButton from "./components/auth/LogoutButton";

import Dashboard from "./pages/dashboard/Dashboard";
import GameLibrary from "./pages/game-library/GameLibrary";
import ProfileSetup from "./pages/profile/ProfileSetup";
import Rewards from "./pages/rewards/Rewards";
import Auth from "./pages/auth/Auth";

import { AuthProvider, useAuth } from "./context/AuthContext";

import React, { useEffect, useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  NavLink,
  useLocation,
} from "react-router-dom";

import "./App.css";

function PublicRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="auth-loading">
        <h2>🎮 Loading EduPlay...</h2>
        <p>Checking your account...</p>
      </div>
    );
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

function AppContent() {
  const location = useLocation();
  const { user } = useAuth();

  const [newAchievement, setNewAchievement] = useState(null);
  const [levelUpInfo, setLevelUpInfo] = useState(null);

  // Achievement notification listener
  useEffect(() => {
    const handleAchievement = (event) => {
      const achievements = event.detail || [];

      if (achievements.length > 0) {
        setNewAchievement(achievements[0]);
      }
    };

    window.addEventListener(
      "eduplay-achievement-unlocked",
      handleAchievement
    );

    return () => {
      window.removeEventListener(
        "eduplay-achievement-unlocked",
        handleAchievement
      );
    };
  }, []);

  // Level-up listener
  useEffect(() => {
    const handleLevelUp = (event) => {
      setLevelUpInfo(event.detail);
    };

    window.addEventListener("eduplay-level-up", handleLevelUp);

    return () => {
      window.removeEventListener("eduplay-level-up", handleLevelUp);
    };
  }, []);

  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname === "/setup-profile";

  return (
    <>
      {!isAuthPage && (
        <header className="app-navigation">
          <div className="app-nav-logo">🎮 EduPlay</div>

          <nav className="app-nav-links">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive ? "app-nav-link active" : "app-nav-link"
              }
            >
              🏠 Dashboard
            </NavLink>

            <NavLink
              to="/games"
              className={({ isActive }) =>
                isActive ? "app-nav-link active" : "app-nav-link"
              }
            >
              🎯 Games
            </NavLink>

            <NavLink
              to="/avatar-gallery"
              className={({ isActive }) =>
                isActive ? "app-nav-link active" : "app-nav-link"
              }
            >
              🏆 Avatar Collection
            </NavLink>

            <NavLink
              to="/profile"
              className={({ isActive }) =>
                isActive ? "app-nav-link active" : "app-nav-link"
              }
            >
              👤 Profile
            </NavLink>

            <NavLink
              to="/rewards"
              className={({ isActive }) =>
                isActive ? "app-nav-link active" : "app-nav-link"
              }
            >
              🏆 Rewards
            </NavLink>

            <NavLink
              to="/daily-challenges"
              className={({ isActive }) =>
                isActive ? "app-nav-link active" : "app-nav-link"
              }
            >
              🎯 Daily Challenges
            </NavLink>

            <NavLink
              to="/achievements"
              className={({ isActive }) =>
                isActive ? "app-nav-link active" : "app-nav-link"
              }
            >
              🏆 Achievements
            </NavLink>

            <NavLink
              to="/statistics"
              className={({ isActive }) =>
                isActive ? "app-nav-link active" : "app-nav-link"
              }
            >
              📊 Statistics
            </NavLink>
          </nav>

          <div className="app-nav-auth">
            {user && <LogoutButton />}
          </div>
        </header>
      )}

      <main className="app-page">
        <Routes>
          {/* Default route */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* Public authentication routes */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Auth />
              </PublicRoute>
            }
          />

          <Route
            path="/signup"
            element={
              <PublicRoute>
                <Auth />
              </PublicRoute>
            }
          />

          {/* Protected application routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/games" element={<GameLibrary />} />
            <Route path="/profile" element={<ProfileSetup />} />
            <Route path="/rewards" element={<Rewards />} />

            <Route path="/setup-profile" element={<ProfileSetup />} />

            <Route path="/games/number-ninja" element={<NumberNinja />} />
            <Route path="/games/word-wizard" element={<WordWizard />} />
            <Route path="/games/science-explorer" element={<ScienceExplorer />} />
            <Route path="/games/animal-kingdom" element={<AnimalKingdom />} />
            <Route path="/games/space-adventure" element={<SpaceAdventure />} />
            <Route path="/games/math-galaxy" element={<MathGalaxy />} />
            <Route path="/games/story-builder" element={<StoryBuilder />} />
            <Route path="/games/puzzle-master" element={<PuzzleMaster />} />

            <Route path="/daily-challenges" element={<DailyChallenges />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/statistics" element={<Statistics />} />
            <Route path="/avatar-gallery" element={<AvatarGallery />} />
          </Route>

          {/* Unknown route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {!isAuthPage && <BuddyAssistant />}

      {!isAuthPage && (
        <AchievementNotification achievement={newAchievement} />
      )}

      {levelUpInfo && (
        <LevelUpCelebration
          levelInfo={levelUpInfo}
          onClose={() => setLevelUpInfo(null)}
        />
      )}

      <AvatarUnlockNotification />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
