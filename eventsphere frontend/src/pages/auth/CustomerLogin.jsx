import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaUserCheck, FaEnvelope, FaLock, FaArrowRight, FaCalendarAlt } from "react-icons/fa";
import AuthService from "../../services/AuthService";
import { useAuth } from "../../context/AuthContext";
import SuccessModal from "../../components/common/SuccessModal";

const CustomerLogin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [userName, setUserName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error("Please enter both email and password.");
      return;
    }

    try {
      setLoading(true);
      const res = await AuthService.login({ email: email.trim(), password: password.trim() });

      if (res.role && res.role !== "ROLE_CUSTOMER") {
        toast.error(`Account belongs to ${res.role.replace("ROLE_", "")} portal. Please use the correct login portal.`);
        return;
      }

      login(res);
      setUserName(res.name || "Valued Customer");
      setShowSuccess(true);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Invalid customer credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleModalConfirm = () => {
    setShowSuccess(false);
    navigate("/customer/dashboard");
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center py-5 px-3"
      style={{
        background: "linear-gradient(135deg, #0d6efd 0%, #0a58ca 40%, #6610f2 100%)",
      }}
    >
      <div className="container" style={{ maxWidth: "460px" }}>
        <div className="card border-0 shadow-lg rounded-4 overflow-hidden bg-white">
          <div className="card-header bg-dark text-white text-center py-4 border-0">
            <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold mb-2">
              🎉 CUSTOMER PORTAL
            </span>
            <h3 className="fw-bold text-white mb-1">Customer Sign In</h3>
            <p className="text-muted small mb-0">Discover & Book Top Verified Event Vendors</p>
          </div>

          <div className="card-body p-4 p-md-5">
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="form-label fw-semibold text-dark">Email Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0"><FaEnvelope className="text-primary" /></span>
                  <input
                    type="email"
                    className="form-control bg-light border-0 py-2"
                    placeholder="e.g. rahul@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <label className="form-label fw-semibold text-dark mb-0">Password</label>
                  <Link to="/forgot-password" className="text-primary small text-decoration-none fw-semibold">
                    Forgot Password?
                  </Link>
                </div>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0"><FaLock className="text-primary" /></span>
                  <input
                    type="password"
                    className="form-control bg-light border-0 py-2"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg w-100 rounded-pill fw-bold py-3 shadow-sm"
                disabled={loading}
              >
                {loading ? "Signing In..." : <>Sign In to Customer Panel <FaArrowRight className="ms-2" /></>}
              </button>
            </form>

            <hr className="my-4" />

            <div className="text-center">
              <p className="text-muted mb-2">New to EventSphere?</p>
              <Link to="/register/customer" className="btn btn-outline-primary rounded-pill px-4 fw-semibold">
                Create Customer Account
              </Link>
            </div>

            <div className="text-center mt-3">
              <Link to="/" className="text-secondary small text-decoration-none">
                ← Back to EventSphere Home
              </Link>
            </div>
          </div>
        </div>
      </div>

      <SuccessModal
        show={showSuccess}
        title={`Welcome back, ${userName}!`}
        message="Your Customer Authentication is verified. Redirecting to your Customer Dashboard..."
        buttonText="Go to Customer Panel →"
        onConfirm={handleModalConfirm}
      />
    </div>
  );
};

export default CustomerLogin;
