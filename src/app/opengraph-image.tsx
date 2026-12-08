import { ImageResponse } from "next/og";
import { brand } from "@/config/brand";

export const alt = "Angel Speaks, India's 1st Angel Card Creator, Bhubaneswar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: `radial-gradient(ellipse at 50% 0%, ${brand.wineDeep}, ${brand.paper3} 35%, ${brand.paper} 75%)`, color: brand.ink }}>
        <svg aria-hidden="true" width="90" height="90" viewBox="0 0 24 24">
          <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" fill={brand.accent} />
        </svg>
        <div style={{ fontSize: 96, marginTop: 30, color: brand.accent }}>Angel Speaks</div>
        <div style={{ fontSize: 36, marginTop: 10 }}>India&apos;s 1st Angel Card Creator</div>
        <div style={{ fontSize: 26, marginTop: 30, color: brand.muted }}>Angelic guidance, numerology and Vastu in Bhubaneswar</div>
      </div>
    ),
    size,
  );
}
