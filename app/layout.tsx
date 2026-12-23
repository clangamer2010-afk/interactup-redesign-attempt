import type { Metadata } from "next"
import { SiteShell } from "@/components/site-shell"
import "./globals.css"
import "./pages.css"
import "./motion.css"
import "./studio.css"


export const metadata: Metadata = {
  title: { default: "InteractUp — Find your next opportunity", template: "%s · InteractUp" },
  description: "Explore free speaking circles, hands-on projects, campus chapters and founder opportunities in the InteractUp community.",
}
export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en" data-scroll-behavior="smooth"><body><SiteShell>{children}</SiteShell></body></html>
}
