import React, { useState, useEffect } from "react";
import { FaBell, FaUserCircle, FaCheckCircle, FaCreditCard, FaCalendarCheck, FaInfoCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import bookingService from "../../services/bookingService";
import { useAuth } from "../../context/AuthContext";
import AuthService from "../../services/AuthService";

const initialNotifications = [
  {
    id: 1,
    title: "Welcome to EventSphere! 🎉",
    message: "Your Customer Account is verified. Explore 8 core event services.",
    time: "Just Now",
    read: false,
    path: "/customer/services",
  },
  {
    id: 2,
    title: "Booking Request Approved ✅",
    message: "Vendor approved your booking request. Click to complete payment now.",
    time: "10 mins ago",
    read: false,
    path: "/customer/payments",
  },
  {
    id: 3,
    title: "Payment Receipt Confirmed 💳",
    message: "Payment received. Digital invoice receipt is ready for download.",
    time: "1 hour ago",
    read: false,
    path: "/customer/bookings",
  },
];

const CustomerNavbar = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [profileApi, setProfileApi] = useState(null);

  let customer = null;
  const storedName = localStorage.getItem("name");
  const storedEmail = localStorage.getItem("email");

  try {
    const userData = localStorage.getItem("user");
    if (userData && userData !== "undefined") {
      customer = JSON.parse(userData);
    }
  } catch (error) {
    localStorage.removeItem("user");
  }

  let savedProfile = {};
  try {
    const savedStr = localStorage.getItem("eventsphere_profile_details");
    if (savedStr) savedProfile = JSON.parse(savedStr);
  } catch (e) {}

  const displayName = profileApi?.name || savedProfile.name || customer?.name || customer?.fullName || user?.name || storedName || "Customer Account";
  const displayEmail = profileApi?.email || savedProfile.email || customer?.email || customer?.user?.email || user?.email || storedEmail || "";

  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);

  useEffect(() => {
    fetchUserProfile();
    fetchRealtimeAlerts();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const res = await AuthService.getProfile();
      if (res && res.data) {
        setProfileApi(res.data);
        if (res.data.email) localStorage.setItem("email", res.data.email);
        if (res.data.name) localStorage.setItem("name", res.data.name);
      } else if (res) {
        setProfileApi(res);
        if (res.email) localStorage.setItem("email", res.email);
        if (res.name) localStorage.setItem("name", res.name);
      }
    } catch (e) {
      console.warn("Navbar profile fetch notice:", e);
    }
  };

  const fetchRealtimeAlerts = async () => {
    try {
      const data = await bookingService.getMyBookings();
      if (Array.isArray(data) && data.length > 0) {
        const approved = data.filter((b) => b.status === "APPROVED" || b.status === "ACCEPTED");
        if (approved.length > 0) {
          const latestApproved = approved[0];
          const dynamicAlert = {
            id: Date.now(),
            title: `Booking #${latestApproved.id} Approved! 🎉`,
            message: `Vendor approved service '${latestApproved.serviceTitle || latestApproved.listTitle || "Event Service"}'. Click to pay ₹${Number(latestApproved.amt || latestApproved.amount || 0).toLocaleString("en-IN")}.`,
            time: "Live Update",
            read: false,
            path: `/customer/payments?bookingId=${latestApproved.id}`,
          };
          setNotifications((prev) => [dynamicAlert, ...prev.filter((n) => n.id !== 2)]);
        }
      }
    } catch (e) {
      console.warn("Realtime alerts notice:", e);
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleNotificationClick = (item) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, read: true } : n))
    );
    setShowNotifications(false);
    if (item.path) {
      navigate(item.path);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4 position-relative z-3">
      <div className="container-fluid">
        <h4 className="fw-bold text-primary mb-0 cursor-pointer" onClick={() => navigate("/customer/dashboard")} style={{ cursor: "pointer" }}>
          EventSphere
        </h4>

        <div className="d-flex align-items-center ms-auto">
          {/* Notification Bell with Dropdown */}
          <div className="position-relative me-4">
            <button
              className="btn btn-light position-relative rounded-circle p-2 shadow-sm border"
              onClick={() => setShowNotifications(!showNotifications)}
              title="Notifications"
            >
              <FaBell size={20} className={unreadCount > 0 ? "text-primary" : "text-secondary"} />
              {unreadCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger shadow">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div
                className="card border-0 shadow-lg position-absolute end-0 mt-2 rounded-4 overflow-hidden"
                style={{ width: "360px", zIndex: 1050, animation: "fadeIn 0.2s ease" }}
              >
                <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center py-3">
                  <h6 className="fw-bold mb-0">🔔 Notifications ({unreadCount} New)</h6>
                  {unreadCount > 0 && (
                    <button
                      className="btn btn-sm btn-light rounded-pill px-3 py-1 small fw-bold text-primary shadow-sm"
                      onClick={markAllRead}
                    >
                      Mark All Read
                    </button>
                  )}
                </div>

                <div className="list-group list-group-flush max-vh-50 overflow-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`list-group-item p-3 border-bottom cursor-pointer ${
                        !n.read ? "bg-primary-subtle bg-opacity-10 border-start border-4 border-primary" : ""
                      }`}
                      style={{ cursor: "pointer", transition: "background 0.2s" }}
                      onClick={() => handleNotificationClick(n)}
                    >
                      <div className="d-flex align-items-start">
                        <FaCheckCircle className="text-success mt-1 me-2 flex-shrink-0" size={18} />
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between align-items-center mb-1">
                            <h6 className="fw-bold text-dark mb-0 small">{n.title}</h6>
                            {!n.read && <span className="badge bg-primary rounded-circle p-1"> </span>}
                          </div>
                          <p className="text-muted small mb-1">{n.message}</p>
                          <div className="d-flex justify-content-between align-items-center">
                            <small className="text-secondary font-monospace" style={{ fontSize: "11px" }}>{n.time}</small>
                            <small className="text-primary fw-semibold" style={{ fontSize: "11px" }}>Click to open →</small>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="card-footer bg-light text-center py-2 border-top">
                  <small className="text-muted fw-semibold">⚡ EventSphere Live Notification Engine</small>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Info - Click Redirect to Profile Page */}
          <div
            className="d-flex align-items-center cursor-pointer p-2 rounded-3 bg-light hover-shadow border border-light"
            style={{ cursor: "pointer", transition: "all 0.2s" }}
            onClick={() => navigate("/customer/profile")}
            title="View & Edit My Profile"
          >
            <FaUserCircle size={38} className="text-primary me-2 flex-shrink-0" />
            <div className="text-start">
              <h6 className="mb-0 fw-bold text-dark">{displayName}</h6>
              {displayEmail ? (
                <small className="text-muted fw-semibold d-block" style={{ fontSize: "11px", lineHeight: "1.2" }}>{displayEmail}</small>
              ) : (
                <small className="text-muted small d-block" style={{ fontSize: "11px", lineHeight: "1.2" }}>Loading email...</small>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default CustomerNavbar;