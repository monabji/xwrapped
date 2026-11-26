import { ImageResponse } from "next/og";
import { loadCardFonts } from "@/lib/card/fonts";
import { SITE } from "@/lib/copy/site";

export const alt = "X Wrapped — your X, wrapped. Free, no login, ten seconds.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000",
          color: "#E7E9EA",
          fontFamily: "Inter",
          padding: 64,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -320,
            left: 120,
            width: 1100,
            height: 1100,
            borderRadius: 550,
            background: "rgba(29,155,240,0.16)",
            filter: "blur(90px)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 16,
                background: "#1D9BF0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 30,
                fontWeight: 900,
                color: "#fff",
              }}
            >
              W
            </div>
            <div style={{ display: "flex", fontSize: 20, fontWeight: 800, letterSpacing: "0.16em", marginLeft: 16 }}>
              X WRAPPED
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 18, color: "#71767B" }}>{SITE.domain}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 24, fontWeight: 700, letterSpacing: "0.18em", color: "#1D9BF0" }}>
            FREE · NO LOGIN · TEN SECONDS
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 118,
              fontWeight: 900,
              letterSpacing: "-0.06em",
              lineHeight: 0.92,
              marginTop: 18,
            }}
          >
            <div style={{ display: "flex" }}>Your X,</div>
            <div style={{ display: "flex", color: "#1D9BF0" }}>wrapped.</div>
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#71767B", marginTop: 24 }}>
            Real numbers, your top posts, and a card built for the feed. Any handle.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #2F3336",
            paddingTop: 18,
            fontSize: 16,
            color: "#71767B",
          }}
        >
          <div style={{ display: "flex" }}>Built from public profile totals and top posts.</div>
          <div style={{ display: "flex" }}>Not affiliated with X Corp.</div>
        </div>
      </div>
    ),
    { ...size, fonts: loadCardFonts() },
  );
}
