import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { MdOutlineMailOutline } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaUser } from "react-icons/fa";
import Loading from "../components/Loading";
const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [ loading , setLoading ] = useState(false)
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("https://fintech-backend-sa0f.onrender.com/api/register", {
        name,
        email,
        password,
      });

      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);

      navigate("/verify", { state: { email } });
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }finally{
      setLoading(false)
    }
  };

  if (loading) {
    return <Loading />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/25 rounded-3xl p-8 shadow-2xl">
        <h2 className="text-3xl font-bold text-white text-center">Create Account</h2>
        <p className="text-center mb-6 text-[15px] text-gray-400">
          Join us and start managing your finances
        </p>

        {error && <p className="text-red-300 text-sm text-center mb-4">{error}</p>}

        <form onSubmit={handleSignup} className="space-y-5">
          {/* Name */}
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
              <FaUser size={18} />
            </span>
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full pl-10 p-2 bg-[rgba(39,50,69)] rounded-[8px]
                         placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Email */}
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
              <MdOutlineMailOutline size={20} />
            </span>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-10 p-2 bg-[rgba(39,50,69)] rounded-[8px]
                         placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
              <RiLockPasswordFill size={20} />
            </span>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-10 p-2 bg-[rgba(39,50,69)] rounded-[8px]
                         placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all shadow-lg"
          >
            Sign Up
          </button>
        </form>

        <div className="text-center text-sm text-gray-200 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-300 hover:underline">
            Log In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
