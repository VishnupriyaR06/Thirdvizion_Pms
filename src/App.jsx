import { useState } from 'react';

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Admin from './Dashboard/Admin';
import Login from './Login';
import User from './Dashboard/User';
import Project from './AdminDashBoard/Project';
import Report from './AdminDashBoard/Report';
import Teams from './AdminDashBoard/Teams';
import Users from './AdminDashBoard/Users';
import ProtectedRoute from './ProtectedRoute';
import ProjectDetail from './UserDashboard/ProjectDetails';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        
        <Route path="/admin" element={<ProtectedRoute allowedRole="admin"><Admin /></ProtectedRoute>} />
        <Route path="/employee" element={<ProtectedRoute allowedRole="employee"><User /></ProtectedRoute>} />
        
        <Route path='/login' element={<Login />} />
        <Route path='/project' element={<Project />} />
        <Route path='/Users' element={<Users />} />
        <Route path='/Report' element={<Report />} />
        <Route path='/teams' element={<Teams />} />
        <Route path='/project-detail' element={<ProjectDetail />} />
      
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
// import { useState } from 'react';

// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Admin from './Dashboard/Admin';
// import Login from './Login';
// import User from './Dashboard/User';
// import ProtectedRoute from './ProtectedRoute';
// import Project from './AdminDashBoard/Project';
// import Report from './AdminDashBoard/Report';
// import Teams from './AdminDashBoard/Teams';
// import Users from './AdminDashBoard/Users'; 

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route path="/admin" element={ <ProtectedRoute allowedRole="admin">
//               <Admin />
//             </ProtectedRoute>} />
//         <Route path="/user" element={<ProtectedRoute allowedRole="user"></ProtectedRoute>} />
//         <Route path='/login' element={<Login />} />
//         <Route path='/project' element={<Project />} />
//         <Route path='/Users' element={<Users />} />
//         <Route path='/Report' element={<Report />} />
//         <Route path='/teams' element={<Teams />} />
      
//       </Routes>
//     </BrowserRouter>
//     </>
//   )
// }

// export default App