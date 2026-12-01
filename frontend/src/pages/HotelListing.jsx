// src/pages/HotelListing.jsx
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { hotelsData } from "../data/hotelsData";

function HotelListing() {
  const [searchParams] = useSearchParams();
  const initialCity = searchParams.get("city") || "";

  // Filter States
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [maxPrice, setMaxPrice] = useState(5000);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("recommended");

  // Filter and Sort Logic
  const filteredHotels = hotelsData
    .filter((hotel) => {
      const matchCity = selectedCity
        ? hotel.city.toLowerCase().includes(selectedCity.toLowerCase())
        : true;
      const matchPrice = hotel.price <= maxPrice;
      const matchRating = hotel.rating >= minRating;
      return matchCity && matchPrice && matchRating;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="container py-4">
      {/* Page Title & Breadcrumb */}
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Explore Hotels & Stays</h2>
        <p className="text-muted small">
          Showing {filteredHotels.length} available accommodations
        </p>
      </div>

      <div className="row g-4">
        {/* 1. Left Sidebar: Filters */}
        <div className="col-lg-3 col-md-4">
          <div
            className="card p-3 shadow-sm border-0 sticky-top"
            style={{ top: "80px" }}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0">Filters</h5>
              <button
                className="btn btn-link btn-sm text-decoration-none p-0 text-muted"
                onClick={() => {
                  setSelectedCity("");
                  setMaxPrice(5000);
                  setMinRating(0);
                }}
              >
                Reset All
              </button>
            </div>

            {/* City Filter */}
            <div className="mb-3">
              <label className="form-label small fw-bold">
                Destination / City
              </label>
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="e.g. Goa, Jaipur"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
              />
            </div>

            {/* Price Filter */}
            <div className="mb-3">
              <div className="d-flex justify-content-between small fw-bold">
                <span>Max Price</span>
                <span className="text-warning">₹{maxPrice}</span>
              </div>
              <input
                type="range"
                className="form-range"
                min="1000"
                max="5000"
                step="200"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
            </div>

            {/* Rating Filter */}
            <div className="mb-3">
              <label className="form-label small fw-bold">
                Minimum Rating
              </label>
              <select
                className="form-select form-select-sm"
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
              >
                <option value="0">All Ratings</option>
                <option value="4.0">4.0+ Stars</option>
                <option value="4.5">4.5+ Stars</option>
                <option value="4.8">4.8+ Stars</option>
              </select>
            </div>
          </div>
        </div>

        {/* 2. Right Side: Hotel Listings & Sort */}
        <div className="col-lg-9 col-md-8">
          {/* Sort Bar */}
          <div className="d-flex justify-content-between align-items-center bg-white p-3 rounded shadow-sm mb-3">
            <span className="small text-muted">
              Found <strong>{filteredHotels.length}</strong> stays
            </span>
            <div className="d-flex align-items-center gap-2">
              <label className="small text-muted text-nowrap mb-0">
                Sort By:
              </label>
              <select
                className="form-select form-select-sm"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{ width: "160px" }}
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Hotel Cards List */}
          {filteredHotels.length === 0 ? (
            <div className="text-center py-5 bg-white rounded shadow-sm">
              <i className="fa fa-hotel fs-1 text-muted mb-3"></i>
              <h5>No hotels match your filters</h5>
              <p className="text-muted small">
                Try increasing the price range or changing destination
              </p>
            </div>
          ) : (
            <div className="row g-3">
              {filteredHotels.map((hotel) => (
                <div key={hotel.id} className="col-12">
                  <div className="card border-0 shadow-sm overflow-hidden">
                    <div className="row g-0">
                      <div className="col-md-4">
                        <img
                          src={hotel.image}
                          alt={hotel.name}
                          className="w-100 h-100"
                          style={{
                            objectFit: "cover",
                            minHeight: "190px",
                          }}
                        />
                      </div>
                      <div className="col-md-8">
                        <div className="card-body d-flex flex-column h-100">
                          <div className="d-flex justify-content-between align-items-start">
                            <div>
                              <span className="badge bg-light text-dark border me-2">
                                {hotel.propertyType}
                              </span>
                              <h5 className="fw-bold mb-1 mt-1">
                                {hotel.name}
                              </h5>
                              <p className="text-muted small mb-2">
                                <i className="fa fa-map-marker-alt text-danger me-1"></i>
                                {hotel.location}
                              </p>
                            </div>
                            <span className="badge bg-warning text-dark fw-bold">
                              ⭐ {hotel.rating} ({hotel.reviewsCount})
                            </span>
                          </div>

                          <div className="d-flex flex-wrap gap-1 mb-2">
                            {hotel.amenities.map((item, idx) => (
                              <span
                                key={idx}
                                className="badge bg-light text-secondary border small"
                              >
                                {item}
                              </span>
                            ))}
                          </div>

                          <div className="mt-auto pt-2 border-top d-flex justify-content-between align-items-center">
                            <div>
                              <span className="small text-muted">
                                Per night
                              </span>
                              <h5 className="fw-bold mb-0">
                                ₹{hotel.price}
                              </h5>
                            </div>
                            <Link
                              to={`/hotels/${hotel.id}`}
                              className="btn btn-warning btn-sm fw-bold px-3"
                            >
                              View Details & Book
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default HotelListing;
