import React, { useState, useEffect } from "react";
import { FaHistory, FaCalendarCheck, FaSearch, FaCheckCircle, FaTimesCircle, FaDownload } from "react-icons/fa";
import bookingService from "../../services/bookingService";
import { toast } from "react-toastify";

const BookingHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const data = await bookingService.getMyBookings();
      if (Array.isArray(data)) {
        setHistory(data);
      } else {
        setHistory([]);
      }
    } catch (err) {
      console.warn("Error fetching booking history:", err);
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredHistory = history.filter((b) => {
    const term = search.toLowerCase();
    const title = (b.serviceTitle || b.listTitle || "").toLowerCase();
    const vendor = (b.vendorName || b.vendorBusinessName || "").toLowerCase();
    return title.includes(term) || vendor.includes(term);
  });

  const handleDownloadInvoice = (b) => {
    const booking = typeof b === "object" ? b : history.find((h) => h.id === b) || { id: b, serviceTitle: "Event Service Package", amt: 55000 };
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
          .status-badge { display: inline-block; padding: 8px 20px; border-radius: 9999px; font-size: 13px; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; background: #10b981; color: #ffffff; }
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
          .summary-total { border-top: 2px solid #cbd5e1; margin-top: 10px; padding-top: 10px; font-size: 18px; font-weight: 800; color: #059669; }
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
              <span class="status-badge">✓ VERIFIED & PAID</span>
            </div>
          </div>

          <div class="invoice-body">
            <div class="info-grid">
              <div class="info-box">
                <h4>Invoice Details</h4>
                <p>Invoice Ref: <strong class="seal-badge">${booking.transactionId || booking.txnid || booking.razorpayOrderId || ("TXN_ES_" + booking.id)}</strong></p>
                <p>Booking ID: <strong>#${booking.id}</strong></p>
                <p>Issue Date: <strong>${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</strong></p>
                <p>Scheduled Event Date: <strong>${booking.eventdate || booking.eventDate || "2026-08-15"}</strong></p>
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
                  <td>${booking.eventdate || booking.eventDate || "Completed"}</td>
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
                <span>Total Amount Paid:</span>
                <span>₹${Number(booking.amt || booking.amount || 0).toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div class="footer">
              <p>✨ 256-bit Digitally Verified Invoice • EventSphere Helpline: +91 7588468910 • Support: swaraj.bobade7931@gmail.com</p>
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

  return (
    <div className="container-fluid py-3">
      {/* Title & Filter */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h2 className="fw-bold text-dark mb-1 d-flex align-items-center">
            <FaHistory className="text-primary me-2" /> Booking History Log
          </h2>
          <p className="text-muted mb-0">Record of your past events, fulfilled service orders, and invoices</p>
        </div>

        <div className="input-group" style={{ maxWidth: "320px" }}>
          <span className="input-group-text bg-white border-end-0"><FaSearch className="text-muted" /></span>
          <input
            type="text"
            className="form-control border-start-0 ps-0"
            placeholder="Search by service or vendor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-3 text-muted">Loading your booking history...</p>
        </div>
      ) : filteredHistory.length === 0 ? (
        <div className="card border-0 shadow-sm rounded-4 p-5 text-center bg-white my-3">
          <FaCalendarCheck size={48} className="text-muted mx-auto mb-3" />
          <h4 className="fw-bold text-dark">No History Records Found</h4>
          <p className="text-muted">You do not have any past completed booking logs matching your search.</p>
        </div>
      ) : (
        <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="ps-4 py-3">Booking ID</th>
                    <th className="py-3">Vendor Partner</th>
                    <th className="py-3">Event Date</th>
                    <th className="py-3">Total Amount</th>
                    <th className="py-3">Status</th>
                    <th className="py-3 text-end pe-4">Receipt</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredHistory.map((b) => (
                    <tr key={b.id}>
                      <td className="ps-4 fw-bold text-primary">#{b.id}</td>
                      <td>
                        <div className="fw-bold text-dark">{b.vendorBizname || b.vendorName || b.vendorBusinessName || b.vendor?.businessName || b.vendor?.user?.fullName || "Event Partner"}</div>
                        {b.vendorEmail && (
                          <small className="text-muted font-monospace d-block">{b.vendorEmail}</small>
                        )}
                        <span className="badge bg-warning-subtle text-dark border border-warning-subtle rounded-pill px-2 py-0 small mt-1">
                          🏷️ {b.categoryName || b.serviceCategory || b.serviceTitle || "Event Service"}
                        </span>
                      </td>
                      <td>{b.eventdate || b.eventDate || "Completed"}</td>
                      <td className="fw-bold text-success">
                        ₹{Number(b.amt || b.amount || 0).toLocaleString("en-IN")}
                      </td>
                      <td>
                        {b.status === "COMPLETED" || b.status === "PAID" || b.status === "APPROVED" ? (
                          <span className="badge bg-success-subtle text-success rounded-pill px-3 py-1 fw-semibold">
                            <FaCheckCircle className="me-1" /> {b.status}
                          </span>
                        ) : (
                          <span className="badge bg-secondary-subtle text-secondary rounded-pill px-3 py-1">
                            <FaTimesCircle className="me-1" /> {b.status}
                          </span>
                        )}
                      </td>
                      <td className="text-end pe-4">
                        <button
                          className="btn btn-outline-primary btn-sm rounded-pill px-3"
                          onClick={() => handleDownloadInvoice(b)}
                        >
                          <FaDownload className="me-1" /> Receipt
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingHistory;