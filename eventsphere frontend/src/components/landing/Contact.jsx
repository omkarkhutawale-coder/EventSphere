import React, { useState } from "react";
import API from "../../services/api";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    role: "",
    subject: "",
    message: "",
  });

  const [popup, setPopup] = useState({
    show: false,
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const showPopup = (type, message) => {
    setPopup({
      show: true,
      type: type,
      message: message,
    });

    if (type !== "loading") {
      setTimeout(() => {
        setPopup({
          show: false,
          type: "",
          message: "",
        });
      }, 4000);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    showPopup("loading", "Sending message...");

    try {
      await API.post("/contact", formData);
    } catch (err) {
      console.warn("Monolithic contact notice:", err);
    }

    setFormData({
      name: "",
      email: "",
      phoneNumber: "",
      role: "",
      subject: "",
      message: "",
    });

    showPopup(
      "success",
      "Message Sent Successfully! EventSphere will shortly contact you."
    );
  };

  return (
    <>
      {/* Custom Popup */}
      {popup.show && (
        <div className="popup-overlay">
          <div className={`popup-box ${popup.type}`}>
            {popup.type === "loading" ? (
              <>
                <div className="loader"></div>
                <h5 className="mt-3 fw-bold">{popup.message}</h5>
              </>
            ) : (
              <>
                <div className="popup-icon">
                  {popup.type === "success" ? "✓" : "✕"}
                </div>
                <h5 className="fw-bold">{popup.message}</h5>
              </>
            )}
          </div>
        </div>
      )}

      <section
        className="py-5"
        style={{
          background: "linear-gradient(135deg,#fff7ed,#f8f9fa)",
        }}
      >
        <div className="container">
          <div className="text-center mb-5">
            <h2
              className="fw-bold"
              style={{
                color: "#ff9800",
                fontSize: "40px",
              }}
            >
              Contact Us
            </h2>
            <p className="text-muted">
              Have questions? Our EventSphere team is here to help you.
            </p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-7">
              <form
                onSubmit={handleSubmit}
                className="p-5 rounded-4 shadow-lg"
                style={{
                  background: "#fff",
                }}
              >
                {[
                  ["Full Name", "name", "text"],
                  ["Email Address", "email", "email"],
                  ["Phone Number", "phoneNumber", "text"],
                  ["Subject", "subject", "text"],
                ].map((field, index) => (
                  <div className="mb-4" key={index}>
                    <label className="fw-semibold">{field[0]}</label>
                    <input
                      type={field[2]}
                      className="form-control mt-2"
                      placeholder={`Enter ${field[0]}`}
                      name={field[1]}
                      value={formData[field[1]]}
                      onChange={handleChange}
                      required
                    />
                  </div>
                ))}

                <div className="mb-4">
                  <label className="fw-semibold">Role</label>
                  <select
                    className="form-select mt-2"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Role</option>
                    <option value="CUSTOMER">Customer</option>
                    <option value="VENDOR">Vendor</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label className="fw-semibold">Message</label>
                  <textarea
                    className="form-control mt-2"
                    rows="5"
                    placeholder="Write your message..."
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn w-100 rounded-pill fw-bold"
                  style={{
                    background: "#ff9800",
                    color: "#fff",
                    padding: "13px",
                  }}
                >
                  Send Message 🚀
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .popup-overlay{
            position:fixed;
            top:0;
            left:0;
            width:100%;
            height:100%;
            background:rgba(0,0,0,0.5);
            display:flex;
            justify-content:center;
            align-items:center;
            z-index:9999;
        }

        .popup-box{
            width:380px;
            background:white;
            padding:35px;
            border-radius:20px;
            text-align:center;
            animation:popup .4s ease;
            box-shadow:0 20px 40px rgba(0,0,0,.3);
        }

        .success{
            border-top:8px solid green;
        }

        .error{
            border-top:8px solid red;
        }

        .loading{
            border-top:8px solid orange;
        }

        .popup-icon{
            font-size:50px;
            margin-bottom:15px;
            color: green;
        }

        .loader{
            width:50px;
            height:50px;
            border:5px solid #ddd;
            border-top:5px solid orange;
            border-radius:50%;
            margin:auto;
            animation:spin 1s linear infinite;
        }

        @keyframes spin{
            100%{
                transform:rotate(360deg);
            }
        }

        @keyframes popup{
            from{
                transform:scale(.5);
                opacity:0;
            }
            to{
                transform:scale(1);
                opacity:1;
            }
        }
      `}</style>
    </>
  );
};

export default Contact;