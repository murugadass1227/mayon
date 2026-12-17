import { ImageResponse } from "next/og";
import fs from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

export async function GET() {
  const logoPath = path.join(process.cwd(), "public", "images", "logo.jpeg");
  const logo = await fs.readFile(logoPath);
  const logoSrc = `data:image/jpeg;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "64px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F8F5EF",
          borderRadius: "9999px",
          border: "2px solid rgba(194,163,107,0.85)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoSrc}
          width={52}
          height={52}
          alt=""
          style={{ objectFit: "cover", borderRadius: "9999px" }}
        />
      </div>
    ),
    {
      width: 64,
      height: 64,
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=86400, must-revalidate",
      },
    }
  );
}
