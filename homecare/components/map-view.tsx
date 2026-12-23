"use client";

// Leaflet + OpenStreetMap tiles (free, no API key). Loaded client-side only.
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import Link from "next/link";

export type MapPin = { id: string; name: string; lat: number; lng: number; subtitle?: string; href?: string };

const pin = (active: boolean) =>
  L.divIcon({
    className: "",
    html: `<span style="display:block;width:22px;height:22px;border-radius:9999px;background:${active ? "#0f766e" : "#0d9488"};border:3px solid #fff;box-shadow:0 1px 4px rgba(15,23,42,.35)"></span>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });

const youIcon = L.divIcon({
  className: "",
  html: `<span style="display:block;width:16px;height:16px;border-radius:9999px;background:#2563eb;border:3px solid #fff;box-shadow:0 0 0 6px rgba(37,99,235,.2)"></span>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

export default function MapView({ center, you, zoom = 13, pins, activeId, className = "h-96" }: {
  center: [number, number]; you?: [number, number] | null; zoom?: number; pins: MapPin[]; activeId?: string; className?: string;
}) {
  return (
    <MapContainer center={center} zoom={zoom} scrollWheelZoom={false} className={`w-full rounded-xl ${className}`}>
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {you && <Marker position={you} icon={youIcon}><Popup>You are here</Popup></Marker>}
      {pins.map((p) => (
        <Marker key={p.id} position={[p.lat, p.lng]} icon={pin(p.id === activeId)}>
          <Popup>
            <strong>{p.name}</strong>
            {p.subtitle && <><br />{p.subtitle}</>}
            {p.href && <><br /><Link href={p.href}>View shop</Link></>}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
