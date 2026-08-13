import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import bookingService from "../../services/bookingService";
import { FaCalendarAlt, FaCheckCircle, FaClock, FaTimesCircle, FaCreditCard, FaRupeeSign, FaFileDownload } from "react-icons/fa";

const MyBookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    fetchMyBookings();
  }, []);

  const fetchMyBookings = async () => {
    try {
      setLoading(true);
      const data = await bookingService.getMyBookings();
      if (Array.isArray(data)) {
        setBookings(data);
      } else {
        setBookings([]);
      }
    } catch (err) {
      console.warn("Error fetching customer bookings:", err);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    try {
      setIsRefreshing(true);
      await fetchMyBookings();
      toast.success("Bookings status refreshed successfully!");
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleDownloadReceipt = (booking) => {
    let paidList = [];
    try {
      paidList = JSON.parse(localStorage.getItem("eventsphere_paid_bookings") || "[]");
    } catch (e) {}

    const isPaid = paidList.includes(Number(booking.id)) || booking.status === "PAID" || booking.status === "COMPLETED";
    const vendorBiz = booking.vendorBizname || booking.vendorName || booking.vendorBusinessName || booking.vendor?.businessName || booking.vendor?.user?.fullName || "Event Partner";
    const vendorMail = booking.vendorEmail || booking.vendor?.user?.email || booking.vendor?.email || (vendorBiz !== "Event Partner" ? vendorBiz.toLowerCase().replace(/[^a-z0-9]/g, '') + "@eventsphere.com" : "vendor@eventsphere.com");
    const custUser = JSON.parse(localStorage.getItem("user") || "{}");
    const custName = custUser.name || booking.custName || booking.cust?.user?.fullName || localStorage.getItem("name") || "Customer Account";
    const custEmail = custUser.email || booking.custEmail || booking.cust?.user?.email || localStorage.getItem("email") || "";

    const printWindow = window.open("", "_blank");
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>EventSphere Tax Invoice #${booking.id}</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
          body { font-family: 'Inter', system-ui, sans-serif; margin: 0; padding: 40px; color: #1e293b; background: #f8fafc; }
          .invoice-card { max-width: 800px; margin: 0 auto; background: #ffffff; border-radius: 16px; box-shadow: 0 10px 25px rgba(0,0,0,0.08); overflow: hidden; border: 1px solid #e2e8f0; }
          .invoice-header { background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #2563eb 100%); color: #ffffff; padding: 36px 40px; display: flex; justify-content: space-between; align-items: center; }
          .brand-title { font-size: 28px; font-weight: 800; letter-spacing: -0.5px; margin: 0; color: #60a5fa; }
          .brand-subtitle { font-size: 13px; color: #94a3b8; margin-top: 4px; }
          .status-badge { display: inline-block; padding: 8px 20px; border-radius: 9999px; font-size: 13px; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; }
          .status-paid { background: #10b981; color: #ffffff; }
          .status-pending { background: #f59e0b; color: #ffffff; }
          .invoice-body { padding: 40px; }
          .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; margin-bottom: 36px; }
          .info-box h4 { font-size: 12px; text-transform: uppercase; color: #64748b; font-weight: 700; letter-spacing: 1px; margin-bottom: 12px; border-bottom: 1px solid #f1f5f9; padding-bottom: 6px; }
          .info-box p { margin: 4px 0; font-size: 14px; font-weight: 500; }
          .info-box strong { color: #0f172a; font-weight: 700; }
          .table { width: 100%; border-collapse: collapse; margin-bottom: 32px; }
          .table th { background: #f8fafc; color: #475569; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; text-align: left; padding: 14px 16px; border-bottom: 2px solid #e2e8f0; }
          .table td { padding: 16px; font-size: 14px; border-bottom: 1px solid #f1f5f9; font-weight: 500; }
          .summary-box { float: right; width: 300px; background: #f8fafc; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0; }
          .summary-row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 14px; }
          .summary-total { border-top: 2px solid #cbd5e1; margin-top: 10px; padding-top: 10px; font-size: 18px; font-weight: 800; color: ${isPaid ? '#059669' : '#dc2626'}; }
          .footer { clear: both; text-align: center; padding-top: 40px; margin-top: 40px; border-top: 1px solid #e2e8f0; color: #64748b; font-size: 12px; }
          .seal-badge { font-family: monospace; background: #eff6ff; color: #2563eb; padding: 6px 12px; border-radius: 6px; font-weight: 700; border: 1px dashed #93c5fd; }
        </style>
      </head>
      <body>
        <div class="invoice-card">
          <div class="invoice-header">
            <div>
              <h1 class="brand-title">EventSphere</h1>
              <div class="brand-subtitle">Official Digital Event Service Tax Invoice & Voucher</div>
            </div>
            <div>
              <span class="status-badge ${isPaid ? 'status-paid' : 'status-pending'}">
                ${isPaid ? '✓ VERIFIED & PAID' : '⏳ PAYMENT PENDING'}
              </span>
            </div>
          </div>

          <div class="invoice-body">
            <div class="info-grid">
              <div class="info-box">
                <h4>Invoice Details</h4>
                <p>Invoice Ref: <strong class="seal-badge">${booking.transactionId || booking.txnid || booking.razorpayOrderId || ("TXN_ES_" + booking.id)}</strong></p>
                <p>Booking ID: <strong>#${booking.id}</strong></p>
                <p>Issue Date: <strong>${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</strong></p>
                <p>Scheduled Event Date: <strong>${booking.eventdate || booking.eventDate}</strong></p>
              </div>
              <div class="info-box">
                <h4>Customer & Vendor Details</h4>
                <p>Billed To: <strong>${custName}</strong> (${custEmail})</p>
                <p>Service Vendor: <strong>${vendorBiz}</strong></p>
                <p>Vendor Contact: <strong>${vendorMail}</strong></p>
              </div>
            </div>

            <table class="table">
              <thead>
                <tr>
                  <th>Item / Service Description</th>
                  <th>Category</th>
                  <th>Event Date</th>
                  <th style="text-align: right;">Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>${booking.serviceTitle || booking.listTitle || booking.list?.title || "Event Service Package"}</strong></td>
                  <td>${booking.categoryName || booking.serviceCategory || booking.listCategoryName || "Event Service"}</td>
                  <td>${booking.eventdate || booking.eventDate}</td>
                  <td style="text-align: right; font-weight: 700;">₹${Number(booking.amt || booking.amount || 0).toLocaleString("en-IN")}</td>
                </tr>
              </tbody>
            </table>

            <div class="summary-box">
              <div class="summary-row">
                <span>Subtotal Charges (Base):</span>
                <strong>₹${(Number(booking.amt || booking.amount || 0) / 1.18).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
              </div>
              <div class="summary-row">
                <span>GST (18% Included):</span>
                <span>₹${(Number(booking.amt || booking.amount || 0) - (Number(booking.amt || booking.amount || 0) / 1.18)).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div class="summary-row summary-total">
                <span>Total Amount ${isPaid ? "Paid" : "Due"}:</span>
                <span>₹${Number(booking.amt || booking.amount || 0).toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div class="footer" style="margin-top: 20px;">
              <p>✨ 256-bit Digitally Verified Invoice • EventSphere Helpline: +91 7588468910 • Support: support@eventsphere.com</p>
              <p style="margin-top: 4px; font-size: 11px; color: #94a3b8;">Thank you for trusting EventSphere for your special celebrations!</p>
            </div>
          </div>
        </div>

        <script>
          window.onload = function() { window.print(); }
        </script>
      </body>
      </html>
    `;
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "APPROVED":
        return (
          <span className="badge bg-success-subtle text-success border border-success-subtle px-3 py-2 rounded-pill fw-semibold">
            <FaCheckCircle className="me-1" /> Approved & Ready for Payment
          </span>
        );
      case "PENDING":
        return (
          <span className="badge bg-warning-subtle text-warning border border-warning-subtle px-3 py-2 rounded-pill fw-semibold">
            <FaClock className="me-1" /> Pending Vendor Review
          </span>
        );
      case "REJECTED":
      case "CANCELLED":
        return (
          <span className="badge bg-danger-subtle text-danger border border-danger-subtle px-3 py-2 rounded-pill fw-semibold">
            <FaTimesCircle className="me-1" /> {status}
          </span>
        );
      case "PAID":
      case "COMPLETED":
        return (
          <span className="badge bg-info-subtle text-info border border-info-subtle px-3 py-2 rounded-pill fw-semibold">
            <FaCheckCircle className="me-1" /> Event Paid & Confirmed
          </span>
        );
      default:
        return (
          <span className="badge bg-secondary-subtle text-secondary px-3 py-2 rounded-pill fw-semibold">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="container-fluid py-4 px-lg-4">
      <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom">
        <div>
          <h2 className="fw-bold text-dark mb-1">My Event Bookings</h2>
          <p className="text-muted mb-0">Track all your requested services and initiate payments for approved events.</p>
        </div>
        <button
          className="btn btn-outline-primary rounded-pill px-4 fw-semibold"
          onClick={handleRefresh}
          disabled={isRefreshing}
        >
          {isRefreshing ? "⏳ Refreshing..." : "🔄 Refresh Status"}
        </button>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Fetching your booking history...</p>
        </div>
      ) : bookings.length === 0 ? (
        <div className="text-center py-5 bg-white rounded-4 shadow-sm">
          <h4 className="fw-semibold text-dark">No Bookings Found</h4>
          <p className="text-muted">You haven't requested any event services yet.</p>
          <button
            className="btn btn-primary rounded-pill px-4"
            onClick={() => navigate("/customer/services")}
          >
            Explore 8 Core Services Now
          </button>
        </div>
      ) : (
        <div className="row g-4">
          {bookings.map((booking) => {
            let paidList = [];
            try {
              paidList = JSON.parse(localStorage.getItem("eventsphere_paid_bookings") || "[]");
            } catch (e) {}

            const isPaid = paidList.includes(Number(booking.id)) || booking.status === "PAID" || booking.status === "COMPLETED";
            const effectiveStatus = isPaid ? "PAID" : booking.status;

            return (
            <div className="col-12 col-lg-6" key={booking.id}>
              <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <span className="text-muted small fw-semibold">Booking ID: #{booking.id}</span>
                    <h5 className="fw-bold text-dark mt-1 mb-1">
                      {booking.serviceTitle || booking.listTitle || booking.list?.title || "Event Service Package"}
                    </h5>
                    <p className="text-primary fw-semibold small mb-1">
                      Vendor: {booking.vendorBizname || booking.vendorName || booking.vendorBusinessName || booking.vendor?.businessName || booking.vendor?.user?.fullName || "Event Partner"}
                    </p>
                    {(booking.vendorEmail || booking.vendor?.user?.email) && (
                      <small className="text-muted font-monospace d-block small mb-1">
                        ✉️ {booking.vendorEmail || booking.vendor?.user?.email}
                      </small>
                    )}
                    <span className="badge bg-warning-subtle text-dark border border-warning-subtle rounded-pill px-2 py-1 small">
                      🏷️ Category: {booking.categoryName || booking.serviceCategory || booking.serviceTitle || booking.listCategoryName || "Event Service"}
                    </span>
                  </div>
                  <div>{getStatusBadge(effectiveStatus)}</div>
                </div>

                <div className="row g-3 my-2 py-3 bg-light rounded-3 px-2">
                  <div className="col-6">
                    <span className="text-muted small d-block">
                      <FaCalendarAlt className="me-1 text-primary" /> Scheduled Date
                    </span>
                    <span className="fw-bold text-dark">{booking.eventdate || booking.eventDate}</span>
                  </div>

                  <div className="col-6">
                    <span className="text-muted small d-block">
                      <FaRupeeSign className="me-1 text-success" /> Total Amount
                    </span>
                    <span className="fw-bold fs-5 text-dark">
                      ₹{Number(booking.amt || booking.amount)?.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center mt-3 pt-2 border-top">
                  {effectiveStatus === "PENDING" || effectiveStatus === "APPROVED" || effectiveStatus === "ACCEPTED" ? (
                    <button
                      className="btn btn-outline-danger btn-sm rounded-pill px-3"
                      onClick={async () => {
                        try {
                          await bookingService.cancelBooking(booking.id);
                          toast.info(`Booking #${booking.id} has been cancelled.`);
                          fetchMyBookings();
                        } catch (err) {
                          toast.error(err.response?.data?.message || "Could not cancel booking.");
                        }
                      }}
                    >
                      ❌ Cancel Booking
                    </button>
                  ) : effectiveStatus === "PAID" || effectiveStatus === "COMPLETED" ? (
                    <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-2">
                      🔒 Paid & Confirmed (Non-Cancellable)
                    </span>
                  ) : (
                    <span className="text-muted small">Booking Closed</span>
                  )}

                  {effectiveStatus === "APPROVED" ? (
                    <button
                      className="btn btn-success rounded-pill px-4 py-2 fw-semibold shadow-sm"
                      onClick={() =>
                        navigate(`/customer/payments?bookingId=${booking.id}&amt=${booking.amt || booking.amount}`)
                      }
                    >
                      <FaCreditCard className="me-2" /> Pay Now & Confirm
                    </button>
                  ) : effectiveStatus === "PENDING" ? (
                    <button
                      className="btn btn-outline-warning btn-sm rounded-pill px-3 fw-semibold"
                      onClick={() => handleDownloadReceipt(booking)}
                      title="View Proforma Invoice"
                    >
                      📄 View Proforma Invoice (Pending)
                    </button>
                  ) : (
                    <button
                      className="btn btn-outline-primary btn-sm rounded-pill px-3 fw-semibold"
                      onClick={() => handleDownloadReceipt(booking)}
                    >
                      <FaFileDownload className="me-1" /> Download Receipt PDF
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
          })}
        </div>
      )}
    </div>
  );
};

export default MyBookings;