// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./Home";
import HotelListing from "./pages/HotelListing";
import HotelDetails from "./pages/HotelDetails";
import BookingCheckout from "./pages/BookingCheckout";
import MyReservations from "./pages/MyReservations";
import AIAnalyticsDashboard from "./pages/AIAnalyticsDashboard";
import AboutUs from "./pages/AboutUs";
import BlogDetails from "./pages/BlogDetails";

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />

        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hotels" element={<HotelListing />} />
            <Route path="/hotels/:id" element={<HotelDetails />} />
            <Route path="/checkout/:id" element={<BookingCheckout />} />
            <Route path="/reservations" element={<MyReservations />} />
            <Route path="/ai-insights" element={<AIAnalyticsDashboard />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/blog" element={<BlogDetails />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;