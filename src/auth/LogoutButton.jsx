// src/auth/LogoutButton.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const LogoutButton = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const refreshToken = localStorage.getItem("refreshToken");

      // Call backend logout route
      await axios.post("https://fintech-backend-sa0f.onrender.com/api/logout", { refreshToken });

      // Clear localStorage
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");

      // Redirect to login
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
      // still clear and redirect on error (just in case)
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      navigate("/login");
    }
  };

  return (
    <button onClick={handleLogout} className="logout-btn">
      Logout
    </button>
  );
};

export default LogoutButton;
