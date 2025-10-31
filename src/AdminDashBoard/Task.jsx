// import React, { useState } from "react";
// import axios from "axios";
// import { useParams, useNavigate } from "react-router-dom";

// const CreateTask = () => {
//   const { username } = useParams(); // Get username from URL
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     project: "",
//     task_name: "",
//     task_inform: "",
//     start_date: "",
//     deadline: "",
//     priority: "",
//     status: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const payload = {
//       ...formData,
//       task_members: [username], // attach the selected user
//     };

//     try {
//       const res = await axios.post("http://127.0.0.1:8000/api/Task_create/", payload);
//       alert("✅ Task created successfully!");
//       navigate("/"); // Go back to user list or dashboard
//     } catch (err) {
//       console.error(err);
//       alert("❌ Failed to create task!");
//     }
//   };

//   return (
//     <div className="p-8 bg-gray-100 min-h-screen">
//       <h2 className="text-2xl font-bold mb-4 text-gray-700">
//         Create Task for: <span className="text-blue-600">{username}</span>
//       </h2>

//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-6 rounded-lg shadow-lg max-w-lg"
//       >
//         <div className="mb-3">
//           <label className="block text-gray-600">Project Name</label>
//           <input
//             type="text"
//             name="project"
//             value={formData.project}
//             onChange={handleChange}
//             className="border p-2 w-full rounded"
//             required
//           />
//         </div>

//         <div className="mb-3">
//           <label className="block text-gray-600">Task Name</label>
//           <input
//             type="text"
//             name="task_name"
//             value={formData.task_name}
//             onChange={handleChange}
//             className="border p-2 w-full rounded"
//             required
//           />
//         </div>

//         <div className="mb-3">
//           <label className="block text-gray-600">Task Info</label>
//           <textarea
//             name="task_inform"
//             value={formData.task_inform}
//             onChange={handleChange}
//             className="border p-2 w-full rounded"
//           />
//         </div>

//         <div className="grid grid-cols-2 gap-3">
//           <div>
//             <label className="block text-gray-600">Start Date</label>
//             <input
//               type="date"
//               name="start_date"
//               value={formData.start_date}
//               onChange={handleChange}
//               className="border p-2 w-full rounded"
//             />
//           </div>

//           <div>
//             <label className="block text-gray-600">Deadline</label>
//             <input
//               type="date"
//               name="deadline"
//               value={formData.deadline}
//               onChange={handleChange}
//               className="border p-2 w-full rounded"
//             />
//           </div>
//         </div>

//         <div className="mt-3">
//           <label className="block text-gray-600">Priority</label>
//           <select
//             name="priority"
//             value={formData.priority}
//             onChange={handleChange}
//             className="border p-2 w-full rounded"
//           >
//             <option value="">Select</option>
//             <option value="Low">Low</option>
//             <option value="Medium">Medium</option>
//             <option value="High">High</option>
//           </select>
//         </div>

//         <div className="mt-3">
//           <label className="block text-gray-600">Status</label>
//           <select
//             name="status"
//             value={formData.status}
//             onChange={handleChange}
//             className="border p-2 w-full rounded"
//           >
//             <option value="">Select</option>
//             <option value="Pending">Pending</option>
//             <option value="In Progress">In Progress</option>
//             <option value="Completed">Completed</option>
//           </select>
//         </div>

//         <button
//           type="submit"
//           className="mt-5 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//         >
//           Create Task
//         </button>
//       </form>
//     </div>
//   );
// };

// export default CreateTask;
// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const TaskCreate = () => {
//   const [projects, setProjects] = useState([]);
//   const [users, setUsers] = useState([]);
//   const [formData, setFormData] = useState({
//     project: "",
//     task_name: "",
//     task_inform: "",
//     task_members: [],
//     start_date: "",
//     deadline: "",
//     priority: "",
//     status: "",
//   });
//   const [message, setMessage] = useState("");
//   const [loading, setLoading] = useState(false);

//   // 🟢 Fetch project list
//   useEffect(() => {
//     axios
//       .get("http://127.0.0.1:8000/api/get_project_details/")
//       .then((res) => setProjects(res.data))
//       .catch((err) => console.error("Error fetching projects:", err));
//   }, []);

//   // 🟢 Fetch user list
//   useEffect(() => {
//     axios
//       .get("http://127.0.0.1:8000/api/user_details/")
//       .then((res) => setUsers(res.data))
//       .catch((err) => console.error("Error fetching users:", err));
//   }, []);

//   // 🟢 Handle text input change
//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   // 🟢 Handle multiple members
//   const handleMemberChange = (e) => {
//     const selected = Array.from(
//       e.target.selectedOptions,
//       (option) => option.value
//     );
//     setFormData({ ...formData, task_members: selected });
//   };

//   // 🟢 Handle form submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setMessage("");

//     try {
//       const res = await axios.post(
//         "http://127.0.0.1:8000/api/Task_create/",
//         formData
//       );
//       setMessage(res.data.msg);
//       setFormData({
//         project: "",
//         task_name: "",
//         task_inform: "",
//         task_members: [],
//         start_date: "",
//         deadline: "",
//         priority: "",
//         status: "",
//       });
//     } catch (err) {
//       if (err.response?.data?.msg) setMessage(err.response.data.msg);
//       else setMessage("Error creating task");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg border">
//       <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">
//         Create New Task
//       </h2>

//       {message && (
//         <p
//           className={`text-center mb-4 font-semibold ${
//             message.includes("success")
//               ? "text-green-600"
//               : "text-red-600"
//           }`}
//         >
//           {message}
//         </p>
//       )}

//       <form onSubmit={handleSubmit} className="space-y-5">
//         {/* Project dropdown */}
//         <div>
//           <label className="block font-medium mb-1">Select Project</label>
//           <select
//             name="project"
//             value={formData.project}
//             onChange={handleChange}
//             className="w-full border rounded-lg px-3 py-2"
//             required
//           >
//             <option value="">-- Choose Project --</option>
//             {projects.map((proj, i) => (
//               <option key={i} value={proj.project_name}>
//                 {proj.project_name}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Task name */}
//         <div>
//           <label className="block font-medium mb-1">Task Name</label>
//           <input
//             type="text"
//             name="task_name"
//             value={formData.task_name}
//             onChange={handleChange}
//             className="w-full border rounded-lg px-3 py-2"
//             placeholder="Enter task name"
//             required
//           />
//         </div>

//         {/* Task information */}
//         <div>
//           <label className="block font-medium mb-1">Task Information</label>
//           <textarea
//             name="task_inform"
//             value={formData.task_inform}
//             onChange={handleChange}
//             className="w-full border rounded-lg px-3 py-2"
//             placeholder="Describe the task"
//             rows="3"
//             required
//           ></textarea>
//         </div>

//         {/* Assign members */}
//         <div>
//           <label className="block font-medium mb-1">Assign Members</label>
//           <select
//             multiple
//             name="task_members"
//             value={formData.task_members}
//             onChange={handleMemberChange}
//             className="w-full border rounded-lg px-3 py-2 h-32"
//             required
//           >
//             {users.map((user, i) => (
//               <option key={i} value={user.username}>
//                 {user.username}
//               </option>
//             ))}
//           </select>
//           <small className="text-gray-500">
//             Hold <b>Ctrl</b> (Windows) or <b>Cmd</b> (Mac) to select multiple.
//           </small>
//         </div>

//         {/* Dates */}
//         <div className="grid grid-cols-2 gap-4">
//           <div>
//             <label className="block font-medium mb-1">Start Date</label>
//             <input
//               type="date"
//               name="start_date"
//               value={formData.start_date}
//               onChange={handleChange}
//               className="w-full border rounded-lg px-3 py-2"
//               required
//             />
//           </div>

//           <div>
//             <label className="block font-medium mb-1">Deadline</label>
//             <input
//               type="date"
//               name="deadline"
//               value={formData.deadline}
//               onChange={handleChange}
//               className="w-full border rounded-lg px-3 py-2"
//               required
//             />
//           </div>
//         </div>

//         {/* Priority */}
//         <div>
//           <label className="block font-medium mb-1">Priority</label>
//           <select
//             name="priority"
//             value={formData.priority}
//             onChange={handleChange}
//             className="w-full border rounded-lg px-3 py-2"
//             required
//           >
//             <option value="">-- Select Priority --</option>
//             <option value="High">High</option>
//             <option value="Medium">Medium</option>
//             <option value="Low">Low</option>
//           </select>
//         </div>

//         {/* Status */}
//         <div>
//           <label className="block font-medium mb-1">Status</label>
//           <select
//             name="status"
//             value={formData.status}
//             onChange={handleChange}
//             className="w-full border rounded-lg px-3 py-2"
//             required
//           >
//             <option value="">-- Select Status --</option>
//             <option value="Pending">Pending</option>
//             <option value="Ongoing">Ongoing</option>
//             <option value="Completed">Completed</option>
//           </select>
//         </div>

//         {/* Submit button */}
//         <div className="text-center">
//           <button
//             type="submit"
//             disabled={loading}
//             className={`bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition ${
//               loading ? "opacity-70 cursor-not-allowed" : ""
//             }`}
//           >
//             {loading ? "Creating..." : "Create Task"}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default TaskCreate;
// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const TaskCreate = () => {
//   const [showForm, setShowForm] = useState(false);
//   const [projects, setProjects] = useState([]);
//   const [users, setUsers] = useState([]);
//   const [tasks, setTasks] = useState([]);

//   const [formData, setFormData] = useState({
//     project: "",
//     task_name: "",
//     task_inform: "",
//     task_members: [],
//     start_date: "",
//     deadline: "",
//     priority: "",
//     status: "",
//   });

//   // ✅ Fetch projects and users
//   useEffect(() => {
//     axios.get("http://127.0.0.1:8000/api/get_project_details/")
//       .then((res) => setProjects(res.data))
//       .catch((err) => console.log(err));

//     axios.get("http://127.0.0.1:8000/api/user_details/")
//       .then((res) => setUsers(res.data))
//       .catch((err) => console.log(err));
//   }, []);

//   // ✅ Handle Input Change
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // ✅ Handle Multi-select Members
//   const handleMembersChange = (e) => {
//     const selected = Array.from(e.target.selectedOptions, (opt) => opt.value);
//     setFormData((prev) => ({
//       ...prev,
//       task_members: selected,
//     }));
//   };

//   // ✅ Submit Task
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://127.0.0.1:8000/api/Task_create/", formData);
//       alert("✅ Task created successfully!");
//       setTasks((prev) => [...prev, res.data]); // add new task card
//       setShowForm(false); // hide form after submit
//       setFormData({
//         project: "",
//         task_name: "",
//         task_inform: "",
//         task_members: [],
//         start_date: "",
//         deadline: "",
//         priority: "",
//         status: "",
//       });
//     } catch (error) {
//       alert("❌ Failed to create task. Check console.");
//       console.error(error);
//     }
//   };

//   return (
//     <div className="p-6">
//       {/* Create Task Button */}
//       {!showForm && (
//         <button
//           onClick={() => setShowForm(true)}
//           className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
//         >
//           + Create Task
//         </button>
//       )}

//       {/* Task Form */}
//       {showForm && (
//         <div className="bg-white shadow-lg rounded-lg p-6 mt-6">
//           <h2 className="text-xl font-semibold mb-4">Create New Task</h2>
//           <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
//             <select
//               name="project"
//               value={formData.project}
//               onChange={handleChange}
//               className="border p-2 rounded"
//               required
//             >
//               <option value="">Select Project</option>
//               {projects.map((p, index) => (
//                 <option key={index} value={p.project_name}>
//                   {p.project_name}
//                 </option>
//               ))}
//             </select>

//             <input
//               type="text"
//               name="task_name"
//               value={formData.task_name}
//               onChange={handleChange}
//               placeholder="Task Name"
//               className="border p-2 rounded"
//               required
//             />

//             <textarea
//               name="task_inform"
//               value={formData.task_inform}
//               onChange={handleChange}
//               placeholder="Task Description"
//               className="border p-2 rounded col-span-2"
//               required
//             />

//             <select
//               multiple
//               onChange={handleMembersChange}
//               className="border p-2 rounded col-span-2 h-24"
//             >
//               {users.map((u, index) => (
//                 <option key={index} value={u.username}>
//                   {u.username}
//                 </option>
//               ))}
//             </select>

//             <input
//               type="date"
//               name="start_date"
//               value={formData.start_date}
//               onChange={handleChange}
//               className="border p-2 rounded"
//               required
//             />
//             <input
//               type="date"
//               name="deadline"
//               value={formData.deadline}
//               onChange={handleChange}
//               className="border p-2 rounded"
//               required
//             />

//             <select
//               name="priority"
//               value={formData.priority}
//               onChange={handleChange}
//               className="border p-2 rounded"
//               required
//             >
//               <option value="">Select Priority</option>
//               <option value="Low">Low</option>
//               <option value="Medium">Medium</option>
//               <option value="High">High</option>
//             </select>

//             <select
//               name="status"
//               value={formData.status}
//               onChange={handleChange}
//               className="border p-2 rounded"
//               required
//             >
//               <option value="">Select Status</option>
//               <option value="Pending">Pending</option>
//               <option value="In Progress">In Progress</option>
//               <option value="Completed">Completed</option>
//             </select>

//             <div className="col-span-2 flex justify-end gap-4 mt-4">
//               <button
//                 type="button"
//                 onClick={() => setShowForm(false)}
//                 className="bg-gray-400 text-white px-4 py-2 rounded"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//               >
//                 Create Task
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Task Cards */}
//       {!showForm && tasks.length > 0 && (
//         <div className="mt-8 grid grid-cols-3 gap-6">
//           {tasks.map((task, index) => (
//             <div key={index} className="bg-white p-4 shadow rounded-lg border border-gray-200">
//               <h3 className="text-lg font-semibold text-blue-600">{task.Task_name}</h3>
//               <p className="text-gray-700 mt-1">{task.Task_inform}</p>
//               <p className="text-sm mt-2"><strong>Project:</strong> {task.project_name}</p>
//               <p className="text-sm"><strong>Members:</strong> {task.Task_member.join(", ")}</p>
//               <p className="text-sm"><strong>Priority:</strong> {task.priority}</p>
//               <p className="text-sm"><strong>Status:</strong> {task.status}</p>
//               <p className="text-xs text-gray-500 mt-2">
//                 {task.Start_date} → {task.deadline}
//               </p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default TaskCreate;
import React, { useState, useEffect } from "react";
import axios from "axios";

const TaskCreate = () => {
  const [showForm, setShowForm] = useState(false);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);

  const [formData, setFormData] = useState({
    project: "",
    task_name: "",
    task_inform: "",
    task_members: [],
    start_date: "",
    deadline: "",
    priority: "",
    status: "",
  });

  // ✅ Fetch projects, users, and tasks on mount
  useEffect(() => {
    // Fetch Projects
    axios
      .get("http://127.0.0.1:8000/api/get_project_details/")
      .then((res) => setProjects(res.data))
      .catch((err) => console.log(err));

    // Fetch Users
    axios
      .get("http://127.0.0.1:8000/api/user_details/")
      .then((res) => setUsers(res.data))
      .catch((err) => console.log(err));

    // ✅ Fetch existing Tasks from your backend
    axios
      .get("http://127.0.0.1:8000/api/get_Task_details/")
      .then((res) => setTasks(res.data))
      .catch((err) => console.log("Error fetching tasks:", err));
  }, []);

  // ✅ Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ✅ Handle Multi-select Members
  const handleMembersChange = (e) => {
    const selected = Array.from(e.target.selectedOptions, (opt) => opt.value);
    setFormData((prev) => ({
      ...prev,
      task_members: selected,
    }));
  };

  // ✅ Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/Task_create/",
        formData
      );
      alert("✅ Task created successfully!");
      setTasks((prev) => [...prev, res.data]); // add new task card instantly
      setShowForm(false); // hide form
      setFormData({
        project: "",
        task_name: "",
        task_inform: "",
        task_members: [],
        start_date: "",
        deadline: "",
        priority: "",
        status: "",
      });
    } catch (error) {
      alert("❌ Failed to create task. Check console.");
      console.error(error);
    }
  };

  return (
    <div className="p-6">
      {/* Create Task Button */}
      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          + Create Task
        </button>
      )}

      {/* Task Form */}
      {showForm && (
        <div className="bg-white shadow-lg rounded-lg p-6 mt-6">
          <h2 className="text-xl font-semibold mb-4">Create New Task</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            {/* Project Dropdown */}
            <select
              name="project"
              value={formData.project}
              onChange={handleChange}
              className="border p-2 rounded"
              required
            >
              <option value="">Select Project</option>
              {projects.map((p, index) => (
                <option key={index} value={p.project_name}>
                  {p.project_name}
                </option>
              ))}
            </select>

            {/* Task Name */}
            <input
              type="text"
              name="task_name"
              value={formData.task_name}
              onChange={handleChange}
              placeholder="Task Name"
              className="border p-2 rounded"
              required
            />

            {/* Description */}
            <textarea
              name="task_inform"
              value={formData.task_inform}
              onChange={handleChange}
              placeholder="Task Description"
              className="border p-2 rounded col-span-2"
              required
            />

            {/* Members */}
            <select
              multiple
              onChange={handleMembersChange}
              className="border p-2 rounded col-span-2 h-24"
            >
              {users.map((u, index) => (
                <option key={index} value={u.username}>
                  {u.username}
                </option>
              ))}
            </select>

            {/* Dates */}
            <input
              type="date"
              name="start_date"
              value={formData.start_date}
              onChange={handleChange}
              className="border p-2 rounded"
              required
            />
            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              className="border p-2 rounded"
              required
            />

            {/* Priority */}
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="border p-2 rounded"
              required
            >
              <option value="">Select Priority</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            {/* Status */}
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="border p-2 rounded"
              required
            >
              <option value="">Select Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            {/* Buttons */}
            <div className="col-span-2 flex justify-end gap-4 mt-4">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Create Task
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Task Cards */}
      {!showForm && tasks.length > 0 && (
        <div className="mt-8 grid grid-cols-3 gap-6">
          {tasks.map((task, index) => (
            <div
              key={index}
              className="bg-white p-4 shadow rounded-lg border border-gray-200"
            >
              <h3 className="text-lg font-semibold text-blue-600">
                {task.task_name}
              </h3>
              <p className="text-gray-700 mt-1">{task.Task_inform}</p>
              <p className="text-sm mt-2">
                <strong>Project:</strong> {task.project}
              </p>
              <p className="text-sm">
                <strong>Members:</strong>{" "}
                {Array.isArray(task.Task_member)
                  ? task.Task_member.join(", ")
                  : ""}
              </p>
              <p className="text-sm">
                <strong>Priority:</strong> {task.priority}
              </p>
              <p className="text-sm">
                <strong>Status:</strong> {task.status}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                {task.start_date} → {task.deadline}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskCreate;
