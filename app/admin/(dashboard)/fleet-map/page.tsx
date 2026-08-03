import { sql } from "@/lib/db";
import FleetMapLoader from "@/components/admin/FleetMapLoader";
import type { FleetShipment } from "@/components/admin/FleetMap";

export default async function FleetMapPage() {
  const shipments = (await sql`
    SELECT id, tracking_id, recipient_name, status, current_lat, current_lng
    FROM shipments
    WHERE status != 'delivered' AND current_lat IS NOT NULL AND current_lng IS NOT NULL
    ORDER BY updated_at DESC
  `) as FleetShipment[];

  return (
    <div className="px-10 py-8 h-screen flex flex-col">
      <div className="mb-6 flex-shrink-0">
        <h1 className="text-2xl font-serif font-bold text-white mb-1">Fleet Map</h1>
        <p className="text-sm text-ink-muted">
          {shipments.length} active shipment{shipments.length === 1 ? "" : "s"}
        </p>
      </div>
      <div className="flex-1 rounded-xl border border-ink-border overflow-hidden mb-8">
        <FleetMapLoader shipments={shipments} />
      </div>
    </div>
  );
}
