// import React from "react";
// import { Routes, Route, useLocation, Navigate } from "react-router-dom";
// import Navbar from "./components/Navbar";

// import Home from "./pages/Home";
// import Register from "./pages/Register";
// import Login from "./pages/Login";

// import SellerDashboard from "./pages/SellerDashboard";
// import SellerDashboardHome from "./pages/SellerDashboardHome";
// import AddProperty from "./pages/AddProperty";
// import ManageProperties from "./pages/ManageProperties";

// import BuyerDashboard from "./pages/BuyerDashboard";
// import ViewProperties from "./pages/ViewProperties";
// import SavedListings from "./pages/SavedListings";
// import PurchaseHistory from "./pages/PurchaseHistory";

// import Properties from "./pages/Properties";
// import Clients from "./pages/Clients";
// import About from "./pages/About";
// import ContactUs from "./pages/ContactUs";

// import AdminLogin from "./dash/AdminLogin";
// import AdminDashboard from "./dash/AdminDashboard";
// import Sellers from "./dash/Sellers";
// import Buyers from "./dash/Buyers";
// import AdminProperties from "./dash/AdminProperties";
// import AdminViewProperties from "./dash/ViewProperty";
// import "./App.css";
// import TransactionHistory from "./dash/TransactionHistory";
// import LiveMonitoring from "./dash/LiveMonitoring";
// import AdminMessages from "./dash/AdminMessage";
// import ViewFeedback from "./dash/viewfeedback";

// const App = () => {
//   const location = useLocation();

//   // Hide navbar on:
//   // - login / register
//   // - admin login
//   // - any /admin... route
//   // - any /seller-dashboard... route
//   // - any /buyer-dashboard... route
//   const shouldHideNavbar =
//     location.pathname === "/login" ||
//     location.pathname === "/register" ||
//     location.pathname === "/admin-login" ||
//     location.pathname.startsWith("/admin") ||
//     location.pathname.startsWith("/seller-dashboard") ||
//     location.pathname.startsWith("/buyer-dashboard");

//   return (
//     <>
//       {!shouldHideNavbar && <Navbar />}

//       <Routes>
//         {/* Public Routes */}
//         <Route path="/" element={<Home />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/properties" element={<Properties />} />
//         <Route path="/clients" element={<Clients />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<ContactUs />} />

//         {/* Buyer Dashboard */}
//         <Route path="/buyer-dashboard" element={<BuyerDashboard />}>
//           <Route index element={<Navigate to="viewproperty" replace />} />
//           <Route path="/buyer-dashboard/viewproperty" element={<ViewProperties />} />
//           <Route path="/buyer-dashboard/saved" element={<SavedListings />} />
//           <Route path="/buyer-dashboard/purchases" element={<PurchaseHistory />} />
//         </Route>

//         {/* Seller Dashboard with nested routes */}
//         <Route path="/seller-dashboard" element={<SellerDashboard />}>
//           <Route index element={<SellerDashboardHome />} />
//           <Route path="add-property" element={<AddProperty />} />
//           <Route path="manage-properties" element={<ManageProperties />} />
//         </Route>

//         {/* Admin Routes */}
//         <Route path="/admin-login" element={<AdminLogin />} />
//         <Route path="/admin-dashboard" element={<AdminDashboard />} />
//         <Route path="/admin/sellers" element={<Sellers />} />
//         <Route path="/admin/buyers" element={<Buyers />} />
//         <Route path="/admin/property-status" element={<AdminProperties />} />
//         <Route path="/admin/view-property" element={<AdminViewProperties />} />
//         <Route path="/admin/transactions" element={<TransactionHistory />} />
//         <Route path="/admin/live-monitoring" element={<LiveMonitoring />} />
//         <Route path="/admin/contact" element={<AdminMessages />} />
//         <Route path="/admin/view-feedback" element={<ViewFeedback />} />
//       </Routes>
//     </>
//   );
// };

// export default App;


import React from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";

import SellerDashboard from "./pages/SellerDashboard";
import SellerDashboardHome from "./pages/SellerDashboardHome";
import AddProperty from "./pages/AddProperty";
import ManageProperties from "./pages/ManageProperties";

import BuyerDashboard from "./pages/BuyerDashboard";
import ViewProperties from "./pages/ViewProperties";
import SavedListings from "./pages/SavedListings";
import PurchaseHistory from "./pages/PurchaseHistory";

import Properties from "./pages/Properties";
import Clients from "./pages/Clients";
import About from "./pages/About";
import ContactUs from "./pages/ContactUs";

import AdminLogin from "./dash/AdminLogin";
import AdminDashboard from "./dash/AdminDashboard";
import Sellers from "./dash/Sellers";
import Buyers from "./dash/Buyers";
import AdminProperties from "./dash/AdminProperties";
import AdminViewProperties from "./dash/ViewProperty";
import "./App.css";
import TransactionHistory from "./dash/TransactionHistory";
import LiveMonitoring from "./dash/LiveMonitoring";
import AdminMessages from "./dash/AdminMessage";
import ViewFeedback from "./dash/viewfeedback";

// 🔒 Protected Routes
import AdminProtectedRoute from "./protected/AdminProtectedRoute";
import BuyerProtectedRoute from "./protected/BuyerProtectedRoute";
import SellerProtectedRoute from "./protected/SellerProtectedRoute";

const App = () => {
  const location = useLocation();

  const shouldHideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/admin-login" ||
    location.pathname.startsWith("/admin/") ||
    location.pathname.startsWith("/seller-dashboard") ||
    location.pathname.startsWith("/buyer-dashboard");

  return (
    <>
      {!shouldHideNavbar && <Navbar />}

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactUs />} />

        {/* Buyer Dashboard - Protected */}
        <Route
          path="/buyer-dashboard"
          element={
            <BuyerProtectedRoute>
              <BuyerDashboard />
            </BuyerProtectedRoute>
          }
        >
          <Route index element={<Navigate to="viewproperty" replace />} />
          <Route path="viewproperty" element={<ViewProperties />} />
          <Route path="saved" element={<SavedListings />} />
          <Route path="purchases" element={<PurchaseHistory />} />
        </Route>

        {/* Seller Dashboard - Protected */}
        <Route
          path="/seller-dashboard"
          element={
            <SellerProtectedRoute>
              <SellerDashboard />
            </SellerProtectedRoute>
          }
        >
          <Route index element={<SellerDashboardHome />} />
          <Route path="add-property" element={<AddProperty />} />
          <Route path="manage-properties" element={<ManageProperties />} />
        </Route>

        {/* Admin Routes - Protected */}
        <Route path="/admin-login" element={<AdminLogin />} />

        <Route
          path="/admin/dashboard"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/sellers"
          element={
            <AdminProtectedRoute>
              <Sellers />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/buyers"
          element={
            <AdminProtectedRoute>
              <Buyers />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/property-status"
          element={
            <AdminProtectedRoute>
              <AdminProperties />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/view-property"
          element={
            <AdminProtectedRoute>
              <AdminViewProperties />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/transactions"
          element={
            <AdminProtectedRoute>
              <TransactionHistory />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/live-monitoring"
          element={
            <AdminProtectedRoute>
              <LiveMonitoring />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/contact"
          element={
            <AdminProtectedRoute>
              <AdminMessages />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/view-feedback"
          element={
            <AdminProtectedRoute>
              <ViewFeedback />
            </AdminProtectedRoute>
          }
        />
      </Routes>
    </>
  );
};

export default App;
