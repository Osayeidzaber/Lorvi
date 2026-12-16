import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "LORVI Bangladesh — pre-order streetwear";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const photo = await readFile(join(process.cwd(), "public/products/p3.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", padding: 64, gap: 56,
        background: "radial-gradient(70% 90% at 90% 80%, hsl(232 100% 77%) 0%, hsl(232 100% 77% / 0.45) 35%, hsl(232 100% 77% / 0) 75%), linear-gradient(160deg, #ffffff 30%, #e6eaff 100%)" }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, color: "#0d0f1f" }}>
          <div style={{ fontSize: 40, letterSpacing: 6 }}>LORVI</div>
          <div style={{ fontSize: 14, letterSpacing: 10, marginTop: 4 }}>BANGLADESH</div>
          <div style={{ fontSize: 76, lineHeight: 1.02, marginTop: 64, fontWeight: 600 }}>Bring it in before it’s gone.</div>
          <div style={{ fontSize: 28, marginTop: 28, opacity: 0.7 }}>Pre-order with 50% advance · Worldwide shipping</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={420} height={500} style={{ objectFit: "cover", borderRadius: 32 }} alt="" />
      </div>
    ),
    size,
  );
}
