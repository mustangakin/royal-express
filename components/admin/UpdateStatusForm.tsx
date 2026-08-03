"use client";

import { updateStatusAction } from "@/lib/actions/shipments";
import { STATUSES } from "@/lib/statuses";
import CoordinateLookupButton from "@/components/admin/CoordinateLookupButton";

const inputClass =
  "w-full rounded-lg bg-ink border border-ink-border px-4 py-2.5 text-sm text-white placeholder:text-ink-muted outline-none focus:border-gold transition-colors";
const labelClass = "block text-xs font-medium uppercase tracking-wide text-ink-muted mb-2";

export default function UpdateStatusForm({
  shipmentId,
  currentStatus,
  currentLocation,
}: {
  shipmentId: string;
  currentStatus: string;
  currentLocation: string | null;
}) {
  const action = updateStatusAction.bind(null, shipmentId);

  return (
    <form id="shipment-form" action={action} className="space-y-4">
      <div>
        <label className={labelClass} htmlFor="status">
          Status
        </label>
        <select id="status" name="status" required defaultValue={currentStatus} className={inputClass}>
          {STATUSES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className={labelClass} htmlFor="location">
          Location Label
        </label>
        <input
          id="location"
          name="location"
          required
          defaultValue={currentLocation ?? ""}
          placeholder="e.g. Dubai, UAE"
          className={inputClass}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="lat">
            Latitude (Optional)
          </label>
          <input id="lat" name="lat" className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="lng">
            Longitude (Optional)
          </label>
          <input id="lng" name="lng" className={inputClass} />
        </div>
      </div>
      <CoordinateLookupButton cityInputName="location" latInputName="lat" lngInputName="lng" />
      <div>
        <label className={labelClass} htmlFor="note">
          Note (Optional)
        </label>
        <textarea id="note" name="note" rows={2} className={inputClass} />
      </div>
      <button
        type="submit"
        className="w-full rounded-lg bg-gold hover:bg-gold-light transition-colors py-2.5 text-sm font-semibold text-white"
      >
        Update Status
      </button>
    </form>
  );
}
