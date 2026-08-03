I'm want to build the admin side of the logistics shipment tracking web app with Next.js (App Router) + TypeScript + Tailwind CSS + Neon Postgres. The attached screenshots are a REFERENCE app whose layout and features I want to replicate, but use MY color theme instead and details. The Neon database already exists with this schema (do not create migrations, the tables are live):

- shipments: id, tracking_id (unique), service_type (air|maritime|ground|rail), recipient_name, recipient_email, origin_city, origin_country, origin_lat, origin_lng, dest_city, dest_country, dest_lat, dest_lng, current_lat, current_lng, current_location_label, weight_kg, dimensions, carrier, est_delivery, notes, status, created_at, updated_at
- shipment_events: id, shipment_id (FK to shipments, cascade delete), status, location, lat, lng, note, created_at

Statuses: awaiting_pickup, picked_up, in_transit, in_customs, out_for_delivery, delivered, exception. Define these once in lib/statuses.ts with a display label and a badge color for each, and reuse that constant everywhere (table badges, filter dropdown, status update form, tracking timeline).

DATABASE ACCESS: use the @neondatabase/serverless package. Create lib/db.ts exporting a `sql` tagged-template client using process.env.DATABASE_URL. Use raw SQL queries via this client, no ORM.

ADMIN AUTH (simple, single admin, no NextAuth):
- Env vars: ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_SESSION_SECRET
- /admin/login page: email + password form styled to match the app theme. A server action compares the submitted values to ADMIN_EMAIL and ADMIN_PASSWORD. On success, set an httpOnly, secure, sameSite=lax cookie "admin_session" whose value is ADMIN_SESSION_SECRET, then redirect to /admin/shipments. On failure show an inline error.
- middleware.ts: protect all /admin routes except /admin/login by checking the cookie equals ADMIN_SESSION_SECRET; redirect to /admin/login otherwise.
- Sign Out button in the sidebar clears the cookie and redirects to /admin/login.

PAGES TO BUILD (match the reference screenshots' layout):

1. Admin layout (app/admin/layout.tsx, applied to everything except login): fixed left sidebar with brand logo/name at top, nav links (Shipments, New Shipment, Fleet Map) with active state highlighting, and at the bottom the admin identity (use ADMIN_EMAIL) plus Sign Out.

2. /admin/shipments — shipments table like screenshot 3: columns Tracking # (accent-colored monospace), Service (icon + label), Recipient, Route (origin city → dest city), Status (colored badge), Weight, ETA, and a link to a detail/edit view. Above the table: search input (matches tracking_id or recipient_name) and a status filter dropdown. Implement search/filter via URL search params handled in the SQL query server-side. Header shows total count and a "+ New Shipment" button.

3. /admin/shipments/new — form like screenshot 2, sections: SERVICE (service type select), ORIGIN (city, country, latitude, longitude), DESTINATION (same fields), RECIPIENT (full name, email optional), PACKAGE DETAILS (weight kg, dimensions optional, carrier optional, est. delivery datetime, notes optional). Next to each city field add a small "Find coordinates" button that calls the Nominatim API (https://nominatim.openstreetmap.org/search?q={city},{country}&format=json&limit=1) client-side and autofills the lat/lng inputs. On submit, a server action generates a tracking ID ("[YOUR PREFIX]-" + 10 uppercase alphanumeric chars from crypto), inserts the shipment (current_lat/lng/label default to the origin values, status awaiting_pickup), inserts an initial shipment_event, then redirects to the shipments list showing a success toast/banner with the new tracking ID so I can copy it.

4. /admin/shipments/[id] — detail page for one shipment: all its fields, its event history timeline, and an "Update Status" form (status select from the statuses constant, location label text input, optional lat/lng with the same Nominatim lookup button, optional note). Submitting updates the shipment's status, current_location_label, current_lat/lng, updated_at, AND inserts a new shipment_events row.

5. /admin/fleet-map — like screenshot 1: full-width Leaflet map (react-leaflet, dynamically imported with ssr:false) using CARTO dark tiles (https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png), with an accent-colored CircleMarker at current_lat/current_lng for every shipment whose status is not delivered. Marker popup shows tracking ID, recipient, and status. Header shows "N active shipments".

6. PUBLIC SIDE: a homepage (/) with a hero section and a prominent tracking input; submitting navigates to /track/[trackingId]. The /track/[trackingId] page is public (no auth), looks up the shipment case-insensitively, and shows: status badge, route origin → destination, service type, carrier, ETA, current location, and a vertical timeline of shipment_events (newest first). If not found, show a friendly "no shipment found" state. Style it to match the brand theme. Do NOT expose admin-only info here beyond what a customer should see.

OTHER REQUIREMENTS:
- Install: @neondatabase/serverless, leaflet, react-leaflet,
- Use server components + server actions throughout; client components only where needed (map, coordinate lookup, search input).
- Never use em dashes in any UI copy.
- Create a .env.example listing DATABASE_URL, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_SESSION_SECRET.