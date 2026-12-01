// src/pages/BlogDetails.jsx
import { Link } from "react-router-dom";

function BlogDetails() {
    return (
        <div className="container py-5" style={{ maxWidth: "850px" }}>
            {/* 1. Article Header */}
            <div className="mb-4">
                <Link to="/" className="text-decoration-none text-muted small">
                    <i className="fa fa-arrow-left me-1"></i> Back to Home
                </Link>
                <div className="mt-3">
                    <span className="badge bg-warning text-dark mb-2">
                        Travel & Hotel Guide
                    </span>
                    <h2 className="fw-bold display-6">
                        7 Tips to Find the Best Luxury Hotel Deals in 2026
                    </h2>
                    <p className="text-muted small">
                        Published on Nov 28, 2026 • 5 min read • By ROAMNEST Travel Editorial
                    </p>
                </div>
            </div>

            {/* 2. Featured Image */}
            <img
                src="/template-assets/img/hero.jpg"
                alt="Travel Destination"
                className="w-100 rounded-3 shadow-sm mb-4"
                style={{ height: "350px", objectFit: "cover" }}
            />

            {/* 3. Article Content */}
            <div className="article-body text-secondary lh-lg mb-5">
                <p className="lead text-dark">
                    Planning a vacation or a business trip? Choosing the right hotel at the
                    best price can make all the difference. Here are the top smart booking tips:
                </p>

                <h5 className="fw-bold text-dark mt-4 mb-2">
                    1. Look for AI-Powered Recommendations
                </h5>
                <p className="small">
                    Modern booking dashboards analyze your stay duration, budget, and favorite
                    amenities to match you with stays that suit your travel pattern.
                </p>

                <h5 className="fw-bold text-dark mt-4 mb-2">
                    2. Check Free Cancellation Policies
                </h5>
                <p className="small">
                    Always prioritize accommodations offering flexible cancellation up to 24 hours
                    before check-in so your trip plans remain stress-free.
                </p>

                <h5 className="fw-bold text-dark mt-4 mb-2">
                    3. Use First-Time Booking Coupons
                </h5>
                <p className="small">
                    Platforms like ROAMNEST offer exclusive coupons like <strong>ROAM20</strong> which
                    instantly slash 20% off your total room invoice.
                </p>
            </div>

            {/* 4. Bottom CTA Card */}
            <div className="card p-4 border-0 shadow-sm bg-light text-center">
                <h5 className="fw-bold mb-2">Ready to Plan Your Next Vacation?</h5>
                <p className="text-muted small mb-3">
                    Explore over 500+ verified luxury hotels, resorts, and homestays.
                </p>
                <div>
                    <Link to="/hotels" className="btn btn-warning fw-bold px-4">
                        Search Available Hotels
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default BlogDetails;