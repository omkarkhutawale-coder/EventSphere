import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Public Pages
import LandingPage from "../pages/LandingPage";
import NotFound from "../pages/NotFound";

// Dedicated Auth Portal Pages
import CustomerLogin from "../pages/auth/CustomerLogin";
import CustomerRegister from "../pages/auth/CustomerRegister";
import VendorLogin from "../pages/auth/VendorLogin";
import VendorRegister from "../pages/auth/VendorRegister";
import AdminLogin from "../pages/auth/AdminLogin";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";

// Dashboards
import AdminDashboard from "../dashboard/AdminDashboard";
import CustomerDashboard from "../dashboard/CustomerDashboard";
import VendorDashboard from "../dashboard/VendorDashboard";

// Customer Pages
import DashboardHome from "../pages/customer/DashboardHome";
import BrowseServices from "../pages/customer/BrowseServices";
import VendorDetails from "../pages/customer/VendorDetails";
import MyBookings from "../pages/customer/MyBookings";
import BookingHistory from "../pages/customer/BookingHistory";
import Wishlist from "../pages/customer/Wishlist";
import MyProfile from "../pages/customer/MyProfile";
import Payments from "../pages/customer/Payments";

// Protected Route
import ProtectedRoute from "../components/common/ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>

      {/* ================= PUBLIC ROUTES & PORTALS ================= */}

      <Route path="/" element={<LandingPage />} />

      {/* Customer Routes */}
      <Route path="/login/customer" element={<CustomerLogin />} />
      <Route path="/register/customer" element={<CustomerRegister />} />
      <Route path="/login" element={<CustomerLogin />} />
      <Route path="/register" element={<CustomerRegister />} />

      {/* Vendor Routes */}
      <Route path="/login/vendor" element={<VendorLogin />} />
      <Route path="/register/vendor" element={<VendorRegister />} />

      {/* Admin Route */}
      <Route path="/login/admin" element={<AdminLogin />} />

      {/* Forgot Password & Reset Password Routes */}
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* ================= ADMIN ================= */}

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute role="ROLE_ADMIN">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* ================= CUSTOMER ================= */}

      <Route
        path="/customer"
        element={
          <ProtectedRoute role="ROLE_CUSTOMER">
            <CustomerDashboard />
          </ProtectedRoute>
        }
      >

        {/* Redirect /customer -> /customer/dashboard */}

        <Route
          index
          element={<Navigate to="dashboard" replace />}
        />

        <Route
          path="dashboard"
          element={<DashboardHome />}
        />

        <Route
          path="services"
          element={<BrowseServices />}
        />

        <Route
          path="services/:id"
          element={<VendorDetails />}
        />

        <Route
          path="bookings"
          element={<MyBookings />}
        />

        <Route
          path="history"
          element={<BookingHistory />}
        />

        <Route
          path="wishlist"
          element={<Wishlist />}
        />

        <Route
          path="profile"
          element={<MyProfile />}
        />

        <Route
          path="payments"
          element={<Payments />}
        />

      </Route>

      {/* ================= VENDOR ================= */}

      <Route
        path="/vendor/dashboard"
        element={
          <ProtectedRoute role="ROLE_VENDOR">
            <VendorDashboard />
          </ProtectedRoute>
        }
      />

      {/* ================= 404 ================= */}

      <Route
        path="*"
        element={<NotFound />}
      />

    </Routes>
  );
};

export default AppRoutes;