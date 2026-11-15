import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { loadGoogleFont } from "@/lib/ogFont";

export const alt = "Krio, software and AI studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social image: white background (matches the site theme), logo, tagline. */
export default async function OpengraphImage() {
  const [grotesk, inter] = await Promise.all([
    loadGoogleFont("Space Grotesk", 700, "kri"),
    loadGoogleFont("Inter", 500, site.tagline),
  ]);
  const fonts = [
    ...(grotesk ? [{ name: "Space Grotesk", data: grotesk, weight: 700 as const }] : []),
    ...(inter ? [{ name: "Inter", data: inter, weight: 500 as const }] : []),
  ];
  const fontSize = 190;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#FFFFFF",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            fontFamily: "Space Grotesk",
            fontWeight: 700,
            fontSize,
            lineHeight: 1,
            letterSpacing: "-0.03em",
            color: "#0B0D10",
          }}
        >
          kri
          <div
            style={{
              width: fontSize * 0.53,
              height: fontSize * 0.53,
              marginLeft: fontSize * 0.06,
              marginBottom: fontSize * 0.155,
              border: `${fontSize * 0.13}px solid #2F6BFF`,
              borderRadius: "50%",
            }}
          />
        </div>
        <div
          style={{
            marginTop: 48,
            fontFamily: "Inter",
            fontWeight: 500,
            fontSize: 30,
            letterSpacing: "0.32em",
            color: "#4B5563",
          }}
        >
          {site.tagline}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
