import { ImageResponse } from "next/og";
import fs from "node:fs/promises";
import path from "node:path";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const logoPath = path.join(process.cwd(), "public", "images", "logo.jpeg");
  const logo = await fs.readFile(logoPath);
  const logoSrc = `data:image/jpeg;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F8F5EF",
          borderRadius: "36px",
          border: "3px solid rgba(194,163,107,0.85)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoSrc}
          width={150}
          height={150}
          alt=""
          style={{ objectFit: "cover", borderRadius: "28px" }}
        />
      </div>
    ),
    { ...size }
  );
}
