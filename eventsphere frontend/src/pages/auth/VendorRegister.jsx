import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaBuilding, FaUser, FaEnvelope, FaPhone, FaLock, FaMapMarkerAlt, FaCity, FaGlobe, FaTag, FaArrowRight } from "react-icons/fa";
import AuthService from "../../services/AuthService";
import CategoryService from "../../services/CategoryService";
import SuccessModal from "../../components/common/SuccessModal";

const VendorRegister = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    bizname: "",
    addr: "",
    city: "Pune",
    state: "Maharashtra",
    catId: "",
  });

  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const data = await CategoryService.getAllCategories();
      if (Array.isArray(data)) setCategories(data);
    } catch (e) {
      console.warn("Could not load categories for vendor registration:", e);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.bizname.trim() || !formData.password.trim()) {
      toast.error("Please fill all required vendor details.");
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
        role: "ROLE_VENDOR",
        bizname: formData.bizname.trim(),
        addr: formData.addr.trim() || "Main Street",
        city: formData.city.trim() || "Pune",
        state: formData.state.trim() || "Maharashtra",
        catId: formData.catId ? Number(formData.catId) : 1,
      };

      await AuthService.register(payload);
      setShowSuccess(true);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Vendor Registration failed. Please check your inputs.");
    } finally {
      setLoading(false);
    }
  };

  const handleModalConfirm = () => {
    setShowSuccess(false);
    navigate("/login/vendor");
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center py-5 px-3"
      style={{
        background: "linear-gradient(135deg, #111827 0%, #1f2937 50%, #374151 100%)",
      }}
    >
      <div className="container" style={{ maxWidth: "620px" }}>
        <div className="card border-0 shadow-lg rounded-4 overflow-hidden bg-white">
          <div className="card-header bg-primary text-white text-center py-4 border-0">
            <span className="badge bg-white text-primary px-3 py-2 rounded-pill fw-bold mb-2">
              🏪 VENDOR ONBOARDING
            </span>
            <h3 className="fw-bold text-white mb-1">Vendor Partner Registration</h3>
            <p className="text-light opacity-90 small mb-0">Tell us about your business & event service category</p>
          </div>

          <div className="card-body p-4 p-md-5">
            <form onSubmit={handleSubmit}>
              <h5 className="fw-bold text-dark mb-3 border-bottom pb-2">1. Contact & Credentials</h5>
              
              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold text-dark">Owner Full Name *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0"><FaUser className="text-primary" /></span>
                    <input
                      type="text"
                      name="name"
                      className="form-control bg-light border-0"
                      placeholder="e.g. Roshan Pal"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold text-dark">Business Email *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0"><FaEnvelope className="text-primary" /></span>
                    <input
                      type="email"
                      name="email"
                      className="form-control bg-light border-0"
                      placeholder="starlight@studio.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="row g-3 mb-4">
                <div className="col-md-4">
                  <label className="form-label fw-semibold text-dark">Phone Number *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0"><FaPhone className="text-primary" /></span>
                    <input
                      type="text"
                      name="phone"
                      className="form-control bg-light border-0"
                      placeholder="7588468910"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="col-md-4">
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

                <div className="col-md-4">
                  <label className="form-label fw-semibold text-dark">Confirm *</label>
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

              <h5 className="fw-bold text-dark mb-3 border-bottom pb-2">2. Vendor Business Details</h5>

              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold text-dark">Business Name *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0"><FaBuilding className="text-primary" /></span>
                    <input
                      type="text"
                      name="bizname"
                      className="form-control bg-light border-0"
                      placeholder="e.g. Starlight Cine Studio"
                      value={formData.bizname}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold text-dark">Primary Service Category *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0"><FaTag className="text-primary" /></span>
                    <select
                      name="catId"
                      className="form-select bg-light border-0"
                      value={formData.catId}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Primary Category</option>
                      {categories.length > 0 ? (
                        categories.map((c) => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))
                      ) : (
                        <>
                          <option value="1">Photography</option>
                          <option value="2">Catering</option>
                          <option value="3">Decoration</option>
                          <option value="4">DJ & Sound</option>
                          <option value="5">Venue & Banquets</option>
                        </>
                      )}
                    </select>
                  </div>
                </div>
              </div>

              <div className="row g-3 mb-4">
                <div className="col-md-4">
                  <label className="form-label fw-semibold text-dark">City *</label>
                  <input
                    type="text"
                    name="city"
                    className="form-control bg-light border-0"
                    placeholder="e.g. Pune"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold text-dark">State *</label>
                  <input
                    type="text"
                    name="state"
                    className="form-control bg-light border-0"
                    placeholder="Maharashtra"
                    value={formData.state}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold text-dark">Street Address</label>
                  <input
                    type="text"
                    name="addr"
                    className="form-control bg-light border-0"
                    placeholder="FC Road, Deccan"
                    value={formData.addr}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg w-100 rounded-pill fw-bold py-3 shadow-sm"
                disabled={loading}
              >
                {loading ? "Registering Vendor..." : <>Submit Vendor Partner Application <FaArrowRight className="ms-2" /></>}
              </button>
            </form>

            <hr className="my-4" />

            <div className="text-center">
              <p className="text-muted mb-2">Already registered as a Vendor?</p>
              <Link to="/login/vendor" className="btn btn-outline-primary rounded-pill px-4 fw-semibold">
                Sign In to Vendor Portal
              </Link>
            </div>
          </div>
        </div>
      </div>

      <SuccessModal
        show={showSuccess}
        title="Vendor Registration Successful! 🎉"
        message="Your vendor partner account and business profile have been created. Please sign in to access your Vendor Dashboard."
        buttonText="Proceed to Vendor Login →"
        onConfirm={handleModalConfirm}
      />
    </div>
  );
};

export default VendorRegister;
