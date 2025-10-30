import React, { useState } from "react";

const TaskProgress = ({ task = {} }) => {
  // Safely handle undefined task
  const [progress, setProgress] = useState(task.progress || 0);
  const [update, setUpdate] = useState(task.update || "");

  const handleProgressChange = (e) => {
    setProgress(Number(e.target.value));
  };

  const handleUpdateSubmit = (e) => {
    e.preventDefault();
    console.log("Task update:", { id: task.id, progress, update });
    alert("Work update saved!");
  };

  // Prevent rendering if task.title is missing
  if (!task || !task.title) {
    return (
      <div className="p-4 bg-red-100 text-red-700 rounded-lg">
        ⚠️ Task data not available
      </div>
    );
  }

  return (
    <div className="bg-white shadow-md rounded-xl p-5 mb-5 w-full max-w-xl">
      <h2 className="text-lg font-semibold text-gray-800 mb-2">
        {task.title}
      </h2>

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-green-500 h-3 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-600 mt-1">{progress}% completed</p>
      </div>

      {/* Update Form */}
      <form onSubmit={handleUpdateSubmit} className="space-y-3">
        <textarea
          className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="Add your work update..."
          value={update}
          onChange={(e) => setUpdate(e.target.value)}
        />

        <div className="flex items-center justify-between">
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleProgressChange}
            className="w-3/4 accent-green-500"
          />
          <span className="text-sm font-medium text-gray-700">{progress}%</span>
        </div>

        <button
          type="submit"
          className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-all"
        >
          Save Update
        </button>
      </form>

      {update && (
        <div className="mt-4 border-t pt-2 text-sm text-gray-700">
          <strong>Latest update:</strong> {update}
        </div>
      )}
    </div>
  );
};

export default TaskProgress;
