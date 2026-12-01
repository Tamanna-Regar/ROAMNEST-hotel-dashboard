// src/Home.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { hotelsData, destinations } from "./data/hotelsData";

function Home() {
  const navigate = useNavigate();

  // Search input state
  const [city, setCity] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  // Handle hotel search submission
  const handleSearch = (e) => {
    e.preventDefault();
    navigate(
      `/hotels?city=${city}&checkIn=${checkIn}&checkOut=${checkOut}`
    );
  };

  return (
    <div className="home-page">
      {/* 1. Hero & Hotel Search Banner */}
      <section
        className="bg-dark text-white text-center py-5"
        style={{
          background:
            "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), " +
            "url('/template-assets/img/hero.jpg') center/cover",
          padding: "70px 15px",
        }}
      >
        <div className="container">
          <span className="badge bg-warning text-dark mb-2 px-3 py-2">
            Special Offer: 20% Off
          </span>
          <h1 className="fw-bold mb-3">Find Your Ideal Stay</h1>
          <p className="text-light mb-4">
            Discover verified hotels and luxury resorts at best prices
          </p>

          {/* Search Card */}
          <form
            onSubmit={handleSearch}
            className="card p-3 shadow-lg border-0 mx-auto"
            style={{ maxWidth: "800px" }}
          >
            <div className="row g-2 align-items-center text-dark text-start">
              <div className="col-md-5">
                <label className="small fw-bold">Destination City</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Jaipur, Goa, Manali"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <label className="small fw-bold">Check-In</label>
                <input
                  type="date"
                  className="form-control"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                />
              </div>

              <div className="col-md-2">
                <label className="small fw-bold">Check-Out</label>
                <input
                  type="date"
                  className="form-control"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                />
              </div>

              <div className="col-md-2 d-flex align-items-end">
                <button
                  type="submit"
                  className="btn btn-warning w-100 fw-bold"
                >
                  Search
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* 2. Special Offers Banner */}
      <section className="bg-warning text-dark py-2 text-center fw-bold small">
        <i className="fa fa-tag me-1"></i> Use Coupon: <strong>ROAM20</strong>{" "}
        for instant 20% discount on first booking!
      </section>

      {/* 3. Popular Destinations */}
      <section className="py-5 bg-light">
        <div className="container">
          <h3 className="fw-bold text-center mb-4">Popular Destinations</h3>
          <div className="row g-3">
            {destinations.map((dest, i) => (
              <div key={i} className="col-md-3 col-6">
                <div
                  className="card border-0 shadow-sm text-center p-2 h-100"
                  onClick={() => navigate(`/hotels?city=${dest.name}`)}
                  style={{ cursor: "pointer" }}
                >
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="rounded mb-2"
                    style={{ height: "130px", objectFit: "cover" }}
                  />
                  <h6 className="fw-bold mb-0">{dest.name}</h6>
                  <small className="text-muted">
                    {dest.hotelsCount} Hotels Available
                  </small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Hotels */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold mb-0">Featured Hotels</h3>
            <Link to="/hotels" className="btn btn-outline-dark btn-sm">
              View All Hotels
            </Link>
          </div>

          <div className="row g-4">
            {hotelsData.slice(0, 3).map((hotel) => (
              <div key={hotel.id} className="col-md-4">
                <div className="card h-100 border-0 shadow-sm">
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="card-img-top"
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <span className="badge bg-warning text-dark mb-2">
                      ⭐ {hotel.rating}
                    </span>
                    <h5 className="fw-bold mb-1">{hotel.name}</h5>
                    <p className="text-muted small mb-2">
                      <i className="fa fa-map-marker-alt text-danger me-1"></i>
                      {hotel.location}
                    </p>
                    <div className="d-flex justify-content-between align-items-center mt-3 pt-2 border-top">
                      <strong>
                        ₹{hotel.price}{" "}
                        <small className="text-muted fw-normal">/night</small>
                      </strong>
                      <Link
                        to={`/hotels/${hotel.id}`}
                        className="btn btn-warning btn-sm fw-bold"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Room Categories */}
      <section className="py-5 bg-light">
        <div className="container text-center">
          <h3 className="fw-bold mb-4">Room Categories</h3>
          <div className="row g-3">
            {[
              {
                name: "Deluxe Suite",
                icon: "fa-crown",
                desc: "King Bed & Balcony",
              },
              {
                name: "Sea View Room",
                icon: "fa-water",
                desc: "Oceanfront View",
              },
              {
                name: "Mountain Cabin",
                icon: "fa-mountain",
                desc: "Scenic Alpine View",
              },
              {
                name: "Executive Room",
                icon: "fa-briefcase",
                desc: "Work Desk & Fast Wi-Fi",
              },
            ].map((room, i) => (
              <div key={i} className="col-md-3 col-6">
                <div className="card border-0 shadow-sm p-3 h-100">
                  <i
                    className={`fa ${room.icon} fs-2 text-warning mb-2`}
                  ></i>
                  <h6 className="fw-bold mb-1">{room.name}</h6>
                  <small className="text-muted">{room.desc}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Amenities Showcase */}
      <section className="py-5">
        <div className="container text-center">
          <h3 className="fw-bold mb-4">Why Choose ROAMNEST</h3>
          <div className="row g-3">
            {[
              { name: "High-Speed Wi-Fi", icon: "fa-wifi" },
              { name: "Swimming Pool", icon: "fa-swimming-pool" },
              { name: "Free Breakfast", icon: "fa-coffee" },
              { name: "24/7 Room Service", icon: "fa-concierge-bell" },
            ].map((amenity, i) => (
              <div key={i} className="col-md-3 col-6">
                <div className="p-3 border rounded bg-white shadow-sm">
                  <i
                    className={`fa ${amenity.icon} fs-2 text-warning mb-2`}
                  ></i>
                  <h6 className="fw-bold mb-0">{amenity.name}</h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
