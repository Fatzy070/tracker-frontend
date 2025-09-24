// src/components/Profile.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        const res = await axios.get("https://fintech-backend-sa0f.onrender.com/api/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch profile");
      }
    };
    fetchProfile();
  }, []);

  const handleLogout = async () => {
    try {
      const refreshToken = localStorage.getItem("refreshToken");
      await axios.post("https://fintech-backend-sa0f.onrender.com/api/logout", { token: refreshToken });

      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");

      navigate("/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-[12px] shadow-lg p-8 text-center">
        <FaUserCircle className="mx-auto text-gray-400 mb-4" size={90} />
        <h2 className="text-2xl font-bold text-gray-800 mb-4">My Profile</h2>

        {error && <p className="text-red-500 mb-4">{error}</p>}

        {user ? (
          <div className="space-y-3 text-gray-700">
            <p>
              <span className="font-semibold">Name:</span> {user.name}
            </p>
            <p>
              <span className="font-semibold">Email:</span> {user.email}
            </p>
          </div>
        ) : (
          <p className="text-gray-500">Loading profile...</p>
        )}

        <button
          onClick={handleLogout}
          className="mt-6 w-full py-3 bg-green-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-md"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
