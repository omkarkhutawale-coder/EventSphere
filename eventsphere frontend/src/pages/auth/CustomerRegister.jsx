import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaUser, FaEnvelope, FaPhone, FaLock, FaCity, FaArrowRight } from "react-icons/fa";
import AuthService from "../../services/AuthService";
import SuccessModal from "../../components/common/SuccessModal";

const CustomerRegister = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    city: "Mumbai",
  });

  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.password.trim()) {
      toast.error("Please fill all required fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        password: formData.password,
        role: "ROLE_CUSTOMER",
        city: formData.city,
      };

      await AuthService.register(payload);
      setShowSuccess(true);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Registration failed. Please check your inputs.");
    } finally {
      setLoading(false);
    }
  };

  const handleModalConfirm = () => {
    setShowSuccess(false);
    navigate("/login/customer");
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center py-5 px-3"
      style={{
        background: "linear-gradient(135deg, #0d6efd 0%, #0a58ca 40%, #6610f2 100%)",
      }}
    >
      <div className="container" style={{ maxWidth: "520px" }}>
        <div className="card border-0 shadow-lg rounded-4 overflow-hidden bg-white">
          <div className="card-header bg-dark text-white text-center py-4 border-0">
            <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold mb-2">
              🎉 CUSTOMER REGISTRATION
            </span>
            <h3 className="fw-bold text-white mb-1">Create Customer Account</h3>
            <p className="text-muted small mb-0">Join EventSphere to Discover & Book Top Vendors</p>
          </div>

          <div className="card-body p-4 p-md-5">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold text-dark">Full Name *</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0"><FaUser className="text-primary" /></span>
                  <input
                    type="text"
                    name="name"
                    className="form-control bg-light border-0"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold text-dark">Email Address *</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0"><FaEnvelope className="text-primary" /></span>
                  <input
                    type="email"
                    name="email"
                    className="form-control bg-light border-0"
                    placeholder="e.g. rahul@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold text-dark">Phone Number *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0"><FaPhone className="text-primary" /></span>
                    <input
                      type="text"
                      name="phone"
                      className="form-control bg-light border-0"
                      placeholder="10-digit mobile"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold text-dark">City</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0"><FaCity className="text-primary" /></span>
                    <input
                      type="text"
                      name="city"
                      className="form-control bg-light border-0"
                      placeholder="e.g. Pune / Mumbai"
                      value={formData.city}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              <div className="row g-3 mb-4">
                <div className="col-md-6">
                  <label className="form-label fw-semibold text-dark">Password *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0"><FaLock className="text-primary" /></span>
                    <input
                      type="password"
                      name="password"
                      className="form-control bg-light border-0"
                      placeholder="Password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold text-dark">Confirm Password *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0"><FaLock className="text-primary" /></span>
                    <input
                      type="password"
                      name="confirmPassword"
                      className="form-control bg-light border-0"
                      placeholder="Confirm"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg w-100 rounded-pill fw-bold py-3 shadow-sm"
                disabled={loading}
              >
                {loading ? "Registering..." : <>Register Customer Account <FaArrowRight className="ms-2" /></>}
              </button>
            </form>

            <hr className="my-4" />

            <div className="text-center">
              <p className="text-muted mb-2">Already registered?</p>
              <Link to="/login/customer" className="btn btn-outline-primary rounded-pill px-4 fw-semibold">
                Sign In as Customer
              </Link>
            </div>
          </div>
        </div>
      </div>

      <SuccessModal
        show={showSuccess}
        title="Customer Registration Successful! 🎉"
        message="Your account has been created cleanly. Please sign in to explore and book verified event vendors."
        buttonText="Proceed to Customer Login →"
        onConfirm={handleModalConfirm}
      />
    </div>
  );
};

export default CustomerRegister;
