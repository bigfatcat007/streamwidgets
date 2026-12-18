import { ImageResponse } from "next/og";

export const alt = "Socia — Alert Platform & Link-in-Bio for Creators";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f7f5ef",
          color: "#14130f",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "92%",
            height: "78%",
            padding: "64px",
            alignItems: "flex-start",
            justifyContent: "space-between",
            flexDirection: "column",
            border: "2px solid rgba(20,19,15,.12)",
            borderRadius: "36px",
            background: "rgba(255,255,255,.56)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                display: "flex",
                width: "72px",
                height: "72px",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "22px",
                background: "#14130f",
                color: "#f7f5ef",
                fontSize: "52px",
                fontWeight: 800,
              }}
            >
              S
            </div>
            <div style={{ fontSize: "34px", fontWeight: 700 }}>socia.ink</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div style={{ fontSize: "68px", fontWeight: 800, letterSpacing: "-4px" }}>
              Your ideas deserve
            </div>
            <div
              style={{
                fontSize: "68px",
                fontWeight: 800,
                letterSpacing: "-4px",
                color: "#ff7657",
              }}
            >
              a place to grow.
            </div>
          </div>
          <div style={{ fontSize: "30px", color: "#706d66" }}>
            Alert platform & link-in-bio for creators
          </div>
        </div>
      </div>
    ),
    size,
  );
}
