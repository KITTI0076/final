import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default function MapRecords() {
  const mapRef = useRef(null);
  const [records, setRecords] = React.useState([]);
  const [mapCenter, setMapCenter] = React.useState({ lat: 16.5, lng: 101.2 });

  useEffect(() => {
    const filesDataRaw = localStorage.getItem("files");
    const filesData = filesDataRaw ? JSON.parse(filesDataRaw) : {};
    const allProjects = Object.values(filesData).map((file, idx) => {
      const obj = typeof file === "string" ? JSON.parse(file) : file;
      return {
        id: obj.id || idx,
        name: obj.projectName || obj.name || `โครงการที่ ${idx + 1}`,
        lat: obj.lat,
        lng: obj.lng,
      };
    });
    setRecords(allProjects);
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;
    let map = mapRef.current._leaflet_map;
    if (!map) {
      map = L.map(mapRef.current).setView([mapCenter.lat, mapCenter.lng], 11);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map);
      mapRef.current._leaflet_map = map;
    } else {
      map.setView([mapCenter.lat, mapCenter.lng], 11);
    }
    // ลบ marker เดิม
    map.eachLayer(layer => {
      if (layer instanceof L.Marker) map.removeLayer(layer);
    });
    // เพิ่ม marker ทุกโครงการ
    records.forEach(rec => {
      if (rec.lat && rec.lng) {
        L.marker([rec.lat, rec.lng], {
          icon: L.icon({
            iconUrl: "https://png.pngtree.com/element_our/png/20181227/marker-glyph-black-icon-png_292980.jpg",
            iconSize: [32, 32],
            iconAnchor: [16, 32],
          })
        }).addTo(map).bindPopup(rec.name);
      }
    });
  }, [records, mapCenter]);

  const handleMarkerCenter = (lat, lng) => {
    setMapCenter({ lat, lng });
  };

  return (
    <div style={{ display: "flex", gap: 32, margin: 32, position: "relative" }}>
      {/* กรอบรายชื่องาน */}
      <div style={{
        minWidth: 300,
        background: "#fff",
        border: "1px solid #ccc",
        borderRadius: 12,
        padding: 24,
        boxShadow: "0 2px 8px #eee"
      }}>
        <h2 style={{ marginBottom: 16 }}>รายชื่อโครงการที่บันทึกไว้</h2>
        {records.length === 0 ? (
          <div>ยังไม่มีข้อมูลโครงการ</div>
        ) : (
          records.map(rec => (
            <div
              key={rec.id}
              style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid #1976d2",
                borderRadius: 8,
                padding: 12,
                marginBottom: 12,
                background: "#f5faff",
                cursor: rec.lat && rec.lng ? "pointer" : "default"
              }}
              onClick={() => {
                if (rec.lat && rec.lng) handleMarkerCenter(rec.lat, rec.lng);
              }}
            >
              {/* icon marker */}
              <span style={{
                display: "inline-block",
                width: 28,
                height: 28,
                marginRight: 12,
                verticalAlign: "middle"
              }}>
                {rec.lat && rec.lng ? (
                  <img
                    src="https://png.pngtree.com/element_our/png/20181227/marker-glyph-black-icon-png_292980.jpg"
                    alt="marker"
                    style={{
                      width: 28,
                      height: 28,
                      objectFit: "contain",
                      display: "block"
                    }}
                  />
                ) : (
                  "🗂️"
                )}
              </span>
              <div>
                <strong
                  style={{
                    color: "#1976d2",
                    textDecoration: "underline"
                  }}
                >
                  {rec.name}
                </strong>
                <br />
                {rec.lat && rec.lng ? (
                  <span style={{ color: "#333", fontSize: 14 }}>
                    พิกัด: {rec.lat}, {rec.lng} (คลิกชื่อเพื่อดูตำแหน่งบนแผนที่)
                  </span>
                ) : "ไม่มีพิกัด"}
              </div>
            </div>
          ))
        )}
      </div>
      {/* แผนที่ Leaflet */}
      <div style={{ flex: 1 }}>
        <div
          ref={mapRef}
          style={{
            width: "100%",
            height: "600px",
            borderRadius: 12,
            border: "1px solid #ccc"
          }}
        ></div>
      </div>
      {/* ปุ่มกลับไปหน้า FileList */}
      <button
        onClick={() => window.location.href = "/files"}
        style={{
          position: "fixed",
          left: 32,
          bottom: 32,
          background: "#1976d2",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          padding: "12px 28px",
          fontSize: 18,
          cursor: "pointer",
          boxShadow: "0 2px 8px #bcd",
          zIndex: 1000
        }}
      >
        ← กลับไปหน้ารายชื่อไฟล์
      </button>
    </div>
  );
}