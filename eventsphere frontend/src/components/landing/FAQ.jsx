import React, { useState } from "react";
import { FaPlus, FaMinus, FaQuestionCircle, FaCheckCircle } from "react-icons/fa";

const faqs = [
  {
    id: 1,
    question: "How do I book a vendor on EventSphere?",
    answer:
      "Simply register as a customer, browse vendor services across our 8 categories, choose your preferred event date & time, and submit your booking request. Once approved by the vendor, you can safely complete the payment via Razorpay.",
  },
  {
    id: 2,
    question: "What happens if a vendor is already booked on my event date?",
    answer:
      "Our system features live date availability checking. If a vendor is already booked for your chosen date, the platform will immediately alert you so you can choose another date or pick another top-rated vendor.",
  },
  {
    id: 3,
    question: "Are all event vendors verified on EventSphere?",
    answer:
      "Yes! Every vendor profile, business license, address, and portfolio is thoroughly audited by our Admin team before being published live on the platform.",
  },
  {
    id: 4,
    question: "Which payment options and email notifications are supported?",
    answer:
      "We support secure Razorpay integration including UPI, Credit Cards, NetBanking, and Debit Cards. Upon booking and payment, instant email confirmations with full event details are dispatched to both customer and vendor.",
  },
  {
    id: 5,
    question: "How can I join EventSphere as a Service Vendor?",
    answer:
      "Click Register, select 'Vendor' mode, fill in your Business Name, Address, City, State, and primary category, then submit. Once logged into your Vendor Dashboard, you can list unlimited event services!",
  },
];

const FAQ = () => {
  const [openId, setOpenId] = useState(1);

  const toggleFaq = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-5 bg-light">
      <div className="container py-3">

        {/* Heading */}
        <div className="text-center mb-5">
          <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill fw-semibold mb-2">
            ❓ Got Questions?
          </span>
          <h2 className="fw-bold display-6 text-dark">
            Frequently Asked Questions
          </h2>

          <p className="text-muted fs-5 mx-auto" style={{ maxWidth: "600px" }}>
            Click any question to reveal answers with live event booking details.
          </p>
        </div>

        <div className="mx-auto" style={{ maxWidth: "820px" }}>
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`card border-0 shadow-sm mb-3 rounded-4 transition-all overflow-hidden ${
                  isOpen ? "border-start border-primary border-4" : ""
                }`}
                style={{ backgroundColor: "#ffffff" }}
              >
                <div
                  className="card-header bg-white p-4 border-0 d-flex align-items-center justify-content-between cursor-pointer"
                  onClick={() => toggleFaq(faq.id)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="d-flex align-items-center me-3">
                    <span className="badge bg-primary-subtle text-primary p-2 rounded-circle me-3">
                      <FaQuestionCircle size={18} />
                    </span>
                    <h5 className="fw-bold mb-0 text-dark fs-6 fs-md-5">
                      {faq.question}
                    </h5>
                  </div>
                  <div className={`badge rounded-circle p-2 ${isOpen ? "bg-primary text-white" : "bg-light text-dark"}`}>
                    {isOpen ? <FaMinus size={14} /> : <FaPlus size={14} />}
                  </div>
                </div>

                {isOpen && (
                  <div className="card-body px-4 pb-4 pt-0 text-secondary border-top border-light">
                    <div className="d-flex align-items-start mt-3">
                      <FaCheckCircle className="text-success me-3 mt-1 flex-shrink-0" size={20} />
                      <p className="mb-0 fs-6" style={{ lineHeight: "1.7" }}>
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;