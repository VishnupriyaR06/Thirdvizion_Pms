// // export default function Dashboard() {
// //   return <h1>Hello</h1>;
// // }

// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Dashboard = () => {
//   const [projects, setProjects] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // ✅ Fetch the username directly
//   const username = localStorage.getItem("username");

//   useEffect(() => {
//     fetchProjects();
//   }, []);

//   const fetchProjects = async () => {
//     try {
//       const res = await axios.get("http://127.0.0.1:8000/api/get_project_details/");
//       console.log("Fetched Projects:", res.data);
//       setProjects(res.data);
//     } catch (err) {
//       console.error("Error fetching projects:", err);
//       setError("Failed to load projects. Please try again later.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ✅ Filter projects where the username is in the members array
//   const assignedProjects = projects.filter((proj) =>
//     Array.isArray(proj.members)
//       ? proj.members.some(
//           (member) =>
//             member?.toLowerCase().trim() === username?.toLowerCase().trim()
//         )
//       : false
//   );

//   console.log("Assigned Projects for", username, ":", assignedProjects);

//   return (
//     <div className="p-6 min-h-screen bg-gray-50">
//       <h1 className="text-3xl font-bold mb-6 text-gray-800">
//         👋 Welcome, {username || "User"}
//       </h1>

//       {loading ? (
//         <p className="text-gray-500">Loading projects...</p>
//       ) : error ? (
//         <p className="text-red-500">{error}</p>
//       ) : assignedProjects.length === 0 ? (
//         <p className="text-gray-500 italic">No projects assigned to you yet.</p>
//       ) : (
//         <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//           {assignedProjects.map((proj, index) => (
//             <div
//               key={index}
//               className="p-4 border rounded-lg shadow-md bg-white hover:shadow-lg transition"
//             >
//               <h3 className="text-lg font-semibold text-gray-800 mb-1">
//                 {proj.project_name}
//               </h3>
//               <p className="text-sm text-gray-600 mb-2">
//                 <strong>Team:</strong> {proj.team}
//               </p>
//               <p className="text-sm text-gray-600 mb-2">
//                 <strong>Status:</strong> {proj.status}
//               </p>
//               <p className="text-sm text-gray-600 mb-2">
//                 <strong>Duration:</strong> {proj.start_date} → {proj.end_date}
//               </p>
//               <p className="text-sm text-gray-700 mb-2">
//                 {proj.description || "No description available"}
//               </p>
//               {proj.members && proj.members.length > 0 && (
//                 <ul className="text-gray-600 text-sm list-disc ml-5">
//                   {proj.members.map((mem, idx) => (
//                     <li key={idx}>{mem}</li>
//                   ))}
//                 </ul>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Dashboard;
import React, { useEffect, useState } from "react";
import axios from "axios";

const MemberDashboard = () => {
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const email = localStorage.getItem("email"); // Admin-created user email
    if (!email) {
      console.warn("⚠️ Email not found in localStorage");
      setLoading(false);
      return;
    }

    // Step 1: Fetch username using email
    axios
      .get("http://127.0.0.1:8000/api/user_details/")
      .then((res) => {
        const users = res.data;
        const user = users.find(
          (u) => u.email.toLowerCase().trim() === email.toLowerCase().trim()
        );

        if (user) {
          setUsername(user.username);
          fetchProjects(user.username);
        } else {
          console.warn("⚠️ No matching user found for this email");
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Error fetching user details:", err);
        setLoading(false);
      });
  }, []);

  // Step 2: Fetch projects and filter by username
  const fetchProjects = (username) => {
    axios
      .get("http://127.0.0.1:8000/api/get_project_details/")
      .then((res) => {
        const projects = res.data;
        const userProjects = projects.filter((proj) =>
          Array.isArray(proj.members)
            ? proj.members.some(
                (member) =>
                  member?.toLowerCase().trim() === username?.toLowerCase().trim()
              )
            : false
        );
        setFilteredProjects(userProjects);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching projects:", err);
        setLoading(false);
      });
  };

  return (
    <div className="p-6">
      {loading ? (
        <p className="text-gray-500 italic">Loading projects...</p>
      ) : (
        <>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            👤 {username ? `${username}'s Projects` : "User Projects"}
          </h2>

          {filteredProjects.length === 0 ? (
            <p className="text-gray-500 italic">
              No projects assigned to you yet.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="p-4 border rounded-lg shadow-md bg-white hover:shadow-lg transition"
                >
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">
                    {proj.project_name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    <strong>Description:</strong> {proj.description}
                  </p>
                  <p className="text-sm text-gray-600 mb-2">
                    <strong>Members:</strong>{" "}
                    {proj.members && proj.members.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default MemberDashboard;
