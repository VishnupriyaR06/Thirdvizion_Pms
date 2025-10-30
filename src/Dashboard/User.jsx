// import React, { useState } from "react";
// import Dashboard from "../UserDashboard/Dashboard";
// import Settings from "../UserDashboard/Settings";
// import Projects from "../UserDashboard/Projects";

// const User = () => {
//   const [activeSection, setActiveSection] = useState("Dashboard");

//   const sections = [
//     { name: "Dashboard" },
//     { name: "Projects" },
//     { name: "Settings" },
//   ];

//   const renderContent = () => {
//     switch (activeSection) {
//       case "Dashboard":
//         return <Dashboard />;
//       case "Projects":
//         return <Projects />;
//       case "Settings":
//         return <Settings />;
//       default:
//         return <Dashboard />;
//     }
//   };

//   return (
//     <div className="flex h-screen">
//       {/* Sidebar */}
//       <aside className="w-64 bg-white flex flex-col">
//         <h1 className="text-3xl font-bold text-green-600 mb-10 text-center">
//           User Panel
//         </h1>

//         {sections.map((section) => (
//           <button
//             key={section.name}
//             onClick={() => setActiveSection(section.name)} 
//             className={`flex items-center gap-3 p-3 rounded-lg font-semibold text-lg transition-colors
//               ${
//                 activeSection === section.name
//                   ? "bg-green-500 text-white"
//                   : "hover:bg-green-100"
//               }`}
//           >
//             {section.name}
//           </button>
//         ))}
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 bg-black text-white p-6 overflow-auto">
//         <h2 className="text-2xl font-semibold mb-4">{activeSection}</h2>
//         {renderContent()}
//       </main>
//     </div>
//   );
// };

// export default User;
import React, { useState } from "react";
import Dashboard from "../UserDashboard/Dashboard";
import Settings from "../UserDashboard/Settings";
import Projects from "../UserDashboard/Projects";
import Report from "../UserDashboard/Report";
import {
  FaTachometerAlt,
  FaProjectDiagram,
  FaFileAlt,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

const User = () => {
  const [activeSection, setActiveSection] = useState("Dashboard");

  // Sidebar sections with icons
  const sections = [
    { name: "Dashboard", icon: <FaTachometerAlt /> },
    { name: "Projects", icon: <FaProjectDiagram /> },
    { name: "Report", icon: <FaFileAlt /> },
    { name: "Settings", icon: <FaCog /> },
  ];

  // Dynamic content render
  const renderContent = () => {
    switch (activeSection) {
      case "Dashboard":
        return <Dashboard />;
      case "Projects":
        return <Projects />;
      case "Report":
        return <Report />;
      case "Settings":
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("role");
    window.location.href = "/login";
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-pink-50 via-orange-50 to-rose-100 text-gray-900">
      {/* Sidebar */}
      <aside className="w-72 bg-white/95 backdrop-blur-xl border-r border-pink-100 shadow-2xl flex flex-col p-6">
        {/* Header */}
        <div className="flex flex-col items-center mb-10">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-pink-500 to-orange-400 bg-clip-text text-transparent tracking-tight">
            User Panel
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            Welcome Back 👋
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-2">
          {sections.map((section) => (
            <button
              key={section.name}
              onClick={() => setActiveSection(section.name)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-all duration-200 ${
                activeSection === section.name
                  ? "bg-gradient-to-r from-pink-500 to-orange-400 text-white shadow-md scale-[1.02]"
                  : "text-gray-700 hover:bg-gradient-to-r hover:from-pink-100 hover:to-orange-100 hover:text-pink-700"
              }`}
            >
              <span className="text-lg">{section.icon}</span>
              {section.name}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="mt-auto flex items-center justify-center gap-2 bg-gradient-to-r from-rose-500 to-orange-500 text-white py-3 rounded-xl font-semibold hover:from-rose-600 hover:to-orange-600 transition-all duration-300 shadow-md hover:shadow-lg"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-10">
        <div className="bg-white/90 backdrop-blur-lg border border-pink-100 shadow-2xl rounded-3xl p-8 h-full">
          <div className="flex items-center justify-between border-b pb-4 mb-6">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-orange-400 bg-clip-text text-transparent">
              {activeSection}
            </h2>
            <div className="text-sm text-gray-500 font-medium">
              User Dashboard
            </div>
          </div>

          {/* Dynamic Section Content */}
          <div className="w-full h-full">{renderContent()}</div>
        </div>
      </main>
    </div>
  );
};

export default User;
