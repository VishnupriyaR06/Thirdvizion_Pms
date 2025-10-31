// import React, { useState } from "react";
// import { FaProjectDiagram, FaUsers, FaFileAlt, FaUsersCog } from "react-icons/fa";
// import Project from '../AdminDashBoard/Project';
// import Users from '../AdminDashBoard/Users';
// import Report from '../AdminDashBoard/Report';
// import Teams from '../AdminDashBoard/Teams';
// const Admin = () => {
//   const [activeSection, setActiveSection] = useState("Project");

//   const sections = [
//     { name: "Project", icon: <FaProjectDiagram /> },
//     { name: "Users", icon: <FaUsers /> },
//     { name: "Report", icon: <FaFileAlt /> },
//     { name: "Teams", icon: <FaUsersCog /> },
//   ];

//   const renderContent = () => {
//     switch (activeSection) {
//       case "Project":
//         return <Project />;
//       case "Users":
//         return <Users />;
//       case "Report":
//         return <Report />;
//       case "Teams":
//         return <Teams />;
//       default:
//         return <Project />;
//     }
//   };

//   return (
//     <div className="flex h-screen bg-white">
//       {/* Sidebar */}
//       <aside className="w-64 bg-white border-r shadow-lg p-6 flex flex-col">
//         <h1 className="text-3xl font-bold text-green-600 mb-10 text-center">Admin Panel</h1>
//         <nav className="flex flex-col space-y-3">
//           {sections.map((section) => (
//             <button
//               key={section.name}
//               className={`flex items-center gap-3 p-3 rounded-lg font-semibold text-lg transition-colors ${
//                 activeSection === section.name
//                   ? "bg-green-100 text-green-800 shadow"
//                   : "text-gray-700 hover:bg-green-50 hover:text-green-600"
//               }`}
//               onClick={() => setActiveSection(section.name)}
//             >
//               {section.icon}
//               {section.name}
//             </button>
//           ))}
//         </nav>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-8 overflow-y-auto">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-3xl font-bold text-gray-800 mb-6">{activeSection}</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {renderContent()}
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Admin;

// import React, { useState } from "react";
// import {
//   FaProjectDiagram,
//   FaUsers,
//   FaFileAlt,
//   FaUsersCog,
//   FaTasks,
// } from "react-icons/fa";

// import Project from "../AdminDashBoard/Project";
// import Users from "../AdminDashBoard/Users";
// import Report from "../AdminDashBoard/Report";
// import Teams from "../AdminDashBoard/Teams";
// // import Task from "../AdminDashBoard/Task";

// const Admin = () => {
//   const [activeSection, setActiveSection] = useState("Project");

//   // Sidebar menu items
//   const sections = [
//     { name: "Project", icon: <FaProjectDiagram /> },
//     { name: "Users", icon: <FaUsers /> },
//     { name: "Teams", icon: <FaUsersCog /> },
//     // { name: "Task", icon: <FaTasks /> },
//     { name: "Report", icon: <FaFileAlt /> },
//   ];

//   // Render active component
//   const renderContent = () => {
//     switch (activeSection) {
//       case "Project":
//         return <Project />;
//       case "Users":
//         return <Users />;
//       case "Teams":
//         return <Teams />;
//       // case "Task":
//       //   return <Task />;
//       case "Report":
//         return <Report />;
//       default:
//         return <Project />;
//     }
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("role");
//     window.location.href = "/login";
//   };

//   return (
//     <div className="flex h-screen bg-gray-100 text-gray-900">
//       {/* Sidebar */}
//       <aside className="w-64 bg-white border-r shadow-lg p-6 flex flex-col">
//         <h1 className="text-3xl font-bold text-green-600 mb-10 text-center">
//           Admin Panel
//         </h1>

//         {/* Navigation */}
//         <nav className="flex flex-col space-y-3">
//           {sections.map((section) => (
//             <button
//               key={section.name}
//               onClick={() => setActiveSection(section.name)}
//               className={`flex items-center gap-3 p-3 rounded-lg font-semibold text-lg transition-colors ${
//                 activeSection === section.name
//                   ? "bg-green-100 text-green-800 shadow"
//                   : "text-gray-700 hover:bg-green-50 hover:text-green-600"
//               }`}
//             >
//               {section.icon}
//               {section.name}
//             </button>
//           ))}
//         </nav>

//         {/* Logout */}
//         <button
//           onClick={handleLogout}
//           className="mt-auto bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
//         >
//           Logout
//         </button>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-8 overflow-y-auto">
//         <div className="bg-white text-gray-900 rounded-2xl shadow-xl p-8 h-full w-full">
//           <h2 className="text-3xl font-bold mb-6 border-b pb-3">
//             {activeSection}
//           </h2>

//           {/* Render active section content */}
//           <div className="w-full">{renderContent()}</div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Admin;
import React, { useState } from "react";
import {
  FaProjectDiagram,
  FaUsers,
  FaFileAlt,
  FaUsersCog,
  FaTasks,
} from "react-icons/fa";

import Project from "../AdminDashBoard/Project";
import Users from "../AdminDashBoard/Users";
// import Report from "../AdminDashBoard/Report";
import Teams from "../AdminDashBoard/Teams";
import Task from "../AdminDashBoard/Task";

const Admin = () => {
  const [activeSection, setActiveSection] = useState("Project");

  // Sidebar menu items
  const sections = [
    { name: "Project", icon: <FaProjectDiagram /> },
    { name: "Users", icon: <FaUsers /> },
    { name: "Teams", icon: <FaUsersCog /> },
    
    { name: "Task", icon: <FaTasks /> },

    // { name: "Report", icon: <FaFileAlt /> },
  ];

  // Render active component
  const renderContent = () => {
    switch (activeSection) {
      case "Project":
        return <Project />;
      case "Users":
        return <Users />;
      case "Teams":
        return <Teams />;
      case "Task":
        return <Task />;
      // case "Report":
      //   return <Report />;
      default:
        return <Project />;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("role");
    window.location.href = "/login";
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-pink-100 via-orange-100 to-pink-200 text-gray-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white/90 backdrop-blur border-r border-pink-200 shadow-xl p-6 flex flex-col">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-orange-400 bg-clip-text text-transparent mb-10 text-center">
          Admin Panel
        </h1>

        {/* Navigation */}
        <nav className="flex flex-col space-y-3">
          {sections.map((section) => (
            <button
              key={section.name}
              onClick={() => setActiveSection(section.name)}
              className={`flex items-center gap-3 p-3 rounded-xl font-semibold text-lg transition-all duration-200 ${
                activeSection === section.name
                  ? "bg-gradient-to-r from-pink-500 to-orange-400 text-white shadow-lg"
                  : "text-gray-700 hover:bg-gradient-to-r hover:from-pink-100 hover:to-orange-100 hover:text-pink-600"
              }`}
            >
              {section.icon}
              {section.name}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="mt-auto bg-gradient-to-r from-red-400 to-pink-500 text-white py-2 rounded-xl font-semibold hover:from-red-500 hover:to-pink-600 transition-all shadow-md"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="bg-white/90 backdrop-blur rounded-3xl shadow-2xl p-8 h-full w-full border border-pink-200">
          <h2 className="text-3xl font-bold mb-6 border-b-2 border-pink-300 pb-3 text-pink-600">
            {activeSection}
          </h2>

          {/* Render active section content */}
          <div className="w-full">{renderContent()}</div>
        </div>
      </main>
    </div>
  );
};

export default Admin;
