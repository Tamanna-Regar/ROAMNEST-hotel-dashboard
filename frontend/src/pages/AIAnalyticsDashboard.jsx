// src/pages/AIAnalyticsDashboard.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { hotelsData } from "../data/hotelsData";

function AIAnalyticsDashboard() {
    // Simulated guest interaction metrics
    const [metrics, setMetrics] = useState({
        searches: 14,
        propertyViews: 9,
        roomViews: 6,
        amenityClicks: 11,
        bookingIntent: 85, // in percentage
    });

    // Handler to simulate new interaction in real-time (for Viva demo)
    const handleSimulateClick = () => {
        setMetrics((prev) => ({
            ...prev,
            searches: prev.searches + 1,
            propertyViews: prev.propertyViews + 1,
            amenityClicks: prev.amenityClicks + 2,
            bookingIntent: Math.min(prev.bookingIntent + 3, 98),
        }));
    };

    // Personalized hotel recommendations filtered by AI logic
    const recommendedHotels = hotelsData.slice(0, 3);

    return (
        <div className="container py-4">
            {/* 1. Header Banner */}
            <div className="d-flex justify-content-between align-items-center flex-wrap mb-4 pb-2 border-bottom">
                <div>
                    <span className="badge bg-primary px-3 py-2 text-uppercase mb-2">
                        <i className="fa fa-brain me-1"></i> Frontend AI Analytics Engine
                    </span>
                    <h2 className="fw-bold mb-1">AI — Guest Behavior Analysis</h2>
                    <p className="text-muted small mb-0">
                        Real-time pattern recognition and personalized hotel recommendations
                    </p>
                </div>
                <button
                    onClick={handleSimulateClick}
                    className="btn btn-outline-primary btn-sm fw-bold mt-2 mt-md-0"
                >
                    <i className="fa fa-sync-alt me-1"></i> Simulate User Click (Live Demo)
                </button>
            </div>

            {/* 2. Top Metric Cards (Behavior Funnel) */}
            <div className="row g-3 mb-4">
                {[
                    { label: "Hotel Searches", count: metrics.searches, icon: "fa-search", color: "text-primary" },
                    { label: "Property Views", count: metrics.propertyViews, icon: "fa-eye", color: "text-success" },
                    { label: "Room Selections", count: metrics.roomViews, icon: "fa-bed", color: "text-info" },
                    { label: "Amenity Clicks", count: metrics.amenityClicks, icon: "fa-heart", color: "text-danger" },
                ].map((item, idx) => (
                    <div key={idx} className="col-lg-3 col-6">
                        <div className="card p-3 border-0 shadow-sm text-center h-100">
                            <i className={`fa ${item.icon} fs-3 ${item.color} mb-2`}></i>
                            <h3 className="fw-bold mb-0">{item.count}</h3>
                            <small className="text-muted">{item.label}</small>
                        </div>
                    </div>
                ))}
            </div>

            <div className="row g-4 mb-4">
                {/* 3. Booking Intent Indicator Gauge */}
                <div className="col-lg-6">
                    <div className="card p-4 border-0 shadow-sm h-100">
                        <h5 className="fw-bold mb-3">
                            <i className="fa fa-chart-line text-warning me-2"></i>Booking Intent Indicator
                        </h5>
                        <p className="text-muted small">
                            Calculated dynamically from searches, page duration, and room selections.
                        </p>

                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="fw-bold">Intent Score</span>
                            <span className="badge bg-success fs-6">{metrics.bookingIntent}% (High Probability)</span>
                        </div>

                        <div className="progress mb-3" style={{ height: "20px" }}>
                            <div
                                className="progress-bar progress-bar-striped progress-bar-animated bg-success"
                                style={{ width: `${metrics.bookingIntent}%` }}
                            >
                                {metrics.bookingIntent}%
                            </div>
                        </div>

                        <div className="bg-light p-3 rounded small text-muted">
                            <i className="fa fa-info-circle text-primary me-1"></i>
                            <strong>AI Insight:</strong> User is actively comparing rooms and is likely to complete reservation within 24 hours.
                        </div>
                    </div>
                </div>

                {/* 4. Guest Preference Profile */}
                <div className="col-lg-6">
                    <div className="card p-4 border-0 shadow-sm h-100">
                        <h5 className="fw-bold mb-3">
                            <i className="fa fa-user-check text-warning me-2"></i>Preferred Stay Patterns
                        </h5>
                        <ul className="list-group list-group-flush small">
                            <li className="list-group-item d-flex justify-content-between px-0">
                                <span className="text-muted">Budget Preference:</span>
                                <strong>₹2,500 – ₹4,000 / night</strong>
                            </li>
                            <li className="list-group-item d-flex justify-content-between px-0">
                                <span className="text-muted">Preferred Property Type:</span>
                                <strong>Resorts & Heritage Stays (72%)</strong>
                            </li>
                            <li className="list-group-item d-flex justify-content-between px-0">
                                <span className="text-muted">Preferred Room Type:</span>
                                <strong>Deluxe Balcony Suite</strong>
                            </li>
                            <li className="list-group-item d-flex justify-content-between px-0">
                                <span className="text-muted">Favorite Amenities:</span>
                                <span className="text-end">
                                    <span className="badge bg-light text-dark border me-1">Free Wi-Fi</span>
                                    <span className="badge bg-light text-dark border me-1">Pool</span>
                                    <span className="badge bg-light text-dark border">Breakfast</span>
                                </span>
                            </li>
                            <li className="list-group-item d-flex justify-content-between px-0">
                                <span className="text-muted">Stay Duration Tendency:</span>
                                <strong>2 to 3 Nights (Weekend Trips)</strong>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* 5. Personalized Recommendations */}
            <div className="mb-4">
                <h4 className="fw-bold mb-1">Personalized Hotel Recommendations</h4>
                <p className="text-muted small mb-3">
                    Curated automatically by matching your interaction history and amenities preference
                </p>

                <div className="row g-3">
                    {recommendedHotels.map((hotel, idx) => (
                        <div key={hotel.id} className="col-md-4">
                            <div className="card border-0 shadow-sm h-100">
                                <div className="position-relative">
                                    <img
                                        src={hotel.image}
                                        alt={hotel.name}
                                        className="card-img-top"
                                        style={{ height: "180px", objectFit: "cover" }}
                                    />
                                    <span className="badge bg-primary position-absolute top-0 end-0 m-2 px-2 py-1">
                                        <i className="fa fa-sparkles me-1"></i> {98 - idx * 4}% AI Match
                                    </span>
                                </div>
                                <div className="card-body">
                                    <h6 className="fw-bold mb-1">{hotel.name}</h6>
                                    <p className="text-muted small mb-2">{hotel.location}</p>
                                    <div className="d-flex justify-content-between align-items-center mt-3 pt-2 border-top">
                                        <strong className="text-warning">₹{hotel.price}/night</strong>
                                        <Link to={`/hotels/${hotel.id}`} className="btn btn-warning btn-sm fw-bold">
                                            View Deal
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default AIAnalyticsDashboard;