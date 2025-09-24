// src/components/Expenses.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: "", amount: "", category: "" });

  const token = localStorage.getItem("accessToken"); // grab token inside component

  // Fetch expenses
  useEffect(() => {
    if (!token) return;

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

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) return;

    try {
      const res = await axios.post("https://fintech-backend-sa0f.onrender.com/api/expenses", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setExpenses((prev) => [...prev, res.data.AddExpense]);
      setForm({ title: "", amount: "", category: "" });
    } catch (err) {
      console.error("Error adding expense:", err);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500">Loading expenses…</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Add Expense Form */}
      <section className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Add Expense</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Title"
            className="border rounded-lg p-3 w-full"
            required
          />
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            placeholder="Amount (₦)"
            className="border rounded-lg p-3 w-full"
            required
          />
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="border rounded-lg p-3 w-full"
            required
          >
            <option value="">Select category</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Bills">Bills</option>
            <option value="Other">Other</option>
          </select>
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
          >
            Add Expense
          </button>
        </form>
      </section>

      {/* Recent Expenses */}
      <section className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Recent Expenses</h2>
        {expenses.length === 0 ? (
          <p className="text-gray-500">No expenses yet.</p>
        ) : (
          <ul className="divide-y">
            {expenses.map((exp) => (
              <li key={exp._id} className="flex justify-between py-3 text-gray-700">
                <span>{exp.category}</span>
                <span className="text-green-600 font-medium">
                  ₦{exp.amount.toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

export default Expenses;
