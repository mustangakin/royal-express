# Royal Express

A full-stack global freight and logistics tracking platform. Public-facing landing page with real-time shipment tracking, plus a secure admin dashboard for managing shipments, updating statuses, and monitoring fleet positions on a live map.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, and Neon Postgres.

## Screenshots

### Admin Dashboard — Fleet Map
![Fleet Map](public/admin-ui/Screenshot%202026-07-14%20132159.png)

### Admin Dashboard — New Shipment
![New Shipment](public/admin-ui/www.eazylogistics.online_admin_shipments_new.png)

## Features

### Public Site

- **Landing page** with service overviews, process breakdown, service bulletins, testimonials, and FAQ
- **Shipment tracking** — enter a tracking ID on the homepage to view status, route, carrier, ETA, current location, and a full event timeline
- **Route map** — interactive Leaflet map on the tracking page showing origin, destination, and current shipment position
- **Responsive** — fully mobile-responsive layout with collapsible navigation

### Admin Dashboard

- **Shipment management** — create, view, and update shipments with server-side search (tracking ID or recipient name) and status filtering via URL params
- **Tracking ID generation** — auto-generated IDs in `RE-XXXXXXXXXX` format using `crypto.randomBytes`
- **Status lifecycle** — 7 statuses (Awaiting Pickup, Picked Up, In Transit, In Customs, Out for Delivery, Delivered, Exception) defined once in `lib/statuses.ts` and reused across all views
- **Shipment detail + status updates** — view all shipment fields, event history timeline, and push new status updates with location and notes (each update inserts a `shipment_events` row)
- **Fleet map** — full-width Leaflet map (CARTO dark tiles) with accent-colored markers for every active (non-delivered) shipment, showing tracking ID, recipient, and status in popups
- **Coordinate lookup** — Nominatim API integration for auto-filling latitude/longitude from city + country inputs
- **Session-based auth** — simple admin login with cookie-based session validation in Next.js middleware, protecting all `/admin` routes

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | Neon Postgres (serverless) |
| Maps | Leaflet + React Leaflet |
| Geocoding | OpenStreetMap Nominatim API |
| Auth | Cookie-based session with middleware |

## Architecture

- **Server-first** — React Server Components and Server Actions throughout; client components only where interactivity requires it (maps, search inputs, coordinate lookup buttons)
- **Raw SQL** — queries run directly via `@neondatabase/serverless` tagged template literals, no ORM
- **URL-driven state** — search and filter parameters on the shipments table are managed as URL search params, handled server-side in SQL queries
- **Single status source of truth** — all status labels, badge styles, and dot colors defined once in `lib/statuses.ts` and imported everywhere

## Project Structure

```
app/
  page.tsx                          # Public landing page
  layout.tsx                        # Root layout (fonts, metadata)
  globals.css                       # Global styles + design tokens
  track/[trackingId]/page.tsx       # Public shipment tracking page
  admin/
    (auth)/login/page.tsx           # Admin login
    (dashboard)/layout.tsx          # Admin sidebar layout
    (dashboard)/shipments/page.tsx  # Shipments table
    (dashboard)/shipments/new/      # New shipment form
    (dashboard)/shipments/[id]/     # Shipment detail + status update
    (dashboard)/fleet-map/page.tsx  # Live fleet map
components/
  admin/                            # Admin UI components (sidebar, filters, forms, map)
  TrackTimeline.tsx                 # Public tracking event timeline
  Timeline.tsx                      # Shared timeline component
lib/
  db.ts                             # Neon Postgres client
  statuses.ts                       # Status + service type definitions
  actions/
    shipments.ts                    # Server actions for shipment CRUD
    auth.ts                         # Login/logout server actions
middleware.ts                       # Admin route protection
```

## Getting Started

### Prerequisites

- Node.js 18+
- A [Neon](https://neon.tech) Postgres database with the required tables (see Database section below)

### Environment Variables

Copy `.env.example` to `.env.local` and fill in the values:

```
DATABASE_URL=          # Neon Postgres connection string
ADMIN_EMAIL=           # Admin login email
ADMIN_PASSWORD=        # Admin login password
ADMIN_SESSION_SECRET=  # Random string for session cookie validation
```

### Database

The app expects two tables in your Neon database:

**shipments** — tracking_id (unique), service_type, recipient_name, recipient_email, origin/destination cities with coordinates, current location, weight, dimensions, carrier, estimated delivery, notes, status, timestamps

**shipment_events** — foreign key to shipments (cascade delete), status, location with coordinates, note, timestamp

### Run

```bash
npm install
npm run dev     # starts at localhost:3000
```

### Build

```bash
npm run build
npm start
```

## License

Private project. All rights reserved.
