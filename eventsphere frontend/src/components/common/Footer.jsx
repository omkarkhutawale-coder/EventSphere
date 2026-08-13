import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light pt-5 pb-3">
      <div className="container">

        <div className="row">

          {/* Company Info */}
          <div className="col-lg-4 col-md-6 mb-4">

            <h3 className="fw-bold text-warning">
              EventSphere
            </h3>

            <p className="text-light mt-3">
              EventSphere is your one-stop platform for discovering,
              comparing, and booking trusted event vendors for weddings,
              birthdays, corporate events, engagements, anniversaries,
              and many more occasions.
            </p>

          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 mb-4">

            <h5 className="fw-bold mb-3">
              Quick Links
            </h5>

            <ul className="list-unstyled">

              <li className="mb-2">
                <Link
                  to="/"
                  className="text-decoration-none text-light"
                >
                  Home
                </Link>
              </li>

              <li className="mb-2">
                <a
                  href="#services"
                  className="text-decoration-none text-light"
                >
                  Services
                </a>
              </li>

              <li className="mb-2">
                <a
                  href="#about"
                  className="text-decoration-none text-light"
                >
                  About
                </a>
              </li>

              <li className="mb-2">
                <a
                  href="#contact"
                  className="text-decoration-none text-light"
                >
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* Customer */}
          <div className="col-lg-3 col-md-6 mb-4">

            <h5 className="fw-bold mb-3">
              Customer
            </h5>

            <ul className="list-unstyled">

              <li className="mb-2">
                <Link
                  to="/login"
                  className="text-decoration-none text-light"
                >
                  Login
                </Link>
              </li>

              <li className="mb-2">
                <Link
                  to="/register"
                  className="text-decoration-none text-light"
                >
                  Register
                </Link>
              </li>

              <li className="mb-2">
                <span className="text-light">
                  Browse Vendors
                </span>
              </li>

              <li>
                <span className="text-light">
                  Book Services
                </span>
              </li>

            </ul>

          </div>

          {/* Contact */}
          <div className="col-lg-3 col-md-6 mb-4">

            <h5 className="fw-bold mb-3">
              Contact Us
            </h5>

            <p>
              <FaMapMarkerAlt className="me-2 text-warning" />
              Pune, Maharashtra
            </p>

            <p>
              <FaPhoneAlt className="me-2 text-warning" />
              +91 7588468910
            </p>

            <p>
              <FaEnvelope className="me-2 text-warning" />
              support@eventsphere.com
            </p>

            <div className="mt-4">

              <a
                href="#"
                className="btn btn-outline-light btn-sm rounded-circle me-2"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="btn btn-outline-light btn-sm rounded-circle me-2"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="btn btn-outline-light btn-sm rounded-circle me-2"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="#"
                className="btn btn-outline-light btn-sm rounded-circle"
              >
                <FaTwitter />
              </a>

            </div>

          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center">

          <small>
            © {currentYear} EventSphere. All Rights Reserved.
          </small>

        </div>

      </div>
    </footer>
  );
};

export default Footer;