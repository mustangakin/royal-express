import Link from "next/link";
import { sql } from "@/lib/db";
import { serviceLabel } from "@/lib/statuses";
import ShipmentFilters from "@/components/admin/ShipmentFilters";
import ServiceIcon from "@/components/admin/ServiceIcon";
import StatusBadge from "@/components/admin/StatusBadge";
import CreatedBanner from "@/components/admin/CreatedBanner";

type ShipmentRow = {
  id: string;
  tracking_id: string;
  service_type: string;
  recipient_name: string;
  origin_city: string;
  dest_city: string;
  status: string;
  weight_kg: string | number;
  est_delivery: string | null;
};

export default async function ShipmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; created?: string }>;
}) {
  const { q, status, created } = await searchParams;
  const searchPattern = q && q.trim() ? `%${q.trim()}%` : null;
  const statusFilter = status && status.trim() ? status.trim() : null;

  const shipments = (await sql`
    SELECT id, tracking_id, service_type, recipient_name, origin_city, dest_city, status, weight_kg, est_delivery
    FROM shipments
    WHERE (${searchPattern}::text IS NULL OR tracking_id ILIKE ${searchPattern} OR recipient_name ILIKE ${searchPattern})
      AND (${statusFilter}::text IS NULL OR status = ${statusFilter})
    ORDER BY created_at DESC
  `) as ShipmentRow[];

  return (
    <div className="px-10 py-8">
      {created && <CreatedBanner trackingId={created} />}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-serif font-bold text-white mb-1">Shipments</h1>
          <p className="text-sm text-ink-muted">
            {shipments.length} total shipment{shipments.length === 1 ? "" : "s"}
          </p>
        </div>
        <Link
          href="/admin/shipments/new"
          className="inline-flex items-center gap-2 rounded-lg bg-gold hover:bg-gold-light transition-colors px-5 py-2.5 text-sm font-semibold text-white"
        >
          + New Shipment
        </Link>
      </div>

      <ShipmentFilters />

      <div className="rounded-xl border border-ink-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ink-border bg-ink-panel">
              <th className="text-left font-medium text-ink-muted uppercase text-xs tracking-wide px-5 py-3">
                Tracking #
              </th>
              <th className="text-left font-medium text-ink-muted uppercase text-xs tracking-wide px-5 py-3">
                Service
              </th>
              <th className="text-left font-medium text-ink-muted uppercase text-xs tracking-wide px-5 py-3">
                Recipient
              </th>
              <th className="text-left font-medium text-ink-muted uppercase text-xs tracking-wide px-5 py-3">
                Route
              </th>
              <th className="text-left font-medium text-ink-muted uppercase text-xs tracking-wide px-5 py-3">
                Status
              </th>
              <th className="text-left font-medium text-ink-muted uppercase text-xs tracking-wide px-5 py-3">
                Weight
              </th>
              <th className="text-left font-medium text-ink-muted uppercase text-xs tracking-wide px-5 py-3">
                ETA
              </th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody>
            {shipments.map((s) => (
              <tr key={s.id} className="border-b border-ink-border last:border-b-0 hover:bg-white/[0.02] transition-colors">
                <td className="px-5 py-4">
                  <Link
                    href={`/admin/shipments/${s.id}`}
                    className="font-mono text-gold-light font-medium"
                  >
                    {s.tracking_id}
                  </Link>
                </td>
                <td className="px-5 py-4 text-white">
                  <span className="inline-flex items-center gap-2">
                    <ServiceIcon type={s.service_type} className="text-ink-muted" />
                    {serviceLabel(s.service_type)}
                  </span>
                </td>
                <td className="px-5 py-4 text-white">{s.recipient_name}</td>
                <td className="px-5 py-4 text-ink-muted">
                  {s.origin_city} <span className="text-ink-border">&rarr;</span> {s.dest_city}
                </td>
                <td className="px-5 py-4">
                  <StatusBadge status={s.status} />
                </td>
                <td className="px-5 py-4 text-white">{s.weight_kg} kg</td>
                <td className="px-5 py-4 text-ink-muted">
                  {s.est_delivery
                    ? new Date(s.est_delivery).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "-"}
                </td>
                <td className="px-5 py-4">
                  <Link href={`/admin/shipments/${s.id}`} className="text-ink-muted hover:text-white transition-colors">
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                      <path
                        d="M6 3h6v6M12 3 3 12"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </td>
              </tr>
            ))}
            {shipments.length === 0 && (
              <tr>
                <td colSpan={8} className="px-5 py-12 text-center text-ink-muted">
                  No shipments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
