// src/UserDashboard/ProjectDetail.jsx
import React from "react";

const ProjectDetail = ({ project, onBack }) => {
  return (
    <div className="p-6">
      <button
        onClick={onBack}
        className="mb-6 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
      >
        ← Back to Projects
      </button>

      <div className="bg-white shadow-md rounded-xl p-8 border border-gray-200 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-indigo-700 mb-4">
          {project.project_name || "Untitled Project"}
        </h1>

        <p className="text-gray-700 mb-4">
          <span className="font-medium">Description:</span>{" "}
          {project.description || "No description provided"}
        </p>
        <p className="text-gray-700 mb-2">
          <span className="font-medium">Team:</span> {project.team || "Not assigned"}
        </p>
        <p className="text-gray-700 mb-2">
          <span className="font-medium">Status:</span> {project.status || "N/A"}
        </p>
        <p className="text-gray-700 mb-2">
          <span className="font-medium">Start Date:</span> {project.start_date || "Not set"}
        </p>
        <p className="text-gray-700 mb-2">
          <span className="font-medium">End Date:</span> {project.end_date || "Not set"}
        </p>
        <p className="text-gray-700 mb-2">
          <span className="font-medium">Members:</span>{" "}
          {project.members && project.members.length > 0
            ? project.members.join(", ")
            : "No members assigned"}
        </p>
      </div>
    </div>
  );
};

export default ProjectDetail;
