
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../../services/authService";

function LogoutButton() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      setLoading(true);
      await logoutUser();
      navigate("/login", { replace: true });
    } catch (error) {
      alert("Unable to log out. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
    >
      {loading ? "Logging out..." : "🚪 Logout"}
    </button>
  );
}

export default LogoutButton;
