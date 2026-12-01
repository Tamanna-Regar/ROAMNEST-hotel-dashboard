// src/pages/HotelDetails.jsx
import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { hotelsData } from "../data/hotelsData";

function HotelDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find hotel by URL id or fallback to first hotel
  const hotel =
    hotelsData.find((h) => h.id === Number(id)) || hotelsData[0];

  // Available room options for selection
  const roomOptions = [
    {
      name: "Standard Double Room",
      bed: "1 Queen Bed",
      capacity: "2 Guests",
      price: hotel.price,
    },
    {
      name: "Deluxe Balcony Suite",
      bed: "1 King Bed",
      capacity: "2 Adults + 1 Child",
      price: hotel.price + 700,
    },
    {
      name: "Executive Luxury Suite",
      bed: "2 Queen Beds",
      capacity: "4 Guests",
      price: hotel.price + 1400,
    },
  ];

  // Room selection state
  const [selectedRoom, setSelectedRoom] = useState(roomOptions[0]);

  // Handle Proceed to Booking
  const handleBooking = () => {
    navigate(
      `/checkout/${hotel.id}?room=${encodeURIComponent(
        selectedRoom.name
      )}&price=${selectedRoom.price}`
    );
  };

  return (
    <div className="container py-4">
      {/* 1. Header & Navigation */}
      <div className="mb-3">
        <Link
          to="/hotels"
          className="text-decoration-none text-muted small"
        >
          <i className="fa fa-arrow-left me-1"></i> Back to Hotels
        </Link>
        <div className="d-flex justify-content-between align-items-center flex-wrap mt-2">
          <div>
            <h2 className="fw-bold mb-1">{hotel.name}</h2>
            <p className="text-muted small mb-0">
              <i className="fa fa-map-marker-alt text-danger me-1"></i>
              {hotel.location} •{" "}
              <span className="badge bg-light text-dark border">
                {hotel.propertyType}
              </span>
            </p>
          </div>
          <div className="text-end mt-2 mt-md-0">
            <span className="badge bg-warning text-dark fs-6 px-3 py-2">
              ⭐ {hotel.rating} / 5.0 ({hotel.reviewsCount} reviews)
            </span>
          </div>
        </div>
      </div>

      {/* 2. Photo Gallery */}
      <div className="row g-2 mb-4">
        <div className="col-lg-8">
          <img
            src={hotel.image}
            alt={hotel.name}
            className="w-100 rounded-3"
            style={{ height: "380px", objectFit: "cover" }}
          />
        </div>
        <div className="col-lg-4 d-flex flex-column gap-2">
          <img
            src="/template-assets/img/hotel.jpg"
            alt="Room view"
            className="w-100 rounded-3"
            style={{ height: "185px", objectFit: "cover" }}
          />
          <img
            src="/template-assets/img/hotel-2.jpg"
            alt="Lobby view"
            className="w-100 rounded-3"
            style={{ height: "185px", objectFit: "cover" }}
          />
        </div>
      </div>

      <div className="row g-4">
        {/* Left Column: Details, Rooms, Policies, Reviews */}
        <div className="col-lg-8">
          {/* Property Overview */}
          <div className="card p-4 border-0 shadow-sm mb-4">
            <h5 className="fw-bold mb-3">About This Property</h5>
            <p className="text-muted">{hotel.description}</p>
            <h6 className="fw-bold mt-3 mb-2">Popular Amenities</h6>
            <div className="d-flex flex-wrap gap-2">
              {hotel.amenities.map((item, i) => (
                <span
                  key={i}
                  className="badge bg-light text-dark border p-2"
                >
                  <i className="fa fa-check text-success me-1"></i>
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* 3. Room Selection (Task 3 Core Requirement) */}
          <div className="card p-4 border-0 shadow-sm mb-4">
            <h5 className="fw-bold mb-3">Select Your Room</h5>
            <div className="d-flex flex-column gap-3">
              {roomOptions.map((room, idx) => {
                const isSelected = selectedRoom.name === room.name;
                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedRoom(room)}
                    className={`p-3 border rounded-3 cursor-pointer d-flex justify-content-between align-items-center flex-wrap ${
                      isSelected ? "border-warning bg-light" : ""
                    }`}
                    style={{ cursor: "pointer" }}
                  >
                    <div>
                      <div className="d-flex align-items-center gap-2">
                        <input
                          type="radio"
                          name="roomChoice"
                          checked={isSelected}
                          onChange={() => setSelectedRoom(room)}
                          className="form-check-input"
                        />
                        <h6 className="fw-bold mb-0">{room.name}</h6>
                      </div>
                      <small className="text-muted ms-4">
                        {room.bed} • {room.capacity}
                      </small>
                    </div>

                    <div className="text-end mt-2 mt-md-0">
                      <h6 className="fw-bold mb-0 text-dark">
                        ₹{room.price}{" "}
                        <small className="text-muted fw-normal">
                          / night
                        </small>
                      </h6>
                      <small className="text-success">
                        Free Cancellation
                      </small>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4. Hotel Policies */}
          <div className="card p-4 border-0 shadow-sm mb-4">
            <h5 className="fw-bold mb-3">Hotel Policies</h5>
            <div className="row g-3 small text-muted">
              <div className="col-md-6">
                <strong>
                  <i className="fa fa-clock text-warning me-1"></i>{" "}
                  Check-in:
                </strong>{" "}
                12:00 PM
              </div>
              <div className="col-md-6">
                <strong>
                  <i className="fa fa-clock text-warning me-1"></i>{" "}
                  Check-out:
                </strong>{" "}
                11:00 AM
              </div>
              <div className="col-md-6">
                <strong>
                  <i className="fa fa-ban text-danger me-1"></i>{" "}
                  Cancellation:
                </strong>{" "}
                Free till 24 hrs before
              </div>
              <div className="col-md-6">
                <strong>
                  <i className="fa fa-id-card text-primary me-1"></i> ID
                  Proof:
                </strong>{" "}
                Govt ID required
              </div>
            </div>
          </div>

          {/* 5. Guest Reviews */}
          <div className="card p-4 border-0 shadow-sm">
            <h5 className="fw-bold mb-3">Guest Reviews</h5>
            <div className="border-bottom pb-2 mb-2">
              <div className="d-flex justify-content-between">
                <strong>Rahul Verma</strong>
                <span className="text-warning small">⭐ 5.0</span>
              </div>
              <p className="text-muted small mb-0">
                "Excellent stay, clean rooms, and very courteous staff.
                Breakfast was delicious!"
              </p>
            </div>
            <div>
              <div className="d-flex justify-content-between">
                <strong>Pooja Sharma</strong>
                <span className="text-warning small">⭐ 4.5</span>
              </div>
              <p className="text-muted small mb-0">
                "Great location and scenic view. Smooth check-in process."
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Reservation Summary Box */}
        <div className="col-lg-4">
          <div
            className="card p-4 border-0 shadow-sm sticky-top"
            style={{ top: "85px" }}
          >
            <h5 className="fw-bold mb-3">Reservation Summary</h5>

            <div className="mb-3 pb-3 border-bottom">
              <span className="text-muted small">Selected Room:</span>
              <h6 className="fw-bold text-dark mt-1">
                {selectedRoom.name}
              </h6>
              <span className="badge bg-light text-dark border">
                {selectedRoom.capacity}
              </span>
            </div>

            <div className="d-flex justify-content-between mb-2 small text-muted">
              <span>Room Rate (1 Night)</span>
              <span>₹{selectedRoom.price}</span>
            </div>

            <div className="d-flex justify-content-between mb-3 small text-muted">
              <span>Taxes & GST (12%)</span>
              <span>₹{Math.round(selectedRoom.price * 0.12)}</span>
            </div>

            <div className="d-flex justify-content-between mb-4 border-top pt-2">
              <strong className="fs-5">Total Amount</strong>
              <strong className="fs-5 text-warning">
                ₹{Math.round(selectedRoom.price * 1.12)}
              </strong>
            </div>

            <button
              onClick={handleBooking}
              className="btn btn-warning w-100 fw-bold py-2 mb-2"
            >
              Reserve & Proceed <i className="fa fa-arrow-right ms-1"></i>
            </button>

            <p className="text-muted text-center extra-small mb-0" style={{ fontSize: "12px" }}>
              <i className="fa fa-lock me-1"></i> No payment required now
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HotelDetails;
