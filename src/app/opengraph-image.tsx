import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          color: "#f1f1f8",
          background: "linear-gradient(135deg, #08080f 40%, #251c5c 75%, #0c4a57)",
        }}
      >
        <div style={{ display: "flex", fontSize: 78, fontWeight: 700 }}>{profile.name}</div>
        <div style={{ display: "flex", fontSize: 40, marginTop: 18, color: "#a594ff" }}>{profile.headline}</div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 44, color: "#c4c4da" }}>
          React · Next.js · TypeScript · Tailwind CSS · Computer Vision
        </div>
      </div>
    ),
    size,
  );
}
