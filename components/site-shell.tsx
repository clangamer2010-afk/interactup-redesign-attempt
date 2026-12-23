"use client"

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Bookmark, ChevronDown, ChevronsUp, CodeXml, Compass, Handshake, Layers3, MapPinned, Menu, Mic, Rocket, UsersRound, X } from "lucide-react"
import { official, opportunities } from "@/lib/opportunities"
import { PixelSignature } from "./pixel-signature"
import { usePhotoDepth } from "@/components/use-photo-depth"
import { Panels, type Panel } from "@/components/panels"

const stored = "interactup-saved-v1"
const main = [
  { name: "Speaking Lab", icon: Mic, href: "/speaking-lab/" },
  { name: "Projects", icon: Layers3, href: "/projects/" },
  { name: "Community", icon: UsersRound, href: "/community/" },
  { name: "For partners", icon: Handshake, href: "/partners/" },
]
const explore = [
  { name: "All opportunities", icon: Compass, href: "/explore/" },
  { name: "National Hackathon", icon: CodeXml, href: "/hackathon/" },
  { name: "Startup Launchpad", icon: Rocket, href: "/founders/" },
  { name: "Delhi immersion", icon: MapPinned, href: "/immersion/" },
]

const Site = createContext<{open:(panel:Panel)=>void, toggle:(id:string)=>void, saved:string[], storageWarning:boolean} | null>(null)

export function useSite() {
  const site = useContext(Site)
  if (!site) throw new Error("A page needs the site shell")
  return site
}

function Brand() {
  return <Link className="brand" href="/" aria-label="InteractUp home">
    <ChevronsUp aria-hidden strokeWidth={3.8}/><span>interactup<span>.</span></span>
  </Link>
}

export function SiteShell({children}: {children: ReactNode}) {
  usePhotoDepth()
  const pathname = usePathname()
  const router = useRouter()
  const [panel, setPanel] = useState<Panel | null>(null)
  const [menu, setMenu] = useState<"explore" | "mobile" | null>(null)
  const [saved, setSaved] = useState<string[]>([])
  const [storageWarning, setStorageWarning] = useState(false)
  const header = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const mobile = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    function sync(event?: StorageEvent) {
      if (event?.key && event.key !== stored) return
      try {
        const items: unknown = JSON.parse(localStorage.getItem(stored) || "[]")
        if (Array.isArray(items)) setSaved(opportunities.filter(o => items.includes(o.id)).map(o => o.id))
      } catch { setStorageWarning(true) }
    }
    sync()
    window.addEventListener("storage", sync)
    return () => window.removeEventListener("storage", sync)
  }, [])

  useEffect(() => {
    setMenu(null)
    setPanel(null)
  }, [pathname])

  useEffect(() => {
    if (!menu) return
    const outside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setMenu(null)
    }
    const dismiss = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setMenu(null)
      ;(menu === "explore" ? trigger : mobile).current?.focus()
    }
    document.addEventListener("pointerdown", outside)
    document.addEventListener("focusin", outside)
    document.addEventListener("keydown", dismiss)
    return () => {
      document.removeEventListener("pointerdown", outside)
      document.removeEventListener("focusin", outside)
      document.removeEventListener("keydown", dismiss)
    }
  }, [menu])

  function toggle(id: string) {
    const list = saved.includes(id) ? saved.filter(key => key !== id) : [...saved,id]
    setSaved(list)
    try { localStorage.setItem(stored,JSON.stringify(list)) } catch { setStorageWarning(true) }
  }

  function open(next: Panel) { setMenu(null); setPanel(next) }
  function join() { open({kind:"join"}) }
  function browse() {
    setPanel(null)
    router.push("/explore/")
  }
  function links(pages: typeof main, withIcons = true) {
    return pages.map(({href, name, icon: Icon}) =>
      <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
        onClick={() => setMenu(null)}>{withIcons && <Icon/>}{name}</Link>)
  }
  return <Site.Provider value={{open, toggle, saved, storageWarning}}>
    <a href="#main" className="skip">Skip to content</a>
    <header className="site-header" ref={header}>
      <div className="container-iu header-content">
        <Brand/>
        <nav className="desktop-nav" aria-label="Main">
          <div className="nav-group">
            <button ref={trigger} className={explore.some(page => page.href === pathname) ? "current" : ""}
              onClick={() => setMenu(menu === "explore" ? null : "explore")} aria-expanded={menu === "explore"}>Explore <ChevronDown size={16}/></button>
            {menu === "explore" && <div className="dropdown">{links(explore)}</div>}
          </div>
          {links(main,false)}
        </nav>
        <div className="header-controls">
          <button className="icon-button bookmarks" aria-label={"Saved opportunities, "+saved.length} title="Saved opportunities" onClick={() => open({kind:"saved"})}>
            <Bookmark size={22}/>{saved.length > 0 && <span>{saved.length}</span>}
          </button>
          <button className="btn primary join" aria-label="Join for free" onClick={join}><span>Join<span className="join-extra"> for free</span></span></button>
          <button className="icon-button menu-toggle" ref={mobile} aria-label="Menu" aria-expanded={menu === "mobile"} onClick={() => setMenu(menu === "mobile" ? null : "mobile")}>
            {menu === "mobile" ? <X/> : <Menu/>}
          </button>
        </div>
        {menu === "mobile" && <nav className="dropdown mobile-nav" aria-label="Mobile">
          {links([explore[0], ...main, ...explore.slice(1)])}
        </nav>}
      </div>
    </header>
    <main id="main">{children}</main>
    <footer className="container-iu site-footer">
      <div className="foot-brand"><Brand/><p>Independent redesign for the InteractUp National Hackathon.</p><p>Content checked on <time dateTime="2026-12-22">22 December 2026</time>.</p></div>
      <nav aria-label="Explore"><strong>Explore</strong>{links(explore,false)}</nav>
      <nav aria-label="Get involved"><strong>Get involved</strong>{links(main,false)}</nav>
      <nav aria-label="Official channels"><strong>Official channels</strong>
        <a href={official.site} target="_blank" rel="noreferrer">InteractUp.in</a>
        <a href={official.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={official.instagram} target="_blank" rel="noreferrer">Instagram</a>
        <button onClick={join}>Join for free</button>
      </nav>
      <PixelSignature/>
    </footer>
    {panel && <Panels storageWarning={storageWarning} key={panel.kind} panel={panel} saved={saved} open={open} toggle={toggle} close={() => setPanel(null)} browse={browse}/>}
  </Site.Provider>
}
