// src/context/ExpenseContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("accessToken");

  // Fetch expenses once when provider mounts
  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const res = await axios.get("https://fintech-backend-sa0f.onrender.com/api/expenses", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setExpenses(res.data.AddExpense || []);
      } catch (err) {
        console.error("Error fetching expenses:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchExpenses();
  }, [token]);

  // Add new expense
  const addExpense = async (form) => {
    try {
      const res = await axios.post("https://fintech-backend-sa0f.onrender.com/api/expenses", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setExpenses((prev) => [...prev, res.data.AddExpense]);
    } catch (err) {
      console.error("Error adding expense:", err);
    }
  };

  return (
    <ExpenseContext.Provider value={{ expenses, loading, addExpense }}>
      {children}
    </ExpenseContext.Provider>
  );
};

// Hook to use expenses easily
export const useExpenses = () => useContext(ExpenseContext);
