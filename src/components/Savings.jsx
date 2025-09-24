import React, { useState, useEffect } from "react";
import axios from "axios";

const Savings = () => {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    title: "",
    targetAmount: "",
    currentAmount: "",
    deadline: "",
  });
  const [updateAmounts, setUpdateAmounts] = useState({});
  const [warnings, setWarnings] = useState({}); // Track warnings per goal

  const token = localStorage.getItem("accessToken");

  // Fetch savings goals
  useEffect(() => {
    const fetchSavings = async () => {
      try {
        const res = await axios.get("https://fintech-backend-sa0f.onrender.com/api/savings", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setGoals(res.data.goals || []);
      } catch (error) {
        console.error("Error fetching savings goals:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSavings();
  }, [token]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://fintech-backend-sa0f.onrender.com/api/savings", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setGoals([...goals, res.data.saved]);
      setForm({ title: "", targetAmount: "", currentAmount: "", deadline: "" });
    } catch (error) {
      console.error("Error creating savings goal:", error);
    }
  };

  // Add money to existing goal
  const handleUpdate = async (e, id) => {
    e.preventDefault();
    const goal = goals.find((g) => g._id === id);
    const amountToAdd = Number(updateAmounts[id] || 0);

    if (amountToAdd <= 0) return;

    // Check if adding exceeds target
    if (goal.currentAmount + amountToAdd > goal.targetAmount) {
      setWarnings({
        ...warnings,
        [id]: `Cannot add more than target (${goal.targetAmount.toLocaleString()})`,
      });
      return;
    }

    try {
      const res = await axios.put(
        `https://fintech-backend-sa0f.onrender.com/api/savings/${id}`,
        { addAmount: amountToAdd },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setGoals(
        goals.map((g) =>
          g._id === id
            ? { ...g, currentAmount: res.data.updated.currentAmount }
            : g
        )
      );

      // Reset input and warning
      setUpdateAmounts({ ...updateAmounts, [id]: "" });
      setWarnings({ ...warnings, [id]: "" });
    } catch (error) {
      console.error("Error updating savings goal:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500">Loading savings goals…</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Savings Goals</h1>
      </header>

      {/* New Goal Form */}
      <section className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Create Savings Goal
        </h2>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Goal Title"
            className="border p-3 rounded-xl focus:ring-2 focus:ring-green-600 outline-none"
            required
          />
          <input
            type="number"
            name="targetAmount"
            value={form.targetAmount}
            onChange={handleChange}
            placeholder="Target Amount (₦)"
            className="border p-3 rounded-xl focus:ring-2 focus:ring-green-600 outline-none"
            required
          />
          <input
            type="number"
            name="currentAmount"
            value={form.currentAmount}
            onChange={handleChange}
            placeholder="Current Amount (₦)"
            className="border p-3 rounded-xl focus:ring-2 focus:ring-green-600 outline-none"
            required
          />
          <input
            type="date"
            name="deadline"
            value={form.deadline}
            onChange={handleChange}
            className="border p-3 rounded-xl focus:ring-2 focus:ring-green-600 outline-none"
            required
          />
          <button
            type="submit"
            className="col-span-1 md:col-span-4 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition"
          >
            Save Goal
          </button>
        </form>
      </section>

      {/* Goals List */}
      <section className="space-y-6">
        {goals.length === 0 ? (
          <p className="text-gray-500">No savings goals yet. Create one!</p>
        ) : (
          goals.map((goal) => {
            const progress = (goal.currentAmount / goal.targetAmount) * 100 || 0;
            const isComplete = goal.currentAmount >= goal.targetAmount;
            return (
              <div key={goal._id} className="bg-white rounded-2xl shadow p-6 space-y-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">{goal.title}</h3>
                  <span className="text-sm text-gray-500">
                    Deadline: {new Date(goal.deadline).toLocaleDateString("en-GB")}
                  </span>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                  <div
                    className={`h-4 rounded-full ${
                      isComplete ? "bg-green-800" : "bg-green-600"
                    }`}
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>₦{goal.currentAmount.toLocaleString()} saved</span>
                  <span>Target: ₦{goal.targetAmount.toLocaleString()}</span>
                </div>

                {isComplete ? (
                  <p className="text-sm text-green-700 font-semibold">Goal Complete! 🎉</p>
                ) : (
                  <form className="flex items-center space-x-2 mt-3">
                    <input
                      type="number"
                      placeholder="Add ₦"
                      value={updateAmounts[goal._id] || ""}
                      onChange={(e) =>
                        setUpdateAmounts({ ...updateAmounts, [goal._id]: e.target.value })
                      }
                      className="border p-2 rounded-lg flex-1 max-w-[120px] focus:ring-2 focus:ring-green-600 outline-none"
                    />
                    <button
                      onClick={(e) => handleUpdate(e, goal._id)}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition whitespace-nowrap"
                    >
                      Add
                    </button>
                    {warnings[goal._id] && (
                      <p className="text-sm text-red-500 ml-2">{warnings[goal._id]}</p>
                    )}
                  </form>
                )}
              </div>
            );
          })
        )}
      </section>
    </div>
  );
};

export default Savings;
