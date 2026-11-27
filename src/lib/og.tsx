import { ImageResponse } from "next/og";
import { SITE_HOST } from "./site";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const NAVY = "#052b55";
const YELLOW = "#ffb31a";
const PALE = "#f5f8fc";
const MUTED = "#a9c0dd";

/** The share card: the door, the bell and one line. Shapes only, so it always renders. */
export function ogCard({ title, subtitle }: { title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: NAVY, color: "#fff", padding: "64px 88px", fontFamily: "sans-serif", gap: 72 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <div style={{ width: 250, height: 430, display: "flex", border: `12px solid ${PALE}`, borderBottom: "0", borderRadius: "16px 16px 0 0", background: YELLOW, position: "relative" }}>
            <div style={{ position: "absolute", right: 16, top: 200, width: 26, height: 26, borderRadius: 26, background: NAVY }} />
          </div>
          <div style={{ width: 64, height: 64, borderRadius: 64, border: `6px solid ${PALE}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 24, height: 24, borderRadius: 24, background: YELLOW }} />
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 20 }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>
            <span>pling</span>
            <span style={{ color: YELLOW }}>plong</span>
          </div>
          <div style={{ fontSize: 44, fontWeight: 700, lineHeight: 1.15 }}>{title}</div>
          <div style={{ fontSize: 30, color: MUTED, lineHeight: 1.3 }}>{subtitle}</div>
          <div style={{ fontSize: 26, color: YELLOW, fontWeight: 600, marginTop: 12 }}>{SITE_HOST}</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
