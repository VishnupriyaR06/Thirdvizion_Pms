import React, { useState, useEffect } from "react";
import axios from "axios";

const UserManagement = () => {
  const [showForm, setShowForm] = useState(false);
  const [users, setUsers] = useState([]);
  const [expandedUser, setExpandedUser] = useState(null); // for dropdown toggle
  const [editingUser, setEditingUser] = useState(null); // for update form

  const [userName, setUserName] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [userImage, setUserImage] = useState(null);

  // Fetch users
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/user_details/")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  // Add new user
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userName || !role || !password || !email) {
      alert("Please fill all fields");
      return;
    }

    const newUser = {
      username: userName,
      role_type: role,
      password,
      email,
    };

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/register/", newUser);
      setUsers([...users, res.data]);
      setUserName("");
      setRole("");
      setPassword("");
      setEmail("");
      setShowForm(false);
    } catch (err) {
      console.error("Error adding user:", err);
      alert("Failed to add user");
    }
  };

  // Delete user
  const handleDeleteUser = async (index) => {
    const user = users[index];
    if (window.confirm(`Delete user "${user.username}"?`)) {
      try {
        await axios.delete(`http://127.0.0.1:8000/api/user_details/${user.id}/`);
        setUsers(users.filter((_, i) => i !== index));
      } catch (err) {
        console.error("Error deleting user:", err);
        alert("Failed to delete user");
      }
    }
  };

  // Toggle dropdown view
  const toggleUserDetails = (index) => {
    setExpandedUser(expandedUser === index ? null : index);
  };

  // Prepare edit form
  const handleEditUser = (user) => {
    setEditingUser(user);
    setUserName(user.username);
    setRole(user.role_type);
    setPassword(user.password || "");
    setEmail(user.email);
    setPhoneNumber(user.Phone_number || "");
  };

  // Update user
  const handleUpdateUser = async (e) => {
    e.preventDefault();
    if (!editingUser) return;

    const formData = new FormData();
    formData.append("username", userName);
    formData.append("email", email);
    formData.append("Phone_number", phoneNumber);
    formData.append("password", password);
    formData.append("role_type", role);
    if (userImage) formData.append("user_image", userImage);

    try {
      const res = await axios.put(
        `http://127.0.0.1:8000/api/user_profile/${editingUser.email}/`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setUsers(users.map((u) => (u.email === editingUser.email ? res.data : u)));
      setEditingUser(null);
      alert("User updated successfully!");
    } catch (err) {
      console.error("Error updating user:", err);
      alert("Failed to update user");
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50 text-gray-900 relative">
      {/* Toggle Add User Form */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="fixed top-4 right-4 border border-gray-400 px-4 py-2 rounded-md bg-white hover:bg-gray-100 shadow-sm transition"
      >
        {showForm ? "Close Form" : "Add User"}
      </button>

      {/* Create User Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="border border-gray-300 p-6 rounded-lg max-w-md mx-auto mt-20 bg-white shadow-md"
        >
          <h2 className="text-xl font-semibold mb-4 text-center">Add New User</h2>
          <div className="flex flex-col gap-3">
            <input
              type="text"
              name="username"
              placeholder="User Name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2"
            />

            <select
              name="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 bg-white"
            >
              <option value="">Select Role</option>
              <option value="employee">Employee</option>
              <option value="manager">Manager</option>
              <option value="admin">Admin</option>
            </select>

            <input
              type="password"
              name="password"
              placeholder="User Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2"
            />

            <input
              type="email"
              name="email"
              placeholder="User Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2"
            />

            <button
              type="submit"
              className="bg-indigo-600 text-white rounded-md px-4 py-2 hover:bg-indigo-700 transition"
            >
              Create User
            </button>
          </div>
        </form>
      )}

      {/* User List */}
      <div className="max-w-4xl mx-auto mt-10">
        <h2 className="text-2xl font-semibold mb-5 text-gray-800">👥 User List</h2>

        {users.length === 0 ? (
          <p className="text-gray-500 text-center italic">No users added yet.</p>
        ) : (
          <div className="grid gap-4">
            {users.map((user, index) => (
              <div
                key={user.id || index}
                className="border border-gray-300 p-4 rounded-xl bg-white shadow-sm hover:shadow-md transition"
              >
                <div
                  className="flex justify-between items-center cursor-pointer"
                  onClick={() => toggleUserDetails(index)}
                >
                  <div>
                    <p className="font-semibold text-lg text-gray-800">{user.username}</p>
                    <p className="text-sm text-gray-500">{user.role_type}</p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteUser(index);
                    }}
                    className="text-red-500 border border-red-400 px-3 py-1 rounded-md hover:bg-red-50 transition"
                  >
                    Delete
                  </button>
                </div>

                {/* Dropdown details */}
                {expandedUser === index && (
                  <div className="mt-4 border-t pt-4 text-sm text-gray-600 space-y-2">
                    <p>📞 Phone: {user.Phone_number || "N/A"}</p>
                    <p>👤 Role: {user.role_type}</p>
                    {user.user_image && (
                      <img
                        src={user.user_image}
                        alt="User"
                        className="w-24 h-24 object-cover rounded-full border mt-2"
                      />
                    )}

                    <button
                      onClick={() => handleEditUser(user)}
                      className="mt-3 text-indigo-600 border border-indigo-400 px-3 py-1 rounded-md hover:bg-indigo-50 transition"
                    >
                      Edit User
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Update User Modal */}
      {editingUser && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
            <h2 className="text-lg font-semibold mb-4 text-center">
              ✏️ Edit User - {editingUser.username}
            </h2>

            <form onSubmit={handleUpdateUser} className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Username"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2"
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2"
              />
              <input
                type="text"
                placeholder="Phone Number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2"
              />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 bg-white"
              >
                <option value="employee">Employee</option>
                <option value="manager">Manager</option>
                <option value="admin">Admin</option>
              </select>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2"
              />
              <input
                type="file"
                onChange={(e) => setUserImage(e.target.files[0])}
                className="border border-gray-300 rounded-md px-3 py-2"
              />

              <div className="flex justify-between mt-3">
                <button
                  type="submit"
                  className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                >
                  Update
                </button>
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="border border-gray-400 px-4 py-2 rounded-md hover:bg-gray-100"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
