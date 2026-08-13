import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import VendorService from "../../services/VendorService";
import BookingForm from "../../components/customer/BookingForm";
import { FaStar, FaMapMarkerAlt, FaTag, FaArrowLeft, FaHeart } from "react-icons/fa";
import { toast } from "react-toastify";

const VendorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    fetchListing();
  }, [id]);

  const fetchListing = async () => {
    try {
      setLoading(true);
      setErrorMsg("");
      const data = await VendorService.getVendorById(id);
      if (data) {
        setListing(data);
      } else {
        setErrorMsg("Service provider details not found in database.");
      }
    } catch (error) {
      console.error("Fetch listing error:", error);
      setErrorMsg("Failed to load service provider details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status"></div>
        <h5 className="mt-3">Loading Service Provider Details...</h5>
      </div>
    );
  }

  if (errorMsg || !listing) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-warning p-4 rounded-4 shadow-sm">
          <h4 className="fw-bold">Data Not Found</h4>
          <p>{errorMsg || "The requested service or vendor details could not be retrieved from the database."}</p>
          <button className="btn btn-primary rounded-pill px-4 mt-2" onClick={() => navigate("/customer/services")}>
            <FaArrowLeft className="me-2" /> Back to Browse Services
          </button>
        </div>
      </div>
    );
  }

  const name = listing.title || listing.vendorName || "Service Provider";
  const image = listing.photoUrl || "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80";
  const vendorName = listing.vendorName || "Verified Event Partner";
  const city = listing.city || "Available Nationwide";
  const category = listing.categoryName || "Event Service";
  const price = listing.price ? Number(listing.price).toLocaleString("en-IN") : "0";

  return (
    <div className="container py-4">
      <button className="btn btn-outline-secondary rounded-pill mb-4 px-3" onClick={() => navigate(-1)}>
        <FaArrowLeft className="me-2" /> Back
      </button>

      <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white p-4">
        <div className="row g-4">
          <div className="col-lg-6">
            <img
              src={image}
              alt={name}
              className="img-fluid rounded-4 w-100 shadow-sm"
              style={{ maxHeight: "420px", objectFit: "cover" }}
            />
          </div>

          <div className="col-lg-6 d-flex flex-column justify-content-between">
            <div>
              <div className="d-flex align-items-center gap-2 mb-2">
                <span className="badge bg-primary rounded-pill px-3 py-2">
                  <FaTag className="me-1" /> {category}
                </span>
                <span className="badge bg-warning text-dark rounded-pill px-3 py-2 fw-bold">
                  <FaStar className="me-1 text-dark" /> 4.9 Verified
                </span>
              </div>

              <h2 className="fw-bold text-dark mt-2">{name}</h2>
              <p className="text-primary fw-semibold fs-5 mb-2">Provided By: {vendorName}</p>

              <p className="text-muted mb-3">
                <FaMapMarkerAlt className="me-2 text-danger" />
                <strong>Location:</strong> {city}
              </p>

              <hr />

              <h5 className="fw-bold text-dark mb-2">About This Service</h5>
              <p className="text-secondary">
                {listing.description || "We provide premium event management services with experienced professionals ensuring customer satisfaction."}
              </p>

              <hr />

              <div className="d-flex align-items-center justify-content-between my-3">
                <div>
                  <small className="text-muted d-block">Starting Package Price</small>
                  <h3 className="fw-bold text-success m-0">₹ {price}</h3>
                </div>
              </div>
            </div>

            <div className="d-flex gap-3 mt-4">
              <button className="btn btn-outline-danger rounded-pill px-4 fw-semibold" onClick={() => toast.info("Added to Wishlist!")}>
                <FaHeart className="me-2" /> Wishlist
              </button>

              <button className="btn btn-primary rounded-pill px-5 fw-bold shadow-sm" onClick={() => setShowBookingForm(true)}>
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {showBookingForm && (
        <BookingForm
          listing={listing}
          vendor={{ id: listing.vendorId, businessName: vendorName }}
          onClose={() => setShowBookingForm(false)}
          onSuccess={() => {
            setShowBookingForm(false);
            toast.success("Booking request sent!");
          }}
        />
      )}
    </div>
  );
};

export default VendorDetails;