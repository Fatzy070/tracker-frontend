// src/components/Dashboard.jsx
import React, { useEffect, useState } from "react";
import ExpensePieChart from "../charts/ExpensePieChart";
import ExpenseBarChart from "../charts/ExpenseBarChart";
import axios from "axios";

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [savings, setSavings] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("accessToken");

  // Fetch expenses + savings together
  useEffect(() => {
    if (!token) return;

    const fetchData = async () => {
      try {
        const [expRes, savRes] = await Promise.all([
          axios.get("https://fintech-backend-sa0f.onrender.com/api/expenses", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("https://fintech-backend-sa0f.onrender.com/api/savings", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        setExpenses(expRes.data.AddExpense || []);
        if (savRes.data.goals && savRes.data.goals.length > 0) {
          setSavings(savRes.data.goals[0]);
        }
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  // Add expense inside Dashboard (auto updates the list)
  const addExpense = async (form) => {
    if (!token) return;
    try {
      const res = await axios.post("https://fintech-backend-sa0f.onrender.com/api/expenses", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setExpenses((prev) => [...prev, res.data.AddExpense]);
    } catch (err) {
      console.error("Error adding expense:", err);
    }
  };

  if (loading) return <p className="text-gray-500 text-center">Loading dashboard…</p>;

  // totals
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const thisMonthExpenses = expenses.filter((exp) => {
    const dateObj = new Date(exp.date);
    return dateObj.getMonth() === currentMonth && dateObj.getFullYear() === currentYear;
  });
  const thisMonthTotal = thisMonthExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  const categories = ["Food", "Transport", "Bills", "Other"];
  const pieData = categories.map((cat) => ({
    name: cat,
    value: expenses.filter((exp) => exp.category === cat).reduce((sum, exp) => sum + exp.amount, 0),
  }));

  const barData = expenses
    .reduce((acc, exp) => {
      const dateObj = new Date(exp.date);
      const month = dateObj.toLocaleString("default", { month: "short" });
      const year = dateObj.getFullYear();
      const monthYear = `${month} ${year}`;
      const found = acc.find((item) => item.monthYear === monthYear);
      if (found) found.amount += exp.amount;
      else acc.push({ monthYear, amount: exp.amount });
      return acc;
    }, [])
    .sort((a, b) => new Date(a.monthYear) - new Date(b.monthYear));

  const savingsProgress = savings ? (savings.currentAmount / savings.targetAmount) * 100 : 0;

  return (
    <div className="space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-[8px] shadow-lg p-7">
          <h3 className="text-sm text-gray-500 uppercase">Total Expenses</h3>
          <p className="text-3xl font-bold text-red-600 mt-2">₦{totalExpenses.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-[8px] shadow-lg p-7">
          <h3 className="text-sm text-gray-500 uppercase">This Month</h3>
          <p className="text-3xl font-bold text-gray-800 mt-2">₦{thisMonthTotal.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-[8px] shadow-lg p-7">
          <h3 className="text-sm text-gray-500 uppercase">Savings Progress</h3>
          {savings ? (
            <div className="mt-3">
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div className="bg-green-600 h-4 rounded-full" style={{ width: `${savingsProgress}%` }} />
              </div>
              <div className="flex justify-between text-sm text-gray-600 mt-1">
                <span>₦{savings.currentAmount.toLocaleString()}</span>
                <span>₦{savings.targetAmount.toLocaleString()}</span>
              </div>
            </div>
          ) : (
            <p className="text-gray-500 mt-2">No savings goal yet.</p>
          )}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h4 className="text-md font-semibold mb-4">Expenses Breakdown</h4>
          <div className="h-64">
            <ExpensePieChart data={pieData} />
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h4 className="text-md font-semibold mb-4">Monthly Trend</h4>
          <div className="h-64">
            <ExpenseBarChart
              data={barData.map((item) => ({ month: item.monthYear, amount: item.amount }))}
            />
          </div>
        </div>
      </div>

      {/* Add Expense Inline */}
      
    </div>
  );
};

// Separate component for Add Expense form


export default Dashboard;
