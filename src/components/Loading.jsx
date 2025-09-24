// src/components/Loading.jsx
import React from "react";

const Loading = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/30 z-50">
      <div className="bg-white rounded-2xl shadow-lg p-10 flex flex-col items-center space-y-6">
        {/* Spinner */}
        <div className="w-14 h-14 border-4 border-green-600 border-t-transparent border-solid rounded-full animate-spin"></div>
        {/* Message */}
        <p className="text-gray-700 text-lg font-semibold">Please wait…</p>
      </div>
    </div>
  );
};

export default Loading;
