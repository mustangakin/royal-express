import { notFound } from "next/navigation";
import Link from "next/link";
import { sql } from "@/lib/db";
import { serviceLabel } from "@/lib/statuses";
import StatusBadge from "@/components/admin/StatusBadge";
import UpdateStatusForm from "@/components/admin/UpdateStatusForm";
import Timeline from "@/components/Timeline";

type Shipment = {
  id: string;
  tracking_id: string;
  service_type: string;
  recipient_name: string;
  recipient_email: string | null;
  origin_city: string;
  origin_country: string;
  dest_city: string;
  dest_country: string;
  current_location_label: string | null;
  weight_kg: string | number;
  dimensions: string | null;
  carrier: string | null;
  est_delivery: string | null;
  notes: string | null;
  status: string;
  created_at: string;
};

type EventRow = {
  id: string;
  status: string;
  location: string | null;
  note: string | null;
  created_at: string;
};

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-ink-muted mb-1">{label}</div>
      <div className="text-sm text-white">{value ?? "-"}</div>
    </div>
  );
}

export default async function ShipmentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [shipment] = (await sql`
    SELECT * FROM shipments WHERE id = ${id}
  `) as Shipment[];

  if (!shipment) {
    notFound();
  }

  const events = (await sql`
    SELECT id, status, location, note, created_at
    FROM shipment_events
    WHERE shipment_id = ${id}
    ORDER BY created_at DESC
  `) as EventRow[];

  return (
    <div className="px-10 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <Link href="/admin/shipments" className="text-sm text-ink-muted hover:text-white transition-colors">
            &larr; Back to Shipments
          </Link>
          <h1 className="text-2xl font-serif font-bold text-white mt-2 font-mono">{shipment.tracking_id}</h1>
        </div>
        <StatusBadge status={shipment.status} />
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-5">
          <div className="rounded-xl border border-ink-border bg-ink-panel p-6">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-ink-muted mb-5">Shipment Details</h2>
            <div className="grid grid-cols-2 gap-5">
              <DetailRow label="Service" value={serviceLabel(shipment.service_type)} />
              <DetailRow
                label="Route"
                value={`${shipment.origin_city}, ${shipment.origin_country} → ${shipment.dest_city}, ${shipment.dest_country}`}
              />
              <DetailRow label="Recipient" value={shipment.recipient_name} />
              <DetailRow label="Recipient Email" value={shipment.recipient_email} />
              <DetailRow label="Current Location" value={shipment.current_location_label} />
              <DetailRow label="Weight" value={`${shipment.weight_kg} kg`} />
              <DetailRow label="Dimensions" value={shipment.dimensions} />
              <DetailRow label="Carrier" value={shipment.carrier} />
              <DetailRow
                label="Est. Delivery"
                value={
                  shipment.est_delivery
                    ? new Date(shipment.est_delivery).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      })
                    : null
                }
              />
              <DetailRow
                label="Created"
                value={new Date(shipment.created_at).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              />
            </div>
            {shipment.notes && (
              <div className="mt-5 pt-5 border-t border-ink-border">
                <DetailRow label="Notes" value={shipment.notes} />
              </div>
            )}
          </div>

          <div className="rounded-xl border border-ink-border bg-ink-panel p-6">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-ink-muted mb-6">Event History</h2>
            <Timeline events={events} />
          </div>
        </div>

        <div>
          <div className="rounded-xl border border-ink-border bg-ink-panel p-6 sticky top-8">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-ink-muted mb-5">Update Status</h2>
            <UpdateStatusForm
              shipmentId={shipment.id}
              currentStatus={shipment.status}
              currentLocation={shipment.current_location_label}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
