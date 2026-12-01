// src/components/Footer.jsx
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <h5 className="fw-bold text-warning mb-3">ROAMNEST</h5>
            <p className="text-muted small">
              Smart hotel reservation platform with simulated AI guest behavior
              analysis and personalized recommendations.
            </p>
            <p className="text-muted small">
              <i className="fa fa-envelope me-2"></i> support@roamnest.com
            </p>
          </div>

          <div className="col-md-3">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled text-muted small">
              <li className="mb-2">
                <Link to="/" className="text-decoration-none text-muted">
                  Home
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/hotels" className="text-decoration-none text-muted">
                  All Hotels
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="/reservations"
                  className="text-decoration-none text-muted"
                >
                  My Reservations
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="/ai-insights"
                  className="text-decoration-none text-muted"
                >
                  AI Guest Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-md-3">
            <h6 className="fw-bold mb-3">Top Destinations</h6>
            <ul className="list-unstyled text-muted small">
              <li className="mb-2">Jaipur, Rajasthan</li>
              <li className="mb-2">Goa Beachfront</li>
              <li className="mb-2">Manali Hills</li>
              <li className="mb-2">Udaipur Lakes</li>
            </ul>
          </div>

          <div className="col-md-2">
            <h6 className="fw-bold mb-3">Connect</h6>
            <div className="d-flex gap-2">
              <a href="#" className="btn btn-outline-light btn-sm">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="btn btn-outline-light btn-sm">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="btn btn-outline-light btn-sm">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>
        </div>

        <hr className="my-4 border-secondary" />

        <div className="text-center text-muted small">
          © 2026 ROAMNEST Hotel Reservation System. Assigned to TAMANNA REGAR.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
