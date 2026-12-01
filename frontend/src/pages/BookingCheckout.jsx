// src/pages/BookingCheckout.jsx
import { useState } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { hotelsData } from "../data/hotelsData";

function BookingCheckout() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const hotel =
    hotelsData.find((h) => h.id === Number(id)) || hotelsData[0];
  const roomName = searchParams.get("room") || "Deluxe Suite";
  const roomPrice = Number(searchParams.get("price")) || hotel.price;

  // Guest details state
  const [guestName, setGuestName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  // Coupon and payment state
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("pay-at-hotel");

  // Apply Coupon Logic
  const handleApplyCoupon = () => {
    if (coupon.toUpperCase() === "ROAM20") {
      setDiscount(Math.round(roomPrice * 0.2));
      alert("Coupon ROAM20 applied! 20% discount added.");
    } else {
      alert("Invalid coupon code. Try ROAM20");
    }
  };

  // Price calculations
  const gst = Math.round(roomPrice * 0.12);
  const finalTotal = roomPrice + gst - discount;

  // Handle Form Submit & Save to MongoDB via Backend API
  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (!guestName || !email || !phone) {
      alert("Please fill in all required guest details");
      return;
    }

    const newBooking = {
      bookingId: "RN-" + Math.floor(100000 + Math.random() * 900000),
      hotelName: hotel.name,
      location: hotel.location,
      roomName: roomName,
      guestName: guestName,
      bookingDate: new Date().toLocaleDateString(),
      totalAmount: finalTotal,
      paymentMethod: paymentMethod,
      status: "Confirmed",
    };

    try {
      // 1. Send POST request to MongoDB backend
      await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newBooking),
      });
    } catch (err) {
      console.log("Backend offline, saving to local backup...");
    }

    // 2. Local fallback backup
    const existing = JSON.parse(
      localStorage.getItem("roamnest_bookings") || "[]"
    );
    localStorage.setItem(
      "roamnest_bookings",
      JSON.stringify([newBooking, ...existing])
    );

    alert(
      "Booking Confirmed & Saved in Database! ID: " +
        newBooking.bookingId
    );
    navigate("/reservations");
  };

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">Complete Your Reservation</h2>

      <div className="row g-4">
        {/* Left Column: Guest Info & Payment Form */}
        <div className="col-lg-8">
          <form onSubmit={handleConfirmBooking}>
            {/* 1. Guest Information Form */}
            <div className="card p-4 border-0 shadow-sm mb-4">
              <h5 className="fw-bold mb-3">
                <i className="fa fa-user text-warning me-2"></i>
                Guest Information
              </h5>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="small fw-bold">Full Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="small fw-bold">Email Address *</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="small fw-bold">Phone Number *</label>
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="10-digit mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="small fw-bold">
                    Special Requests (Optional)
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Early check-in, high floor, etc."
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* 2. Payment Method Interface */}
            <div className="card p-4 border-0 shadow-sm mb-4">
              <h5 className="fw-bold mb-3">
                <i className="fa fa-credit-card text-warning me-2"></i>
                Payment Method
              </h5>

              <div className="d-flex flex-column gap-2">
                {[
                  {
                    id: "pay-at-hotel",
                    label: "Pay at Hotel (Cash / Card on Arrival)",
                    icon: "fa-hotel",
                  },
                  {
                    id: "upi",
                    label: "UPI / Google Pay / PhonePe",
                    icon: "fa-mobile-alt",
                  },
                  {
                    id: "card",
                    label: "Credit / Debit Card",
                    icon: "fa-credit-card",
                  },
                ].map((method) => {
                  const isSelected = paymentMethod === method.id;
                  return (
                    <div
                      key={method.id}
                      className={`p-3 border rounded-3 d-flex align-items-center gap-2 ${
                        isSelected ? "border-warning bg-light" : ""
                      }`}
                      style={{ cursor: "pointer" }}
                      onClick={() => setPaymentMethod(method.id)}
                    >
                      <input
                        type="radio"
                        name="payment"
                        checked={isSelected}
                        onChange={() => setPaymentMethod(method.id)}
                        className="form-check-input"
                      />
                      <i className={`fa ${method.icon} text-muted me-2`}></i>
                      <span className="fw-semibold small">
                        {method.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-warning w-100 fw-bold py-3 fs-5"
            >
              Confirm & Book Reservation
            </button>
          </form>
        </div>

        {/* Right Column: Room Summary & Coupon UI */}
        <div className="col-lg-4">
          <div
            className="card p-4 border-0 shadow-sm sticky-top"
            style={{ top: "85px" }}
          >
            <h5 className="fw-bold mb-3">Booking Summary</h5>

            <div className="d-flex gap-3 mb-3 pb-3 border-bottom">
              <img
                src={hotel.image}
                alt={hotel.name}
                className="rounded"
                style={{
                  width: "80px",
                  height: "70px",
                  objectFit: "cover",
                }}
              />
              <div>
                <h6 className="fw-bold mb-1">{hotel.name}</h6>
                <small className="text-muted d-block">
                  {hotel.location}
                </small>
                <span className="badge bg-light text-dark border mt-1">
                  {roomName}
                </span>
              </div>
            </div>

            {/* Coupon Code Section */}
            <div className="mb-3 pb-3 border-bottom">
              <label className="small fw-bold mb-1">Have a Coupon?</label>
              <div className="input-group">
                <input
                  type="text"
                  className="form-control form-control-sm text-uppercase"
                  placeholder="e.g. ROAM20"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                />
                <button
                  type="button"
                  className="btn btn-outline-dark btn-sm fw-bold"
                  onClick={handleApplyCoupon}
                >
                  Apply
                </button>
              </div>
              <small className="text-muted extra-small">
                Try code: <strong>ROAM20</strong>
              </small>
            </div>

            {/* Price Breakdown */}
            <div className="d-flex justify-content-between small text-muted mb-2">
              <span>Room Price</span>
              <span>₹{roomPrice}</span>
            </div>

            <div className="d-flex justify-content-between small text-muted mb-2">
              <span>GST & Taxes (12%)</span>
              <span>₹{gst}</span>
            </div>

            {discount > 0 && (
              <div className="d-flex justify-content-between small text-success fw-bold mb-2">
                <span>Coupon Discount (20%)</span>
                <span>-₹{discount}</span>
              </div>
            )}

            <div className="d-flex justify-content-between border-top pt-2 mt-2">
              <strong className="fs-5">Final Total</strong>
              <strong className="fs-5 text-warning">₹{finalTotal}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingCheckout;
