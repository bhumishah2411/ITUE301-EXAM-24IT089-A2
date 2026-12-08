# SwiftParcel Courier Booking & Tracking System

**Course:** ITUE301 · Open-Book Practical Examination · CSPIT, CHARUSAT  
**Set:** SET A  
**Student:** 24IT089 (Batch A2)

---

## Project Overview

SwiftParcel is a full-stack courier booking and parcel tracking platform built with React (Vite), Express.js, and MongoDB (Mongoose). Customers can register, log in, book parcels with live charge calculation, and track or cancel their bookings. Delivery agents can toggle hub operational status and advance parcel delivery statuses through a lazy-loaded Agent Panel. Frequently read hub data is cached in memory with `node-cache`, and booking notifications run asynchronously via a custom Node.js `EventEmitter`.

---

## Folder Structure

```text
itue301-exam-24it089/
├── README.md
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   ├── seed.js
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── Customer.js
│   │   ├── Hub.js
│   │   └── Parcel.js
│   ├── middleware/
│   │   ├── requestLogger.js
│   │   ├── authGuard.js
│   │   ├── authorize.js
│   │   ├── validateParcel.js
│   │   └── errorHandler.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── hubRoutes.js
│   │   └── parcelRoutes.js
│   ├── cache/
│   │   └── hubCache.js
│   ├── events/
│   │   └── parcelEvents.js
│   └── listeners/
│       └── notificationListener.js
└── frontend/
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── context/
        │   └── AuthContext.jsx
        ├── components/
        │   ├── NavBar.jsx
        │   ├── ParcelCard.jsx
        │   └── ProtectedRoute.jsx
        └── pages/
            ├── LoginPage.jsx
            ├── BookParcelPage.jsx
            ├── MyParcelsPage.jsx
            └── AgentPanel.jsx
```

---

## MongoDB Setup Steps

1. Ensure MongoDB Community Server is running locally (default `mongodb://127.0.0.1:27017/swiftparcel`) or create a MongoDB Atlas cluster and obtain its connection URI.
2. Set `MONGO_URI` in `backend/.env` (see `backend/.env.example`).
3. Seed the initial hubs (at least 3 hubs, including 1 with `isOperational: false`) by running:
   ```bash
   cd backend
   node seed.js
   ```
4. To test Agent functionality (`PATCH /api/v1/hubs/:id`, `PATCH /api/v1/parcels/:id/status`, and `/agent` route), register a user via `POST /api/v1/auth/register` and update their `role` field to `"agent"` directly in MongoDB (`mongosh` or MongoDB Compass).

---

## Backend Run Instructions

1. Navigate to the backend directory and install dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Copy `backend/.env.example` to `backend/.env` and configure:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/swiftparcel
   JWT_SECRET=your_jwt_secret_key
   ```
3. Start the Express server:
   ```bash
   node server.js
   ```
   *(or `npm start`)*

---

## Frontend Run Instructions

1. Navigate to the frontend directory and install dependencies:
   ```bash
   cd frontend
   npm install
   ```
2. Copy `frontend/.env.example` to `frontend/.env` and configure:
   ```env
   VITE_API_URL=http://localhost:5000/api/v1
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Build for production (to inspect code-split chunks):
   ```bash
   npm run build
   ```

---

## Task 2: Lazy Loading & Bundle Size Evidence

| Build Mode | Main JS Bundle Size | Notes |
| --- | --- | --- |
| Before `React.lazy` (eager `AgentPanel`) | _TBD after build_ | Single main JS bundle |
| After `React.lazy` + `Suspense` | _TBD after build_ | `AgentPanel` emitted as separate chunk |

---

## Task 3: Richardson Maturity Model (RMM) Level

**Level:** _TBD after API implementation (Level 2)_  
**Justification:** _TBD (resource-oriented URIs with proper HTTP verbs such as GET, POST, PATCH and meaningful HTTP status codes like 200, 201, 400, 401, 403, 404, 409, 500 without HATEOAS hypermedia links)._

---

## Task 5: Caching Response-Time Evidence & Scaling Analysis

### `GET /api/v1/hubs` Cache Measurement (`node-cache`, 60s TTL)

| Run | Cache MISS (`X-Cache: MISS`) (ms) | Cache HIT (`X-Cache: HIT`) (ms) |
| --- | --- | --- |
| 1 | _TBD_ | _TBD_ |
| 2 | _TBD_ | _TBD_ |
| 3 | _TBD_ | _TBD_ |
| **Average** | **_TBD_** | **_TBD_** |

**Interpretation:** _TBD after Postman measurement._

### Scaling Analysis (3 Backend Instances Behind a Load Balancer)

_TBD after Task 5 implementation._
