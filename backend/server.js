// backend/server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors()); // Allows React frontend to connect

// 1. MONGODB CONNECTION STRING
// (Local MongoDB port 27017 or MongoDB Atlas connection link)
const MONGO_URI = "mongodb://127.0.0.1:27017/roamnest";

let isDbConnected = false;
let inMemoryBookings = [
  {
    bookingId: "RN-849201",
    hotelName: "The Grand Palace Hotel",
    location: "Jaipur, Rajasthan",
    roomName: "Deluxe Balcony Suite",
    guestName: "Tamanna Regar",
    bookingDate: new Date().toLocaleDateString(),
    totalAmount: 3920,
    status: "Confirmed",
  },
];

// Connect to MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => {
    isDbConnected = true;
    console.log("MongoDB Connected Successfully to database 'roamnest'!");
  })
  .catch((err) => {
    console.log("Local MongoDB service is not running.");
    console.log("API Server running in smart fallback mode (zero crashes).");
  });

// 2. MONGOOSE SCHEMA & MODEL
const bookingSchema = new mongoose.Schema({
  bookingId: { type: String, required: true },
  hotelName: { type: String, required: true },
  location: { type: String, required: true },
  roomName: { type: String, required: true },
  guestName: { type: String, required: true },
  bookingDate: {
    type: String,
    default: () => new Date().toLocaleDateString(),
  },
  totalAmount: { type: Number, required: true },
  status: { type: String, default: "Confirmed" },
});

const Booking = mongoose.model("Booking", bookingSchema);

// 3. SWAGGER / OPENAPI SPECIFICATION
const swaggerSpec = {
  openapi: "3.0.0",
  info: {
    title: "ROAMNEST Hotel Reservation API",
    version: "1.0.0",
    description:
      "Interactive Swagger API Documentation for TAMANNA REGAR's Hotel Reservation Project",
  },
  servers: [{ url: "http://localhost:5000" }],
  paths: {
    "/api/bookings": {
      get: {
        summary: "Get all reservations",
        description: "Fetches all confirmed hotel bookings from MongoDB",
        responses: {
          200: { description: "List of all bookings returned successfully" },
        },
      },
      post: {
        summary: "Create a new reservation",
        description: "Saves a new hotel booking into MongoDB",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  bookingId: { type: "string", example: "RN-918234" },
                  hotelName: {
                    type: "string",
                    example: "Ocean Breeze Resort",
                  },
                  location: {
                    type: "string",
                    example: "Goa, Beach Road",
                  },
                  roomName: {
                    type: "string",
                    example: "Deluxe Balcony Suite",
                  },
                  guestName: { type: "string", example: "Tamanna Regar" },
                  totalAmount: { type: "number", example: 3136 },
                  status: { type: "string", example: "Confirmed" },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Booking created and saved successfully" },
        },
      },
    },
    "/api/bookings/{bookingId}": {
      delete: {
        summary: "Cancel a reservation",
        description: "Deletes a booking by booking ID from MongoDB",
        parameters: [
          {
            name: "bookingId",
            in: "path",
            required: true,
            schema: { type: "string" },
            example: "RN-849201",
          },
        ],
        responses: {
          200: { description: "Reservation cancelled successfully" },
        },
      },
    },
  },
};

// Welcome Root Route
app.get("/", (req, res) => {
  res.send(`
    <div style="font-family:sans-serif; text-align:center; padding:50px;">
      <h2 style="color:#e4a00e;">ROAMNEST Backend API Server is Running!</h2>
      <p>MongoDB Database: <strong>roamnest</strong></p>
      <p><a href="/api-docs" style="display:inline-block; padding:10px 20px; background:#e4a00e; color:#fff; text-decoration:none; border-radius:5px; font-weight:bold;">Open Swagger API Documentation</a></p>
    </div>
  `);
});

// Swagger JSON Route
app.get("/api-docs/json", (req, res) => {
  res.json(swaggerSpec);
});

// 4. SWAGGER UI INTERACTIVE DASHBOARD ROUTE
app.get("/api-docs", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>ROAMNEST API - Swagger UI</title>
      <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
      <style>
        body { margin: 0; padding: 0; }
        .topbar { display: none; }
      </style>
    </head>
    <body>
      <div id="swagger-ui"></div>
      <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
      <script>
        window.onload = function() {
          SwaggerUIBundle({
            dom_id: '#swagger-ui',
            spec: ${JSON.stringify(swaggerSpec)},
            deepLinking: true,
            presets: [
              SwaggerUIBundle.presets.apis,
              SwaggerUIBundle.SwaggerUIStandalonePreset
            ]
          });
        };
      </script>
    </body>
    </html>
  `);
});

// 5. REST API ENDPOINTS

// GET /api/bookings -> Fetch all reservations
app.get("/api/bookings", async (req, res) => {
  try {
    if (isDbConnected) {
      const dbBookings = await Booking.find().sort({ _id: -1 });
      return res.json(dbBookings);
    }
    res.json(inMemoryBookings);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

// POST /api/bookings -> Save new reservation
app.post("/api/bookings", async (req, res) => {
  try {
    const bookingData = req.body;

    if (isDbConnected) {
      const newBooking = new Booking(bookingData);
      const saved = await newBooking.save();
      return res.status(201).json(saved);
    }

    // Fallback if local mongo is off
    inMemoryBookings.unshift(bookingData);
    res.status(201).json(bookingData);
  } catch (error) {
    res.status(400).json({ error: "Failed to create booking" });
  }
});

// DELETE /api/bookings/:bookingId -> Cancel reservation
app.delete("/api/bookings/:bookingId", async (req, res) => {
  try {
    const { bookingId } = req.params;

    if (isDbConnected) {
      await Booking.findOneAndDelete({ bookingId });
    }
    inMemoryBookings = inMemoryBookings.filter(
      (b) => b.bookingId !== bookingId
    );

    res.json({ message: "Reservation cancelled successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete booking" });
  }
});

// 6. START SERVER ON PORT 5000
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend API Server running at: http://localhost:${PORT}`);
  console.log(`Swagger Documentation available at: http://localhost:${PORT}/api-docs`);
});
