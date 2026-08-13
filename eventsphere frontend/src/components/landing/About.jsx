import React from "react";
import {
  FaUsers,
  FaHandshake,
  FaCalendarCheck,
  FaShieldAlt,
} from "react-icons/fa";

const About = () => {
  return (
    <section id="about" className="py-5">
      <div className="container">

        <div className="row align-items-center">

          {/* Left Side */}
          <div className="col-lg-6 mb-4 mb-lg-0">
            <img
              src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80"
              alt="About EventSphere"
              className="img-fluid rounded shadow"
            />
          </div>

          {/* Right Side */}
          <div className="col-lg-6">

            <h2 className="fw-bold text-primary mb-4">
              About EventSphere
            </h2>

            <p className="text-muted fs-5">
              EventSphere is an online event management platform that connects
              customers with trusted vendors for weddings, birthdays,
              engagements, corporate events, anniversaries, baby showers, and
              many more special occasions.
            </p>

            <p className="text-muted">
              Our mission is to simplify event planning by bringing all event
              services together in one place. Customers can easily discover,
              compare, and book verified vendors while vendors can showcase
              their services and grow their business.
            </p>

            <div className="row mt-4">

              <div className="col-6 mb-4">
                <div className="d-flex">
                  <FaUsers
                    size={35}
                    className="text-primary me-3"
                  />
                  <div>
                    <h5 className="fw-bold mb-1">
                      Trusted Vendors
                    </h5>
                    <small className="text-muted">
                      Verified professionals across categories.
                    </small>
                  </div>
                </div>
              </div>

              <div className="col-6 mb-4">
                <div className="d-flex">
                  <FaHandshake
                    size={35}
                    className="text-success me-3"
                  />
                  <div>
                    <h5 className="fw-bold mb-1">
                      Easy Booking
                    </h5>
                    <small className="text-muted">
                      Simple and secure booking process.
                    </small>
                  </div>
                </div>
              </div>

              <div className="col-6">
                <div className="d-flex">
                  <FaCalendarCheck
                    size={35}
                    className="text-warning me-3"
                  />
                  <div>
                    <h5 className="fw-bold mb-1">
                      Event Planning
                    </h5>
                    <small className="text-muted">
                      Plan every event with confidence.
                    </small>
                  </div>
                </div>
              </div>

              <div className="col-6">
                <div className="d-flex">
                  <FaShieldAlt
                    size={35}
                    className="text-danger me-3"
                  />
                  <div>
                    <h5 className="fw-bold mb-1">
                      Secure Platform
                    </h5>
                    <small className="text-muted">
                      Safe bookings and reliable service.
                    </small>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;