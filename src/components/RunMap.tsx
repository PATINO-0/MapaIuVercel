// components/RunMap.tsx
"use client";

import { MapContainer, TileLayer, Polyline, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const startIcon = new L.DivIcon({
  className: "bg-transparent",
  html:
    '<div style="width:10px;height:10px;border-radius:50%;background:#000"></div>',
  iconSize: [10, 10],
  iconAnchor: [5, 5],
});

const endIcon = new L.DivIcon({
  className: "bg-transparent",
  html:
    '<div style="width:16px;height:16px;border-radius:50%;border:2px solid #7fb0d7;background:#d6ecff;"></div>',
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

// Ruta aproximada para “parecerse” al trazo del mockup
const path: [number, number][] = [
  [40.7302, -73.995], [40.7309, -73.9944], [40.7315, -73.9935],
  [40.7322, -73.9938], [40.7328, -73.9931], [40.7336, -73.9936],
  [40.7341, -73.9927], [40.7352, -73.9929],
];

export default function RunMap() {
  const center = path[Math.floor(path.length / 2)];

  return (
    <div className="relative w-full h-[360px] overflow-hidden rounded-[28px]">
      <MapContainer
        center={center}
        zoom={16}
        zoomControl={false}
        attributionControl={false}
        className="h-full w-full grayscale-[15%]"
      >
        <TileLayer
          // OpenStreetMap (obligatorio mantener atribución — la mostramos fuera)
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        <Polyline
          positions={path}
          pathOptions={{
            color: "#f5a524", // amarillo/naranja
            weight: 6,
            opacity: 0.95,
            lineJoin: "round",
            lineCap: "round",
          }}
        />
        <Marker position={path[0]} icon={startIcon} />
        <Marker position={path[path.length - 1]} icon={endIcon} />
      </MapContainer>

      {/* Burbuja distancia */}
      <div className="absolute left-5 bottom-6 rounded-xl bg-amber-400 text-black px-4 py-2 shadow-[0_6px_16px_rgba(0,0,0,.15)]">
        <div className="text-[15px] font-semibold leading-none">2.03</div>
        <div className="text-[11px] -mt-0.5 opacity-80">Km</div>
      </div>

      {/* Atribución OSM mínima (fuera de la vista del usuario final si lo prefieres) */}
      <div className="absolute right-4 bottom-3 text-[10px] text-black/50 bg-white/70 rounded px-1.5 py-0.5">
        © OpenStreetMap
      </div>
    </div>
  );
}
