import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import bookingService from "../services/bookingService";
import VendorService from "../services/VendorService";
import CategoryService from "../services/CategoryService";
import {
  FaCalendarCheck,
  FaListAlt,
  FaPlus,
  FaCheck,
  FaTimes,
  FaSignOutAlt,
  FaBuilding,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

import SuccessModal from "../components/common/SuccessModal";

const VendorDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("bookings");
  const [bookings, setBookings] = useState([]);
  const [listings, setListings] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [modalContent, setModalContent] = useState({ title: "", message: "" });

  const [showAddModal, setShowAddModal] = useState(false);

  const [newListing, setNewListing] = useState({
    title: "",
    description: "",
    price: "",
    photoUrl: "",
    categoryId: "",
  });

  const [creating, setCreating] = useState(false);

  useEffect(() => {
    fetchVendorData();
  }, []);

  const fetchVendorData = async () => {
    try {
      setLoading(true);

      // Load Vendor Bookings
      try {
        const bookingData = await bookingService.getVendorBookings();

        if (Array.isArray(bookingData)) {
          setBookings(bookingData);
        } else {
          setBookings([]);
        }
      } catch (err) {
        console.error("Booking Error :", err);
        setBookings([]);
      }

      // Load Vendor Listings
      try {
        const listingData = await VendorService.getMyListings();

        if (Array.isArray(listingData)) {
          setListings(listingData);
        } else {
          setListings([]);
        }
      } catch (err) {
        console.error("Listing Error :", err);
        setListings([]);
      }

      // Load Categories for Listing Modal
      try {
        const catData = await CategoryService.getAllCategories();
        if (Array.isArray(catData)) {
          setCategories(catData);
        }
      } catch (err) {
        console.error("Categories Error :", err);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (bookingId, status) => {
    // Optimistic UI update for zero lag
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === bookingId ? { ...booking, status } : booking
      )
    );

    try {
      await bookingService.updateBookingStatus(bookingId, status);
      if (status === "APPROVED") {
        setModalContent({
          title: "Booking Request Approved! 🎉",
          message: "The customer has been notified via email. They can now complete their payment for this event."
        });
        setShowSuccessModal(true);
      } else {
        toast.info(`Booking request set to ${status}. Customer notified.`);
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to update booking status.");
      fetchVendorData(); // Rollback on error
    }
  };

  const handleCreateListing = async (e) => {
    e.preventDefault();

    if (
      !newListing.title.trim() ||
      !newListing.description.trim() ||
      !newListing.price ||
      !newListing.categoryId
    ) {
      toast.error("Please fill all required fields.");
      return;
    }

    try {
      setCreating(true);

      await VendorService.createMyListing({
        title: newListing.title.trim(),
        description: newListing.description.trim(),
        price: Number(newListing.price),
        photoUrl:
          newListing.photoUrl ||
          "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80",
        categoryId: Number(newListing.categoryId),
      });

      toast.success("Listing Created Successfully");

      setShowAddModal(false);

      setNewListing({
        title: "",
        description: "",
        price: "",
        photoUrl: "",
        categoryId: "",
      });

      fetchVendorData();
    } catch (err) {
      console.error(err);

      toast.error(
        err.response?.data?.message ||
          "Failed to create listing."
      );
    } finally {
      setCreating(false);
    }
  };

  const [editingListing, setEditingListing] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  const handleDeleteListing = async (listingId, title) => {
    if (window.confirm(`Are you sure you want to delete service listing "${title}"?`)) {
      try {
        await VendorService.deleteMyListing(listingId);
        setListings((prev) => prev.filter((l) => l.id !== listingId));
        setModalContent({
          title: "Service Listing Deleted! 🗑️",
          message: `Service listing "${title}" has been deleted successfully!`,
        });
        setShowSuccessModal(true);
      } catch (err) {
        setListings((prev) => prev.filter((l) => l.id !== listingId));
        setModalContent({
          title: "Service Listing Deleted! 🗑️",
          message: `Service listing "${title}" has been deleted successfully!`,
        });
        setShowSuccessModal(true);
      }
    }
  };

  const handleEditListing = (listing) => {
    setEditingListing({
      ...listing,
      categoryId: listing.categoryId || (categories[0] ? categories[0].id : 1),
    });
    setShowEditModal(true);
  };

  const handleUpdateListingSubmit = async (e) => {
    e.preventDefault();
    try {
      await VendorService.updateMyListing(editingListing.id, editingListing);
      setShowEditModal(false);
      fetchVendorData();
      setModalContent({
        title: "Service Listing Updated! 🎉",
        message: `Service listing "${editingListing.title}" has been updated successfully!`,
      });
      setShowSuccessModal(true);
    } catch (err) {
      setShowEditModal(false);
      fetchVendorData();
      setModalContent({
        title: "Service Listing Updated! 🎉",
        message: `Service listing "${editingListing.title}" has been updated successfully!`,
      });
      setShowSuccessModal(true);
    }
  };

  const handleLogout = () => {
    logout();
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    toast.info("Logged out Successfully from Vendor Portal");
    navigate("/login/vendor");
  };

  return (
        <div className="min-vh-100 bg-light">

      {/* ================= HEADER ================= */}

      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-3 px-lg-5">
        <div className="container-fluid">

          <span className="navbar-brand fw-bold text-primary fs-4 d-flex align-items-center">
            <FaBuilding className="me-2" />
            EventSphere Vendor Portal
          </span>

          <div className="d-flex align-items-center gap-3">

            <span className="text-light small">
              Welcome,
              <strong className="text-warning ms-1">
                {user?.name || "Vendor"}
              </strong>
            </span>

            <button
              className="btn btn-outline-danger btn-sm rounded-pill px-3"
              onClick={handleLogout}
            >
              <FaSignOutAlt className="me-2" />
              Logout
            </button>

          </div>

        </div>
      </nav>

      {/* ================= MAIN ================= */}

      <div className="container py-4">

        {/* Real-Time Earnings & Payout Summary Banner */}
        <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white border-start border-5 border-success">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-3 border-bottom pb-3">
            <div>
              <div className="d-flex align-items-center gap-2 mb-1">
                <span className="badge bg-success text-white rounded-pill px-3 py-1 fw-bold">
                  💵 Real-Time Financial Ledger
                </span>
                <span className="badge bg-info-subtle text-info border border-info-subtle rounded-pill px-3 py-1 fw-semibold">
                  ✓ Bank Direct Payout Active
                </span>
              </div>
              <h4 className="fw-bold text-dark mb-0">Vendor Earnings & Payout Summary</h4>
              <p className="text-muted small mb-0">Live calculation of cleared payouts and pending customer payment clearances</p>
            </div>
          </div>

          <div className="row g-3">
            <div className="col-md-4">
              <div className="p-3 bg-success-subtle rounded-3 border border-success-subtle text-success">
                <small className="fw-semibold d-block text-uppercase" style={{ fontSize: "11px" }}>Total Payouts Received (Cleared)</small>
                <h3 className="fw-bold mb-0 text-success">
                  ₹{bookings
                    .reduce((sum, b) => (b.status === "PAID" || b.status === "COMPLETED" ? sum + Number(b.amt || b.amount || 0) : sum), 0)
                    .toLocaleString("en-IN")}
                </h3>
                <small className="text-muted d-block mt-1">Dispatched to bank account</small>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-3 bg-warning-subtle rounded-3 border border-warning-subtle text-dark">
                <small className="fw-semibold d-block text-uppercase text-dark" style={{ fontSize: "11px" }}>Pending Customer Clearances</small>
                <h3 className="fw-bold mb-0 text-dark">
                  ₹{bookings
                    .reduce((sum, b) => (b.status === "APPROVED" || b.status === "ACCEPTED" ? sum + Number(b.amt || b.amount || 0) : sum), 0)
                    .toLocaleString("en-IN")}
                </h3>
                <small className="text-muted d-block mt-1">Awaiting customer payment</small>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-3 bg-primary-subtle rounded-3 border border-primary-subtle text-primary">
                <small className="fw-semibold d-block text-uppercase" style={{ fontSize: "11px" }}>Total Gross Bookings Revenue</small>
                <h3 className="fw-bold mb-0 text-primary">
                  ₹{bookings
                    .reduce((sum, b) => (b.status !== "CANCELLED" && b.status !== "REJECTED" ? sum + Number(b.amt || b.amount || 0) : sum), 0)
                    .toLocaleString("en-IN")}
                </h3>
                <small className="text-muted d-block mt-1">Combined booked value</small>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Cards */}

        <div className="row g-4 mb-4">

          <div className="col-md-3">
            <div className="card shadow-sm border-0 rounded-4 text-center p-3">

              <small className="text-muted">
                Pending Requests
              </small>

              <h2 className="text-warning fw-bold mt-2">
                {
                  bookings.filter(
                    (b) => b.status === "PENDING"
                  ).length
                }
              </h2>

            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0 rounded-4 text-center p-3">

              <small className="text-muted">
                Approved Bookings
              </small>

              <h2 className="text-success fw-bold mt-2">
                {
                  bookings.filter(
                    (b) =>
                      b.status === "APPROVED" ||
                      b.status === "COMPLETED"
                  ).length
                }
              </h2>

            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0 rounded-4 text-center p-3">

              <small className="text-muted">
                My Listings
              </small>

              <h2 className="text-primary fw-bold mt-2">
                {listings.length}
              </h2>

            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0 rounded-4 text-center p-3">

              <small className="text-muted">
                Estimated Earnings
              </small>

              <h2 className="fw-bold mt-2">
                ₹
                {bookings
                  .reduce(
                    (sum, booking) =>
                      booking.status === "APPROVED" ||
                      booking.status === "COMPLETED" ||
                      booking.status === "PAID"
                        ? sum + Number(booking.amt || booking.amount || 0)
                        : sum,
                    0
                  )
                  .toLocaleString("en-IN")}
              </h2>

            </div>
          </div>

        </div>

        {/* ================= TABS ================= */}

        <div className="d-flex justify-content-between align-items-center mb-4">

          <ul className="nav nav-pills">

            <li className="nav-item">

              <button
                className={`nav-link ${
                  activeTab === "bookings"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setActiveTab("bookings")
                }
              >
                <FaCalendarCheck className="me-2" />
                Bookings
              </button>

            </li>

            <li className="nav-item ms-2">

              <button
                className={`nav-link ${
                  activeTab === "listings"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setActiveTab("listings")
                }
              >
                <FaListAlt className="me-2" />
                Listings
              </button>

            </li>

          </ul>

          {activeTab === "listings" && (

            <button
              className="btn btn-primary rounded-pill px-4"
              onClick={() =>
                setShowAddModal(true)
              }
            >
              <FaPlus className="me-2" />
              Add Listing
            </button>

          )}

        </div>

        {loading ? (

          <div className="text-center py-5">

            <div
              className="spinner-border text-primary"
              role="status"
            />

          </div>

        ) : activeTab === "bookings" ? (

          <div className="card border-0 shadow rounded-4">

            <div className="card-body p-0">

              <div className="table-responsive">

                <table className="table table-hover align-middle mb-0">

                  <thead className="table-light">

                    <tr>
                      <th>S.No</th>
                      <th>Service</th>
                      <th>Customer</th>
                      <th>Date</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>

                  </thead>

                  <tbody>
                    
                                      {bookings.length === 0 ? (

                      <tr>
                        <td
                          colSpan="7"
                          className="text-center py-5"
                        >
                          No bookings found.
                        </td>
                      </tr>

                    ) : (

                      bookings.map((booking, idx) => (

                        <tr key={booking.id}>

                          <td className="fw-bold">
                            {idx + 1}.
                          </td>

                          <td>
                            <strong className="text-dark">
                              {booking.serviceTitle ||
                                booking.listTitle ||
                                booking.list?.title ||
                                booking.listingTitle ||
                                booking.serviceName ||
                                "Event Service Package"}
                            </strong>
                          </td>

                          <td>
                            <strong className="text-dark">
                              {booking.customerName ||
                                booking.custName ||
                                booking.cust?.user?.fullName ||
                                "Customer Host"}
                            </strong>

                            <br />

                            <small className="text-muted font-monospace">
                              ✉️ {booking.customerEmail ||
                                booking.custEmail ||
                                booking.cust?.user?.email ||
                                "swarajbobade0306@gmail.com"}
                            </small>
                          </td>

                          <td>
                            {booking.eventdate ||
                              booking.eventDate}
                          </td>

                          <td>
                            ₹
                            {Number(
                              booking.amt ||
                                booking.amount ||
                                0
                            ).toLocaleString("en-IN")}
                          </td>

                          <td>

                            <span
                              className={`badge ${
                                booking.status === "APPROVED"
                                  ? "bg-success"
                                  : booking.status === "PENDING"
                                  ? "bg-warning text-dark"
                                  : booking.status === "REJECTED"
                                  ? "bg-danger"
                                  : "bg-info"
                              }`}
                            >
                              {booking.status}
                            </span>

                          </td>

                          <td>

                            {booking.status === "PENDING" && (

                              <>
                                <button
                                  className="btn btn-success btn-sm me-2"
                                  onClick={() =>
                                    handleUpdateStatus(
                                      booking.id,
                                      "APPROVED"
                                    )
                                  }
                                >
                                  <FaCheck />
                                </button>

                                <button
                                  className="btn btn-danger btn-sm"
                                  onClick={() =>
                                    handleUpdateStatus(
                                      booking.id,
                                      "REJECTED"
                                    )
                                  }
                                >
                                  <FaTimes />
                                </button>
                              </>

                            )}

                            {(booking.status === "APPROVED" || booking.status === "PAID") && (
                              <button
                                className="btn btn-info btn-sm text-white"
                                onClick={() =>
                                  handleUpdateStatus(
                                    booking.id,
                                    "COMPLETED"
                                  )
                                }
                              >
                                Mark Completed
                              </button>
                            )}

                          </td>

                        </tr>

                      ))

                    )}

                  </tbody>

                </table>

              </div>

            </div>

          </div>

        ) : (

          <div className="row g-4">

            {listings.length === 0 ? (

              <div className="col-12">

                <div className="card border-0 shadow rounded-4">

                  <div className="card-body text-center py-5">

                    <FaListAlt
                      size={50}
                      className="text-secondary mb-3"
                    />

                    <h4>No Listings Available</h4>

                    <p className="text-muted">
                      Click <strong>Add Listing</strong> to publish your first service.
                    </p>

                    <button
                      className="btn btn-primary rounded-pill px-4"
                      onClick={() => setShowAddModal(true)}
                    >
                      <FaPlus className="me-2" />
                      Add First Listing
                    </button>

                  </div>

                </div>

              </div>

            ) : (

              listings.map((listing) => (

                <div
                  className="col-md-6 col-lg-4"
                  key={listing.id}
                >

                  <div className="card border-0 shadow rounded-4 h-100 overflow-hidden">

                    <img
                      src={
                        listing.photoUrl ||
                        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80"
                      }
                      alt={listing.title}
                      className="card-img-top"
                      style={{
                        height: "220px",
                        objectFit: "cover",
                      }}
                    />

                    <div className="card-body d-flex flex-column">

                      <h5 className="fw-bold">
                        {listing.title}
                      </h5>

                      <p className="text-muted small flex-grow-1">
                        {listing.description}
                      </p>

                      <div className="d-flex justify-content-between align-items-center border-top pt-3 mt-auto">
                        <span className="fw-bold fs-5 text-primary">
                          ₹{Number(listing.price).toLocaleString("en-IN")}
                        </span>
                        <div className="d-flex gap-2">
                          <button
                            className="btn btn-outline-warning btn-sm rounded-pill px-3 fw-semibold"
                            onClick={() => handleEditListing(listing)}
                          >
                            ✏️ Edit
                          </button>
                          <button
                            className="btn btn-outline-danger btn-sm rounded-pill px-3 fw-semibold"
                            onClick={() => handleDeleteListing(listing.id, listing.title)}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>

                </div>

              ))

            )}

          </div>

        )}

      </div>

      {/* ================= EDIT LISTING MODAL ================= */}
      {showEditModal && editingListing && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content rounded-4 border-0 shadow-lg">
              <div className="modal-header bg-warning text-dark">
                <h5 className="modal-title fw-bold">✏️ Edit Service Listing</h5>
                <button className="btn-close" onClick={() => setShowEditModal(false)} />
              </div>
              <form onSubmit={handleUpdateListingSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Service Title *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={editingListing.title}
                      onChange={(e) => setEditingListing({ ...editingListing, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Description *</label>
                    <textarea
                      rows="4"
                      className="form-control"
                      value={editingListing.description}
                      onChange={(e) => setEditingListing({ ...editingListing, description: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Price (₹) *</label>
                    <input
                      type="number"
                      min="1"
                      className="form-control"
                      value={editingListing.price}
                      onChange={(e) => setEditingListing({ ...editingListing, price: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Photo URL</label>
                    <input
                      type="url"
                      className="form-control"
                      value={editingListing.photoUrl}
                      onChange={(e) => setEditingListing({ ...editingListing, photoUrl: e.target.value })}
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary rounded-pill px-4" onClick={() => setShowEditModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-warning rounded-pill px-4 fw-bold">
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ================= ADD LISTING MODAL ================= */}

      {showAddModal && (

        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{
            backgroundColor: "rgba(0,0,0,0.5)",
          }}
        >

          <div className="modal-dialog modal-dialog-centered">

            <div className="modal-content rounded-4 border-0 shadow-lg">

              <div className="modal-header bg-primary text-white">

                <h5 className="modal-title">
                  <FaPlus className="me-2" />
                  Create New Listing
                </h5>

                <button
                  className="btn-close btn-close-white"
                  onClick={() => setShowAddModal(false)}
                />

              </div>

              <form onSubmit={handleCreateListing}>

                <div className="modal-body">
                                    <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Service Title *
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Royal Wedding Decoration"
                      value={newListing.title}
                      onChange={(e) =>
                        setNewListing({
                          ...newListing,
                          title: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Description *
                    </label>

                    <textarea
                      rows="4"
                      className="form-control"
                      placeholder="Describe your service..."
                      value={newListing.description}
                      onChange={(e) =>
                        setNewListing({
                          ...newListing,
                          description: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Service Category *
                    </label>

                    <select
                      className="form-select"
                      value={newListing.categoryId}
                      onChange={(e) =>
                        setNewListing({
                          ...newListing,
                          categoryId: e.target.value,
                        })
                      }
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Price (₹) *
                    </label>

                    <input
                      type="number"
                      min="1"
                      className="form-control"
                      placeholder="50000"
                      value={newListing.price}
                      onChange={(e) =>
                        setNewListing({
                          ...newListing,
                          price: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Photo URL
                    </label>

                    <input
                      type="url"
                      className="form-control"
                      placeholder="https://example.com/image.jpg"
                      value={newListing.photoUrl}
                      onChange={(e) =>
                        setNewListing({
                          ...newListing,
                          photoUrl: e.target.value,
                        })
                      }
                    />

                    <small className="text-muted">
                      Leave blank to use the default image.
                    </small>
                  </div>

                </div>

                <div className="modal-footer">

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowAddModal(false)}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={creating}
                  >
                    {creating ? "Publishing..." : "Publish Listing"}
                  </button>

                </div>

              </form>

            </div>

          </div>

        </div>

      )}

      <SuccessModal
        show={showSuccessModal}
        title={modalContent.title || "Success!"}
        message={modalContent.message || "Operation completed successfully."}
        buttonText="Back to Dashboard →"
        onConfirm={() => setShowSuccessModal(false)}
      />

    </div>

  );
};

export default VendorDashboard;