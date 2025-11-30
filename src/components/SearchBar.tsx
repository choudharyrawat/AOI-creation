import { useEffect, useRef, useState } from "react";
import { useMap } from "react-leaflet";

export default function SearchBar() {
  const map = useMap();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Sidebar se "focus-search" event aayega
  useEffect(() => {
    const handler = () => {
      inputRef.current?.focus();
    };

    window.addEventListener("focus-search", handler as any);
    return () => window.removeEventListener("focus-search", handler as any);
  }, []);

  const searchLocation = async () => {
    if (!query.trim()) return;

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        query
      )}`
    );
    const data = await res.json();

    if (data.length > 0) {
      const { lat, lon } = data[0];
      map.setView([parseFloat(lat), parseFloat(lon)], 14);
    } else {
      alert("Location not found!");
    }
  };

  return (
    <div
      style={{
        position: "absolute",
        top: 16,
        right: 16,
        zIndex: 1000,
        display: "flex",
        gap: 8,
        background: "white",
        padding: 8,
        borderRadius: 12,
        boxShadow: "0 2px 10px rgba(0,0,0,0.15)"
      }}
    >
      <input
        ref={inputRef}
        placeholder="Search city / town / location"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          padding: 8,
          border: "1px solid #ccc",
          borderRadius: 8,
          width: 250
        }}
      />
      <button
        onClick={searchLocation}
        style={{
          padding: "8px 16px",
          borderRadius: 8,
          background: "#ff8b3d",
          border: "none",
          color: "white",
          cursor: "pointer",
          fontWeight: 600
        }}
      >
        Search
      </button>
    </div>
  );
}
