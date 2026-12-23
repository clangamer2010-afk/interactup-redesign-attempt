"use client"

import Link from "next/link"
import { GraduationCap, Handshake, MapPinned } from "lucide-react"
import { official } from "@/lib/opportunities"
import { useSite } from "./site-shell"
import { Community } from "./community"
import { PartnerCards } from "./partner-cards"
import { StudioArt } from "./studio-art"
import { Accordion } from "./faq"

const benefits = [
  ["Competitions and leadership", "Host speaking rounds, case competitions and events that let students lead a team and practise under pressure."],
  ["Campus research", "Work with InteractUp to trial new ways of teaching skills and share what works with faculty."],
  ["Live industry projects", "Bring company briefs to campus and align the work with the needs of your department."],
  ["Internship pathways", "Explore opportunities that fit the academic calendar and different areas of study."],
  ["International exchange", "Connect selected students with global delegates through InteractUp International’s monthly meetings."],
  ["Immersion programmes", "Plan a multi-day experience in New Delhi with workshops, fieldwork and cultural visits."],
  ["Partner updates", "Official partner colleges hear directly from InteractUp about additional opportunities as they become available."],
]

export function Partners() {
  const {open} = useSite()
  return <>
    <section className="partner-section partner-hub">
      <div className="container-iu">
        <span className="kicker"><Handshake size={20}/>For partners</span>
        <h1 className="page-title">Build with <span>InteractUp.</span></h1>
        <p className="body-copy">Choose a way to work with students. Draft an enquiry for the team and review it before sending.</p>
        <PartnerCards/>
      </div>
    </section>
    <Community partner join={()=>open({kind:"partner",group:1})}/>
    <section id="chapters" className="container-iu section-space two-column">
      <div><span className="kicker"><GraduationCap size={20}/>Colleges &amp; universities</span>
        <h2>What a chapter brings to campus</h2>
        <p className="body-copy">Work with InteractUp’s national committees to create opportunities across departments, from interview practice to international conversations.</p>
        <StudioArt name="cap"/>
        <div className="actions"><button className="btn primary" onClick={() => open({kind:"partner",group:0})}>Discuss a chapter</button><a href={official.chapters} target="_blank" rel="noreferrer" className="text-link">Official chapter benefits</a></div>
      </div>
      <Accordion items={benefits}/>
    </section>
    <section className="container-iu split-features">
      <Link href="/immersion/"><img src="/images/gate.webp" alt=""/><div><span><MapPinned size={17}/>New Delhi</span><h2>Plan an immersion</h2><p>Explore the itinerary and estimate your group’s cost.</p></div></Link>
      <Link href="/projects/"><img src="/images/projects.webp" alt=""/><div><span>Companies &amp; brands</span><h2>Set a project brief</h2><p>See six examples of work for student teams.</p></div></Link>
    </section>
  </>
}
