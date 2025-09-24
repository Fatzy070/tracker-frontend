import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Expense from "./components/Expense";
import Savings from "./components/Savings";
import SignUp from "./auth/SignUp";
import Login from "./auth/Login";
import Verify from "./auth/Verify";
import ForgotPassword from "./auth/ForgotPassword";
import ResetPassword from "./auth/ResetPassword";
import ProtectedRoute from "./auth/ProtectedRoute";
import Profile from "./components/Profile";
import Layout from "./layout/Layout";
import { ExpenseProvider } from "./context/ExpenseContext";
import User from "./components/User";

const App = () => {
  return (
    <BrowserRouter>
      <ExpenseProvider>
        <Routes>
          <Route path="/signup" element={<SignUp />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="expenses" element={<Expense />} />
              <Route path="savings" element={<Savings />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/user" element={<User />} />
            </Route>
          </Route>
        </Routes>
      </ExpenseProvider>
    </BrowserRouter>
  );
};

export default App;
