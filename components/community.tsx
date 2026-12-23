"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { GripHorizontal, Pause, Play, UsersRound } from "lucide-react"
import { official } from "@/lib/opportunities"
import { WarpCarousel, WARP_CAROUSEL_CARDS, type WarpCard } from "@/components/ui/warp-carousel"

const stats: WarpCard[] = [
  { ...WARP_CAROUSEL_CARDS[0], title: "Community\nmembers", value: "6K", unit: "+", footer: "Across India and beyond", detail: "ring" },
  { ...WARP_CAROUSEL_CARDS[1], title: "Campus\nnetwork", value: "45", unit: "+", footer: "Colleges across India", labels: ["Campuses","IN","UP"] },
  { ...WARP_CAROUSEL_CARDS[2], title: "Community\naccess", value: "100", unit: "%", footer: "Free to join", detail: "slider", labels: ["0%", "100%"] },
  { ...WARP_CAROUSEL_CARDS[3], title: "Community\ninitiatives", value: "13", footer: "From fluency to founding" },
]

const captions = ["6,000+ members", "45+ campuses", "100% free to join", "13 community initiatives"]

export function Community({join, partner = false}: {join: () => void, partner?: boolean}) {
  const [play, setPlay] = useState(false)
  const [front, setFront] = useState(0)
  const stage = useRef<HTMLDivElement>(null)
  const [ready,setReady] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setReady(true)
        observer.disconnect()
      }
    }, { rootMargin:"100px" })
    observer.observe(stage.current!)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const change = () => setPlay(!media.matches)
    change()
    media.addEventListener("change", change)
    return () => media.removeEventListener("change", change)
  }, [])

  return <section className="community-section" id="community" aria-labelledby="community-title">
    <div className="container-iu impact">
      <div className="impact-copy">
        <span className="kicker"><UsersRound size={19}/>Community</span>
        <h2 id="community-title">{partner ? "Who you’ll reach" : "Find your people."}</h2>
        <p>{partner ? "Meet students, working professionals and early founders through 13 initiatives, from speaking circles to industry projects." : "Meet a debate partner, find a team for your next project or get feedback on a first pitch. Join 6,000+ members across 45+ campuses and beyond."}</p>
        <div className="actions"><Link href="/community/" className="btn primary">Explore community</Link><button className="btn plain" onClick={join}>{partner ? "Plan a partnership" : "Join for free"}</button></div>
        <a className="source-note" href={official.site} target="_blank" rel="noreferrer">Figures from InteractUp.in · December 2026</a>
      </div>
      <div className="carousel-shell" ref={stage}>
        {ready && <WarpCarousel cards={stats} onIndexChange={setFront} autoplay={play} interval={6} step={1} font='"Inter", sans-serif'
          ariaLabel="InteractUp in numbers" background="#f4f6fc" className="warp"/>}
        <div className="carousel-bar">
          <strong aria-hidden="true">{captions[front]}</strong>
          <span><GripHorizontal size={18}/>Drag to explore</span>
          <button onClick={() => setPlay(!play)} aria-label={play ? "Pause carousel" : "Play carousel"}>{play ? <Pause size={16}/> : <Play size={16}/>}</button>
        </div>
      </div>
    </div>
  </section>
}
