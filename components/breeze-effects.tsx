"use client"

import { useState } from "react"
import { KaleidoFan, Readout, Swarm } from "@/components/breeze-installed"
import { initiatives } from "@/lib/opportunities"
import { useSite } from "./site-shell"

const shapes = ["Speak", "Lead", "Build", "Connect"]

export function CommunityFan() {
  const [index,setIndex] = useState(0)
  const {open} = useSite()
  if (!KaleidoFan) return null
  const item = initiatives[index]
  return <section className="container-iu section-space fan">
    <h2>Spin through the initiatives</h2>
    <p className="body-copy">Drag the fan or tap a card to bring it to the centre. Tap the centre card for a new pattern.</p>
    <div className="relative h-80 overflow-hidden">
      <KaleidoFan fill count={initiatives.length} theme="light" onIndexChange={setIndex} className="absolute inset-0 h-full w-full"/>
    </div>
    <button className="btn primary" onClick={() => open({kind:"program",item})} aria-live="polite">{item.title}</button>
  </section>
}

export function LabReadout() {
  return Readout && <div className="readout-layer" aria-hidden="true">
    <Readout className="absolute inset-0 h-full w-full"/>
  </div>
}

export function ChallengeSwarm() {
  return Swarm && <div className="swarm-layer" aria-hidden="true">
    <Swarm shapes={shapes} color="#ffffff" className="absolute inset-0 h-full w-full"/>
  </div>
}
