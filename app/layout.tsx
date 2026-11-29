import type { Metadata, Viewport } from "next";
import "@fontsource/barlow-condensed/latin-500.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-semi-condensed/latin-400.css";
import "@fontsource/barlow-semi-condensed/latin-400-italic.css";
import "@fontsource/barlow-semi-condensed/latin-600.css";
import "@fontsource/dm-mono/latin-400.css";
import "@fontsource/dm-mono/latin-500.css";
import "@fontsource/reenie-beanie/latin-400.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dorianrs.com"),
  title: "Dorian Ridley-Smith · Software, CAD, controls",
  description:
    "Seven years of electrical, controls and solar work, nearly four as a foreman. Now building full-stack web apps, a multiplayer Unreal Engine 5 game and the agent harness behind both.",
  openGraph: {
    title: "Dorian Ridley-Smith · As-built set",
    description:
      "Software developer, CAD designer and former electrical foreman. Client sites, a 12-player mech shooter and the tooling that ships them.",
    url: "https://dorianrs.com",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#eceee9",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
