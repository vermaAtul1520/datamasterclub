import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getArea, getItem, practiceItems } from "@/lib/catalog";

// The picture shown when a problem is shared on LinkedIn, WhatsApp and so on.
// Made once at build time for every problem.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Practice problem from Data Master Club";
export const dynamicParams = false;

export function generateStaticParams() {
  return practiceItems.map((i) => ({ slug: i.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getItem(slug);
  if (!item) return new Response("Not found", { status: 404 });
  const [medium, bold, logo] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/anek-latin-latin-500-normal.woff")),
    readFile(join(process.cwd(), "assets/fonts/anek-latin-latin-800-normal.woff")),
    readFile(join(process.cwd(), "app/icon.png")),
  ]);
  const lines = Array.from({ length: 11 }, (_, i) => 54 + i * 54);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#fff", color: "#14183a", fontFamily: "Anek" }}>
        {lines.map((top) => (
          <div key={top} style={{ position: "absolute", top, left: 0, width: 1200, height: 1, background: "#dfe5f8" }} />
        ))}
        <div style={{ position: "absolute", left: 120, top: 0, width: 3, height: 630, background: "#ee7b92" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "60px 70px 50px 168px", width: "100%" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
            <div style={{ fontSize: 34, padding: "4px 14px 0", background: "#ffe84d", marginLeft: -14 }}>{getArea(item.area).title}</div>
            <div style={{ fontSize: item.title.length > 32 ? 88 : 104, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, marginTop: 30 }}>{item.title}</div>
            <div style={{ fontSize: 38, color: "#4d5377", marginTop: 22 }}>{`${item.level}, ${item.skill}`}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", fontSize: 36, fontWeight: 800 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`data:image/png;base64,${logo.toString("base64")}`} width={60} height={60} alt="" style={{ borderRadius: 10, marginRight: 18 }} />
            Data Master Club
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Anek", data: medium, weight: 500 },
        { name: "Anek", data: bold, weight: 800 },
      ],
    }
  );
}
