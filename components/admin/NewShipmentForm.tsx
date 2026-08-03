"use client";

import Link from "next/link";
import { createShipmentAction } from "@/lib/actions/shipments";
import { SERVICE_TYPES } from "@/lib/statuses";
import CoordinateLookupButton from "@/components/admin/CoordinateLookupButton";

const inputClass =
  "w-full rounded-lg bg-ink border border-ink-border px-4 py-2.5 text-sm text-white placeholder:text-ink-muted outline-none focus:border-gold transition-colors";
const labelClass = "block text-xs font-medium uppercase tracking-wide text-ink-muted mb-2";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-ink-border bg-ink-panel p-6 mb-5">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-ink-muted mb-5">{title}</h2>
      <div className="grid grid-cols-2 gap-5">{children}</div>
    </div>
  );
}

export default function NewShipmentForm() {
  return (
    <div className="px-10 py-8 max-w-3xl">
      <h1 className="text-2xl font-serif font-bold text-white mb-1">New Shipment</h1>
      <p className="text-sm text-ink-muted mb-8">A tracking number will be generated automatically</p>

      <form id="shipment-form" action={createShipmentAction}>
        <Section title="Service">
          <div className="col-span-2">
            <label className={labelClass} htmlFor="service_type">
              Service Type
            </label>
            <select id="service_type" name="service_type" required className={inputClass} defaultValue="air">
              {SERVICE_TYPES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </Section>

        <Section title="Origin">
          <div>
            <label className={labelClass} htmlFor="origin_city">
              City
            </label>
            <input id="origin_city" name="origin_city" required className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="origin_country">
              Country
            </label>
            <input id="origin_country" name="origin_country" required className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="origin_lat">
              Latitude
            </label>
            <input id="origin_lat" name="origin_lat" className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="origin_lng">
              Longitude
            </label>
            <input id="origin_lng" name="origin_lng" className={inputClass} />
          </div>
          <div className="col-span-2 -mt-2">
            <CoordinateLookupButton
              cityInputName="origin_city"
              countryInputName="origin_country"
              latInputName="origin_lat"
              lngInputName="origin_lng"
            />
          </div>
        </Section>

        <Section title="Destination">
          <div>
            <label className={labelClass} htmlFor="dest_city">
              City
            </label>
            <input id="dest_city" name="dest_city" required className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="dest_country">
              Country
            </label>
            <input id="dest_country" name="dest_country" required className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="dest_lat">
              Latitude
            </label>
            <input id="dest_lat" name="dest_lat" className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="dest_lng">
              Longitude
            </label>
            <input id="dest_lng" name="dest_lng" className={inputClass} />
          </div>
          <div className="col-span-2 -mt-2">
            <CoordinateLookupButton
              cityInputName="dest_city"
              countryInputName="dest_country"
              latInputName="dest_lat"
              lngInputName="dest_lng"
            />
          </div>
        </Section>

        <Section title="Recipient">
          <div>
            <label className={labelClass} htmlFor="recipient_name">
              Full Name
            </label>
            <input id="recipient_name" name="recipient_name" required className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="recipient_email">
              Email (Optional)
            </label>
            <input id="recipient_email" name="recipient_email" type="email" className={inputClass} />
          </div>
        </Section>

        <Section title="Package Details">
          <div>
            <label className={labelClass} htmlFor="weight_kg">
              Weight (kg)
            </label>
            <input id="weight_kg" name="weight_kg" type="number" step="0.01" required className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="dimensions">
              Dimensions (Optional)
            </label>
            <input id="dimensions" name="dimensions" placeholder="L x W x H cm" className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="carrier">
              Carrier (Optional)
            </label>
            <input id="carrier" name="carrier" className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="est_delivery">
              Est. Delivery
            </label>
            <input id="est_delivery" name="est_delivery" type="datetime-local" className={inputClass} />
          </div>
          <div className="col-span-2">
            <label className={labelClass} htmlFor="notes">
              Notes (Optional)
            </label>
            <textarea id="notes" name="notes" rows={3} className={inputClass} />
          </div>
        </Section>

        <div className="flex gap-3">
          <Link
            href="/admin/shipments"
            className="rounded-lg border border-ink-border px-5 py-2.5 text-sm font-medium text-white hover:bg-white/5 transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="flex-1 rounded-lg bg-gold hover:bg-gold-light transition-colors py-2.5 text-sm font-semibold text-white"
          >
            Create Shipment
          </button>
        </div>
      </form>
    </div>
  );
}
