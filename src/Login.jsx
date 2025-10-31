// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// const Login = () => {
//   const [activeTab, setActiveTab] = useState("admin"); 
//   const [adminUsername, setAdminUsername] = useState(""); // ✅ renamed
//   const [adminPassword, setAdminPassword] = useState("");
//   const [userEmail, setUserEmail] = useState("");
//   const [userPassword, setUserPassword] = useState("");
//   const [userType, setUserType] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleAdminLogin = (e) => {
//     e.preventDefault();
//     setError("");

//     if (!adminUsername || !adminPassword) {
//       setError("Please fill all admin fields.");
//       return;
//     }
//     axios
//       .post("http://127.0.0.1:8000/api/admin_login/", {
//         user_name: adminUsername, // ✅ changed here
//         password: adminPassword,
//       })
//       .then((data) => {
//         console.log("Login Successful", data);
//         navigate("/admin");
//       })
//       .catch((error) => {
//         console.error("Login failed:", error);
//         setError("Invalid admin credentials.");
//       }); 
//   };

//   const handleUserLogin = (e) => {
//     e.preventDefault();
//     setError("");

//     if (!userEmail || !userPassword || !userType) {
//       setError("Please fill all user fields.");
//       return;
//     }
//     axios.post("http://127.0.0.1:8000/api/user_login/",{
//     email : userEmail,
//     password: userPassword,
//     role_type : userType,
//    })
//    .then((data) =>{
//       console.log("Login Successful",data);
//       navigate("/user");
//    })
//    .catch((error) =>{
//       console.error("Login failed:", error);
//       setError("Invalid user credentials");
//    });
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-300 via-teal-400 to-blue-500 p-4">
//       <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
//         {/* Tabs */}
//         <div className="flex justify-center mb-6">
//           <button
//             onClick={() => setActiveTab("admin")}
//             className={`px-6 py-2 rounded-t-lg font-semibold transition ${
//               activeTab === "admin"
//                 ? "bg-green-500 text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             Admin
//           </button>
//           <button
//             onClick={() => setActiveTab("user")}
//             className={`px-6 py-2 rounded-t-lg font-semibold transition ${
//               activeTab === "user"
//                 ? "bg-green-500 text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             User
//           </button>
//         </div>

//         {error && (
//           <p className="bg-red-100 text-red-600 p-2 rounded mb-4 text-center text-sm">
//             {error}
//           </p>
//         )}

//         {activeTab === "admin" && (
//           <form onSubmit={handleAdminLogin} className="space-y-4">
//             <div>
//               <label className="block mb-1">Username</label>
//               <input
//                 type="text"
//                 placeholder="Admin Username"
//                 value={adminUsername}
//                 onChange={(e) => setAdminUsername(e.target.value)}
//                 className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
//               />
//             </div>
//             <div>
//               <label className="block mb-1">Password</label>
//               <input
//                 type="password"
//                 placeholder="Admin Password"
//                 value={adminPassword}
//                 onChange={(e) => setAdminPassword(e.target.value)}
//                 className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
//               />
//             </div>
//             <button
//               type="submit"
//               className="w-full bg-green-500 hover:bg-green-600 py-3 rounded-lg font-semibold transition duration-200"
//             >
//               Login as Admin
//             </button>
//             <a
//               href="#"
//               className="block text-center text-green-600 font-medium hover:underline"
//             >
//               Forgot password?
//             </a>
//           </form>
//         )}

//         {activeTab === "user" && (
//           <form onSubmit={handleUserLogin} className="space-y-4">
//             <div>
//               <label className="block mb-1">Email</label>
//               <input
//                 type="email"
//                 placeholder="User Email"
//                 value={userEmail}
//                 onChange={(e) => setUserEmail(e.target.value)}
//                 className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
//               />
//             </div>

//             <div>
//               <label className="block mb-1">Password</label>
//               <input
//                 type="password"
//                 placeholder="User Password"
//                 value={userPassword}
//                 onChange={(e) => setUserPassword(e.target.value)}
//                 className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
//               />
//             </div>

//             <div>
//               <label className="block mb-1">User Type</label>
//               <select
//                 value={userType}
//                 onChange={(e) => setUserType(e.target.value)}
//                 className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
//               >
//                 <option value="">Select Type</option>
//                 <option value="employee">Employee</option>
//                 <option value="admin">Admin</option>
//               </select>
//             </div>

//             <button
//               type="submit"
//               className="w-full bg-green-500 hover:bg-green-600 py-3 rounded-lg font-semibold transition duration-200"
//             >
//               Login as User
//             </button>

//             <a
//               href="#"
//               className="block text-center text-green-600 font-medium hover:underline"
//             >
//               Forgot password?
//             </a>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Login;
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// const Login = () => {
//   const [activeTab, setActiveTab] = useState("admin");
//   const [adminUsername, setAdminUsername] = useState(""); // ✅ renamed
//   const [adminPassword, setAdminPassword] = useState("");
//   const [userEmail, setUserEmail] = useState("");
//   const [userPassword, setUserPassword] = useState("");
//   const [userType, setUserType] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleAdminLogin = (e) => {
//     e.preventDefault();
//     setError("");

//     if (!adminUsername || !adminPassword) {
//       setError("Please fill all admin fields.");
//       return;
//     }
//     axios
//       .post("http://127.0.0.1:8000/api/admin_login/", {
//         user_name: adminUsername, // ✅ changed here
//         password: adminPassword,
//       })
//       .then((data) => {
//         console.log("Login Successful", data);
//         navigate("/admin");
//       })
//       .catch((error) => {
//         console.error("Login failed:", error);
//         setError("Invalid admin credentials.");
//       });
//   };

//   const handleUserLogin = (e) => {
//     e.preventDefault();
//     setError("");

//     if (!userEmail || !userPassword || !userType) {
//       setError("Please fill all user fields.");
//       return;
//     }
//     axios.post("http://127.0.0.1:8000/api/user_login/",{
//     email : userEmail,
//     password: userPassword,
//     role_type : userType,
//    })
//    .then((data) =>{
//       console.log("Login Successful",data);
//       navigate("/user");
//    })
//    .catch((error) =>{
//       console.error("Login failed:", error);
//       setError("Invalid user credentials");
//    });
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-300 via-teal-400 to-blue-500 p-4">
//       <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
//         {/* Tabs */}
//         <div className="flex justify-center mb-6">
//           <button
//             onClick={() => setActiveTab("admin")}
//             className={`px-6 py-2 rounded-t-lg font-semibold transition ${
//               activeTab === "admin"
//                 ? "bg-green-500 text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             Admin
//           </button>
//           <button
//             onClick={() => setActiveTab("user")}
//             className={`px-6 py-2 rounded-t-lg font-semibold transition ${
//               activeTab === "user"
//                 ? "bg-green-500 text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             User
//           </button>
//         </div>

//         {error && (
//           <p className="bg-red-100 text-red-600 p-2 rounded mb-4 text-center text-sm">
//             {error}
//           </p>
//         )}

//         {activeTab === "admin" && (
//           <form onSubmit={handleAdminLogin} className="space-y-4">
//             <div>
//               <label className="block mb-1">Username</label>
//               <input
//                 type="text"
//                 placeholder="Admin Username"
//                 value={adminUsername}
//                 onChange={(e) => setAdminUsername(e.target.value)}
//                 className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
//               />
//             </div>
//             <div>
//               <label className="block mb-1">Password</label>
//               <input
//                 type="password"
//                 placeholder="Admin Password"
//                 value={adminPassword}
//                 onChange={(e) => setAdminPassword(e.target.value)}
//                 className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
//               />
//             </div>
//             <button
//               type="submit"
//               className="w-full bg-green-500 hover:bg-green-600 py-3 rounded-lg font-semibold transition duration-200"
//             >
//               Login as Admin
//             </button>
//             <a
//               href="#"
//               className="block text-center text-green-600 font-medium hover:underline"
//             >
//               Forgot password?
//             </a>
//           </form>
//         )}

//         {activeTab === "user" && (
//           <form onSubmit={handleUserLogin} className="space-y-4">
//             <div>
//               <label className="block mb-1">Email</label>
//               <input
//                 type="email"
//                 placeholder="User Email"
//                 value={userEmail}
//                 onChange={(e) => setUserEmail(e.target.value)}
//                 className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
//               />
//             </div>

//             <div>
//               <label className="block mb-1">Password</label>
//               <input
//                 type="password"
//                 placeholder="User Password"
//                 value={userPassword}
//                 onChange={(e) => setUserPassword(e.target.value)}
//                 className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
//               />
//             </div>

//             <div>
//               <label className="block mb-1">User Type</label>
//               <select
//                 value={userType}
//                 onChange={(e) => setUserType(e.target.value)}
//                 className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
//               >
//                 <option value="">Select Type</option>
//                 <option value="employee">Employee</option>
//                 <option value="admin">Admin</option>
//               </select>
//             </div>

//             <button
//               type="submit"
//               className="w-full bg-green-500 hover:bg-green-600 py-3 rounded-lg font-semibold transition duration-200"
//             >
//               Login as User
//             </button>

//             <a
//               href="#"
//               className="block text-center text-green-600 font-medium hover:underline"
//             >
//               Forgot password?
//             </a>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Login;\
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// const Login = () => {
//   const [activeTab, setActiveTab] = useState("admin");
//   const [adminUsername, setAdminUsername] = useState("");
//   const [adminPassword, setAdminPassword] = useState("");
//   const [userEmail, setUserEmail] = useState("");
//   const [userPassword, setUserPassword] = useState("");
//   const [userType, setUserType] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleAdminLogin = async (e) => {
//     e.preventDefault();
//     setError("");

//     if (!adminUsername || !adminPassword) {
//       setError("Please fill all admin fields.");
//       return;
//     }
//     try {
//       const res = await axios.post("http://127.0.0.1:8000/api/admin_login/", {
//         // user_name: adminUsername,
//         // passwo rd: adminPassword,
//        admin_user: adminUsername, 
//         password: adminPassword,
//       });
//        localStorage.setItem("role", userType);
//       console.log("Login Successful", res);
//       navigate("/admin");
//     } catch (err) {
//       console.error("Login failed:", err);
//         console.log("role :", userType);
//       setError("Invalid admin credentials.");
//     }
//   };

//   const handleUserLogin = async (e) => {
//     e.preventDefault();
//     setError("");

//     if (!userEmail || !userPassword || !userType) {
//       setError("Please fill all user fields.");
//       return;
//     }
//     try {
//       const res = await axios.post("http://127.0.0.1:8000/api/user_login/", {
//         email: userEmail,
//         password: userPassword,
//         role_type: userType,
//       });
//       localStorage.setItem("role", userType);
//       console.log("Login Successful", res);
//       console.log("role :", userType);
//       navigate("/employee");
//     } catch (err) {
//       console.error("Login failed:", err);
//       setError("Invalid user credentials.");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-pink-500 to-orange-400 text-white p-4">
//       <div className="bg-white/20 backdrop-blur-lg shadow-lg rounded-2xl w-full max-w-md p-8 border border-white/30">
//         {/* Header */}
//         <h1 className="text-3xl font-bold text-center mb-6">Welcome Back 👋</h1>
//         <p className="text-center text-sm mb-8 text-white/80">
//           Sign in as Admin or User to continue
//         </p>

//         {/* Tabs */}
//         <div className="flex justify-center mb-6">
//           <button
//             onClick={() => setActiveTab("admin")}
//             className={`px-6 py-2 font-semibold rounded-t-lg transition-all duration-300 ${
//               activeTab === "admin"
//                 ? "bg-white text-pink-600 shadow-md"
//                 : "bg-white/20 text-white/80"
//             }`}
//           >
//             Admin
//           </button>
//           <button
//             onClick={() => setActiveTab("user")}
//             className={`px-6 py-2 font-semibold rounded-t-lg transition-all duration-300 ${
//               activeTab === "user"
//                 ? "bg-white text-pink-600 shadow-md"
//                 : "bg-white/20 text-white/80"
//             }`}
//           >
//             User
//           </button>
//         </div>

//         {error && (
//           <p className="bg-red-100 text-red-700 p-2 rounded mb-4 text-center text-sm font-medium">
//             {error}
//           </p>
//         )}

//         {/* ADMIN LOGIN */}
//         {activeTab === "admin" && (
//           <form onSubmit={handleAdminLogin} className="space-y-5">
//             <div>
//               <label className="block mb-1 font-medium text-white">Username</label>
//               <input
//                 type="text"
//                 placeholder="Admin Username"
//                 value={adminUsername}
//                 onChange={(e) => setAdminUsername(e.target.value)}
//                 className="w-full p-3 rounded-lg bg-white/90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
//               />
//             </div>
//             <div>
//               <label className="block mb-1 font-medium text-white">Password</label>
//               <input
//                 type="password"
//                 placeholder="Admin Password"
//                 value={adminPassword}
//                 onChange={(e) => setAdminPassword(e.target.value)}
//                 className="w-full p-3 rounded-lg bg-white/90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
//               />
//             </div>
//             <button
//               type="submit"
//               className="w-full py-3 bg-white text-pink-600 font-semibold rounded-lg hover:bg-pink-100 transition-all"
//             >
//               Login as Admin
//             </button>
//             <a
//               href="#"
//               className="block text-center text-white/90 hover:underline text-sm"
//             >
//               Forgot password?
//             </a>
//           </form>
//         )}

//         {/* USER LOGIN */}
//         {activeTab === "user" && (
//           <form onSubmit={handleUserLogin} className="space-y-5">
//             <div>
//               <label className="block mb-1 font-medium text-white">Email</label>
//               <input
//                 type="email"
//                 placeholder="User Email"
//                 value={userEmail}
//                 onChange={(e) => setUserEmail(e.target.value)}
//                 className="w-full p-3 rounded-lg bg-white/90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
//               />
//             </div>
//             <div>
//               <label className="block mb-1 font-medium text-white">Password</label>
//               <input
//                 type="password"
//                 placeholder="User Password"
//                 value={userPassword}
//                 onChange={(e) => setUserPassword(e.target.value)}
//                 className="w-full p-3 rounded-lg bg-white/90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
//               />
//             </div>
//             <div>
//               <label className="block mb-1 font-medium text-white">User Type</label>
//               <select
//                 value={userType}
//                 onChange={(e) => setUserType(e.target.value)}
//                 className="w-full p-3 rounded-lg bg-white/90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
//               >
//                 <option value="">Select Type</option>
//                 <option value="employee">employee</option>
//                 <option value="admin">Admin</option>
//               </select>
//             </div>
//             <button
//               type="submit"
//               className="w-full py-3 bg-white text-pink-600 font-semibold rounded-lg hover:bg-pink-100 transition-all"
//             >
//               Login as User
//             </button>
//             <a
//               href="#"
//               className="block text-center text-white/90 hover:underline text-sm"
//             >
//               Forgot password?
//             </a>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Login;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [activeTab, setActiveTab] = useState("admin");
  const [adminUsername, setAdminUsername] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [userType, setUserType] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!adminUsername || !adminPassword) {
      setError("Please fill all admin fields.");
      return;
    }
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/admin_login/", {
        admin_user: adminUsername,
        password: adminPassword,
      });

      if (res.status === 200) {
        localStorage.setItem("role", "admin"); // ✅ fixed role
        console.log("Login Successful", res);
        navigate("/admin"); // ✅ navigate after success
      } else {
        setError("Invalid admin credentials.");
      }
    } catch (err) {
      console.error("Login failed:", err);
      setError("Invalid admin credentials.");
    }
  };

  const handleUserLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!userEmail || !userPassword || !userType) {
      setError("Please fill all user fields.");
      return;
    }
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/user_login/", {
        email: userEmail,
        password: userPassword,
        role_type: userType,
      });

      if (res.status === 200) {
        localStorage.setItem("role", userType); // ✅ store user role
         localStorage.setItem("username", userEmail);
        console.log("Login Successful", res);
        console.log("role :", userType);
        navigate("/employee"); // ✅ working navigation
      } else {
        setError("Invalid user credentials.");
      }
    } catch (err) {
      console.error("Login failed:", err);
      setError("Invalid user credentials.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-pink-500 to-orange-400 text-white p-4">
      <div className="bg-white/20 backdrop-blur-lg shadow-lg rounded-2xl w-full max-w-md p-8 border border-white/30">
        {/* Header */}
        <h1 className="text-3xl font-bold text-center mb-6">Welcome Back 👋</h1>
        <p className="text-center text-sm mb-8 text-white/80">
          Sign in as Admin or User to continue
        </p>

        {/* Tabs */}
        <div className="flex justify-center mb-6">
          <button
            onClick={() => setActiveTab("admin")}
            className={`px-6 py-2 font-semibold rounded-t-lg transition-all duration-300 ${
              activeTab === "admin"
                ? "bg-white text-pink-300 shadow-md"
                : "bg-white/20 text-white/80"
            }`}
          >
            Admin
          </button>
          <button
            onClick={() => setActiveTab("user")}
            className={`px-6 py-2 font-semibold rounded-t-lg transition-all duration-300 ${
              activeTab === "user"
                ? "bg-white text-pink-300 shadow-md"
                : "bg-white/20 text-white/80"
            }`}
          >
            User
          </button>
        </div>

        {error && (
          <p className="bg-red-100 text-red-300 p-2 rounded mb-4 text-center text-sm font-medium">
            {error}
          </p>
        )}

        {/* ADMIN LOGIN */}
        {activeTab === "admin" && (
          <form onSubmit={handleAdminLogin} className="space-y-5">
            <div>
              <label className="block mb-1 font-medium text-white">
                Username
              </label>
              <input
                type="text"
                placeholder="Admin Username"
                value={adminUsername}
                onChange={(e) => setAdminUsername(e.target.value)}
                className="w-full p-3 rounded-lg bg-white/90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            <div>
              <label className="block mb-1 font-medium text-white">
                Password
              </label>
              <input
                type="password"
                placeholder="Admin Password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                className="w-full p-3 rounded-lg bg-white/90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-white text-pink-300 font-semibold rounded-lg hover:bg-pink-100 transition-all"
            >
              Login as Admin
            </button>
            <a
              href="#"
              className="block text-center text-white/90 hover:underline text-sm"
            >
              Forgot password?
            </a>
          </form>
        )}

        {/* USER LOGIN */}
        {activeTab === "user" && (
          <form onSubmit={handleUserLogin} className="space-y-5">
            <div>
              <label className="block mb-1 font-medium text-white">Email</label>
              <input
                type="email"
                placeholder="User Email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                className="w-full p-3 rounded-lg bg-white/90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            <div>
              <label className="block mb-1 font-medium text-white">
                Password
              </label>
              <input
                type="password"
                placeholder="User Password"
                value={userPassword}
                onChange={(e) => setUserPassword(e.target.value)}
                className="w-full p-3 rounded-lg bg-white/90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            <div>
              <label className="block mb-1 font-medium text-white">
                User Type
              </label>
              <select
                value={userType}
                onChange={(e) => setUserType(e.target.value)}
                className="w-full p-3 rounded-lg bg-white/90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
              >
                <option value="">Select Type</option>
                <option value="employee">employee</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-white text-pink-600 font-semibold rounded-lg hover:bg-pink-100 transition-all"
            >
              Login as User
            </button>
            <a
              href="#"
              className="block text-center text-white/90 hover:underline text-sm"
            >
              Forgot password?
            </a>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
