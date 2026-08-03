"use client";

import dynamic from "next/dynamic";
import type { FleetShipment, ShipmentRoute } from "@/components/admin/FleetMap";

const FleetMap = dynamic(() => import("@/components/admin/FleetMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex items-center justify-center text-ink-muted text-sm">Loading map...</div>
  ),
});

export default function FleetMapLoader({
  shipments,
  center,
  zoom,
  route,
}: {
  shipments: FleetShipment[];
  center?: [number, number];
  zoom?: number;
  route?: ShipmentRoute;
}) {
  return <FleetMap shipments={shipments} center={center} zoom={zoom} route={route} />;
}
