import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section
      className="d-flex align-items-center text-white"
      style={{
        minHeight: "90vh",
        background:
          "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80') center/cover no-repeat",
      }}
    >
      <div className="container">
        <div className="row align-items-center">

          {/* Left Content */}
          <div className="col-lg-7">
            <h1 className="display-3 fw-bold mb-4">
              Make Every Event
              <br />
              <span className="text-warning">
                Truly Unforgettable
              </span>
            </h1>

            <p className="lead mb-4">
              EventSphere helps you discover trusted vendors for weddings,
              birthdays, corporate events, baby showers, engagements,
              anniversaries, and much more.
            </p>

            <div className="d-flex flex-wrap gap-3">

              <Link
                to="/login/customer"
                className="btn btn-warning btn-lg px-4 rounded-pill fw-bold"
              >
                👤 Customer Access
              </Link>

              <Link
                to="/login/vendor"
                className="btn btn-primary btn-lg px-4 rounded-pill fw-bold"
              >
                🏪 Vendor Portal
              </Link>

              <Link
                to="/login/admin"
                className="btn btn-outline-light btn-lg px-4 rounded-pill fw-bold"
              >
                🛡️ Admin Portal
              </Link>

            </div>
          </div>

          {/* Right Content */}
          <div className="col-lg-5 text-center mt-5 mt-lg-0">

            <div
              className="bg-white text-dark rounded-4 shadow p-4"
            >
              <h3 className="fw-bold text-primary">
                Why Choose EventSphere?
              </h3>

              <hr />

              <p className="mb-3">
                ✔ Verified Vendors
              </p>

              <p className="mb-3">
                ✔ Easy Online Booking
              </p>

              <p className="mb-3">
                ✔ Secure Payments
              </p>

              <p className="mb-0">
                ✔ Customer Support 24×7
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;