"use server";

import crypto from "node:crypto";
import { redirect } from "next/navigation";
import { sql } from "@/lib/db";

function generateTrackingId(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const bytes = crypto.randomBytes(10);
  let id = "";
  for (let i = 0; i < 10; i++) {
    id += chars[bytes[i] % chars.length];
  }
  return `RE-${id}`;
}

function toNullableNumber(value: FormDataEntryValue | null): number | null {
  if (!value) return null;
  const str = String(value).trim();
  if (!str) return null;
  const num = Number(str);
  return Number.isFinite(num) ? num : null;
}

function toNullableString(value: FormDataEntryValue | null): string | null {
  if (!value) return null;
  const str = String(value).trim();
  return str ? str : null;
}

export async function createShipmentAction(formData: FormData) {
  const serviceType = String(formData.get("service_type"));
  const originCity = String(formData.get("origin_city"));
  const originCountry = String(formData.get("origin_country"));
  const originLat = toNullableNumber(formData.get("origin_lat"));
  const originLng = toNullableNumber(formData.get("origin_lng"));
  const destCity = String(formData.get("dest_city"));
  const destCountry = String(formData.get("dest_country"));
  const destLat = toNullableNumber(formData.get("dest_lat"));
  const destLng = toNullableNumber(formData.get("dest_lng"));
  const recipientName = String(formData.get("recipient_name"));
  const recipientEmail = toNullableString(formData.get("recipient_email"));
  const weightKg = toNullableNumber(formData.get("weight_kg"));
  const dimensions = toNullableString(formData.get("dimensions"));
  const carrier = toNullableString(formData.get("carrier"));
  const estDelivery = toNullableString(formData.get("est_delivery"));
  const notes = toNullableString(formData.get("notes"));

  const trackingId = generateTrackingId();

  const [shipment] = await sql`
    INSERT INTO shipments (
      tracking_id, service_type, recipient_name, recipient_email,
      origin_city, origin_country, origin_lat, origin_lng,
      dest_city, dest_country, dest_lat, dest_lng,
      current_lat, current_lng, current_location_label,
      weight_kg, dimensions, carrier, est_delivery, notes, status
    ) VALUES (
      ${trackingId}, ${serviceType}, ${recipientName}, ${recipientEmail},
      ${originCity}, ${originCountry}, ${originLat}, ${originLng},
      ${destCity}, ${destCountry}, ${destLat}, ${destLng},
      ${originLat}, ${originLng}, ${`${originCity}, ${originCountry}`},
      ${weightKg}, ${dimensions}, ${carrier}, ${estDelivery}, ${notes}, 'awaiting_pickup'
    )
    RETURNING id
  `;

  await sql`
    INSERT INTO shipment_events (shipment_id, status, location, lat, lng, note)
    VALUES (
      ${shipment.id}, 'awaiting_pickup', ${`${originCity}, ${originCountry}`},
      ${originLat}, ${originLng}, 'Shipment created'
    )
  `;

  redirect(`/admin/shipments?created=${trackingId}`);
}

export async function updateStatusAction(shipmentId: string, formData: FormData) {
  const status = String(formData.get("status"));
  const location = String(formData.get("location"));
  const lat = toNullableNumber(formData.get("lat"));
  const lng = toNullableNumber(formData.get("lng"));
  const note = toNullableString(formData.get("note"));

  await sql`
    UPDATE shipments
    SET status = ${status},
        current_location_label = ${location},
        current_lat = ${lat},
        current_lng = ${lng},
        updated_at = now()
    WHERE id = ${shipmentId}
  `;

  await sql`
    INSERT INTO shipment_events (shipment_id, status, location, lat, lng, note)
    VALUES (${shipmentId}, ${status}, ${location}, ${lat}, ${lng}, ${note})
  `;

  redirect(`/admin/shipments/${shipmentId}`);
}
