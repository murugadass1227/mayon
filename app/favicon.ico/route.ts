import { ImageResponse } from "next/og";
import fs from "node:fs/promises";
import path from "node:path";
import React from "react";

export const runtime = "nodejs";

export async function GET() {
  const logoPath = path.join(process.cwd(), "public", "images", "logo.jpeg");
  const logo = await fs.readFile(logoPath);
  const logoDataUrl = `data:image/jpeg;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    React.createElement(
      "div",
      {
        style: {
          width: "64px",
          height: "64px",
          backgroundColor: "#F5F0E8",
          borderRadius: "9999px",
          border: "2px solid rgba(201,168,76,0.85)",
          backgroundImage: `url(${logoDataUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        },
      }
    ),
    {
      width: 64,
      height: 64,
      headers: {
        "Content-Type": "image/png",
        // Avoid sticky favicon caching while iterating.
        "Cache-Control": "no-store",
      },
    }
  );
}

