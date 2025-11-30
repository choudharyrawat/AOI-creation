🌍 AOI Creation
<p align="center"> <img src="https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=black" /> <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" /> <img src="https://img.shields.io/badge/Vite-5.4.10-646CFF?style=for-the-badge&logo=vite&logoColor=yellow" /> <img src="https://img.shields.io/badge/Leaflet-1.9.4-199900?style=for-the-badge&logo=leaflet&logoColor=white" /> <img src="https://img.shields.io/badge/Playwright-tested-2EAD33?style=for-the-badge&logo=playwright" /> </p> <p align="center"> <img src="https://img.shields.io/badge/Status-Active-success?style=flat-square" /> <img src="https://img.shields.io/badge/Made%20for-Flowbit-orange?style=flat-square" /> </p>
🎥 Demo Preview (GIF Placeholder)
<p align="center"> <img src="https://github.com/choudharyrawat/AOI-creation/assets/demo.gif" width="800" /> </p>
📦 Project Overview
This project is a single‑page AOI (Area of Interest) creation tool built using React, TypeScript, Vite, Leaflet, and Leaflet‑Geoman.
It lets users:

Search locations

Draw AOI polygons

Toggle satellite imagery

Upload shapefile/GeoJSON

Use NRW WMS imagery

🛠️ Setup Instructions
1. Install dependencies
npm install
2. Run development server
npm run dev
App URL
http://localhost:5173
3. Optional .env
VITE_NOMINATIM_BASE_URL=https://nominatim.openstreetmap.org
VITE_WMS_BASE_URL=https://www.wms.nrw.de/geobasis/wms_nw_dop
VITE_WMS_LAYER=nw_dop_rgb
📁 Folder Structure
src/
 ├─ components/
 │   ├─ MapView.tsx
 │   ├─ SearchBar.tsx
 ├─ pages/
 │   ├─ AoiPage.tsx
 ├─ App.tsx
 ├─ main.tsx
 ├─ index.css
tests/
🧱 Features
✔ Location Search (Nominatim)
✔ Draw AOIs (Leaflet‑Geoman)
✔ Upload shapefile / GeoJSON
✔ Toggle Satellite WMS layer
✔ NRW WMS integration

🧬 Schema Overview (Conceptual)
MapViewState 1 --- * AoiFeature 0..* --- SearchResult
Types
type AoiFeature = {
  id: string;
  type: "polygon" | "polyline" | "marker";
  geojson: GeoJSON.Feature;
  source: "drawn" | "uploaded";
  createdAt: string;
};
📡 API Documentation
1. Nominatim Search API
GET https://nominatim.openstreetmap.org/search?format=json&q=<query>
Example Response:

[
  {
    "display_name": "Cologne, Germany",
    "lat": "50.9375",
    "lon": "6.9603"
  }
]
2. NRW WMS (Satellite Imagery)
WMS Base URL:

https://www.wms.nrw.de/geobasis/wms_nw_dop
Leaflet integration:

L.tileLayer.wms(WMS_URL, {
  layers: "nw_dop_rgb",
  transparent: true,
  format: "image/png",
  opacity: 0.9
});
🧪 Testing (Playwright)
npm test
Example test:

test("renders AOI page", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("text=Define Area")).toBeVisible();
});
🕒 Time Spent
~7 hours total.

🎉 Conclusion
This project includes:

Pixel-accurate UI

Fully functional AOI tools

Search, draw, upload, toggle

Real GIS WMS integration

Clean architecture

