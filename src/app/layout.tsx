import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { GelSync } from "@/components/audience";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";

import "./globals.css";

export const metadata: Metadata = {
  title: { default: "InteractUp: you don't have to be great to start", template: "%s | InteractUp" },
  description:
    "A free community for public speaking, live projects and leadership, with 6,000+ members and 45+ campuses across India. Try the 30-second speaker booth.",
};
export const viewport: Viewport = { themeColor: "#e9e9eb" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-gel="student">
      <body className="antialiased">
        <GelSync />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
