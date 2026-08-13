import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaEnvelope, FaArrowRight, FaKey, FaCheckCircle } from "react-icons/fa";
import AuthService from "../../services/AuthService";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your registered email address.");
      return;
    }

    try {
      setLoading(true);
      const res = await AuthService.forgotPassword(email.trim());
      setSubmitted(true);
      toast.success(res.message || "Password reset link sent to your email!");
    } catch (err) {
      console.error("Forgot Password Error:", err);
      const errorMsg = err.response?.data?.message || "Failed to send reset link. Please verify your email address.";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center py-5 px-3"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #2563eb 100%)",
      }}
    >
      <div className="container" style={{ maxWidth: "480px" }}>
        <div className="card border-0 shadow-lg rounded-4 overflow-hidden bg-white">
          <div className="card-header bg-dark text-white text-center py-4 border-0">
            <div className="d-inline-flex align-items-center justify-content-center bg-primary bg-opacity-20 text-primary p-3 rounded-circle mb-3">
              <FaKey size={28} className="text-white" />
            </div>
            <h3 className="fw-bold text-white mb-1">Forgot Password?</h3>
            <p className="text-muted small mb-0">Enter your email to receive a password reset link</p>
          </div>

          <div className="card-body p-4 p-md-5">
            {submitted ? (
              <div className="text-center py-3">
                <div className="text-success mb-3">
                  <FaCheckCircle size={56} />
                </div>
                <h5 className="fw-bold text-dark mb-2">Check Your Email</h5>
                <p className="text-muted small mb-4">
                  If an account exists for <strong>{email}</strong>, we have sent instructions to reset your password.
                </p>
                <div className="alert alert-light border small text-muted text-start mb-4">
                  ⏱️ The password reset link will expire in <strong>1 hour</strong>. Check your inbox and spam folder.
                </div>
                <button
                  type="button"
                  className="btn btn-outline-primary rounded-pill w-100 fw-semibold py-2.5 mb-3"
                  onClick={() => setSubmitted(false)}
                >
                  Resend Link / Try Another Email
                </button>
                <Link to="/login" className="text-decoration-none small text-secondary fw-semibold">
                  ← Return to Login
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="form-label fw-semibold text-dark">Registered Email Address</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0">
                      <FaEnvelope className="text-primary" />
                    </span>
                    <input
                      type="email"
                      className="form-control bg-light border-0 py-2.5"
                      placeholder="e.g. user@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-lg w-100 rounded-pill fw-bold py-3 shadow-sm mb-4"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Sending Reset Link...
                    </>
                  ) : (
                    <>
                      Send Reset Link <FaArrowRight className="ms-2" />
                    </>
                  )}
                </button>

                <div className="text-center border-top pt-3">
                  <p className="text-muted small mb-2">Remembered your password?</p>
                  <div className="d-flex justify-content-center gap-3 flex-wrap">
                    <Link to="/login/customer" className="text-primary text-decoration-none small fw-semibold">
                      Customer Sign In
                    </Link>
                    <span className="text-muted">•</span>
                    <Link to="/login/vendor" className="text-primary text-decoration-none small fw-semibold">
                      Vendor Portal
                    </Link>
                    <span className="text-muted">•</span>
                    <Link to="/login/admin" className="text-primary text-decoration-none small fw-semibold">
                      Admin Portal
                    </Link>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
