import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

function parseCoordinates(coordStr) {
  const parts = coordStr.split(",").map((s) => s.trim());
  const parsePart = (p) => {
    const num = parseFloat(p);
    if (p.includes("S") || p.includes("W")) return -num;
    return num;
  };
  return [parsePart(parts[0]), parsePart(parts[1])];
}

export default function MonochromeMap({ sanctuaries, hoveredId }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [28.5, 77.2],
      zoom: 4,
      zoomControl: true,
      scrollWheelZoom: false,
    });

    // Standard OpenStreetMap tiles — 100% free, zero API key required
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 18,
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    const bounds = [];

    sanctuaries.forEach((s) => {
      const [lat, lng] = parseCoordinates(s.coordinates);
      bounds.push([lat, lng]);

      const isHovered = hoveredId === s.id;
      const priceLabel = `₹${Math.round(s.price / 1000)}k`;

      const icon = L.divIcon({
        className: "vespera-price-pin",
        html: `<div style="
          background:${isHovered ? "#2F3A35" : "#1A1A1A"};
          color:#F6F5F1;
          padding:5px 10px;
          font-family:Inter,sans-serif;
          font-size:11px;
          font-weight:500;
          letter-spacing:0.06em;
          border:1px solid rgba(255,255,255,0.28);
          box-shadow:0 6px 18px rgba(0,0,0,0.24);
          transform:${isHovered ? "scale(1.12)" : "scale(1)"};
          transition:all 0.2s ease;
          white-space:nowrap;
        ">${priceLabel}</div>`,
        iconSize: [60, 28],
        iconAnchor: [30, 14],
      });

      const marker = L.marker([lat, lng], { icon }).addTo(map);
      marker.bindTooltip(`${s.name} · ${s.locationShort}`, {
        direction: "top",
        offset: [0, -10],
      });
      marker.on("click", () => navigate(`/sanctuary/${s.id}`));
      markersRef.current.push(marker);
    });

    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [45, 45], maxZoom: 6 });
    }
  }, [sanctuaries, hoveredId, navigate]);

  return (
    <div className="border border-[#E2DFD8] bg-[#FAF9F6] rounded-[4px] overflow-hidden">
      {/* Scoped monochrome filter for OSM tiles only (keeps price pins crisp) */}
      <style>{`
        .vespera-osm-map .leaflet-tile-pane {
          filter: grayscale(100%) contrast(0.92) brightness(1.04);
        }
        .vespera-osm-map .leaflet-control-attribution {
          font-size: 9px;
          background: rgba(246, 245, 241, 0.85) !important;
        }
      `}</style>

      <div className="px-5 py-3.5 border-b border-[#E2DFD8] flex items-center justify-between">
        <span className="text-[10px] tracking-editorial uppercase text-[#6B6A66]">
          INTERACTIVE SANCTUARY MAP
        </span>
        <span className="text-[10px] text-[#6B6A66]">
          Click any price pin to view
        </span>
      </div>

      <div
        ref={mapContainerRef}
        className="vespera-osm-map w-full h-[540px] relative z-0"
      />
    </div>
  );
}