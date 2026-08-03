export type ShipmentStatus =
  | "awaiting_pickup"
  | "picked_up"
  | "in_transit"
  | "in_customs"
  | "out_for_delivery"
  | "delivered"
  | "exception";

export const STATUSES: {
  value: ShipmentStatus;
  label: string;
  badgeClass: string;
  dotClass: string;
}[] = [
  {
    value: "awaiting_pickup",
    label: "Awaiting Pickup",
    badgeClass: "bg-ink-border text-ink-muted",
    dotClass: "bg-ink-muted",
  },
  {
    value: "picked_up",
    label: "Picked Up",
    badgeClass: "bg-blue-500/15 text-blue-400",
    dotClass: "bg-blue-400",
  },
  {
    value: "in_transit",
    label: "In Transit",
    badgeClass: "bg-gold/15 text-gold-light",
    dotClass: "bg-gold-light",
  },
  {
    value: "in_customs",
    label: "In Customs",
    badgeClass: "bg-purple-500/15 text-purple-400",
    dotClass: "bg-purple-400",
  },
  {
    value: "out_for_delivery",
    label: "Out for Delivery",
    badgeClass: "bg-orange-500/15 text-orange-400",
    dotClass: "bg-orange-400",
  },
  {
    value: "delivered",
    label: "Delivered",
    badgeClass: "bg-green-500/15 text-green-400",
    dotClass: "bg-green-400",
  },
  {
    value: "exception",
    label: "Exception",
    badgeClass: "bg-red/15 text-red",
    dotClass: "bg-red",
  },
];

export const STATUS_MAP: Record<ShipmentStatus, (typeof STATUSES)[number]> =
  STATUSES.reduce(
    (acc, s) => {
      acc[s.value] = s;
      return acc;
    },
    {} as Record<ShipmentStatus, (typeof STATUSES)[number]>
  );

export function statusLabel(status: string): string {
  return STATUS_MAP[status as ShipmentStatus]?.label ?? status;
}

export function statusBadgeClass(status: string): string {
  return STATUS_MAP[status as ShipmentStatus]?.badgeClass ?? "bg-ink-border text-ink-muted";
}

export type ServiceType = "air" | "maritime" | "ground" | "rail";

export const SERVICE_TYPES: { value: ServiceType; label: string }[] = [
  { value: "air", label: "Air Freight" },
  { value: "maritime", label: "Maritime" },
  { value: "ground", label: "Ground" },
  { value: "rail", label: "Rail" },
];

export function serviceLabel(service: string): string {
  return SERVICE_TYPES.find((s) => s.value === service)?.label ?? service;
}
