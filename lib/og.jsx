import { readFileSync } from "node:fs";
import { ImageResponse } from "next/og";

/* Read once at build: the export has no server, every image is rendered then. */
const LOGO = `data:image/png;base64,${readFileSync("public/assets/images/logo.png").toString("base64")}`;

/** The 1200x630 share card: logo, a section label in brand orange, the page title. */
export function og(title, label) {
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 72, background: "#030202", color: "#fff" }}>
        <img src={LOGO} width={240} height={80} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, fontWeight: 600, color: "#f95b34", textTransform: "uppercase", letterSpacing: 2 }}>{label}</div>
          <div style={{ fontSize: title.length > 60 ? 56 : 68, fontWeight: 700, lineHeight: 1.1, marginTop: 20 }}>{title}</div>
        </div>
        <div style={{ fontSize: 28, color: "#a3a3a3" }}>vibecop.io</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}

/** Page-level openGraph pointing at that page's card. It replaces the layout's
    openGraph wholesale (Next doesn't deep-merge), hence the repeated fields. */
export const ogMeta = (path) => ({
  type: "website",
  siteName: "Vibecop",
  url: `/${path}`,
  images: [{ url: `/og/${path.replaceAll("/", "_")}.png`, width: 1200, height: 630 }],
});
