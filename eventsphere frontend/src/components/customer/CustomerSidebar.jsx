import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaSearch,
  FaCalendarCheck,
  FaHistory,
  FaHeart,
  FaUser,
  FaCreditCard,
  FaSignOutAlt,
} from "react-icons/fa";

import SuccessModal from "../common/SuccessModal";

const CustomerSidebar = () => {
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  const handleLogoutConfirm = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    localStorage.removeItem("name");
    setShowLogoutModal(false);
    window.location.href = "/login/customer";
  };

  const menuItems = [
    {
      name: "Dashboard",
      path: "/customer/dashboard",
      icon: <FaTachometerAlt />,
    },
    {
      name: "Browse Services",
      path: "/customer/services",
      icon: <FaSearch />,
    },
    {
      name: "My Bookings",
      path: "/customer/bookings",
      icon: <FaCalendarCheck />,
    },
    {
      name: "Booking History",
      path: "/customer/history",
      icon: <FaHistory />,
    },
    {
      name: "Wishlist",
      path: "/customer/wishlist",
      icon: <FaHeart />,
    },
    {
      name: "My Profile",
      path: "/customer/profile",
      icon: <FaUser />,
    },
    {
      name: "Payments",
      path: "/customer/payments",
      icon: <FaCreditCard />,
    },
  ];

  return (
    <>
      <div
        className="bg-dark text-white d-flex flex-column"
        style={{
          width: "260px",
          minHeight: "100%",
        }}
      >
        {/* Logo */}
        <div className="text-center py-4 border-bottom">
          <h4 className="fw-bold text-warning mb-0">
            EventSphere
          </h4>
          <small className="text-light">
            Customer Panel
          </small>
        </div>

        {/* Navigation */}
        <div className="flex-grow-1 mt-3">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `d-flex align-items-center text-decoration-none px-4 py-3 ${
                  isActive
                    ? "bg-warning text-dark fw-bold"
                    : "text-white"
                }`
              }
            >
              <span className="me-3 fs-5">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </div>

        {/* Logout */}
        <div className="border-top p-3">
          <button
            className="btn btn-danger w-100 d-flex align-items-center justify-content-center fw-bold"
            onClick={handleLogoutClick}
          >
            <FaSignOutAlt className="me-2" />
            Logout
          </button>
        </div>
      </div>

      <SuccessModal
        show={showLogoutModal}
        title="Logged Out Successfully! 👋"
        message="Thank you for using EventSphere. Redirecting to Customer Login..."
        buttonText="Proceed to Login →"
        onConfirm={handleLogoutConfirm}
      />
    </>
  );
};

export default CustomerSidebar;