// src/pages/MyReservations.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function MyReservations() {
  const [reservations, setReservations] = useState([]);

  // Fetch bookings from MongoDB Backend API
  useEffect(() => {
    fetch("http://localhost:5000/api/bookings")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) {
          setReservations(data);
        } else {
          // Fallback to local storage if database is empty
          const localSaved = JSON.parse(
            localStorage.getItem("roamnest_bookings") || "[]"
          );
          setReservations(localSaved);
        }
      })
      .catch(() => {
        // Fallback if backend server is offline
        const localSaved = JSON.parse(
          localStorage.getItem("roamnest_bookings") || "[]"
        );
        setReservations(localSaved);
      });
  }, []);

  // Cancel reservation handler via MongoDB API
  const handleCancelBooking = async (bookingId) => {
    if (window.confirm("Are you sure you want to cancel this reservation?")) {
      try {
        await fetch(`http://localhost:5000/api/bookings/${bookingId}`, {
          method: "DELETE",
        });
      } catch (err) {
        console.log("Backend offline, updating locally...");
      }

      // Update state and localStorage
      const updated = reservations.filter(
        (item) => item.bookingId !== bookingId
      );
      setReservations(updated);
      localStorage.setItem("roamnest_bookings", JSON.stringify(updated));
      alert("Reservation cancelled successfully!");
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">My Reservations</h2>
          <p className="text-muted small mb-0">
            View and manage your hotel booking history
          </p>
        </div>
        <Link to="/hotels" className="btn btn-warning btn-sm fw-bold">
          <i className="fa fa-plus me-1"></i> Book Another Stay
        </Link>
      </div>

      {reservations.length === 0 ? (
        <div className="card p-5 border-0 shadow-sm text-center">
          <i className="fa fa-calendar-times fs-1 text-muted mb-3"></i>
          <h5>No Reservations Found</h5>
          <p className="text-muted small">
            You haven't booked any stays yet.
          </p>
          <div>
            <Link to="/hotels" className="btn btn-warning fw-bold px-4">
              Explore Hotels
            </Link>
          </div>
        </div>
      ) : (
        <div className="row g-3">
          {reservations.map((booking) => (
            <div key={booking.bookingId} className="col-12">
              <div className="card border-0 shadow-sm p-4">
                <div className="row g-3 align-items-center">
                  <div className="col-md-4">
                    <span className="badge bg-success mb-2">
                      <i className="fa fa-check-circle me-1"></i>
                      {booking.status}
                    </span>
                    <h5 className="fw-bold mb-1">{booking.hotelName}</h5>
                    <p className="text-muted small mb-1">
                      <i className="fa fa-map-marker-alt text-danger me-1"></i>
                      {booking.location}
                    </p>
                    <small className="text-muted">
                      Room: {booking.roomName}
                    </small>
                  </div>

                  <div className="col-md-4 text-md-center">
                    <small className="text-muted d-block">
                      Booking Reference
                    </small>
                    <strong className="text-dark">
                      {booking.bookingId}
                    </strong>
                    <small className="text-muted d-block mt-1">
                      Booked on: {booking.bookingDate}
                    </small>
                  </div>

                  <div className="col-md-4 text-md-end">
                    <small className="text-muted d-block">Total Paid</small>
                    <h4 className="fw-bold text-warning mb-2">
                      ₹{booking.totalAmount}
                    </h4>
                    <button
                      onClick={() => handleCancelBooking(booking.bookingId)}
                      className="btn btn-outline-danger btn-sm"
                    >
                      Cancel Reservation
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyReservations;
