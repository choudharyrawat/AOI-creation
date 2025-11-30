import { MapContainer, TileLayer, useMap } from "react-leaflet";
import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";
import "@geoman-io/leaflet-geoman-free";
import "@geoman-io/leaflet-geoman-free/dist/leaflet-geoman.css";
import SearchBar from "./SearchBar";

declare const L: any;


// Map defaults
const DEFAULT_CENTER: [number, number] = [51.433, 7.661];
const DEFAULT_ZOOM = 8;

// WMS configuration
const WMS_URL = "https://www.wms.nrw.de/geobasis/wms_nw_dop";
const WMS_LAYER_NAME = "nw_dop_rgb";

function WmsLayer({ enabled }: { enabled: boolean }) {
  const map = useMap();

  useEffect(() => {
    let layer: any = null;

    if (enabled) {
      layer = (L as any).tileLayer.wms(WMS_URL, {
        layers: WMS_LAYER_NAME,
        format: "image/png",
        transparent: true,
        opacity: 0.9
      });
      layer.addTo(map);
    }

    return () => {
      if (layer) {
        map.removeLayer(layer);
      }
    };
  }, [enabled, map]);

  return null;
}

function DrawingTools() {
  const map = useMap();

  // Controls setup
  useEffect(() => {
    map.pm.addControls({
      position: "topright",
      drawCircle: false,
      drawMarker: true,
      drawPolygon: true,
      drawPolyline: true,
      editMode: true,
      cutPolygon: false,
      dragMode: true,
      removalMode: true
    });

    map.on("pm:create", (e: any) => {
      console.log("AOI created:", e.layer.toGeoJSON());
    });
  }, [map]);

  // Listen to "start-draw-polygon" from sidebar
  useEffect(() => {
    const handler = () => {
      if (map.pm) {
        map.pm.enableDraw("Polygon");
      }
    };

    window.addEventListener("start-draw-polygon", handler as any);
    return () => window.removeEventListener("start-draw-polygon", handler as any);
  }, [map]);

  return null;
}


export default function MapView() {
  const [satelliteEnabled, setSatelliteEnabled] = useState(false);

  return (
    <MapContainer
      center={DEFAULT_CENTER}
      zoom={DEFAULT_ZOOM}
      style={{ width: "100%", height: "100%" }}
      zoomControl={true}
    >
      {/* Base Map always visible */}
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="© OpenStreetMap contributors"
      />

      {/* Conditional WMS */}
      <WmsLayer enabled={satelliteEnabled} />

      <DrawingTools />

      {/* Toggle Button */}
      <div
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          zIndex: 99999,
          background: "#fff",
          padding: "10px 14px",
          borderRadius: 12,
          cursor: "pointer",
          boxShadow: "0 2px 10px rgba(0,0,0,0.25)",
          fontSize: 13,
          fontWeight: 600,
          border: "1px solid #ddd"
        }}
        onClick={() => setSatelliteEnabled((prev) => !prev)}
      >
        {satelliteEnabled ? "Hide Imagery" : "Show Imagery"}
      </div>
      <WmsLayer enabled={satelliteEnabled} />
      <DrawingTools />
      <SearchBar />
    </MapContainer>
  );
}
