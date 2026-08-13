import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaLock, FaCheckCircle, FaExclamationTriangle, FaArrowRight } from "react-icons/fa";
import AuthService from "../../services/AuthService";

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  useEffect(() => {
    if (!token) {
      toast.error("Invalid or missing password reset token.");
    }
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      toast.error("No valid reset token found in URL.");
      return;
    }

    if (!newPassword || newPassword.length < 8) {
      toast.error("Password must be at least 8 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match. Please re-enter.");
      return;
    }

    try {
      setLoading(true);
      const res = await AuthService.resetPassword(token, newPassword);
      setResetSuccess(true);
      toast.success(res.message || "Password updated successfully!");

      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } catch (err) {
      console.error("Reset Password Error:", err);
      const errorMsg = err.response?.data?.message || "Failed to reset password. Link may be expired or already used.";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center py-5 px-3"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #10b981 100%)",
      }}
    >
      <div className="container" style={{ maxWidth: "480px" }}>
        <div className="card border-0 shadow-lg rounded-4 overflow-hidden bg-white">
          <div className="card-header bg-dark text-white text-center py-4 border-0">
            <div className="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-20 text-success p-3 rounded-circle mb-3">
              <FaLock size={28} className="text-white" />
            </div>
            <h3 className="fw-bold text-white mb-1">Reset Your Password</h3>
            <p className="text-muted small mb-0">Create a secure new password for your account</p>
          </div>

          <div className="card-body p-4 p-md-5">
            {!token ? (
              <div className="text-center py-4">
                <div className="text-danger mb-3">
                  <FaExclamationTriangle size={56} />
                </div>
                <h5 className="fw-bold text-dark mb-2">Invalid Reset Link</h5>
                <p className="text-muted small mb-4">
                  The password reset token is missing from the link URL or has expired.
                </p>
                <Link to="/forgot-password" className="btn btn-primary rounded-pill w-100 fw-semibold py-2.5">
                  Request New Reset Link →
                </Link>
              </div>
            ) : resetSuccess ? (
              <div className="text-center py-4">
                <div className="text-success mb-3">
                  <FaCheckCircle size={64} />
                </div>
                <h4 className="fw-bold text-dark mb-2">Password Reset Completed!</h4>
                <p className="text-muted small mb-4">
                  Your password has been changed securely. You will be redirected to the sign-in portal shortly.
                </p>
                <button
                  type="button"
                  className="btn btn-success rounded-pill w-100 fw-semibold py-2.5"
                  onClick={() => navigate("/login")}
                >
                  Proceed to Sign In Now <FaArrowRight className="ms-2" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold text-dark">New Password</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0">
                      <FaLock className="text-primary" />
                    </span>
                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control bg-light border-0 py-2.5"
                      placeholder="Minimum 8 characters"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      minLength={8}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold text-dark">Confirm New Password</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0">
                      <FaLock className="text-primary" />
                    </span>
                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control bg-light border-0 py-2.5"
                      placeholder="Re-enter new password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      minLength={8}
                      required
                    />
                  </div>
                </div>

                <div className="form-check mb-4">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="showPassCheck"
                    checked={showPassword}
                    onChange={(e) => setShowPassword(e.target.checked)}
                  />
                  <label className="form-check-label text-muted small" htmlFor="showPassCheck">
                    Show Passwords
                  </label>
                </div>

                <button
                  type="submit"
                  className="btn btn-success btn-lg w-100 rounded-pill fw-bold py-3 shadow-sm mb-4"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Updating Password...
                    </>
                  ) : (
                    "Reset Password & Sign In"
                  )}
                </button>

                <div className="text-center border-top pt-3">
                  <Link to="/login" className="text-decoration-none small text-secondary fw-semibold">
                    ← Cancel and Back to Login
                  </Link>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
