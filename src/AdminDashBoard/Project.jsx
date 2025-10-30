import React, { useState, useEffect } from "react";
import axios from "axios";

const ProjectForm = () => {
  const [showForm, setShowForm] = useState(false);
  const [teams, setTeams] = useState([]); 
  const [projects, setProjects] = useState([]); // ✅ Store existing projects
  const [formData, setFormData] = useState({
    project_name: "",
    description: "",
    team: "",
    status: "",
    start_date: "",
    end_date: "",
    members: [],
  });

  // ✅ Fetch existing teams
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/get_team_details/")
      .then((response) => {
        console.log("Fetched Teams:", response.data);
        const teamList = Array.isArray(response.data)
          ? response.data
          : response.data.teams || [];
        setTeams(teamList);
      })
      .catch((error) => {
        console.error("Error fetching teams:", error);
      });
  }, []);

  // ✅ Fetch existing projects
  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = () => {
    axios
      .get("http://127.0.0.1:8000/api/get_project_details/") // <-- make sure this endpoint exists
      .then((res) => {
        console.log("Fetched Projects:", res.data);
        setProjects(res.data);
      })
      .catch((err) => {
        console.error("Error fetching projects:", err);
      });
  };

  // Toggle form visibility
  const handleToggleForm = () => {
    setShowForm(!showForm);
  };

  // Handle form input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Handle members (comma-separated usernames)
  const handleMembersChange = (e) => {
    const membersArray = e.target.value
      .split(",")
      .map((m) => m.trim())
      .filter((m) => m);
    setFormData((prev) => ({ ...prev, members: membersArray }));
  };

  // Submit project
  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("http://127.0.0.1:8000/api/create_project/", formData)
      .then((res) => {
        alert("✅ Project created successfully!");
        console.log("Project response:", res.data);
        setFormData({
          project_name: "",
          description: "",
          team: "",
          status: "",
          start_date: "",
          end_date: "",
          members: [],
        });
        setShowForm(false);
        fetchProjects(); // ✅ Refresh project list after creation
      })
      .catch((err) => {
        console.error("❌ Error submitting project:", err.response?.data || err);
        alert("Failed to submit project");
      });
  };

  return (
    <div className="p-6">
      {/* Toggle Button */}
      <button
        onClick={handleToggleForm}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
      >
        {showForm ? "Hide Form" : "Add Project"}
      </button>

      {/* Project Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mt-4 p-4 border rounded shadow-md bg-white max-w-md"
        >
          {/* Project Name */}
          <div className="mb-4">
            <label className="block mb-1 font-semibold">Project Name:</label>
            <input
              type="text"
              name="project_name"
              value={formData.project_name}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>

          {/* Description */}
          <div className="mb-4">
            <label className="block mb-1 font-semibold">Description:</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              rows="4"
            ></textarea>
          </div>

          {/* Select Team */}
          <div className="mb-4">
            <label className="block mb-1 font-semibold">Select Team:</label>
            <select
              name="team"
              value={formData.team}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              required
            >
              <option value="">-- Select a Team --</option>
              {teams.length > 0 ? (
                teams.map((team) => (
                  <option key={team.id} value={team.name || team.team_name}>
                    {team.team_name || team.name || `Team #${team.id}`}
                  </option>
                ))
              ) : (
                <option disabled>No teams available</option>
              )}
            </select>
          </div>

          {/* Members */}
          <div className="mb-4">
            <label className="block mb-1 font-semibold">
              Members (comma separated usernames):
            </label>
            <input
              type="text"
              name="members"
              onChange={handleMembersChange}
              className="w-full border px-3 py-2 rounded"
              placeholder="e.g., john, alice, mark"
            />
          </div>

          {/* Status */}
          <div className="mb-4">
            <label className="block mb-1 font-semibold">Status:</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              required
            >
              <option value="">-- Select Status --</option>
              <option value="Not Started">Not Started</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {/* Start Date */}
          <div className="mb-4">
            <label className="block mb-1 font-semibold">Start Date:</label>
            <input
              type="date"
              name="start_date"
              value={formData.start_date}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>

          {/* End Date */}
          <div className="mb-4">
            <label className="block mb-1 font-semibold">End Date:</label>
            <input
              type="date"
              name="end_date"
              value={formData.end_date}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
          >
            Submit
          </button>
        </form>
      )}

      {/* ✅ Show Existing Projects Below */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          📁 Existing Projects
        </h2>

        {projects.length === 0 ? (
          <p className="text-gray-500 italic">No projects created yet.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="p-4 border rounded-lg shadow-md bg-white hover:shadow-lg transition"
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  {proj.project_name}
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  <strong>Team:</strong> {proj.team}
                </p>
                <p className="text-sm text-gray-600 mb-2">
                  <strong>Status:</strong> {proj.status}
                </p>
                <p className="text-sm text-gray-600 mb-2">
                  <strong>Duration:</strong> {proj.start_date} → {proj.end_date}
                </p>
                <p className="text-sm text-gray-700 mb-2">
                  {proj.description || "No description"}
                </p>
                {proj.members && proj.members.length > 0 && (
                  <ul className="text-gray-600 text-sm list-disc ml-5">
                    {proj.members.map((mem, idx) => (
                      <li key={idx}>{mem}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ✅ Show Existing Teams Below */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          👥 Existing Teams
        </h2>

        {teams.length === 0 ? (
          <p className="text-gray-500 italic">No teams available yet.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {teams.map((team) => (
              <div
                key={team.id}
                className="p-4 border rounded-lg shadow-md bg-white hover:shadow-lg transition"
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {team.team_name || team.name}
                </h3>
                {team.members && team.members.length > 0 ? (
                  <ul className="text-gray-600 list-disc ml-5">
                    {team.members.map((member, index) => (
                      <li key={index}>{member}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-500 text-sm">No members listed</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectForm;
