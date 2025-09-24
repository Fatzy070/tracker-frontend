import axios from "axios";
import React, { useState, useEffect } from "react";

const User = () => {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("https://fintech-backend-sa0f.onrender.com/api/users", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            "x-refresh-token": localStorage.getItem("refreshToken"),
          },
        });

        console.log("Response:", res.data);
        setUsers(res.data?.users || []);
        setMessage(res.data?.message || "");
      } catch (error) {
        console.error("Cannot fetch users", error);
        setMessage("Server error while fetching users");
      }
    };

    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`https://fintech-backend-sa0f.onrender.com/api/users/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          "x-refresh-token": localStorage.getItem("refreshToken"),
        },
      });

      setMessage(res.data.message);
      setUsers(users.filter((user) => user._id !== id));
    } catch (error) {
      console.error("Error deleting user", error);
      setMessage("Server error while deleting user");
    }
  };
  const handleBlock = async (id) => {
  try {
    const res = await axios.patch(`https://fintech-backend-sa0f.onrender.com/api/user/${id}/block`, {}, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        "x-refresh-token": localStorage.getItem("refreshToken"),
      },
    });
    setMessage(res.data.message);
    setUsers((prev) =>
      prev.map((u) => (u._id === id ? { ...u, isBlocked: true } : u))
    );
  } catch (error) {
    console.error("Error blocking user", error);
    setMessage("Server error while blocking user");
  }
};

const handleUnblock = async (id) => {
  try {
    const res = await axios.patch(`https://fintech-backend-sa0f.onrender.com/api/user/${id}/unblock`, {}, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        "x-refresh-token": localStorage.getItem("refreshToken"),
      },
    });
    setMessage(res.data.message);
    setUsers((prev) =>
      prev.map((u) => (u._id === id ? { ...u, isBlocked: false } : u))
    );
  } catch (error) {
    console.error("Error unblocking user", error);
    setMessage("Server error while unblocking user");
  }
};


  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">All Users (Admin only)</h2>
      {message && (
        <p className="mb-4 text-sm text-gray-600 bg-gray-100 p-2 rounded">
          {message}
        </p>
      )}

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-lg shadow-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 border-b text-left text-sm font-medium text-gray-700">
                Name
              </th>
              <th className="px-6 py-3 border-b text-left text-sm font-medium text-gray-700">
                Email
              </th>
              <th className="px-6 py-3 border-b text-left text-sm font-medium text-gray-700">
                Role
              </th>
              <th className="px-6 py-3 border-b text-left text-sm font-medium text-gray-700">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  className="px-6 py-4 text-center text-gray-500"
                >
                  No users found
                </td>
              </tr>
            ) : (
              users.map((item) => (
                <tr
                  key={item._id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 border-b">{item.name}</td>
                  <td className="px-6 py-4 border-b">{item.email}</td>
                  <td className="px-6 py-4 border-b">{item.role}</td>

                  <td className="px-6 py-4 border-b">
  {item.isBlocked ? (
    <button
      onClick={() => handleUnblock(item._id)}
      className="bg-green-500 hover:bg-green-600 text-white text-sm px-3 py-1 rounded shadow mr-2"
    >
      Unblock
    </button>
  ) : (
    <button
      onClick={() => handleBlock(item._id)}
      className="bg-yellow-500 hover:bg-yellow-600 text-white text-sm px-3 py-1 rounded shadow mr-2"
    >
      Block
    </button>
  )}
  <button
    onClick={() => handleDelete(item._id)}
    className="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded shadow"
  >
    Delete
  </button>
</td>

                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default User;
