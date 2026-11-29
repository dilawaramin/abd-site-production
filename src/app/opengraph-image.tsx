import { ImageResponse } from "next/og";

export const alt = "Mobility HQ. On-site mobility equipment service across the GTA.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center",
      background: "linear-gradient(135deg, #101c37, #243d64)", color: "#f8fbf7", padding: 84,
    }}>
      <div style={{ display: "flex", color: "#edc919", fontSize: 36, marginBottom: 32 }}>Mobility HQ</div>
      <div style={{ display: "flex", fontSize: 76, fontWeight: 700 }}>Mobility service, at your door.</div>
      <div style={{ display: "flex", fontSize: 29, marginTop: 24 }}>Repairs, setup, and delivery across the Greater Toronto Area.</div>
    </div>,
    size,
  );
}
