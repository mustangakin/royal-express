# Shipment Tracking Admin Panel and Neon DB Integration

This plan details how to implement an administrator dashboard where tracking IDs can be generated, updated, and tracked. It also integrates Neon PostgreSQL as the persistent database layer for storing and retrieving tracking records.

## User Review Required

> [!IMPORTANT]
> **Neon Connection String**: You will need to provide a Neon PostgreSQL connection string (e.g., `postgresql://...`) in a `.env` file to connect to the database. We will provide a template `.env` file for this.
>
> **Authentication**: For simplicity and security in this local workspace, we will implement session-based password authentication for `/admin` using a simple password hash or an environment variable check (e.g. `ADMIN_PASSWORD`).

## Resolved Decisions

- **Tracking ID Format**: We will use a stylized uppercase alphanumeric tracking ID format (e.g., `RE-839-482-GB`, where `RE` represents Royal Express, followed by randomly generated numeric blocks, and ending with a country code like `GB` or similar).
- **Authentication Method**: Admin panel access will be secured via a simple password check. The password value will be loaded from the environment variable `ADMIN_PASSWORD` in the `.env` file, which the user will configure manually.

## Proposed Changes

We will introduce a dual-process architecture:
1. **Frontend**: Vite SPA with React Router to separate the public-facing homepage (`/`) and the Admin tracking control panel (`/admin`).
2. **Backend**: Express web server connecting to Neon PostgreSQL, exposing REST API endpoints for user tracking searches and admin shipment updates.

---

### Backend Components

#### [NEW] [server/db.js](file:///c:/Users/HP/Desktop/royal-express/server/db.js)
Handles the database connection pooling to Neon Serverless PostgreSQL using the standard `pg` driver. It reads connection strings from `.env`.

#### [NEW] [server/server.js](file:///c:/Users/HP/Desktop/royal-express/server/server.js)
An Express.js web server handling routing, REST APIs, and database transactions:
- `GET /api/shipments/:trackingId` - Public lookup endpoint.
- `POST /api/admin/login` - Validates administrator access.
- `GET /api/shipments` - Lists all tracked shipments (Admin view).
- `POST /api/shipments` - Generates a new unique tracking ID and saves shipment details.
- `PUT /api/shipments/:trackingId` - Updates the shipment state (status, details, etc.).
- `DELETE /api/shipments/:trackingId` - Deletes a shipment record.

#### [NEW] [.env.example](file:///c:/Users/HP/Desktop/royal-express/.env.example)
A template file for environment variables:
- `DATABASE_URL` (Neon Postgres Connection String)
- `PORT` (Backend server port, default 5000)
- `ADMIN_PASSWORD` (Admin panel access passcode, user-defined)

---

### Frontend Components

#### [MODIFY] [package.json](file:///c:/Users/HP/Desktop/royal-express/package.json)
Add backend and routing dependencies:
- `react-router-dom` (Vite routing)
- `express` (Backend server)
- `cors` (Cross-origin resource sharing)
- `dotenv` (Environment variables loader)
- `pg` (PostgreSQL client)
- Concurrently run scripts (`concurrently` and `nodemon` for active developer server environment)

#### [NEW] [src/components/AdminPanel.jsx](file:///c:/Users/HP/Desktop/royal-express/src/components/AdminPanel.jsx)
A React dashboard containing:
- **Login screen**: Simple passcode submission to gain session token.
- **Shipments Table**: List of all shipments with their current statuses.
- **Generate shipment form**: Admin interface to enter origin, destination, estimated delivery, and generate a new tracking ID.
- **Status updater dialog**: Interface to change shipment state (e.g., `Booked` -> `Collected` -> `In Transit` -> `Out for Delivery` -> `Delivered`) and add description updates.

#### [MODIFY] [src/App.jsx](file:///c:/Users/HP/Desktop/royal-express/src/App.jsx)
- Integrate React Router (`BrowserRouter`, `Routes`, `Route`) to handle `/` (main page) and `/admin` paths.
- Update the **Track Shipment** search box action to query `GET /api/shipments/:trackingId` and display a premium modal overlay showing the live tracking status checkpoints.

---

## Neon Database Integration: How it Works

Neon PostgreSQL plays the role of the persistent storage layer. It handles tracking state lifecycle as follows:

```mermaid
sequenceDiagram
    autonumber
    actor Admin
    actor User
    participant Frontend as React App
    participant Backend as Express Server
    participant DB as Neon Database

    Note over Admin, DB: Shipment Creation Flow
    Admin->>Frontend: Enter Origin/Dest & Click "Generate ID"
    Frontend->>Backend: POST /api/shipments (payload)
    Backend->>Backend: Generate unique ID (e.g., RE-938-428-UK)
    Backend->>DB: INSERT INTO shipments (tracking_id, status, ...)
    DB-->>Backend: Insert confirmed
    Backend-->>Frontend: Return created shipment details
    Frontend-->>Admin: Show newly generated tracking ID

    Note over User, DB: User Tracking Search Flow
    User->>Frontend: Input tracking ID & click Track
    Frontend->>Backend: GET /api/shipments/RE-938-428-UK
    Backend->>DB: SELECT * FROM shipments WHERE tracking_id = 'RE-938-428-UK'
    DB-->>Backend: Returns current status (e.g. 'In Transit')
    Backend-->>Frontend: Return status payload
    Frontend-->>User: Render live progress stepper UI
```

---

## Verification Plan

### Automated Tests
- Test database connection using a verification script `server/test-db.js`.
- Run production build checks: `npm run build`.

### Manual Verification
1. Spin up the frontend and backend servers.
2. Visit `/admin`, log in, and click "Generate New Tracking ID". Enter details and verify it shows up in the dashboard table.
3. Visit `/` (homepage), type the generated tracking ID in the search input, and verify the tracking dialog pops up showing origin, destination, estimated delivery, progress bar, and logs.
4. Update the shipment status to "Delivered" on `/admin` and re-verify tracking on the homepage displays "Delivered" immediately.
