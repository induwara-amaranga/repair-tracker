"use client";

// Tap the map, drag the pin or use the device's location to choose a place. Loaded client-side only.
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useState } from "react";
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from "react-leaflet";

type Point = [number, number];

const icon = L.divIcon({
  className: "",
  html: `<span style="display:block;width:22px;height:22px;border-radius:9999px;background:#0f766e;border:3px solid #fff;box-shadow:0 1px 4px rgba(15,23,42,.35)"></span>`,
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

const STREET = 15;

/** Each tap places the pin and zooms in a little, so a few taps lead from the world map to a street. */
function Clicks({ onPick }: { onPick: (p: Point) => void }) {
  const map = useMapEvents({
    click: (e) => {
      const p = e.latlng.wrap();
      onPick([p.lat, p.lng]);
      map.setView(p, Math.max(map.getZoom(), Math.min(map.getZoom() + 3, STREET)));
    },
  });
  return null;
}
function JumpTo({ at }: { at: Point | null }) {
  const map = useMap();
  useEffect(() => { if (at) map.setView(at, STREET); }, [at, map]);
  return null;
}

export default function LocationPicker({ value, start, onChange, className = "h-64" }: {
  value: Point | null;
  /** Where to open the map when nothing is chosen yet. */
  start: Point | null;
  onChange: (p: Point) => void;
  className?: string;
}) {
  const [jump, setJump] = useState<Point | null>(null);
  const [error, setError] = useState<string | null>(null);

  function locate() {
    if (!navigator.geolocation) return setError("Your browser can't share its location. Tap the map instead.");
    navigator.geolocation.getCurrentPosition(
      (p) => { const at: Point = [p.coords.latitude, p.coords.longitude]; setError(null); setJump(at); onChange(at); },
      () => setError("Your location isn't available. Tap the map instead."),
    );
  }

  return (
    <div>
      <button type="button" className="mb-1.5 text-xs font-medium text-brand-700 hover:underline" onClick={locate}>Use my current location</button>
      {error && <p className="mb-1.5 text-xs text-amber-700">{error}</p>}
      <MapContainer center={value ?? start ?? [20, 10]} zoom={value ? 13 : start ? 10 : 1} scrollWheelZoom={false} className={`w-full rounded-lg ${className}`}>
        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {value && <Marker position={value} icon={icon} draggable eventHandlers={{ dragend: (e) => { const p = e.target.getLatLng().wrap(); onChange([p.lat, p.lng]); } }} />}
        <Clicks onPick={onChange} />
        <JumpTo at={jump} />
      </MapContainer>
    </div>
  );
}
