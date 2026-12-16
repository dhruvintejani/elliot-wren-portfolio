import type { Metadata } from "next";
import "./globals.css";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: { default: "Elliot Wren — Make room for what matters", template: "%s — Elliot Wren" },
  description: "Writer, speaker and guide for people ready to make a more meaningful next move.",
  metadataBase: new URL("https://elliot-wren-portfolio.vercel.app"),
  openGraph: { title: "Elliot Wren", description: "Make room for what matters.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteShell>{children}</SiteShell></body></html>;
}