import React, { useState } from "react";
import { toast } from "react-toastify";
import bookingService from "../../services/bookingService";
import SuccessModal from "../common/SuccessModal";
import { useNavigate } from "react-router-dom";

const BookingForm = ({ listing, vendor, onClose, onSuccess }) => {
  const navigate = useNavigate();
  const [eventDate, setEventDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!eventDate) {
      toast.error("Please select an event date.");
      return;
    }

    if (!listing?.id) {
      toast.error("Invalid service selected.");
      return;
    }

    try {
      setLoading(true);
      const payload = {
        listingId: listing.id,
        eventDate: eventDate,
      };

      const response = await bookingService.createBooking(payload);
      setBookingDetails(response);
      setShowSuccessModal(true);

      if (onSuccess) {
        onSuccess(response);
      }
    } catch (error) {
      console.error("Booking creation error:", error);
      const message =
        error.response?.data?.message ||
        error.response?.data ||
        "Vendor is already booked for this date or invalid selection.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleModalConfirm = () => {
    setShowSuccessModal(false);
    if (onClose) onClose();
    navigate("/customer/bookings");
  };

  return (
    <>
      <div
        className="modal fade show d-block"
        tabIndex="-1"
        style={{
          backgroundColor: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(4px)",
        }}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
            <div className="modal-header bg-primary text-white py-3">
              <h5 className="modal-title fw-bold">
                🗓️ Book Service: {listing?.title}
              </h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                onClick={onClose}
                disabled={loading}
              ></button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body p-4">
                <div className="card bg-light border-0 rounded-3 p-3 mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="fw-semibold">Service Price</span>
                    <span className="fw-bold fs-5 text-primary">
                      ₹{listing?.price ? Number(listing.price).toLocaleString("en-IN") : "0"}
                    </span>
                  </div>

                  {vendor?.businessName && (
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">Vendor Partner</span>
                      <span className="fw-semibold">{vendor.businessName}</span>
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Select Event Date <span className="text-danger">*</span>
                  </label>
                  <input
                    type="date"
                    className="form-control form-control-lg rounded-3"
                    min={new Date().toISOString().split("T")[0]}
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    required
                  />
                </div>

                <div className="alert alert-info border-0 rounded-3 small">
                  ℹ️ Your booking request will be sent to the vendor for date confirmation.
                </div>
              </div>

              <div className="modal-footer bg-light border-0 px-4 py-3">
                <button
                  type="button"
                  className="btn btn-outline-secondary rounded-pill px-4"
                  onClick={onClose}
                  disabled={loading}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn btn-primary rounded-pill px-4 fw-bold"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Submitting...
                    </>
                  ) : (
                    "Confirm Booking Request"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <SuccessModal
        show={showSuccessModal}
        title="Request Sent to Vendor! 🎉"
        message={`A request sent to vendor! Your booking request for "${listing?.title}" on ${eventDate} has been dispatched.`}
        buttonText="Track My Bookings →"
        onConfirm={handleModalConfirm}
      />
    </>
  );
};

export default BookingForm;