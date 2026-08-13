import React, { useState, useEffect } from "react";
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCity, FaGlobe, FaSave, FaCheckCircle, FaEdit, FaTimes, FaShieldAlt } from "react-icons/fa";
import SuccessModal from "../../components/common/SuccessModal";
import AuthService from "../../services/AuthService";

const MyProfile = () => {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    address: "",
    state: "",
  });

  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);

      let apiProfile = null;
      try {
        const res = await AuthService.getProfile();
        if (res && res.data) {
          apiProfile = res.data;
        } else if (res) {
          apiProfile = res;
        }
      } catch (apiErr) {
        console.warn("Could not fetch profile from backend API, using local storage:", apiErr);
      }

      const userStr = localStorage.getItem("user");
      const savedProfileStr = localStorage.getItem("eventsphere_profile_details");
      const storedName = localStorage.getItem("name");
      const storedEmail = localStorage.getItem("email");

      let storedUser = {};
      if (userStr) {
        try { storedUser = JSON.parse(userStr); } catch (e) {}
      }

      let savedProfile = {};
      if (savedProfileStr) {
        try { savedProfile = JSON.parse(savedProfileStr); } catch (e) {}
      }

      const name = apiProfile?.name || savedProfile.name || storedUser.name || storedName || "";
      const email = apiProfile?.email || savedProfile.email || storedUser.email || storedEmail || "";
      const phone = apiProfile?.phone || savedProfile.phone || storedUser.phone || "";
      const city = apiProfile?.customerCity || apiProfile?.vendorCity || savedProfile.city || storedUser.city || "";
      const address = apiProfile?.customerAddr || apiProfile?.address || savedProfile.address || storedUser.address || "";
      const state = apiProfile?.customerState || apiProfile?.state || savedProfile.state || storedUser.state || "";

      setProfile({
        name,
        email,
        phone,
        city,
        address,
        state,
      });
    } catch (err) {
      console.warn("Error setting profile details:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setIsEditing(false);
      localStorage.setItem("name", profile.name);
      localStorage.setItem("email", profile.email);
      localStorage.setItem("user", JSON.stringify({ name: profile.name, email: profile.email, phone: profile.phone, city: profile.city, address: profile.address, state: profile.state }));
      localStorage.setItem("eventsphere_profile_details", JSON.stringify(profile));
      setShowSuccessModal(true);
    }, 400);
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3 text-muted">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid py-3">
      {/* Header Bar */}
      <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom">
        <div>
          <h3 className="fw-bold text-dark mb-1">My Account & Profile</h3>
          <p className="text-muted mb-0">View and update your personal contact details and event location</p>
        </div>
        <div>
          {!isEditing ? (
            <button
              className="btn btn-primary rounded-pill px-4 py-2 fw-bold shadow-sm d-flex align-items-center gap-2"
              onClick={() => setIsEditing(true)}
            >
              <FaEdit /> Edit Profile
            </button>
          ) : (
            <button
              className="btn btn-outline-secondary rounded-pill px-4 py-2 fw-bold d-flex align-items-center gap-2"
              onClick={() => setIsEditing(false)}
            >
              <FaTimes /> Cancel
            </button>
          )}
        </div>
      </div>

      <div className="row g-4">
        {/* Left Column Profile Identity Card */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 text-center bg-white h-100">
            <div
              className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3 shadow-sm border border-4 border-white"
              style={{ width: "90px", height: "90px", fontSize: "36px", fontWeight: "bold" }}
            >
              {profile.name ? profile.name.trim().charAt(0).toUpperCase() : "C"}
            </div>
            <h4 className="fw-bold text-dark mb-1">{profile.name}</h4>
            <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-1 fw-semibold mx-auto mb-3">
              <FaCheckCircle className="me-1" /> Verified Customer Account
            </span>

            <hr className="my-3 opacity-25" />

            <div className="text-start space-y-3">
              <div className="d-flex align-items-center mb-3">
                <div className="bg-primary-subtle text-primary p-2 rounded-circle me-3">
                  <FaEnvelope size={16} />
                </div>
                <div>
                  <small className="text-muted d-block" style={{ fontSize: "11px" }}>Email Address</small>
                  <strong className="text-dark small font-monospace">{profile.email}</strong>
                </div>
              </div>

              <div className="d-flex align-items-center mb-3">
                <div className="bg-success-subtle text-success p-2 rounded-circle me-3">
                  <FaPhone size={16} />
                </div>
                <div>
                  <small className="text-muted d-block" style={{ fontSize: "11px" }}>Phone Contact</small>
                  <strong className="text-dark small">{profile.phone}</strong>
                </div>
              </div>

              <div className="d-flex align-items-center mb-3">
                <div className="bg-info-subtle text-info p-2 rounded-circle me-3">
                  <FaCity size={16} />
                </div>
                <div>
                  <small className="text-muted d-block" style={{ fontSize: "11px" }}>Location</small>
                  <strong className="text-dark small">{profile.city}, {profile.state}</strong>
                </div>
              </div>

              <div className="d-flex align-items-center">
                <div className="bg-warning-subtle text-warning p-2 rounded-circle me-3">
                  <FaMapMarkerAlt size={16} />
                </div>
                <div>
                  <small className="text-muted d-block" style={{ fontSize: "11px" }}>Default Address</small>
                  <strong className="text-dark small">{profile.address}</strong>
                </div>
              </div>
            </div>

            <div className="mt-4 p-3 rounded-3 bg-light text-muted border text-start">
              <div className="d-flex align-items-center gap-2 text-dark fw-bold mb-1">
                <FaShieldAlt className="text-primary" /> <small>Secure Account</small>
              </div>
              <small style={{ fontSize: "12px" }}>All event booking confirmation receipts and vouchers will be sent to your registered email address.</small>
            </div>
          </div>
        </div>

        {/* Right Column Profile Form / Details */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm rounded-4 p-4 p-lg-5 bg-white">
            <h4 className="fw-bold text-dark mb-4 border-bottom pb-3">
              {isEditing ? "Edit Personal Details" : "Personal Information Summary"}
            </h4>

            {!isEditing ? (
              /* View Mode */
              <div>
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <div className="p-3 bg-light rounded-3 border">
                      <small className="text-muted d-block mb-1">Full Name</small>
                      <h6 className="fw-bold text-dark mb-0">{profile.name}</h6>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="p-3 bg-light rounded-3 border">
                      <small className="text-muted d-block mb-1">Email Address</small>
                      <h6 className="fw-bold text-dark font-monospace mb-0">{profile.email}</h6>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="p-3 bg-light rounded-3 border">
                      <small className="text-muted d-block mb-1">Phone Number</small>
                      <h6 className="fw-bold text-dark mb-0">{profile.phone}</h6>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="p-3 bg-light rounded-3 border">
                      <small className="text-muted d-block mb-1">City</small>
                      <h6 className="fw-bold text-dark mb-0">{profile.city}</h6>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="p-3 bg-light rounded-3 border">
                      <small className="text-muted d-block mb-1">State</small>
                      <h6 className="fw-bold text-dark mb-0">{profile.state}</h6>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="p-3 bg-light rounded-3 border">
                      <small className="text-muted d-block mb-1">Default Event Address</small>
                      <h6 className="fw-bold text-dark mb-0">{profile.address}</h6>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Edit Mode Form */
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold text-secondary">Full Name *</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-0"><FaUser className="text-primary" /></span>
                      <input
                        type="text"
                        className="form-control bg-light border-0 py-2.5 fw-semibold"
                        value={profile.name}
                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold text-secondary">Email Address (Read Only)</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-0"><FaEnvelope className="text-muted" /></span>
                      <input
                        type="email"
                        className="form-control bg-light border-0 py-2.5 font-monospace text-muted"
                        value={profile.email}
                        disabled
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold text-secondary">Phone Number *</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-0"><FaPhone className="text-success" /></span>
                      <input
                        type="text"
                        className="form-control bg-light border-0 py-2.5 fw-semibold"
                        value={profile.phone}
                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold text-secondary">City *</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-0"><FaCity className="text-info" /></span>
                      <input
                        type="text"
                        className="form-control bg-light border-0 py-2.5 fw-semibold"
                        value={profile.city}
                        onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold text-secondary">State *</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-0"><FaGlobe className="text-primary" /></span>
                      <input
                        type="text"
                        className="form-control bg-light border-0 py-2.5 fw-semibold"
                        value={profile.state}
                        onChange={(e) => setProfile({ ...profile, state: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold text-secondary">Default Event Address</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-0"><FaMapMarkerAlt className="text-danger" /></span>
                      <input
                        type="text"
                        className="form-control bg-light border-0 py-2.5 fw-semibold"
                        value={profile.address}
                        onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-top d-flex justify-content-end gap-3">
                  <button
                    type="button"
                    className="btn btn-light rounded-pill px-4 py-2.5 fw-semibold"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary rounded-pill px-5 py-2.5 fw-bold shadow-sm"
                    disabled={saving}
                  >
                    <FaSave className="me-2" /> {saving ? "Saving Details..." : "Save Profile Details"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <SuccessModal
        show={showSuccessModal}
        title="Profile Updated Successfully! 🎉"
        message="Your profile details have been saved!"
        buttonText="Great, Got It →"
        onConfirm={() => setShowSuccessModal(false)}
      />
    </div>
  );
};

export default MyProfile;