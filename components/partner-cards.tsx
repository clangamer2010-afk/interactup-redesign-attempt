"use client"
import { Contours } from "./studio-art"
import { GlowCard } from "@/components/ui/spotlight-card"
import { partners } from "@/lib/opportunities"
import { useSite } from "./site-shell"

export function PartnerCards() {
  const {open} = useSite()
  return (<div className="partner-grid">
    {partners.map(({name, icon:Icon, title, text},i) =>
      <GlowCard key={name} glowColor={i === 0 ? "blue" : i === 1 ? "purple" : "green"} className="partner-card" customSize>
        <div>
          <div className={"partner-art partner-art-"+i}><Contours variant={i*2}/><Icon aria-hidden/></div>
          <span className="partner-label">{name}</span>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
        <button className="btn light" onClick={() => open({kind:"partner",group:i})}>{["Plan a chapter","Discuss a project","Plan an event"][i]}</button>
      </GlowCard>)}
  </div>
  )
}
