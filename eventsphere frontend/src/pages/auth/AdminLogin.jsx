import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaShieldAlt, FaEnvelope, FaLock, FaArrowRight } from "react-icons/fa";
import AuthService from "../../services/AuthService";
import { useAuth } from "../../context/AuthContext";
import SuccessModal from "../../components/common/SuccessModal";

const AdminLogin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("admin@eventsphere.com");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [adminName, setAdminName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error("Please enter admin credentials.");
      return;
    }

    try {
      setLoading(true);
      const res = await AuthService.login({ email: email.trim(), password: password.trim() });

      if (res.role !== "ROLE_ADMIN") {
        toast.error("Access Denied: Only Super Administrators can log in to the Admin Command Center.");
        return;
      }

      login(res);
      setAdminName(res.name || "Super Admin");
      setShowSuccess(true);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Invalid Admin email or password. Super admin default is admin@eventsphere.com.");
    } finally {
      setLoading(false);
    }
  };

  const handleModalConfirm = () => {
    setShowSuccess(false);
    navigate("/admin/dashboard");
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center py-5 px-3"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)",
      }}
    >
      <div className="container" style={{ maxWidth: "460px" }}>
        <div className="card border-0 shadow-lg rounded-4 overflow-hidden bg-white">
          <div className="card-header bg-danger text-white text-center py-4 border-0">
            <span className="badge bg-white text-danger px-3 py-2 rounded-pill fw-bold mb-2">
              🛡️ SUPER ADMIN COMMAND CENTER
            </span>
            <h3 className="fw-bold text-white mb-1">Admin Portal Sign In</h3>
            <p className="text-light opacity-90 small mb-0">Platform Oversight, Vendors Audit & Revenue Metrics</p>
          </div>

          <div className="card-body p-4 p-md-5">

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="form-label fw-semibold text-dark">Admin Email Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0"><FaEnvelope className="text-danger" /></span>
                  <input
                    type="email"
                    className="form-control bg-light border-0 py-2"
                    placeholder="admin@eventsphere.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <label className="form-label fw-semibold text-dark mb-0">Super Admin Password</label>
                  <Link to="/forgot-password" className="text-danger small text-decoration-none fw-semibold">
                    Forgot Password?
                  </Link>
                </div>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0"><FaLock className="text-danger" /></span>
                  <input
                    type="password"
                    className="form-control bg-light border-0 py-2"
                    placeholder="Enter admin password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-danger btn-lg w-100 rounded-pill fw-bold py-3 shadow-sm"
                disabled={loading}
              >
                {loading ? "Verifying Authority..." : <>Authenticate Admin Console <FaArrowRight className="ms-2" /></>}
              </button>
            </form>

            <hr className="my-4" />

            <div className="text-center">
              <Link to="/" className="text-secondary small text-decoration-none">
                ← Back to EventSphere Public Home
              </Link>
            </div>
          </div>
        </div>
      </div>

      <SuccessModal
        show={showSuccess}
        title={`Admin Authentication Verified! 🛡️`}
        message={`Welcome ${adminName}. Authorizing Super Admin Command Center access...`}
        buttonText="Go to Admin Command Center →"
        onConfirm={handleModalConfirm}
      />
    </div>
  );
};

export default AdminLogin;
