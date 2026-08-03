"use client";

import "leaflet/dist/leaflet.css";
import { latLngBounds } from "leaflet";
import { MapContainer, TileLayer, CircleMarker, Popup, Polyline } from "react-leaflet";
import { statusLabel } from "@/lib/statuses";

export type FleetShipment = {
  id: string;
  tracking_id: string;
  recipient_name: string;
  status: string;
  current_lat: number;
  current_lng: number;
};

export type ShipmentRoute = {
  origin: [number, number];
  originLabel: string;
  dest: [number, number];
  destLabel: string;
};

export default function FleetMap({
  shipments,
  center = [20, 10],
  zoom = 2,
  route,
}: {
  shipments: FleetShipment[];
  center?: [number, number];
  zoom?: number;
  route?: ShipmentRoute;
}) {
  const bounds = route
    ? latLngBounds([
        route.origin,
        route.dest,
        ...shipments.map((s) => [s.current_lat, s.current_lng] as [number, number]),
      ]).pad(0.25)
    : undefined;

  return (
    <MapContainer
      {...(bounds ? { bounds } : { center, zoom })}
      className="h-full w-full"
      style={{ background: "#0c0c10" }}
    >
      {route && (
        <>
          <Polyline
            positions={[route.origin, route.dest]}
            pathOptions={{ color: "#e8c040", weight: 2, dashArray: "6 8", opacity: 0.8 }}
          />
          <CircleMarker
            center={route.origin}
            radius={5}
            pathOptions={{ color: "#9ca3af", fillColor: "#6b7280", fillOpacity: 0.9, weight: 2 }}
          >
            <Popup>
              <div style={{ fontFamily: "sans-serif", fontSize: 13 }}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>Origin</div>
                <div>{route.originLabel}</div>
              </div>
            </Popup>
          </CircleMarker>
          <CircleMarker
            center={route.dest}
            radius={5}
            pathOptions={{ color: "#4ade80", fillColor: "#16a34a", fillOpacity: 0.9, weight: 2 }}
          >
            <Popup>
              <div style={{ fontFamily: "sans-serif", fontSize: 13 }}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>Destination</div>
                <div>{route.destLabel}</div>
              </div>
            </Popup>
          </CircleMarker>
        </>
      )}
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      />
      {shipments.map((s) => (
        <CircleMarker
          key={s.id}
          center={[s.current_lat, s.current_lng]}
          radius={7}
          pathOptions={{ color: "#e8c040", fillColor: "#b8860b", fillOpacity: 0.9, weight: 2 }}
        >
          <Popup>
            <div style={{ fontFamily: "sans-serif", fontSize: 13 }}>
              <div style={{ fontWeight: 700, marginBottom: 4 }}>{s.tracking_id}</div>
              <div>{s.recipient_name}</div>
              <div style={{ color: "#666" }}>{statusLabel(s.status)}</div>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
