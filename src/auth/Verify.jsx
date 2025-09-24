// src/auth/Verify.jsx
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const Verify = () => {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;

  if (!email)
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <p>No email found. Please signup first.</p>
      </div>
    );

  const handleVerify = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.post("https://fintech-backend-sa0f.onrender.com/api/verify", {
        email,
        code,
      });

      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Verification failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/25 rounded-3xl p-8 shadow-2xl">
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Verify Account
        </h2>
        <p className="text-center text-gray-400 text-sm mb-6">
          Enter the 6-digit code sent to your email
        </p>

        {error && (
          <p className="text-red-300 text-sm text-center mb-4">{error}</p>
        )}

        <form onSubmit={handleVerify} className="space-y-5">
          <input
            type="text"
            placeholder="Enter verification code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
            className="w-full p-2 bg-[rgba(39,50,69)] rounded-[8px] placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-center tracking-widest"
          />

          <button
            type="submit"
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all shadow-lg"
          >
            Verify
          </button>
        </form>
      </div>
    </div>
  );
};

export default Verify;
