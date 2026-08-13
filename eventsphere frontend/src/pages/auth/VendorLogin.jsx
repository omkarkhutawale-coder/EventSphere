import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaBuilding, FaEnvelope, FaLock, FaArrowRight } from "react-icons/fa";
import AuthService from "../../services/AuthService";
import { useAuth } from "../../context/AuthContext";
import SuccessModal from "../../components/common/SuccessModal";

const VendorLogin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [vendorName, setVendorName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error("Please enter both email and password.");
      return;
    }

    try {
      setLoading(true);
      const res = await AuthService.login({ email: email.trim(), password: password.trim() });

      if (res.role && res.role !== "ROLE_VENDOR") {
        toast.error(`Account belongs to ${res.role.replace("ROLE_", "")} portal. Please use the correct login portal.`);
        return;
      }

      login(res);
      setVendorName(res.name || "Vendor Partner");
      setShowSuccess(true);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Invalid vendor credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleModalConfirm = () => {
    setShowSuccess(false);
    navigate("/vendor/dashboard");
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center py-5 px-3"
      style={{
        background: "linear-gradient(135deg, #111827 0%, #1f2937 50%, #374151 100%)",
      }}
    >
      <div className="container" style={{ maxWidth: "460px" }}>
        <div className="card border-0 shadow-lg rounded-4 overflow-hidden bg-white">
          <div className="card-header bg-primary text-white text-center py-4 border-0">
            <span className="badge bg-white text-primary px-3 py-2 rounded-pill fw-bold mb-2">
              🏪 VENDOR PORTAL
            </span>
            <h3 className="fw-bold text-white mb-1">Vendor Partner Sign In</h3>
            <p className="text-light opacity-90 small mb-0">Manage Bookings, Listings & Client Requests</p>
          </div>

          <div className="card-body p-4 p-md-5">
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="form-label fw-semibold text-dark">Business Email Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0"><FaEnvelope className="text-primary" /></span>
                  <input
                    type="email"
                    className="form-control bg-light border-0 py-2"
                    placeholder="e.g. starlight@studio.com"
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
                {loading ? "Signing In..." : <>Access Vendor Dashboard <FaArrowRight className="ms-2" /></>}
              </button>
            </form>

            <hr className="my-4" />

            <div className="text-center">
              <p className="text-muted mb-2">Want to list your event services?</p>
              <Link to="/register/vendor" className="btn btn-outline-primary rounded-pill px-4 fw-semibold">
                Register as Vendor Partner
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
        title={`Welcome, ${vendorName}! 🎉`}
        message="Your Vendor Partner Authentication is verified. Redirecting to your Vendor Dashboard..."
        buttonText="Go to Vendor Portal →"
        onConfirm={handleModalConfirm}
      />
    </div>
  );
};

export default VendorLogin;
