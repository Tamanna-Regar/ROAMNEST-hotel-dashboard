// src/pages/AboutUs.jsx
import { Link } from "react-router-dom";

function AboutUs() {
    return (
        <div className="container py-5">
            {/* 1. Header Banner */}
            <div className="text-center mb-5">
                <span className="badge bg-warning text-dark px-3 py-2 mb-2 text-uppercase fw-bold">
                    Our Story
                </span>
                <h2 className="display-6 fw-bold">About ROAMNEST</h2>
                <p className="text-muted mx-auto" style={{ maxWidth: "650px" }}>
                    ROAMNEST is a modern hotel reservation platform designed to deliver
                    seamless booking experiences, verified stays, and AI-driven personalization.
                </p>
            </div>

            {/* 2. Mission & Vision */}
            <div className="row g-4 mb-5">
                <div className="col-md-6">
                    <div className="card p-4 border-0 shadow-sm h-100">
                        <div className="text-warning fs-1 mb-2">
                            <i className="fa fa-compass"></i>
                        </div>
                        <h4 className="fw-bold mb-2">Our Mission</h4>
                        <p className="text-muted small mb-0">
                            To simplify hotel reservations by connecting travelers with verified,
                            handpicked accommodations, transparent pricing, and smart recommendations.
                        </p>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="card p-4 border-0 shadow-sm h-100">
                        <div className="text-warning fs-1 mb-2">
                            <i className="fa fa-eye"></i>
                        </div>
                        <h4 className="fw-bold mb-2">Our Vision</h4>
                        <p className="text-muted small mb-0">
                            To be India's most trusted travel platform leveraging intelligent
                            frontend analytics to customize stays according to guest preferences.
                        </p>
                    </div>
                </div>
            </div>

            {/* 3. Leadership & Academic Project Info */}
            <div className="card border-0 shadow-sm p-4 mb-5 bg-light">
                <div className="row g-4 align-items-center">
                    <div className="col-md-4 text-center">
                        <img
                            src="/template-assets/img/chairperson.jpg"
                            alt="Leadership"
                            className="rounded-circle shadow-sm"
                            style={{ width: "160px", height: "160px", objectFit: "cover" }}
                        />
                    </div>
                    <div className="col-md-8">
                        <span className="badge bg-dark mb-2">Project Credentials</span>
                        <h4 className="fw-bold mb-1">Hotel Reservation Dashboard</h4>
                        <p className="text-muted mb-2">
                            Developed & Submitted by: <strong>TAMANNA REGAR</strong>
                        </p>
                        <p className="text-muted small mb-3">
                            Technology Stack: <strong>React.js, React Router, Bootstrap 5, FontAwesome</strong>.
                            Features responsive design, state-driven search filtering, localStorage booking
                            persistence, and simulated AI guest behavior analytics.
                        </p>
                        <div className="d-flex gap-2">
                            <Link to="/hotels" className="btn btn-warning btn-sm fw-bold">
                                Explore Hotels
                            </Link>
                            <Link to="/blog" className="btn btn-outline-dark btn-sm fw-bold">
                                Read Travel Blog
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AboutUs;