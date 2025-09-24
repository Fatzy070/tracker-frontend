// src/auth/ResetPassword.jsx
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const ResetPassword = () => {
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;

  if (!email)
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <p>No email found. Please try forgot password again.</p>
      </div>
    );

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      await axios.post("https://fintech-backend-sa0f.onrender.com/api/reset-password", {
        email,
        code,
        newPassword,
      });
      setMessage("Password reset successful! You can now login.");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Reset failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/25 rounded-3xl p-8 shadow-2xl">
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Reset Password
        </h2>

        {error && (
          <p className="text-red-300 text-sm text-center mb-4">{error}</p>
        )}
        {message && (
          <p className="text-green-300 text-sm text-center mb-4">{message}</p>
        )}

        <form onSubmit={handleReset} className="space-y-5">
          <input
            type="text"
            placeholder="Enter reset code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
            className="w-full p-2 bg-[rgba(39,50,69)] rounded-[8px] placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="password"
            placeholder="New password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            className="w-full p-2 bg-[rgba(39,50,69)] rounded-[8px] placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button
            type="submit"
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all shadow-lg"
          >
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
