// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import AdminSidebar from "../dash/Adminsidebar";
// import "./AdminDashboard.css";

// const AdminDashboard = () => {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(true);
//   const [dashboardData, setDashboardData] = useState(null);

//   const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

//   const handleLogout = () => {
//     localStorage.removeItem("access");
//     localStorage.removeItem("refresh");
//     window.location.href = "/admin-login";
//   };

//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       try {
//         const accessToken = localStorage.getItem("access");
//         if (!accessToken) {
//           window.location.href = "/admin-login";
//           return;
//         }

//         const response = await axios.get(
//           "http://127.0.0.1:8000/api/admin/dashboard/",
//           {
//             headers: { Authorization: `Bearer ${accessToken}` },
//           }
//         );

//         setDashboardData(response.data);
//       } catch (error) {
//         if (error.response?.status === 401) {
//           alert("Session expired. Please login again.");
//           handleLogout();
//         }
//       }
//     };

//     fetchDashboardData();
//   }, []);

//   return (
//     <div className="admin-container">
//       <AdminSidebar
//         isSidebarOpen={isSidebarOpen}
//         toggleSidebar={toggleSidebar}
//         handleLogout={handleLogout}
//       />

//       <main className={`admin-content ${isSidebarOpen ? "open" : "closed"}`}>
//         <h1>Welcome to the Admin Dashboard</h1>

//       </main>
//     </div>
//   );
// };

// export default AdminDashboard;


import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../dash/Adminsidebar";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  const handleLogout = () => {
    localStorage.removeItem("adminAccess");
    localStorage.removeItem("adminRefresh");
    localStorage.removeItem("adminUsername");
    window.location.href = "/admin-login";
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const accessToken = localStorage.getItem("adminAccess"); // ✅ FIXED

        if (!accessToken) {
          window.location.href = "/admin-login";
          return;
        }

        const response = await axios.get(
          "http://127.0.0.1:8000/api/admin/dashboard/",
          {
            headers: { Authorization: `Bearer ${accessToken}` },
          }
        );

        setDashboardData(response.data);
      } catch (error) {
        if (error.response?.status === 401) {
          alert("Session expired. Please login again.");
          handleLogout();
        }
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="admin-container">
      <AdminSidebar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        handleLogout={handleLogout}
      />

      <main className={`admin-content ${isSidebarOpen ? "open" : "closed"}`}>
        <h1>Welcome to the Admin Dashboard</h1>
      </main>
    </div>
  );
};

export default AdminDashboard;
