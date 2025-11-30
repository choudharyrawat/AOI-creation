import { useRef } from "react";
import MapView from "../components/MapView";

export default function AoiPage() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleSearchCardClick = () => {
    // Search bar ko focus karne ke liye event
    window.dispatchEvent(new CustomEvent("focus-search"));
    // Draw polygon mode start
    window.dispatchEvent(new CustomEvent("start-draw-polygon"));
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: any) => {
    const file = e.target.files?.[0];
    if (file) {
      alert(`Selected shape file: ${file.name}`);
      // TODO: yahan baad me shapefile/geojson parse kar sakte ho
    }
  };

  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100vh",
        overflow: "hidden"
      }}
    >
      {/* LEFT PANEL */}
      <aside
        style={{
          width: 320,
          backgroundColor: "#FFEEDB",
          boxShadow: "0 0 20px rgba(0,0,0,0.25)",
          display: "flex",
          flexDirection: "column"
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "20px 24px",
            borderBottom: "1px solid #f2d9be",
            display: "flex",
            alignItems: "center",
            gap: 12
          }}
        >
          <button
            style={{
              height: 36,
              width: 36,
              borderRadius: "999px",
              backgroundColor: "rgba(255,255,255,0.9)",
              border: "1px solid #ecc9a4",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer"
            }}
          >
            ←
          </button>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: 11,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#b6865a",
                fontWeight: 600
              }}
            >
              Define Area of Interest
            </span>
            <span
              style={{
                fontSize: 11,
                color: "#c49a70",
                marginTop: 2
              }}
            >
              Step 1 of 3
            </span>
          </div>
        </div>

        {/* Content */}
        <div
          style={{
            padding: "20px 24px",
            overflowY: "auto",
            flex: 1
          }}
        >
          <div>
            <h2
              style={{
                fontSize: 18,
                fontWeight: 600,
                color: "#3c2a18",
                margin: 0
              }}
            >
              Define the area(s)
            </h2>
            <p
              style={{
                fontSize: 14,
                color: "#7a5a3b",
                marginTop: 4,
                marginBottom: 16,
                lineHeight: 1.4
              }}
            >
              where you will apply your object count & detection model
            </p>
          </div>

          <div
            style={{
              fontSize: 11,
              textTransform: "uppercase",
              color: "#b6865a",
              fontWeight: 600,
              letterSpacing: "0.18em"
            }}
          >
            Options
          </div>

          {/* Search card */}
          <div
            onClick={handleSearchCardClick}
            style={{
              marginTop: 8,
              borderRadius: 18,
              border: "1px solid #e4c7a6",
              backgroundColor: "#fff7ee",
              padding: "12px 14px",
              cursor: "pointer"
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <div
                style={{
                  height: 32,
                  width: 32,
                  borderRadius: "999px",
                  backgroundColor: "#f1dcc5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 16
                }}
              >
                🔍
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: "#4a331f"
                  }}
                >
                  Search for a city, town…
                </span>
                <span
                  style={{
                    fontSize: 12,
                    color: "#a07446",
                    marginTop: 2
                  }}
                >
                  or draw area on map
                </span>
              </div>
            </div>
          </div>

          {/* Upload card */}
          <div
            onClick={handleUploadClick}
            style={{
              marginTop: 12,
              borderRadius: 18,
              border: "1px dashed #e4c7a6",
              backgroundColor: "#fff3e4",
              padding: "12px 14px",
              cursor: "pointer"
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <div
                style={{
                  height: 32,
                  width: 32,
                  borderRadius: "999px",
                  backgroundColor: "#f1dcc5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 16
                }}
              >
                📁
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: "#4a331f"
                  }}
                >
                  Uploading a shape file
                </span>
                <span
                  style={{
                    fontSize: 12,
                    color: "#a07446",
                    marginTop: 2
                  }}
                >
                  Import an existing AOI boundary
                </span>
              </div>
            </div>
          </div>

          {/* hidden file input */}
          <input
            type="file"
            accept=".shp,.geojson,.json"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleFileChange}
          />
        </div>
      </aside>

      {/* RIGHT: MAP */}
      <div style={{ flex: 1, position: "relative" }}>
        <MapView />
      </div>
    </div>
  );
}
