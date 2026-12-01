<div align="center">

# 🏨 RoamNest

### Hotel Reservation Dashboard

A full stack hotel booking web app with search, checkout, reservation management and an AI-style guest behavior analytics dashboard.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-Build-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![Swagger](https://img.shields.io/badge/API-Swagger-85EA2D?logo=swagger&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white)

</div>

---

## 📌 Overview

RoamNest lets a guest **search hotels, view details, book a room and manage reservations**. The backend exposes a documented REST API, and an **AI Insights** page visualizes guest behavior such as searches, property views, amenity clicks and booking intent.

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔍 Hotel Search | Search by city, check-in and check-out dates from the home page |
| 🏩 Hotel Listing | Browse hotels with rating, price, property type and amenities |
| 🛏️ Hotel Details | View room options, amenities and description |
| 💳 Booking Checkout | Confirm a booking, saved through the backend API |
| 📋 My Reservations | View and cancel existing bookings |
| 🤖 AI Insights Dashboard | Guest behavior metrics and booking intent score (simulated data) |
| 📄 About and Blog | Informational pages |
| 📘 Swagger Docs | Interactive API documentation at `/api-docs` |
| 🛡️ Fallback Mode | API keeps working with in-memory data if MongoDB is not running |

## 🏗️ Architecture

```mermaid
flowchart LR
    U[👤 Guest<br/>Browser] --> F[⚛️ React Frontend<br/>Vite · Port 5173]
    F -- "fetch / REST" --> B[🟢 Express API<br/>Port 5000]
    B -- Mongoose --> D[(🍃 MongoDB<br/>roamnest)]
    B -. "DB not running" .-> M[(🧠 In-memory<br/>fallback)]
    B --> S[📘 Swagger UI<br/>/api-docs]
```

## 🗺️ Page Navigation

```mermaid
flowchart TD
    H["🏠 Home /"] --> L["🏨 Hotel Listing /hotels"]
    L --> D["🛏️ Hotel Details /hotels/:id"]
    D --> C["💳 Checkout /checkout/:id"]
    C --> R["📋 My Reservations /reservations"]
    H --> A["🤖 AI Insights /ai-insights"]
    H --> AB["ℹ️ About /about"]
    H --> BL["📝 Blog /blog"]
```

## 🔄 Booking Flow

```mermaid
sequenceDiagram
    actor G as Guest
    participant F as React App
    participant A as Express API
    participant DB as MongoDB

    G->>F: Select hotel and room
    F->>G: Show checkout form
    G->>F: Confirm booking
    F->>A: POST /api/bookings
    A->>DB: Save booking
    DB-->>A: Saved
    A-->>F: Booking confirmed
    G->>F: Open My Reservations
    F->>A: GET /api/bookings
    A-->>F: List of bookings
    G->>F: Cancel a booking
    F->>A: DELETE /api/bookings/:bookingId
    A-->>F: Booking removed
```

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|--------------|
| Frontend | React 19, Vite, React Router, Bootstrap 5, Font Awesome, lucide-react |
| Backend | Node.js, Express 5, Mongoose, CORS |
| Database | MongoDB (local) |
| API Docs | swagger-jsdoc, swagger-ui-express |

## 🔌 API Reference

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/bookings` | Get all bookings |
| `POST` | `/api/bookings` | Create a new booking |
| `DELETE` | `/api/bookings/:bookingId` | Cancel a booking |
| `GET` | `/api-docs` | Swagger UI |

## 📁 Project Structure

```
ROAMNEST/
├── backend/
│   ├── server.js            # Express app, Mongoose model, API routes
│   └── package.json
└── frontend/
    ├── public/              # Static assets (images, CSS)
    └── src/
        ├── components/      # Navbar, Footer
        ├── data/            # hotelsData.js
        ├── pages/           # Listing, Details, Checkout, Reservations, AI, About, Blog
        ├── App.jsx          # Route configuration
        └── Home.jsx
```

## 🚀 Getting Started

**Prerequisites:** Node.js 18+ and (optionally) MongoDB running locally.

```bash
# 1. Clone
git clone https://github.com/Tamanna-Regar/ROAMNEST-hotel-dashboard.git
cd ROAMNEST-hotel-dashboard
```

**Backend** (terminal 1)
```bash
cd backend
npm install
node server.js
```
API: `http://localhost:5000` · Docs: `http://localhost:5000/api-docs`

**Frontend** (terminal 2)
```bash
cd frontend
npm install
npm run dev
```
App: `http://localhost:5173`

> The backend connects to `mongodb://127.0.0.1:27017/roamnest`. If MongoDB is not running, it automatically switches to in-memory mode so the app still works.

## 📸 Screenshots

### Home
![Home](screenshots/home.png)

### Hotel Listing with Filters
![Hotel Listing](screenshots/hotel-listing.png)

### My Reservations
![My Reservations](screenshots/reservations.png)

### AI Guest Behavior Analysis
![AI Insights](screenshots/ai-insights.png)

### Swagger API Documentation
![Swagger API](screenshots/swagger-api.png)

## 🔮 Future Improvements

- User authentication and guest accounts
- Real guest interaction tracking for the AI Insights dashboard
- Payment gateway integration
- Move hotel data from static file to the database
- Deploy frontend and backend

## 👩‍💻 Author

**Tamanna Regar**
B.Tech CSE (Final Year) · Full Stack Developer
GitHub: [@Tamanna-Regar](https://github.com/Tamanna-Regar)
