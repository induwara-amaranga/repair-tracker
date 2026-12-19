"use client";

// Click the map (or drag the pin) to set a shop's location. Loaded client-side only.
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect } from "react";
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from "react-leaflet";

const icon = L.divIcon({
  className: "",
  html: `<span style="display:block;width:22px;height:22px;border-radius:9999px;background:#0f766e;border:3px solid #fff;box-shadow:0 1px 4px rgba(15,23,42,.35)"></span>`,
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

function Clicks({ onPick }: { onPick: (p: [number, number]) => void }) {
  useMapEvents({ click: (e) => onPick([e.latlng.lat, e.latlng.lng]) });
  return null;
}
function Follow({ at }: { at: [number, number] }) {
  const map = useMap();
  useEffect(() => { map.setView(at); }, [at, map]);
  return null;
}

export default function LocationPicker({ value, onChange, className = "h-64" }: { value: [number, number]; onChange: (p: [number, number]) => void; className?: string }) {
  return (
    <MapContainer center={value} zoom={15} scrollWheelZoom={false} className={`w-full rounded-lg ${className}`}>
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={value} icon={icon} draggable eventHandlers={{ dragend: (e) => { const p = e.target.getLatLng(); onChange([p.lat, p.lng]); } }} />
      <Clicks onPick={onChange} />
      <Follow at={value} />
    </MapContainer>
  );
}
