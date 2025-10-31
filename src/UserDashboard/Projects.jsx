// export default function Projects() {
//   return <h1>Hello</h1>;
// }
// src/UserDashboard/Projects.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import ProjectDetails from "../UserDashboard/ProjectDetails"; // ✅ import detail page

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null); // 🔹 for detail view

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/get_project_details/")
      .then((response) => setProjects(response.data))
      .catch((error) => console.error("Error fetching project details:", error));
  }, []);

  // If a project is selected, show detail page
  if (selectedProject) {
    return (
      <ProjectDetails
        project={selectedProject}
        onBack={() => setSelectedProject(null)} // 🔙 go back to list
      />
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Projects</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.length > 0 ? (
          projects.map((project, index) => (
            <div
              key={index}
              onClick={() => setSelectedProject(project)} // ✅ show detail on click
              className="bg-white shadow-md rounded-xl p-5 border border-gray-200 hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <h2 className="text-xl font-semibold text-indigo-600 mb-2">
                {project.project_name || "Untitled Project"}
              </h2>
              <p className="text-gray-700 mb-2">
                <span className="font-medium">Team:</span>{" "}
                {project.team || "Not assigned"}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Status:</span>{" "}
                {project.status || "N/A"}
              </p>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">
            No projects found.
          </p>
        )}
      </div>
    </div>
  );
};

export default Projects;
