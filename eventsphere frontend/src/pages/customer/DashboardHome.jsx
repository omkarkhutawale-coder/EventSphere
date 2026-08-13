import React from "react";
import { useNavigate } from "react-router-dom";
import { FaCamera, FaUtensils, FaPaintBrush, FaMusic, FaBuilding, FaBirthdayCake, FaRing, FaGlassCheers, FaArrowRight, FaCalendarCheck, FaCreditCard } from "react-icons/fa";

const serviceQuickLinks = [
  { id: 1, title: "Photography", icon: <FaCamera size={26} className="text-primary" />, bg: "rgba(13,110,253,0.1)" },
  { id: 2, title: "Catering", icon: <FaUtensils size={26} className="text-success" />, bg: "rgba(25,135,84,0.1)" },
  { id: 3, title: "Decoration", icon: <FaPaintBrush size={26} className="text-warning" />, bg: "rgba(255,193,7,0.1)" },
  { id: 4, title: "DJ & Sound", icon: <FaMusic size={26} className="text-danger" />, bg: "rgba(220,53,69,0.1)" },
  { id: 5, title: "Venue & Banquets", icon: <FaBuilding size={26} className="text-info" />, bg: "rgba(13,202,240,0.1)" },
  { id: 6, title: "Birthday Planner", icon: <FaBirthdayCake size={26} className="text-secondary" />, bg: "rgba(108,117,125,0.1)" },
  { id: 7, title: "Wedding Planner", icon: <FaRing size={26} className="text-danger" />, bg: "rgba(214,51,132,0.1)" },
  { id: 8, title: "Party Organizer", icon: <FaGlassCheers size={26} className="text-primary" />, bg: "rgba(102,16,242,0.1)" },
];

const DashboardHome = () => {
  const navigate = useNavigate();

  const userString = localStorage.getItem("user");
  const storedName = localStorage.getItem("name");
  let customerName = storedName || "Customer";

  try {
    if (userString && userString !== "undefined") {
      const parsed = JSON.parse(userString);
      customerName = parsed.name || parsed.fullName || customerName;
    }
  } catch (e) {}

  return (
    <div className="container-fluid py-2">
      {/* Welcome Banner */}
      <div
        className="card border-0 shadow-sm rounded-4 p-4 p-lg-5 mb-4 text-white overflow-hidden position-relative"
        style={{
          background: "linear-gradient(135deg, #0d6efd 0%, #0a58ca 50%, #6610f2 100%)",
        }}
      >
        <div className="row align-items-center position-relative z-1">
          <div className="col-lg-8">
            <span className="badge bg-white bg-opacity-25 px-3 py-2 rounded-pill fw-semibold mb-3">
              🎉 EventSphere Customer Portal
            </span>
            <h1 className="fw-bold display-5 mb-3">
              Welcome back, {customerName}! 😊
            </h1>
            <p className="fs-5 opacity-90 mb-4" style={{ maxWidth: "600px" }}>
              Explore top-rated vendor services for photography, catering, venues, wedding planners, and grand decor.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <button
                className="btn btn-warning rounded-pill px-4 py-2 text-dark fw-bold shadow"
                onClick={() => navigate("/customer/services")}
              >
                Browse All 8 Services <FaArrowRight className="ms-2" />
              </button>
              <button
                className="btn btn-outline-light rounded-pill px-4 py-2 fw-semibold"
                onClick={() => navigate("/customer/bookings")}
              >
                <FaCalendarCheck className="me-2" /> My Bookings
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 8 Services Quick Grid */}
      <div className="mb-4">
        <h4 className="fw-bold text-dark mb-3">Explore Event Categories</h4>
        <div className="row g-3">
          {serviceQuickLinks.map((srv) => (
            <div className="col-6 col-md-3" key={srv.id}>
              <div
                className="card border-0 shadow-sm rounded-4 p-3 text-center h-100 bg-white cursor-pointer card-hover"
                style={{ cursor: "pointer", transition: "transform 0.2s" }}
                onClick={() => navigate(`/customer/services?category=${encodeURIComponent(srv.title)}`)}
              >
                <div
                  className="rounded-circle p-3 mx-auto mb-3 d-flex align-items-center justify-content-center"
                  style={{ width: "60px", height: "60px", background: srv.bg }}
                >
                  {srv.icon}
                </div>
                <h6 className="fw-bold text-dark mb-0">{srv.title}</h6>
                <small className="text-muted mt-1">Explore Vendors →</small>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Direct Shortcuts */}
      <div className="row g-3">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white d-flex flex-row align-items-center justify-content-between">
            <div>
              <h5 className="fw-bold text-dark mb-1">Track Bookings</h5>
              <p className="text-muted small mb-0">Check live status updates from vendors & confirm schedules.</p>
            </div>
            <button
              className="btn btn-primary rounded-pill px-3 fw-semibold"
              onClick={() => navigate("/customer/bookings")}
            >
              View Status
            </button>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white d-flex flex-row align-items-center justify-content-between">
            <div>
              <h5 className="fw-bold text-dark mb-1">Make Payment</h5>
              <p className="text-muted small mb-0">Pay for approved bookings via Razorpay, UPI, or Credit Card.</p>
            </div>
            <button
              className="btn btn-success rounded-pill px-3 fw-semibold"
              onClick={() => navigate("/customer/payments")}
            >
              <FaCreditCard className="me-1" /> Pay Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;