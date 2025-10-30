import React, { useEffect, useState } from "react";

export default function Settings() {
  const [users, setUsers] = useState([]);
  const [selectedUserIndex, setSelectedUserIndex] = useState("");
  const [formData, setFormData] = useState({
    username: "",
    role: "",
    password: "",
    email: "",
  });

  // 🟢 Load all users from localStorage
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);

  // 🟢 When a user is selected, load their data into the form
  const handleSelectChange = (e) => {
    const index = e.target.value;
    setSelectedUserIndex(index);
    if (index !== "") {
      setFormData(users[index]);
    } else {
      setFormData({ username: "", role: "", password: "", email: "" });
    }
  };

  // 🟢 Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🟢 Update user in localStorage
  const handleUpdate = (e) => {
    e.preventDefault();
    if (selectedUserIndex === "") {
      alert("Please select a user to update");
      return;
    }

    const updatedUsers = [...users];
    updatedUsers[selectedUserIndex] = formData;

    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    alert("User updated successfully ✅");
  };

  return (
    <div className="min-h-screen p-8 bg-gray-50 text-gray-900">
      <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md border border-gray-200">
        <h2 className="text-2xl font-semibold mb-6 text-center">Edit User Settings</h2>

        {/* 🟢 User Selector */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2 text-gray-700">
            Select User
          </label>
          <select
            value={selectedUserIndex}
            onChange={handleSelectChange}
            className="border border-gray-300 rounded-md px-3 py-2 w-full bg-white"
          >
            <option value="">-- Choose a user --</option>
            {users.map((user, index) => (
              <option key={index} value={index}>
                {user.username} ({user.role})
              </option>
            ))}
          </select>
        </div>

        {/* 🟢 Edit Form */}
        {selectedUserIndex !== "" && (
          <form onSubmit={handleUpdate} className="flex flex-col gap-3">
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Username"
              className="border border-gray-300 rounded-md px-3 py-2"
            />
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="border border-gray-300 rounded-md px-3 py-2 bg-white"
            >
              <option value="">Select Role</option>
              <option value="Developer">Developer</option>
              <option value="Designer">Designer</option>
              <option value="Marketing">Marketing</option>
              <option value="Game Development">Game Development</option>
            </select>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="border border-gray-300 rounded-md px-3 py-2"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="border border-gray-300 rounded-md px-3 py-2"
            />

            <button
              type="submit"
              className="bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition"
            >
              Update User
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
