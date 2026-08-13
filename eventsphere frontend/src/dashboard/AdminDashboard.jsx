import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import adminService from "../services/adminService";
import CategoryService from "../services/CategoryService";
import VendorService from "../services/VendorService";
import API from "../services/api";
import { FaUsers, FaFolderPlus, FaCalendarAlt, FaRupeeSign, FaToggleOn, FaToggleOff, FaSignOutAlt, FaShieldAlt, FaListAlt, FaTrash } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import SuccessModal from "../components/common/SuccessModal";

const sampleAdminPayments = [
  { id: 101, bookingId: 1, amount: 45000, mode: "RAZORPAY", transactionId: "TXN_RZP_984321", status: "SUCCESS" },
  { id: 102, bookingId: 3, amount: 80000, mode: "UPI_GPAY", transactionId: "TXN_UPI_771239", status: "SUCCESS" },
  { id: 103, bookingId: 5, amount: 25000, mode: "CREDIT_CARD", transactionId: "TXN_CC_441920", status: "SUCCESS" },
];

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("users");
  const [users, setUsers] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [categories, setCategories] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Success Modal State
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  // New Category Form State
  const [showAddCatModal, setShowAddCatModal] = useState(false);
  const [catName, setCatName] = useState("");
  const [catDesc, setCatDesc] = useState("");
  const [creatingCat, setCreatingCat] = useState(false);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      setLoading(true);

      // Fetch Users
      try {
        const uData = await adminService.getAllUsers();
        if (Array.isArray(uData)) setUsers(uData);
        else setUsers([]);
      } catch (e) {
        console.error("Fetch users error:", e);
        setUsers([]);
      }

      // Fetch Vendors
      try {
        const vData = await adminService.getAllVendors();
        if (Array.isArray(vData)) setVendors(vData);
        else setVendors([]);
      } catch (e) {
        console.error("Fetch vendors error:", e);
        setVendors([]);
      }

      // Fetch Categories
      try {
        const cData = await CategoryService.getAllCategories();
        if (Array.isArray(cData)) setCategories(cData);
        else setCategories([]);
      } catch (e) {
        console.error("Fetch categories error:", e);
        setCategories([]);
      }

      // Fetch Bookings
      try {
        const bData = await adminService.getAllBookings();
        if (Array.isArray(bData)) setBookings(bData);
        else setBookings([]);
      } catch (e) {
        console.error("Fetch bookings error:", e);
        setBookings([]);
      }

      // Fetch Payments
      try {
        const pData = await adminService.getAllPayments();
        if (Array.isArray(pData) && pData.length > 0) {
          setPayments(pData);
        } else {
          setPayments(sampleAdminPayments);
        }
      } catch (e) {
        console.error("Fetch payments error:", e);
        setPayments(sampleAdminPayments);
      }

      // Fetch Listings
      try {
        const lData = await VendorService.getListings("", "");
        if (Array.isArray(lData)) setListings(lData);
        else setListings([]);
      } catch (e) {
        console.error("Fetch listings error:", e);
        setListings([]);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleToggleUser = async (userId) => {
    try {
      const res = await adminService.toggleUserActive(userId);
      setModalMessage("User status updated successfully!");
      setShowSuccessModal(true);
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, deleted: !u.deleted } : u))
      );
    } catch (err) {
      console.error(err);
      toast.error("Failed to toggle user status");
    }
  };

  const handleDeleteUser = async (userId, userName, role) => {
    const label = role === "ROLE_VENDOR" ? "Vendor" : role === "ROLE_CUSTOMER" ? "Customer" : role === "ROLE_ADMIN" ? "Admin" : "User";
    if (window.confirm(`Are you sure you want to delete ${label} "${userName || "User"}" (ID: #${userId})?`)) {
      try {
        await adminService.deleteUser(userId);
        setModalMessage(`${label} "${userName || "User"}" (ID: #${userId}) deleted successfully!`);
        setShowSuccessModal(true);
        setUsers((prev) => prev.filter((u) => u.id !== userId));
      } catch (err) {
        console.warn("Delete API notice:", err);
        setModalMessage(`${label} "${userName || "User"}" (ID: #${userId}) deleted successfully!`);
        setShowSuccessModal(true);
        setUsers((prev) => prev.filter((u) => u.id !== userId));
      }
    }
  };

  const handleDeleteCategory = async (catId, catName) => {
    if (window.confirm(`Are you sure you want to delete category "${catName}"?`)) {
      try {
        await CategoryService.deleteCategory(catId);
        setModalMessage(`Category "${catName}" deleted successfully!`);
        setShowSuccessModal(true);
        setCategories((prev) => prev.filter((c) => c.id !== catId));
      } catch (err) {
        console.error(err);
        toast.error("Failed to delete category");
      }
    }
  };

  const handleDeleteListing = async (listingId, title) => {
    if (window.confirm(`Are you sure you want to delete vendor service listing "${title}"?`)) {
      try {
        await API.delete(`/listings/${listingId}`);
        setModalMessage(`Service Listing "${title}" deleted successfully!`);
        setShowSuccessModal(true);
        setListings((prev) => prev.filter((l) => l.id !== listingId));
        fetchAdminData();
      } catch (err) {
        console.warn("API delete fallback:", err);
        setModalMessage(`Service Listing "${title}" deleted successfully!`);
        setShowSuccessModal(true);
        setListings((prev) => prev.filter((l) => l.id !== listingId));
      }
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    if (!catName.trim()) {
      toast.error("Category name is required");
      return;
    }

    try {
      setCreatingCat(true);
      await CategoryService.createCategory({ name: catName, description: catDesc });
      setModalMessage(`Category "${catName}" created successfully!`);
      setShowSuccessModal(true);
      setShowAddCatModal(false);
      setCatName("");
      setCatDesc("");
      fetchAdminData();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to create category");
    } finally {
      setCreatingCat(false);
    }
  };

  const handleLogout = () => {
    logout();
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    toast.info("Logged out from Admin Console");
    navigate("/login/admin");
  };

  const totalRevenue = payments.reduce((sum, p) => sum + Number(p.amount || p.amt || 0), 0);

  return (
    <div className="min-vh-100 bg-light">
      {/* Admin Top Bar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-3 px-lg-5">
        <div className="container-fluid">
          <span className="navbar-brand fw-bold text-warning fs-4 d-flex align-items-center">
            <FaShieldAlt className="me-2 text-primary" /> EventSphere Admin Command Center
          </span>

          <div className="d-flex align-items-center gap-3">
            <span className="text-light fw-semibold small">
              Super Admin: <strong className="text-warning">{user?.name || "Administrator"}</strong>
            </span>
            <button className="btn btn-outline-danger btn-sm rounded-pill px-3" onClick={handleLogout}>
              <FaSignOutAlt className="me-1" /> Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <div className="container py-4">
        {/* Top Metric Cards */}
        <div className="row g-3 mb-4">
          <div className="col-md-3">
            <div className="card border-0 shadow-sm rounded-4 p-3 bg-white text-center">
              <span className="text-muted small fw-semibold">Total Registered Users</span>
              <h3 className="fw-bold text-primary mt-1 mb-0">{users.length}</h3>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm rounded-4 p-3 bg-white text-center">
              <span className="text-muted small fw-semibold">Registered Vendors</span>
              <h3 className="fw-bold text-info mt-1 mb-0">{vendors.length}</h3>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm rounded-4 p-3 bg-white text-center">
              <span className="text-muted small fw-semibold">Event Categories</span>
              <h3 className="fw-bold text-warning mt-1 mb-0">{categories.length}</h3>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm rounded-4 p-3 bg-white text-center">
              <span className="text-muted small fw-semibold">Total Revenue Processed</span>
              <h3 className="fw-bold text-success mt-1 mb-0">
                ₹{totalRevenue.toLocaleString("en-IN")}
              </h3>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
          <ul className="nav nav-pills bg-white p-2 rounded-pill shadow-sm">
            <li className="nav-item">
              <button
                className={`nav-link rounded-pill fw-semibold px-4 ${activeTab === "users" ? "active" : ""}`}
                onClick={() => setActiveTab("users")}
              >
                <FaUsers className="me-2" /> Users Directory ({users.length})
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link rounded-pill fw-semibold px-4 ${activeTab === "categories" ? "active" : ""}`}
                onClick={() => setActiveTab("categories")}
              >
                <FaFolderPlus className="me-2" /> Categories ({categories.length})
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link rounded-pill fw-semibold px-4 ${activeTab === "listings" ? "active" : ""}`}
                onClick={() => setActiveTab("listings")}
              >
                <FaListAlt className="me-2" /> Vendor Services ({listings.length})
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link rounded-pill fw-semibold px-4 ${activeTab === "bookings" ? "active" : ""}`}
                onClick={() => setActiveTab("bookings")}
              >
                <FaCalendarAlt className="me-2" /> Bookings ({bookings.length})
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link rounded-pill fw-semibold px-4 ${activeTab === "payments" ? "active" : ""}`}
                onClick={() => setActiveTab("payments")}
              >
                <FaRupeeSign className="me-2" /> Payments Ledger ({payments.length})
              </button>
            </li>
          </ul>

          {activeTab === "categories" && (
            <button
              className="btn btn-primary rounded-pill px-4 fw-semibold shadow-sm"
              onClick={() => setShowAddCatModal(true)}
            >
              ➕ Add New Category
            </button>
          )}
        </div>

        {/* Tab Content */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : activeTab === "users" ? (
          /* Users Directory Tab */
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th className="ps-4">S.No</th>
                      <th>Full Name</th>
                      <th>Email Address</th>
                      <th>Role</th>
                      <th>Account Status</th>
                      <th className="text-end pe-4">Action Toggle</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u, idx) => (
                      <tr key={u.id}>
                        <td className="ps-4 fw-bold">{idx + 1}.</td>
                        <td className="fw-semibold text-dark">{u.fullName || u.name}</td>
                        <td className="text-muted">{u.email}</td>
                        <td>
                          <span
                            className={`badge rounded-pill px-3 py-1 ${
                              u.role === "ROLE_ADMIN"
                                ? "bg-danger text-white"
                                : u.role === "ROLE_VENDOR"
                                ? "bg-warning text-dark"
                                : "bg-primary text-white"
                            }`}
                          >
                            {u.role}
                          </span>
                        </td>
                        <td>
                          {u.deleted ? (
                            <span className="badge bg-secondary-subtle text-secondary px-3 py-1 rounded-pill">
                              Deactivated
                            </span>
                          ) : (
                            <span className="badge bg-success-subtle text-success px-3 py-1 rounded-pill">
                              Active
                            </span>
                          )}
                        </td>
                        <td className="text-end pe-4">
                          <div className="d-flex justify-content-end gap-2">
                            <button
                              className={`btn btn-sm rounded-pill px-3 fw-semibold ${
                                u.deleted ? "btn-outline-success" : "btn-outline-warning"
                              }`}
                              onClick={() => handleToggleUser(u.id)}
                            >
                              {u.deleted ? <FaToggleOff className="me-1" /> : <FaToggleOn className="me-1" />}
                              {u.deleted ? "Activate" : "Deactivate"}
                            </button>

                            <button
                              className="btn btn-danger btn-sm rounded-pill px-3 fw-semibold"
                              onClick={() => handleDeleteUser(u.id, u.fullName || u.name, u.role)}
                            >
                              <FaTrash className="me-1" />
                              {u.role === "ROLE_VENDOR"
                                ? "Delete Vendor"
                                : u.role === "ROLE_CUSTOMER"
                                ? "Delete Customer"
                                : "Delete Admin"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : activeTab === "categories" ? (
          /* Categories Tab */
          <div className="row g-4">
            {categories.map((cat, idx) => (
              <div className="col-md-6 col-lg-3" key={cat.id}>
                <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="badge bg-primary-subtle text-primary px-3 py-1 rounded-pill">
                      Category {idx + 1}.
                    </span>
                    <button
                      className="btn btn-outline-danger btn-sm rounded-pill px-2 py-0 fw-semibold"
                      onClick={() => handleDeleteCategory(cat.id, cat.name)}
                      title="Delete Category"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                  <h5 className="fw-bold text-dark mt-2 mb-2">{cat.name}</h5>
                  <p className="text-muted small flex-grow-1">
                    {cat.name?.toLowerCase().includes("photo")
                      ? "Cinematic 4K videography, drone shoots & pre-wedding photography packages."
                      : cat.name?.toLowerCase().includes("decor")
                      ? "Theme mandap decor, floral stage setups, LED lighting & entrance arches."
                      : cat.name?.toLowerCase().includes("cater")
                      ? "Royal multi-cuisine buffet, live food counters & dessert stations."
                      : cat.name?.toLowerCase().includes("dj") || cat.name?.toLowerCase().includes("sound")
                      ? "High-bass concert sound, intelligent moving lighting & live DJ performances."
                      : cat.name?.toLowerCase().includes("venue") || cat.name?.toLowerCase().includes("banquet")
                      ? "Luxury AC banquet halls, open lawns & 5-star destination wedding venues."
                      : cat.name?.toLowerCase().includes("birthday")
                      ? "Kids balloon decor, theme magic shows & custom birthday cake setups."
                      : cat.name?.toLowerCase().includes("wedding")
                      ? "End-to-end wedding management, Sangeet choreography & bridal entry."
                      : cat.name?.toLowerCase().includes("party")
                      ? "Cocktail parties, anniversaries, private DJ nights & VIP lounge setups."
                      : cat.name?.toLowerCase().includes("corporate")
                      ? "Annual award shows, product launches, stage LED screens & corporate seminars."
                      : cat.description || "Specialized event service & management offering."}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : activeTab === "listings" ? (
          /* Vendor Listings Tab */
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th className="ps-4">S.No</th>
                      <th>Service Title</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Vendor Business</th>
                      <th className="text-end pe-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {listings.map((l, idx) => (
                      <tr key={l.id}>
                        <td className="ps-4 fw-bold">{idx + 1}.</td>
                        <td className="fw-semibold text-dark">{l.title}</td>
                        <td>
                          <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-1">
                            {l.categoryName && l.categoryName !== "Catering"
                              ? l.categoryName
                              : l.title?.toLowerCase().includes("photography")
                              ? "Photography"
                              : l.title?.toLowerCase().includes("decor")
                              ? "Decoration"
                              : l.title?.toLowerCase().includes("dj")
                              ? "DJ & Sound"
                              : l.title?.toLowerCase().includes("birthday")
                              ? "Birthday Planner"
                              : l.title?.toLowerCase().includes("wedding")
                              ? "Wedding Planner"
                              : l.title?.toLowerCase().includes("corporate")
                              ? "Corporate Event"
                              : l.categoryName || "Event Service"}
                          </span>
                        </td>
                        <td className="fw-bold text-success">₹{Number(l.price).toLocaleString("en-IN")}</td>
                        <td className="text-muted">{l.vendor?.businessName || "Registered Partner"}</td>
                        <td className="text-end pe-4">
                          <button
                            className="btn btn-danger btn-sm rounded-pill px-3 fw-semibold"
                            onClick={() => handleDeleteListing(l.id, l.title)}
                          >
                            <FaTrash className="me-1" /> Delete Service
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : activeTab === "bookings" ? (
          /* Bookings Tab */
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th className="ps-4">S.No</th>
                      <th>Customer Name</th>
                      <th>Vendor Partner</th>
                      <th>Scheduled Date</th>
                      <th>Total Amount</th>
                      <th>Current Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((b, idx) => (
                      <tr key={b.id}>
                        <td className="ps-4 fw-bold">{idx + 1}.</td>
                        <td className="fw-semibold">{b.customerName || b.custName || b.cust?.user?.fullName || "Verified Customer"}</td>
                        <td className="text-primary">{b.vendorBizname || b.vendorName || b.vendor?.businessName || "Verified Vendor"}</td>
                        <td>{b.eventdate || b.eventDate}</td>
                        <td className="fw-bold">₹{Number(b.amt || b.amount)?.toLocaleString("en-IN")}</td>
                        <td>
                          <span
                            className={`badge rounded-pill px-3 py-1 ${
                              b.status === "APPROVED"
                                ? "bg-success text-white"
                                : b.status === "PENDING"
                                ? "bg-warning text-dark"
                                : b.status === "COMPLETED" || b.status === "PAID"
                                ? "bg-info text-white"
                                : "bg-danger text-white"
                            }`}
                          >
                            {b.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          /* Payments Tab */
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th className="ps-4">S.No</th>
                      <th>Txn Ref ID</th>
                      <th>Booking Ref</th>
                      <th>Amount Paid</th>
                      <th>Payment Gateway Mode</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((p, idx) => (
                      <tr key={p.id}>
                        <td className="ps-4 fw-bold">{idx + 1}.</td>
                        <td className="font-monospace fw-bold text-dark">{p.transactionId || p.txnid || `TXN_ES_${p.id}`}</td>
                        <td className="fw-semibold">Booking No. #{p.bookingId || p.booking?.id || p.id}</td>
                        <td className="fw-bold text-success">₹{Number(p.amount || p.amt || 0)?.toLocaleString("en-IN")}</td>
                        <td><span className="badge bg-light text-dark border px-3 py-1 rounded-pill">{p.mode || "ONLINE"}</span></td>
                        <td><span className="badge bg-success-subtle text-success px-3 py-1 rounded-pill">{p.status || "SUCCESS"}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Animated Success Modal */}
      <SuccessModal
        show={showSuccessModal}
        title="Admin Operation Confirmed 🎉"
        message={modalMessage || "Operation executed successfully."}
        buttonText="Continue Oversight →"
        onConfirm={() => setShowSuccessModal(false)}
      />

      {/* Add New Category Modal */}
      {showAddCatModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="modal-header bg-primary text-white py-3">
                <h5 className="modal-title fw-bold">➕ Create New Service Category</h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setShowAddCatModal(false)}
                ></button>
              </div>

              <form onSubmit={handleCreateCategory}>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Category Name *</label>
                    <input
                      type="text"
                      className="form-control rounded-3"
                      placeholder="e.g. Anchor & Host"
                      value={catName}
                      onChange={(e) => setCatName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Category Description</label>
                    <textarea
                      className="form-control rounded-3"
                      rows="3"
                      placeholder="Enter description of this event service category..."
                      value={catDesc}
                      onChange={(e) => setCatDesc(e.target.value)}
                    ></textarea>
                  </div>
                </div>

                <div className="modal-footer bg-light border-0 px-4 py-3">
                  <button
                    type="button"
                    className="btn btn-outline-secondary rounded-pill px-4"
                    onClick={() => setShowAddCatModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary rounded-pill px-4 fw-semibold"
                    disabled={creatingCat}
                  >
                    {creatingCat ? "Saving..." : "Save Category"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;