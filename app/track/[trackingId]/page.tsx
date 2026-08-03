import Link from "next/link";
import { sql } from "@/lib/db";
import { serviceLabel, statusLabel } from "@/lib/statuses";
import TrackTimeline from "@/components/TrackTimeline";
import FleetMapLoader from "@/components/admin/FleetMapLoader";

type Shipment = {
  id: string;
  tracking_id: string;
  service_type: string;
  origin_city: string;
  origin_country: string;
  origin_lat: number | null;
  origin_lng: number | null;
  dest_city: string;
  dest_country: string;
  dest_lat: number | null;
  dest_lng: number | null;
  current_location_label: string | null;
  current_lat: number | null;
  current_lng: number | null;
  recipient_name: string;
  carrier: string | null;
  est_delivery: string | null;
  status: string;
};

type EventRow = {
  id: string;
  status: string;
  location: string | null;
  note: string | null;
  created_at: string;
};

const LIGHT_BADGE_CLASS: Record<string, string> = {
  awaiting_pickup: "bg-gray-100 text-gray-600",
  picked_up: "bg-blue-50 text-blue-700",
  in_transit: "bg-[var(--gold-bg)] text-[var(--gold)]",
  in_customs: "bg-purple-50 text-purple-700",
  out_for_delivery: "bg-orange-50 text-orange-700",
  delivered: "bg-green-50 text-green-700",
  exception: "bg-red-50 text-[var(--red)]",
};

export default async function TrackPage({
  params,
}: {
  params: Promise<{ trackingId: string }>;
}) {
  const { trackingId } = await params;

  const [shipment] = (await sql`
    SELECT id, tracking_id, service_type, origin_city, origin_country, origin_lat, origin_lng,
           dest_city, dest_country, dest_lat, dest_lng,
           current_location_label, current_lat, current_lng, recipient_name, carrier, est_delivery, status
    FROM shipments
    WHERE UPPER(tracking_id) = UPPER(${trackingId})
  `) as Shipment[];

  const hasCurrent =
    shipment != null && shipment.current_lat != null && shipment.current_lng != null;
  const hasRoute =
    shipment != null &&
    shipment.origin_lat != null &&
    shipment.origin_lng != null &&
    shipment.dest_lat != null &&
    shipment.dest_lng != null;

  const events = shipment
    ? ((await sql`
        SELECT id, status, location, note, created_at
        FROM shipment_events
        WHERE shipment_id = ${shipment.id}
        ORDER BY created_at DESC
      `) as EventRow[])
    : [];

  return (
    <div className="min-h-screen bg-[var(--bg2)]">
      <nav className="site-nav">
        <div className="nav-inner">
          <Link className="nav-logo" href="/">
            <div className="logo-mark">
              <div className="logo-initials">RE</div>
            </div>
            <div>
              <div className="nav-brand-name">Royal Express</div>
              <span className="nav-brand-sub">Global Freight &amp; Logistics</span>
            </div>
          </Link>
          <Link href="/" className="btn-outline">
            &larr; Back Home
          </Link>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-14">
        {!shipment ? (
          <div className="bg-white border border-[var(--border)] rounded-xl p-12 text-center">
            <div className="text-4xl mb-4">📦</div>
            <h1 className="font-serif text-2xl font-bold text-[var(--ink)] mb-2">No shipment found</h1>
            <p className="text-sm text-[var(--ink3)] mb-6">
              We could not find a shipment matching &ldquo;{trackingId}&rdquo;. Double check your tracking number
              and try again.
            </p>
            <Link href="/" className="btn-fill inline-block">
              Return Home
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <div className="text-xs uppercase tracking-widest text-[var(--ink4)] mb-1">Tracking Number</div>
              <div className="flex items-center justify-between flex-wrap gap-3">
                <h1 className="font-mono text-2xl font-bold text-[var(--ink)]">{shipment.tracking_id}</h1>
                <span
                  className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold ${
                    LIGHT_BADGE_CLASS[shipment.status] ?? "bg-gray-100 text-gray-600"
                  }`}
                >
                  {statusLabel(shipment.status)}
                </span>
              </div>
            </div>

            <div className="bg-white border border-[var(--border)] rounded-xl p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="text-xs uppercase tracking-wide text-[var(--ink4)] mb-1">Origin</div>
                  <div className="text-sm font-medium text-[var(--ink)]">
                    {shipment.origin_city}, {shipment.origin_country}
                  </div>
                </div>
                <div className="text-[var(--gold)] text-lg">&rarr;</div>
                <div className="text-right">
                  <div className="text-xs uppercase tracking-wide text-[var(--ink4)] mb-1">Destination</div>
                  <div className="text-sm font-medium text-[var(--ink)]">
                    {shipment.dest_city}, {shipment.dest_country}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5 pt-5 border-t border-[var(--border)]">
                <div>
                  <div className="text-xs uppercase tracking-wide text-[var(--ink4)] mb-1">Service</div>
                  <div className="text-sm text-[var(--ink2)]">{serviceLabel(shipment.service_type)}</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wide text-[var(--ink4)] mb-1">Carrier</div>
                  <div className="text-sm text-[var(--ink2)]">{shipment.carrier ?? "-"}</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wide text-[var(--ink4)] mb-1">Current Location</div>
                  <div className="text-sm text-[var(--ink2)]">{shipment.current_location_label ?? "-"}</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wide text-[var(--ink4)] mb-1">Est. Delivery</div>
                  <div className="text-sm text-[var(--ink2)]">
                    {shipment.est_delivery
                      ? new Date(shipment.est_delivery).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })
                      : "-"}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[var(--border)] rounded-xl p-6">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--ink3)] mb-6">
                Tracking History
              </h2>
              <TrackTimeline events={events} />
            </div>

            {(hasCurrent || hasRoute) && (
              <div className="bg-white border border-[var(--border)] rounded-xl p-6 mt-6">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--ink3)] mb-6">
                  Shipment Route
                </h2>
                <div className="h-80 rounded-lg overflow-hidden border border-[var(--border)]">
                  <FleetMapLoader
                    shipments={
                      hasCurrent
                        ? [
                            {
                              id: shipment.id,
                              tracking_id: shipment.tracking_id,
                              recipient_name: shipment.recipient_name,
                              status: shipment.status,
                              current_lat: Number(shipment.current_lat),
                              current_lng: Number(shipment.current_lng),
                            },
                          ]
                        : []
                    }
                    center={
                      hasCurrent
                        ? [Number(shipment.current_lat), Number(shipment.current_lng)]
                        : undefined
                    }
                    zoom={5}
                    route={
                      hasRoute
                        ? {
                            origin: [Number(shipment.origin_lat), Number(shipment.origin_lng)],
                            originLabel: `${shipment.origin_city}, ${shipment.origin_country}`,
                            dest: [Number(shipment.dest_lat), Number(shipment.dest_lng)],
                            destLabel: `${shipment.dest_city}, ${shipment.dest_country}`,
                          }
                        : undefined
                    }
                  />
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
