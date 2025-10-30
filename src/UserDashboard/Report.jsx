import React, { useState, useEffect } from "react";
import axios from "axios";

const Report = () => {
  const [reports, setReports] = useState([]);
  const [formData, setFormData] = useState({
    date: "",
    taskTitle: "",
    description: "",
    status: "In Progress",
  });
  const [editingIndex, setEditingIndex] = useState(null);

  const API_URL = "http://127.0.0.1:8000/api/reports/"; // ✅ Django backend endpoint

  // Load reports on page load
  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await axios.get(API_URL);
      setReports(response.data);
    } catch (error) {
      console.error("Error fetching reports:", error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingIndex !== null) {
        // Update existing report
        const reportToUpdate = reports[editingIndex];
        const response = await axios.put(`${API_URL}${reportToUpdate.id}/`, formData);
        const updatedReports = [...reports];
        updatedReports[editingIndex] = response.data;
        setReports(updatedReports);
        setEditingIndex(null);
      } else {
        // Add new report
        const response = await axios.post(API_URL, formData);
        setReports([...reports, response.data]);
      }

      // Reset form
      setFormData({ date: "", taskTitle: "", description: "", status: "In Progress" });
    } catch (error) {
      console.error("Error saving report:", error);
    }
  };

  const handleEdit = (index) => {
    setFormData(reports[index]);
    setEditingIndex(index);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}${id}/`);
      setReports(reports.filter((r) => r.id !== id));
    } catch (error) {
      console.error("Error deleting report:", error);
    }
  };

  return (
    <div className="bg-gray-900 text-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-green-400 mb-6">Admin Work Report</h2>

      {/* Form Section */}
      <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="p-2 rounded bg-gray-800 border border-gray-700"
          required
        />
        <input
          type="text"
          name="taskTitle"
          placeholder="Task Title"
          value={formData.taskTitle}
          onChange={handleChange}
          className="p-2 rounded bg-gray-800 border border-gray-700"
          required
        />
        <textarea
          name="description"
          placeholder="Task Description"
          value={formData.description}
          onChange={handleChange}
          className="p-2 rounded bg-gray-800 border border-gray-700 md:col-span-2"
          required
        ></textarea>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="p-2 rounded bg-gray-800 border border-gray-700"
        >
          <option>In Progress</option>
          <option>Completed</option>
          <option>Pending</option>
        </select>
        <button
          type="submit"
          className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded"
        >
          {editingIndex !== null ? "Update Report" : "Add Report"}
        </button>
      </form>

      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-700 text-left">
          <thead>
            <tr className="bg-gray-800 text-green-300">
              <th className="border border-gray-700 p-2">Date</th>
              <th className="border border-gray-700 p-2">Task Title</th>
              <th className="border border-gray-700 p-2">Description</th>
              <th className="border border-gray-700 p-2">Status</th>
              <th className="border border-gray-700 p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report, index) => (
              <tr key={report.id} className="hover:bg-gray-800 transition-all">
                <td className="border border-gray-700 p-2">{report.date}</td>
                <td className="border border-gray-700 p-2">{report.taskTitle}</td>
                <td className="border border-gray-700 p-2">{report.description}</td>
                <td className="border border-gray-700 p-2">{report.status}</td>
                <td className="border border-gray-700 p-2 flex gap-2">
                  <button
                    onClick={() => handleEdit(index)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(report.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {reports.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center p-4 text-gray-400">
                  No reports found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Report;
