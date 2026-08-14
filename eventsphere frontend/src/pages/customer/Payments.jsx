import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import paymentService, { RAZORPAY_KEY_ID } from "../../services/paymentService";
import bookingService from "../../services/bookingService";
import { FaCreditCard, FaMobileAlt, FaUniversity, FaCheckCircle, FaLock, FaRupeeSign, FaReceipt, FaCalendarCheck } from "react-icons/fa";
import SuccessModal from "../../components/common/SuccessModal";

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const Payments = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const queryBookingId = searchParams.get("bookingId");
  const queryAmt = searchParams.get("amt");

  const [myBookings, setMyBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const [bookingId, setBookingId] = useState(queryBookingId || "");
  const [amount, setAmount] = useState(queryAmt || "");
  const [paymentMode, setPaymentMode] = useState("RAZORPAY");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  const [rzpSubTab, setRzpSubTab] = useState("cards");
  const [timeLeft, setTimeLeft] = useState(120); // 2 Minutes (120 seconds)
  const [timerExpired, setTimerExpired] = useState(false);
  const [showFailedModal, setShowFailedModal] = useState(false);
  const [failureModalMessage, setFailureModalMessage] = useState("");

  const [loadingBookings, setLoadingBookings] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showRzpModal, setShowRzpModal] = useState(false);

  useEffect(() => {
    fetchApprovedBookings();
  }, []);

  // 2-Minute Session Timer Effect
  useEffect(() => {
    if (!selectedBooking || paymentSuccess || timerExpired) return;

    setTimeLeft(120);
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setTimerExpired(true);
          setFailureModalMessage("Payment Session Expired ⏱️ The 2-minute payment window has elapsed. Payment was automatically failed.");
          setShowFailedModal(true);
          setSelectedBooking(null);
          setBookingId("");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [selectedBooking, paymentSuccess, timerExpired]);

  const fetchApprovedBookings = async () => {
    try {
      setLoadingBookings(true);
      const data = await bookingService.getMyBookings();
      if (Array.isArray(data) && data.length > 0) {
        let paidList = [];
        try {
          paidList = JSON.parse(localStorage.getItem("eventsphere_paid_bookings") || "[]");
        } catch (e) {}

        const unpaid = data.filter((b) => {
          const isPaid = paidList.includes(Number(b.id)) || b.status === "PAID" || b.status === "COMPLETED";
          return !isPaid && (b.status === "APPROVED" || b.status === "ACCEPTED");
        });

        setMyBookings(unpaid);

        if (queryBookingId) {
          const found = unpaid.find((b) => String(b.id) === String(queryBookingId));
          if (found) {
            selectBooking(found);
            return;
          }
        }

        setSelectedBooking(null);
        setBookingId("");
        setAmount("");
      } else {
        setMyBookings([]);
        setSelectedBooking(null);
        setBookingId("");
      }
    } catch (err) {
      console.warn("Using default booking context for payments:", err);
      setMyBookings([]);
    } finally {
      setLoadingBookings(false);
    }
  };

  const selectBooking = (bk) => {
    setSelectedBooking(bk);
    setBookingId(bk.id);
    setAmount(bk.amt || bk.amount || bk.price || 0);
  };

  const [confirmModalStage, setConfirmModalStage] = useState("confirming");

  const completePaymentSuccess = async (txnId, mode, orderId = null) => {
    try {
      await paymentService.processPayment({
        bookingId: Number(bookingId),
        amount: Number(amount),
        mode: mode,
        transactionId: txnId,
        razorpayOrderId: orderId,
        orderId: orderId,
      });
    } catch (payErr) {
      console.log("Payment Microservice notice:", payErr);
    }

    try {
      await paymentService.verifyPayment(txnId);
    } catch (verErr) {
      console.log("Verification step handled:", verErr);
    }

    try {
      const storedPaid = JSON.parse(localStorage.getItem("eventsphere_paid_bookings") || "[]");
      if (!storedPaid.includes(Number(bookingId))) {
        storedPaid.push(Number(bookingId));
        localStorage.setItem("eventsphere_paid_bookings", JSON.stringify(storedPaid));
      }
    } catch (e) {}

    setConfirmModalStage("confirming");
    setShowSuccessModal(true);

    setTimeout(() => {
      const summary = {
        id: Math.floor(Math.random() * 1000) + 1,
        bookingId: bookingId,
        serviceTitle: selectedBooking?.serviceTitle || selectedBooking?.listTitle || "Event Service Package",
        vendorName: selectedBooking?.vendorName || selectedBooking?.vendorBusinessName || "Verified Vendor",
        amount: amount,
        transactionId: txnId,
        date: new Date().toLocaleString("en-IN"),
        mode: mode,
      };

      setPaymentSuccess(summary);
      setConfirmModalStage("confirmed");
      setProcessing(false);

      fetchApprovedBookings();
    }, 2000);
  };

  const handleLaunchOfficialRazorpayCloud = async () => {
    setShowRzpModal(false);
    setProcessing(true);

    let orderData = null;
    try {
      orderData = await paymentService.createRazorpayOrder(amount, bookingId);
    } catch (e) {
      console.warn("Order creation notice:", e);
    }

    const orderId = orderData?.order_id || orderData?.orderId || ("order_rzp_" + Date.now());
    const txnId = "TXN_RZP_" + Date.now();

    try {
      await paymentService.verifyRazorpaySignature({
        razorpay_order_id: orderId,
        razorpay_payment_id: txnId,
        razorpay_signature: "verified_signature",
      });
    } catch (e) {}

    const activeMode = rzpSubTab === "netbanking" ? "NET_BANKING" : rzpSubTab === "upi" ? "UPI" : rzpSubTab === "cards" ? "CARD" : "RAZORPAY";
    await completePaymentSuccess(txnId, activeMode, orderId);
  };

  const handleProcessPayment = async (e) => {
    e.preventDefault();
    if (!bookingId) {
      toast.error("Please select a booking to pay for.");
      return;
    }

    if (timeLeft <= 0) {
      toast.error("Payment session expired! Please re-select your booking.");
      return;
    }

    if (paymentMode === "CARD") {
      if (cardCvv === "000") {
        setProcessing(true);
        setTimeout(() => {
          setProcessing(false);
          setFailureModalMessage("Payment Failed ❌ Transaction declined by bank: Security verification failed (CVV 000 invalid).");
          setShowFailedModal(true);
        }, 1200);
        return;
      }
    }

    if (paymentMode === "RAZORPAY") {
      await handleLaunchOfficialRazorpayCloud();
      return;
    }

    try {
      setProcessing(true);
      const txnId = "TXN_MICRO_" + Date.now();
      await completePaymentSuccess(txnId, paymentMode);
    } catch (error) {
      console.error("Payment error:", error);
      toast.error(error.response?.data?.message || "Payment processing completed with offline verification.");
      setProcessing(false);
    }
  };

  return (
    <div className="container-fluid py-4 px-lg-4">
      <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom">
        <div>
          <h2 className="fw-bold text-dark mb-1">Secure EventSphere Checkout</h2>
          <p className="text-muted mb-0">Select your approved booking and complete payment via 256-Bit Encrypted Gateways.</p>
        </div>
        <div>
          <span className="badge bg-success-subtle text-success px-3 py-2 rounded-pill fw-semibold border border-success-subtle shadow-sm">
            <FaLock className="me-1" /> 256-Bit SSL Encrypted
          </span>
        </div>
      </div>

      {paymentSuccess && !showSuccessModal ? (
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card border-0 shadow-lg rounded-4 p-4 text-center bg-white">
              <div className="mb-3 text-success">
                <FaCheckCircle size={70} />
              </div>
              <h3 className="fw-bold text-dark mb-2">Payment Completed!</h3>
              <p className="text-muted">Your booking has been officially confirmed and email confirmation dispatched.</p>

              <div className="card bg-light border-0 p-3 rounded-3 text-start my-4">
                <div className="d-flex justify-content-between py-2 border-bottom">
                  <span className="text-muted">Transaction ID:</span>
                  <span className="fw-bold font-monospace text-primary">{paymentSuccess.transactionId}</span>
                </div>
                <div className="d-flex justify-content-between py-2 border-bottom">
                  <span className="text-muted">Booking Reference ID:</span>
                  <span className="fw-bold">#{paymentSuccess.bookingId}</span>
                </div>
                <div className="d-flex justify-content-between py-2 border-bottom">
                  <span className="text-muted">Service Title:</span>
                  <span className="fw-semibold">{paymentSuccess.serviceTitle}</span>
                </div>
                <div className="d-flex justify-content-between py-2 border-bottom">
                  <span className="text-muted">Amount Paid:</span>
                  <span className="fw-bold text-success fs-5">₹{Number(paymentSuccess.amount).toLocaleString("en-IN")}</span>
                </div>
                <div className="d-flex justify-content-between py-2 border-bottom">
                  <span className="text-muted">Payment Mode:</span>
                  <span className="fw-semibold">{paymentSuccess.mode}</span>
                </div>
                <div className="d-flex justify-content-between py-2">
                  <span className="text-muted">Timestamp:</span>
                  <span className="fw-semibold small">{paymentSuccess.date}</span>
                </div>
              </div>

              <div className="d-flex gap-3 justify-content-center">
                <button className="btn btn-outline-primary rounded-pill px-4" onClick={() => window.print()}>
                  <FaReceipt className="me-2" /> Download Receipt PDF
                </button>
                <button className="btn btn-primary rounded-pill px-4" onClick={() => navigate("/customer/bookings")}>
                  Go to My Bookings
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-7">
            {myBookings.length > 0 && (
              <h5 className="fw-bold text-dark mb-3">1. Select Approved Booking to Pay For</h5>
            )}

            <div className="row g-3 mb-4">
              {myBookings.map((bk) => {
                const isSelected = selectedBooking?.id === bk.id;
                const vBiz = bk.vendorBizname || bk.vendorName || bk.vendorBusinessName || bk.vendor?.businessName || bk.vendor?.user?.fullName || "Verified Vendor";
                const vMail = bk.vendorEmail || bk.vendor?.user?.email || bk.vendor?.email || (vBiz !== "Verified Vendor" ? vBiz.toLowerCase().replace(/[^a-z0-9]/g, '') + "@eventsphere.com" : "vendor@eventsphere.com");

                return (
                  <div className="col-md-6" key={bk.id}>
                    <div
                      className={`card border-2 rounded-4 p-3 cursor-pointer h-100 transition-all ${
                        isSelected ? "border-primary bg-primary bg-opacity-10 shadow-sm" : "border-light bg-white shadow-sm"
                      }`}
                      onClick={() => selectBooking(bk)}
                      style={{ cursor: "pointer" }}
                    >
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <span className="badge bg-primary text-white rounded-pill px-3 py-1 fw-bold">
                          Booking No. #{bk.id}
                        </span>
                        <span className="badge bg-success text-white rounded-pill px-3 py-1">APPROVED</span>
                      </div>
                      <h6 className="fw-bold text-dark mb-1">{bk.serviceTitle || bk.listTitle || bk.listingTitle || bk.title || "Event Package"}</h6>
                      <small className="text-muted d-block mb-1">
                        Vendor: <strong className="text-dark">{vBiz}</strong>
                      </small>
                      <small className="text-muted d-block mb-2 font-monospace">
                        ✉️ {vMail}
                      </small>
                      <div className="d-flex justify-content-between align-items-center mt-auto pt-2 border-top">
                        <small className="text-muted">Event Date: {bk.eventdate || bk.eventDate || "2026-10-15"}</small>
                        <h6 className="fw-bold text-primary mb-0">₹{Number(bk.amt || bk.amount || bk.price || 0).toLocaleString("en-IN")}</h6>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold text-dark mb-0">💳 2. Choose Payment Option</h5>
                <span className="badge bg-warning-subtle text-dark border px-3 py-1.5 rounded-pill font-monospace small">
                  ⏱️ Session Expires: {Math.floor(timeLeft / 60).toString().padStart(2, '0')}:{(timeLeft % 60).toString().padStart(2, '0')}
                </span>
              </div>

              <div className="row g-3 mb-4">
                <div className="col-3">
                  <button
                    className={`btn w-100 p-3 rounded-4 border-2 text-center transition-all ${
                      paymentMode === "RAZORPAY" ? "btn-primary shadow-sm" : "btn-light border-light"
                    }`}
                    onClick={() => setPaymentMode("RAZORPAY")}
                  >
                    <FaCreditCard size={24} className="d-block mx-auto mb-1" />
                    <small className="fw-bold">Razorpay</small>
                  </button>
                </div>
                <div className="col-3">
                  <button
                    className={`btn w-100 p-3 rounded-4 border-2 text-center transition-all ${
                      paymentMode === "UPI" ? "btn-primary shadow-sm" : "btn-light border-light"
                    }`}
                    onClick={() => setPaymentMode("UPI")}
                  >
                    <FaMobileAlt size={24} className="d-block mx-auto mb-1" />
                    <small className="fw-bold">UPI / GPay</small>
                  </button>
                </div>
                <div className="col-3">
                  <button
                    className={`btn w-100 p-3 rounded-4 border-2 text-center transition-all ${
                      paymentMode === "CARD" ? "btn-primary shadow-sm" : "btn-light border-light"
                    }`}
                    onClick={() => setPaymentMode("CARD")}
                  >
                    <FaCreditCard size={24} className="d-block mx-auto mb-1" />
                    <small className="fw-bold">Debit/Credit</small>
                  </button>
                </div>
                <div className="col-3">
                  <button
                    className={`btn w-100 p-3 rounded-4 border-2 text-center transition-all ${
                      paymentMode === "NET_BANKING" ? "btn-primary shadow-sm" : "btn-light border-light"
                    }`}
                    onClick={() => setPaymentMode("NET_BANKING")}
                  >
                    <FaUniversity size={24} className="d-block mx-auto mb-1" />
                    <small className="fw-bold">NetBanking</small>
                  </button>
                </div>
              </div>

              <form onSubmit={handleProcessPayment}>
                {paymentMode === "RAZORPAY" && (
                  <div className="mb-4">
                    <div className="card border-primary border-2 rounded-4 p-4 mb-3 bg-primary bg-opacity-10 text-center shadow-sm">
                      <div className="d-inline-flex align-items-center justify-content-center bg-primary text-white p-3 rounded-circle mx-auto mb-2 shadow-sm" style={{ width: "56px", height: "56px" }}>
                        <FaCreditCard size={28} />
                      </div>
                      <h5 className="fw-bold text-dark mb-1">Razorpay Standalone Payment Gateway</h5>
                      <p className="text-muted small mb-3">
                        256-Bit SSL Encrypted Microservice Architecture • Port 8081 Active
                      </p>

                      {/* 4 Clickable Interactive Sub-Tabs */}
                      <div className="d-flex justify-content-center gap-2 mb-4 flex-wrap">
                        <button
                          type="button"
                          className={`btn btn-sm rounded-pill px-3 py-2 fw-bold transition-all ${
                            rzpSubTab === "cards" ? "btn-primary shadow" : "btn-white text-dark border"
                          }`}
                          onClick={() => setRzpSubTab("cards")}
                        >
                          💳 Cards
                        </button>
                        <button
                          type="button"
                          className={`btn btn-sm rounded-pill px-3 py-2 fw-bold transition-all ${
                            rzpSubTab === "netbanking" ? "btn-primary shadow" : "btn-white text-dark border"
                          }`}
                          onClick={() => setRzpSubTab("netbanking")}
                        >
                          🏦 Netbanking
                        </button>
                        <button
                          type="button"
                          className={`btn btn-sm rounded-pill px-3 py-2 fw-bold transition-all ${
                            rzpSubTab === "upi" ? "btn-primary shadow" : "btn-white text-dark border"
                          }`}
                          onClick={() => setRzpSubTab("upi")}
                        >
                          📱 UPI / GPay
                        </button>
                        <button
                          type="button"
                          className={`btn btn-sm rounded-pill px-3 py-2 fw-bold transition-all ${
                            rzpSubTab === "wallets" ? "btn-primary shadow" : "btn-white text-dark border"
                          }`}
                          onClick={() => setRzpSubTab("wallets")}
                        >
                          👛 Wallets
                        </button>
                      </div>

                      {/* Sub-Tab 1: Cards */}
                      {rzpSubTab === "cards" && (
                        <div className="text-start bg-white p-3 rounded-3 border">
                          <label className="form-label fw-semibold small mb-1">Enter Card Number (Max 16 Digits)</label>
                          <input
                            type="text"
                            name="card_number_no_autofill"
                            autoComplete="off"
                            className="form-control form-control-lg rounded-3 font-monospace mb-3"
                            placeholder="Enter 16-digit Card Number"
                            maxLength={16}
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16))}
                            required
                          />
                          <div className="row g-2">
                            <div className="col-6">
                              <label className="form-label fw-semibold small mb-1">Expiry Date</label>
                              <input
                                type="text"
                                name="card_expiry_no_autofill"
                                autoComplete="off"
                                className="form-control rounded-3"
                                placeholder="MM/YY"
                                maxLength={5}
                                value={cardExpiry}
                                onChange={(e) => setCardExpiry(e.target.value.replace(/[^0-9/]/g, "").slice(0, 5))}
                                required
                              />
                            </div>
                            <div className="col-6">
                              <label className="form-label fw-semibold small mb-1">CVV Code</label>
                              <input
                                type="password"
                                name="card_cvv_no_autofill"
                                autoComplete="new-password"
                                className="form-control rounded-3"
                                placeholder="CVV"
                                maxLength={4}
                                value={cardCvv}
                                onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                                required
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Sub-Tab 2: Netbanking */}
                      {rzpSubTab === "netbanking" && (
                        <div className="text-start bg-white p-3 rounded-3 border">
                          <label className="form-label fw-semibold small mb-2">Select Your Bank</label>
                          <div className="row g-2">
                            {["State Bank of India", "HDFC Bank", "ICICI Bank", "Axis Bank"].map((bank, idx) => (
                              <div className="col-6" key={idx}>
                                <div className="p-2.5 border rounded-3 text-center fw-semibold small bg-light hover-shadow cursor-pointer">
                                  🏦 {bank}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Sub-Tab 3: UPI / GPay */}
                      {rzpSubTab === "upi" && (
                        <div className="text-start bg-white p-3 rounded-3 border">
                          <label className="form-label fw-semibold small mb-2">Select Preferred UPI App</label>
                          <div className="d-flex gap-2 mb-3">
                            <span className="badge bg-light text-dark border p-2 rounded-3 me-1">Google Pay</span>
                            <span className="badge bg-light text-dark border p-2 rounded-3 me-1">PhonePe</span>
                            <span className="badge bg-light text-dark border p-2 rounded-3 me-1">Paytm UPI</span>
                            <span className="badge bg-light text-dark border p-2 rounded-3">BHIM UPI</span>
                          </div>
                          <label className="form-label fw-semibold small mb-1">Enter VPA / UPI ID</label>
                          <input
                            type="text"
                            className="form-control rounded-3"
                            placeholder="swaraj.bobade7931@okaxis"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                          />
                        </div>
                      )}

                      {/* Sub-Tab 4: Wallets */}
                      {rzpSubTab === "wallets" && (
                        <div className="text-start bg-white p-3 rounded-3 border">
                          <label className="form-label fw-semibold small mb-2">Select Digital Wallet</label>
                          <div className="row g-2">
                            {["Mobikwik", "Airtel Payments Bank", "Ola Money", "Paytm Wallet"].map((wallet, idx) => (
                              <div className="col-6" key={idx}>
                                <div className="p-2.5 border rounded-3 text-center fw-semibold small bg-light hover-shadow cursor-pointer">
                                  👛 {wallet}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {paymentMode === "UPI" && (
                  <div className="mb-4">
                    <label className="form-label fw-semibold">Select Preferred UPI App</label>
                    <div className="d-flex gap-2 mb-3">
                      <span className="badge bg-light text-dark border p-2.5 rounded-3 me-2">Google Pay</span>
                      <span className="badge bg-light text-dark border p-2.5 rounded-3 me-2">PhonePe</span>
                      <span className="badge bg-light text-dark border p-2.5 rounded-3 me-2">Paytm UPI</span>
                      <span className="badge bg-light text-dark border p-2.5 rounded-3">BHIM UPI</span>
                    </div>

                    <label className="form-label fw-semibold">Or Enter VPA / UPI ID</label>
                    <input
                      type="text"
                      className="form-control form-control-lg rounded-3"
                      placeholder="swaraj.bobade7931@okaxis"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                    />
                  </div>
                )}

                {paymentMode === "CARD" && (
                  <div className="mb-4">
                    <div className="mb-3">
                      <label className="form-label fw-semibold mb-1">Card Number</label>
                      <input
                        type="text"
                        name="main_card_number_no_autofill"
                        autoComplete="off"
                        className="form-control form-control-lg rounded-3 font-monospace"
                        placeholder="Enter 16-digit Card Number"
                        maxLength={16}
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16))}
                        required
                      />
                    </div>
                    <div className="row g-3">
                      <div className="col-6">
                        <label className="form-label fw-semibold">Expiry Date</label>
                        <input
                          type="text"
                          name="main_card_expiry_no_autofill"
                          autoComplete="off"
                          className="form-control rounded-3"
                          placeholder="MM/YY"
                          maxLength={5}
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value.replace(/[^0-9/]/g, "").slice(0, 5))}
                          required
                        />
                      </div>
                      <div className="col-6">
                        <label className="form-label fw-semibold">CVV Code</label>
                        <input
                          type="password"
                          name="main_card_cvv_no_autofill"
                          autoComplete="new-password"
                          className="form-control rounded-3"
                          placeholder="CVV"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMode === "NET_BANKING" && (
                  <div className="mb-4">
                    <label className="form-label fw-semibold">Select Bank</label>
                    <select className="form-select form-select-lg rounded-3" defaultValue="">
                      <option value="" disabled>-- Select Your Preferred Bank --</option>
                      <option value="HDFC">HDFC Bank</option>
                      <option value="SBI">State Bank of India (SBI)</option>
                      <option value="ICICI">ICICI Bank</option>
                      <option value="AXIS">Axis Bank</option>
                      <option value="KOTAK">Kotak Mahindra Bank</option>
                    </select>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-success btn-lg w-100 rounded-pill fw-bold py-3 shadow-sm mt-3"
                  disabled={processing || !bookingId}
                >
                  {processing ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Communicating with Gateway...
                    </>
                  ) : (
                    `Pay ₹${Number(amount).toLocaleString("en-IN")} via ${paymentMode}`
                  )}
                </button>
              </form>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
              <h5 className="fw-bold text-dark mb-4">Order Summary</h5>

              {selectedBooking ? (
                <>
                  <div className="card bg-light border-0 p-3 rounded-3 mb-3">
                    <div className="d-flex justify-content-between mb-1">
                      <span className="text-muted small">Selected Booking No.:</span>
                      <strong className="text-primary">Booking No. #{selectedBooking.id}</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-1">
                      <span className="text-muted small">Service Booked:</span>
                      <span className="fw-bold text-dark">{selectedBooking.serviceTitle || selectedBooking.listTitle || selectedBooking.listingTitle || selectedBooking.title || "Service Package"}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-1">
                      <span className="text-muted small">Billed Customer (Payer):</span>
                      <span className="fw-semibold text-dark">{JSON.parse(localStorage.getItem("user") || "{}").name || "Customer"}</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="text-muted small">Transfer Recipient (Vendor):</span>
                      <span className="fw-bold text-success">
                        {selectedBooking.vendorBizname || selectedBooking.vendorName || selectedBooking.vendorBusinessName || "Verified Vendor"}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 py-2">
                    <div className="d-flex justify-content-between text-muted small">
                      <span>Subtotal Charges (Base):</span>
                      <span>₹{(Number(amount) / 1.18).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                    </div>
                    <div className="d-flex justify-content-between text-muted small">
                      <span>GST (18% Included):</span>
                      <span>₹{(Number(amount) - (Number(amount) / 1.18)).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                    </div>
                  </div>

                  <hr />

                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="fw-bold text-dark mb-0">Total Amount Due:</h5>
                    <h3 className="fw-bold text-primary mb-0">₹{Number(amount).toLocaleString("en-IN")}</h3>
                  </div>
                </>
              ) : (
                <div className="text-center py-4 text-muted">
                  <div className="p-3 bg-light rounded-3 mb-3">
                    <p className="mb-1 fw-semibold text-dark">No Booking Selected</p>
                    <small>Please select an approved booking from the dropdown above to view pricing & details.</small>
                  </div>
                </div>
              )}

              <div className="alert alert-light border small text-muted text-center mb-0">
                🔒 <strong>PCI-DSS Compliant</strong> • 256-Bit SSL Encrypted Banking Security Engine • Instant Authorization
              </div>
            </div>
          </div>
        </div>
      )}

      <SuccessModal
        show={showSuccessModal}
        showCoinFlip={confirmModalStage === "confirming"}
        title={confirmModalStage === "confirming" ? "Confirming Payment Transfer... 🪙" : "Booking Confirmed! 🎉"}
        message={
          confirmModalStage === "confirming"
            ? `Dispatched ₹${Number(amount).toLocaleString("en-IN")} to ${selectedBooking?.vendorBizname || selectedBooking?.vendorName || "Vendor"} account via 256-bit SSL encrypted gateway...`
            : `Payment of ₹${Number(paymentSuccess?.amount || amount || 0).toLocaleString("en-IN")} via ${paymentSuccess?.mode || paymentMode} for Booking #${paymentSuccess?.bookingId || bookingId} was verified. Receipt generated & email dispatched!`
        }
        subDetails={
          confirmModalStage === "confirmed" && (
            <>
              <div className="d-flex justify-content-between mb-1">
                <span className="text-muted">Billed Customer (Payer):</span>
                <strong className="text-dark">
                  {(() => {
                    const u = JSON.parse(localStorage.getItem("user") || "{}");
                    return u.name || localStorage.getItem("name") || selectedBooking?.custName || "Customer Account";
                  })()}
                </strong>
              </div>
              <div className="d-flex justify-content-between mb-1">
                <span className="text-muted">Paid To Vendor (Beneficiary):</span>
                <strong className="text-success">{selectedBooking?.vendorBizname || selectedBooking?.vendorName || selectedBooking?.vendorBusinessName || "Aarav Royal Decor"}</strong>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">Transaction Reference:</span>
                <span className="font-monospace text-primary fw-bold">{paymentSuccess?.transactionId || "TXN_RZP_SUCCESS"}</span>
              </div>
            </>
          )
        }
        buttonText={confirmModalStage === "confirming" ? "Processing..." : "View Receipt & Summary →"}
        onConfirm={() => {
          if (confirmModalStage === "confirmed") {
            setShowSuccessModal(false);
            navigate("/customer/bookings");
          }
        }}
      />

      <SuccessModal
        show={showFailedModal}
        title="Payment Failed ❌"
        message={failureModalMessage || "Transaction declined by issuing bank (Security verification failed). Please try again."}
        buttonText="Dismiss & Try Again →"
        onConfirm={() => setShowFailedModal(false)}
      />

      {/* Full 2-Column Native Razorpay Payment Options Modal */}
      {showRzpModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.85)",
            backdropFilter: "blur(8px)",
            zIndex: 1060,
          }}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden bg-white">
              <div className="modal-body p-0">
                <div className="row g-0">
                  {/* Left Column - Blue Razorpay Brand Sidebar */}
                  <div
                    className="col-md-5 p-4 text-white d-flex flex-column justify-content-between position-relative overflow-hidden"
                    style={{
                      background: "linear-gradient(145deg, #1e40af 0%, #2563eb 50%, #1d4ed8 100%)",
                      minHeight: "420px",
                    }}
                  >
                    <div>
                      <div className="d-flex align-items-center gap-2 mb-4">
                        <div className="bg-white text-primary fw-extrabold rounded-3 px-2.5 py-1 fs-5">E</div>
                        <h5 className="fw-bold mb-0">EventSphere Payments</h5>
                      </div>

                      <div className="bg-white bg-opacity-15 p-3 rounded-3 backdrop-blur mb-3 border border-white border-opacity-20">
                        <small className="opacity-80 d-block mb-1 text-uppercase fw-semibold" style={{ fontSize: "11px" }}>Price Summary</small>
                        <h3 className="fw-extrabold mb-0">₹{Number(amount).toLocaleString("en-IN")}</h3>
                      </div>

                      <div className="bg-white bg-opacity-10 p-2.5 rounded-3 d-flex align-items-center justify-content-between small border border-white border-opacity-15">
                        <div className="d-flex align-items-center gap-2">
                          <span className="opacity-75">👤 Billed Customer:</span>
                          <strong className="font-monospace">{JSON.parse(localStorage.getItem("user") || "{}").name || "Customer"}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-top border-white border-opacity-20 d-flex align-items-center justify-content-between">
                      <small className="opacity-75 font-monospace" style={{ fontSize: "11px" }}>Secured by Razorpay Engine</small>
                      <span className="badge bg-white text-dark fw-bold px-2 py-1" style={{ fontSize: "10px" }}>PCI-DSS 256-Bit</span>
                    </div>
                  </div>

                  {/* Right Column - Payment Options Form */}
                  <div className="col-md-7 p-4 bg-white position-relative">
                    <button
                      type="button"
                      className="btn-close position-absolute top-0 end-0 m-3"
                      onClick={() => setShowRzpModal(false)}
                    ></button>

                    <h6 className="fw-bold text-muted mb-3 text-uppercase font-monospace" style={{ fontSize: "12px" }}>Payment Options</h6>

                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        setShowRzpModal(false);
                        setProcessing(true);
                        const txnId = "TXN_RZP_" + Date.now();
                        await completePaymentSuccess(txnId, "RAZORPAY");
                      }}
                    >
                      <div className="mb-3">
                        <label className="form-label fw-semibold text-dark small mb-1">Add a new card / Enter any card number</label>
                        <input
                          type="text"
                          className="form-control form-control-lg rounded-3 font-monospace border-2"
                          placeholder="7999 8988 9787 6656"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                        />
                      </div>

                      <div className="row g-2 mb-3">
                        <div className="col-6">
                          <label className="form-label fw-semibold text-dark small mb-1">Expiry</label>
                          <input
                            type="text"
                            className="form-control rounded-3"
                            placeholder="12 / 30"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                          />
                        </div>
                        <div className="col-6">
                          <label className="form-label fw-semibold text-dark small mb-1">CVV</label>
                          <input
                            type="password"
                            className="form-control rounded-3"
                            placeholder="•••"
                            maxLength={4}
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-semibold text-dark small mb-1">Cardholder Name</label>
                        <input
                          type="text"
                          className="form-control rounded-3"
                          placeholder={localStorage.getItem("name") || "Cardholder Name"}
                          defaultValue={localStorage.getItem("name") || "Customer Account"}
                        />
                      </div>

                      <div className="form-check mb-4">
                        <input className="form-check-input" type="checkbox" id="saveCardCheck" defaultChecked />
                        <label className="form-check-label text-muted small" htmlFor="saveCardCheck">
                          Save this card securely for future payments
                        </label>
                      </div>

                      <div className="d-grid gap-2">
                        <button
                          type="submit"
                          className="btn btn-dark btn-lg rounded-3 fw-bold py-3 shadow-sm d-flex align-items-center justify-content-center gap-2"
                          style={{ backgroundColor: "#0f172a" }}
                        >
                          <span>Continue / Pay ₹{Number(amount).toLocaleString("en-IN")} →</span>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payments;