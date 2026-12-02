import { useLocation, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../../services/firebase";
import "./Auth.css";

function Auth() {
  const location = useLocation();
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(location.pathname !== "/signup");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });

    setErrorMessage("");
  };

  // Firebase Sign Up
  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    if (!formData.email || !formData.password) {
      setErrorMessage("Please enter your email and password.");
      return;
    }

    if (!isLogin && !formData.name.trim()) {
      setErrorMessage("Please enter your name.");
      return;
    }

    if (formData.password.length < 6) {
      setErrorMessage("Password must be at least 6 characters long.");
      return;
    }

    // Sign In will be connected in the next step
    // Firebase Sign In
if (isLogin) {
  try {
    setIsLoading(true);

    const userCredential = await signInWithEmailAndPassword(
      auth,
      formData.email.trim(),
      formData.password
    );

    console.log("User signed in:", userCredential.user.uid);

    alert(`Welcome back, ${userCredential.user.displayName || "Explorer"}! 🎮`);

    navigate("/dashboard");
    return;
  } catch (error) {
    console.error("Firebase Login Error:", error.code, error.message);

    switch (error.code) {
      case "auth/invalid-credential":
      case "auth/wrong-password":
        setErrorMessage("Incorrect email or password.");
        break;

      case "auth/user-not-found":
        setErrorMessage("No account found with this email.");
        break;

      case "auth/invalid-email":
        setErrorMessage("Please enter a valid email address.");
        break;

      case "auth/too-many-requests":
        setErrorMessage("Too many attempts. Please try again later.");
        break;

      case "auth/network-request-failed":
        setErrorMessage("Network error. Check your internet connection.");
        break;

      default:
        setErrorMessage(error.message || "Unable to sign in.");
    }
  } finally {
    setIsLoading(false);
  }

  return;
}

    try {
      setIsLoading(true);

      // Create Firebase account
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email.trim(),
        formData.password
      );

      const user = userCredential.user;

      // Save user's name in Firebase profile
      await updateProfile(user, {
        displayName: formData.name.trim(),
      });

      console.log("Account created successfully:", user.uid);

      alert("Account created successfully! Welcome to EduPlay 🎉");

      // Navigate to Dashboard
      navigate("/dashboard");
    } catch (error) {
      console.error("Firebase Signup Error:", error.code, error.message);

      switch (error.code) {
        case "auth/email-already-in-use":
          setErrorMessage("This email is already registered. Please sign in.");
          break;

        case "auth/invalid-email":
          setErrorMessage("Please enter a valid email address.");
          break;

        case "auth/weak-password":
          setErrorMessage("Password is too weak. Use at least 6 characters.");
          break;

        case "auth/network-request-failed":
          setErrorMessage("Network error. Please check your internet connection.");
          break;

        default:
          setErrorMessage(error.message || "Unable to create your account.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-brand">
          <span>🎮</span>
          <h2>EduPlay</h2>
        </div>

        <div className="auth-illustration">
          <div className="auth-decoration decoration-one">⭐</div>
          <div className="auth-decoration decoration-two">✨</div>

          <div className="auth-buddy">🤖</div>

          <h1>Learn, Play & Grow!</h1>
          <p>
            Discover exciting educational games, complete fun challenges,
            and become a learning superstar.
          </p>

          <div className="auth-features">
            <span>🎯 Fun Learning</span>
            <span>🏆 Amazing Rewards</span>
            <span>🚀 New Adventures</span>
          </div>
        </div>

        <div className="auth-left-footer">
          Made with 💜 for curious young minds
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-container">
          <div className="auth-mobile-logo">
            🎮 <strong>EduPlay</strong>
          </div>

          <div className="auth-heading">
            <span className="auth-heading-icon">
              {isLogin ? "👋" : "🌟"}
            </span>

            <h1>{isLogin ? "Welcome Back!" : "Join EduPlay!"}</h1>

            <p>
              {isLogin
                ? "Sign in to continue your learning adventure."
                : "Create your account and start exploring."}
            </p>
          </div>

          <div className="auth-tabs">
            <button
              className={isLogin ? "auth-tab active" : "auth-tab"}
              onClick={() => {
                setIsLogin(true);
                setErrorMessage("");
              }}
              type="button"
            >
              Sign In
            </button>

            <button
              className={!isLogin ? "auth-tab active" : "auth-tab"}
              onClick={() => {
                setIsLogin(false);
                setErrorMessage("");
              }}
              type="button"
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {!isLogin && (
              <div className="auth-field">
                <label htmlFor="auth-name">Your Name</label>
                <input
                  id="auth-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required={!isLogin}
                />
              </div>
            )}

            <div className="auth-field">
              <label htmlFor="auth-email">Email Address</label>
              <input
                id="auth-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="auth-password">Password</label>

              <div className="password-input-wrapper">
                <input
                  id="auth-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            {/* Firebase error message */}
            {errorMessage && (
              <div className="auth-error">
                {errorMessage}
              </div>
            )}

            {isLogin && (
              <div className="auth-options">
                <label className="remember-option">
                  <input type="checkbox" />
                  Remember me
                </label>

                <button
  type="button"
  className="forgot-password"
  onClick={async () => {
    if (!formData.email.trim()) {
      setErrorMessage("Enter your email address first.");
      return;
    }

    try {
      setErrorMessage("");

      await sendPasswordResetEmail(
        auth,
        formData.email.trim()
      );

      alert("Password reset email sent! Check your inbox. 📧");
    } catch (error) {
      console.error("Password reset error:", error);

      if (error.code === "auth/invalid-email") {
        setErrorMessage("Please enter a valid email address.");
      } else {
        setErrorMessage(
          "Unable to send reset email. Please try again."
        );
      }
    }
  }}
>
  Forgot Password?
</button>
              </div>
            )}

            <button
              type="submit"
              className="auth-submit"
              disabled={isLoading}
            >
              {isLoading
                ? "Creating Account..."
                : isLogin
                ? "Sign In →"
                : "Create Account →"}
            </button>
          </form>

          <div className="auth-switch">
            {isLogin ? "New to EduPlay?" : "Already have an account?"}

            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setErrorMessage("");
              }}
            >
              {isLogin ? " Create Account" : " Sign In"}
            </button>
          </div>

          <p className="auth-terms">
            By continuing, you agree to EduPlay's Terms of Service
            and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Auth;