// src/components/Navbar.jsx
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <>
      {/* Topbar: Contact info & currency */}
      <section className="topbar bg-dark py-2 border-bottom border-dark">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center">
            <p className="mb-0 text-white small">
              <i className="fa fa-phone me-2"></i>
              Reservation:{" "}
              <a
                href="tel:1234567890"
                className="text-white text-decoration-none"
              >
                1234567890
              </a>
            </p>
            <p className="mb-0 text-white small">
              <span className="badge bg-warning text-dark me-2">
                AI-Powered
              </span>
              ENG | INR
            </p>
          </div>
        </div>
      </section>

      {/* Main Navbar */}
      <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <img
              src="/template-assets/img/logo.jpg"
              className="img-fluid logo me-2"
              alt="ROAMNEST Logo"
              style={{ width: "45px", borderRadius: "8px" }}
            />
            <span className="fw-bold fs-4 text-dark">ROAMNEST</span>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#roamnestNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="roamnestNavbar">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
              <li className="nav-item ms-lg-3">
                <NavLink className="nav-link text-dark" to="/">
                  Home
                </NavLink>
              </li>
              <li className="nav-item ms-lg-3">
                <NavLink className="nav-link text-dark" to="/hotels">
                  Hotels & Search
                </NavLink>
              </li>
              <li className="nav-item ms-lg-3">
                <NavLink className="nav-link text-dark" to="/reservations">
                  My Reservations
                </NavLink>
              </li>
              <li className="nav-item ms-lg-3">
                <NavLink className="nav-link text-dark" to="/ai-insights">
                  <span className="text-primary fw-semibold">
                    <i className="fa fa-robot me-1"></i> AI Insights
                  </span>
                </NavLink>
              </li>
              <li className="nav-item ms-lg-3">
                <NavLink className="nav-link text-dark" to="/about">
                  About Us
                </NavLink>
              </li>
              <li className="nav-item ms-lg-3">
                <Link
                  to="/hotels"
                  className="btn btn-warning btn-sm text-dark fw-semibold px-3"
                >
                  Book Now
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
