import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { MdOutlineMailOutline } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import Loading from "../components/Loading";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [ loading , setLoading ] = useState(false)
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("https://fintech-backend-sa0f.onrender.com/api/login", {
        email,
        password,
      });

      // Save tokens
      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);

      navigate("/"); // main page
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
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
        <h2 className="text-3xl font-bold text-white text-center ">Welcome Back</h2>
        <p className="text-center mb-6 text-[15px] text-gray-400">Sign in to continue managing your finances</p>

        {error && (
          <p className="text-red-300 text-sm text-center mb-4">{error}</p>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="relative">
  <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
    <MdOutlineMailOutline size={20} />
  </span>
  <input
    type="email"
    placeholder="Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    required
    className="w-full pl-10 p-2 bg-[rgba(39,50,69)]  rounded-[8px]
               placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
  />
</div>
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
              className="w-full pl-10 p-2 bg-[rgba(39,50,69)] rounded-[8px] placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all shadow-lg"
          >
            Log In
          </button>
        </form>

        <div className="flex justify-between text-sm text-gray-200 mt-6">
          <Link
            to="/forgot-password"
            className="hover:underline text-indigo-300"
          >
            Forgot Password?
          </Link>
          <Link to="/signup" className="hover:underline text-indigo-300">
            Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
