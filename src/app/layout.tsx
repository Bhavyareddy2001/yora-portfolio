import type { Metadata, Viewport } from "next";
// @ts-ignore - Next.js handles this global CSS side-effect import.
import "./globals.css";

export const metadata: Metadata = {
  title: "YORA — Creative & Digital Design",
  description:
    "YORA is an independent creative studio founded by Bhavya Reddy, crafting distinctive brand identities, graphic design and digital experiences. Design Beyond Ordinary.",
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="grain">{children}</body>
    </html>
  );
}
