import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const scrollToSection = (sectionId) => {
    if (location.pathname !== "/") {
      window.location.href = `/#${sectionId}`;
      return;
    }

    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow">
      <div className="container">

        {/* Logo */}

        <Link className="navbar-brand fw-bold fs-3" to="/">
          EventSphere
        </Link>

        {/* Mobile Toggle */}

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}

        <div
          className="collapse navbar-collapse"
          id="navbarContent"
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <button
                className="nav-link btn btn-link text-white text-decoration-none"
                onClick={() => scrollToSection("services")}
              >
                Services
              </button>
            </li>

            <li className="nav-item">
              <button
                className="nav-link btn btn-link text-white text-decoration-none"
                onClick={() => scrollToSection("about")}
              >
                About
              </button>
            </li>

            <li className="nav-item">
              <button
                className="nav-link btn btn-link text-white text-decoration-none"
                onClick={() => scrollToSection("contact")}
              >
                Contact
              </button>
            </li>

            <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
              <Link
                to="/login/customer"
                className="btn btn-outline-warning btn-sm rounded-pill px-3 fw-semibold"
              >
                👤 Customer Access
              </Link>
            </li>

            <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
              <Link
                to="/login/vendor"
                className="btn btn-primary btn-sm rounded-pill px-3 fw-semibold"
              >
                🏪 Vendor Portal
              </Link>
            </li>

            <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
              <Link
                to="/login/admin"
                className="btn btn-danger btn-sm rounded-pill px-3 fw-semibold"
              >
                🛡️ Admin Command
              </Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;