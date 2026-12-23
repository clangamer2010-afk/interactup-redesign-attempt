"use client"

import { useState } from "react"
import Link from "next/link"
import { Boxes, Building2, ClipboardList, GraduationCap, Megaphone, ScanLine, Store, Trophy } from "lucide-react"
import { official } from "@/lib/opportunities"
import { StudioArt } from "./studio-art"
import { GlowCard } from "./ui/spotlight-card"
import { useSite } from "./site-shell"

const tracks = [
  {
    name:"Mystery audit", icon:Store, image:"retail", past:true,
    brief:"What does a customer experience at the counter?",
    text:"Student teams visited branches to check service quality against agreed standards. The project covered Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata and smaller cities.",
    skills:["Observation", "Customer experience", "Reporting"], topic:0,
  },
  {
    name:"Fixed asset audit", icon:ScanLine, image:"assets", past:true,
    brief:"Is every asset where the register says it is?",
    text:"Students visited offices, shops and clinics. They tagged equipment, checked serial numbers against the register and reported the condition of assets at each branch.",
    skills:["Asset tagging", "Record checking", "Documentation"], topic:0,
  },
  {
    name:"Stock audit", icon:Boxes, image:"stock", past:true,
    brief:"Do the stock records match the shelves?",
    text:"Field teams counted each product line at regional warehouses, compared totals with the stock records and flagged damaged or expired goods.",
    skills:["Inventory checks", "Spreadsheets", "Team coordination"], topic:0,
  },
  {
    name:"Market & youth research", icon:ClipboardList, image:"market",
    brief:"What shapes young people’s everyday choices?",
    text:"Across a network of 45+ campuses, students can survey young consumers, compare competing products and check what is actually on retail shelves in cities of different sizes.",
    skills:["Survey design", "Fieldwork", "Analysis"], topic:0,
  },
  {
    name:"Campus campaigns", icon:Megaphone, image:"campus",
    brief:"How do you reach the right campus audience?",
    text:"Campus ambassadors lead awareness drives, product sampling and workshops. Organisations can work with students to adapt an activity to their college.",
    skills:["Outreach", "Event planning", "Communication"], topic:2,
  },
  {
    name:"Corporate competitions", icon:Trophy, image:"pitch",
    brief:"Can a student team solve your business case?",
    text:"InteractUp helps companies plan case competitions, pitches and talent searches. Teams can help write the problem, reach campuses and bring in industry judges.",
    skills:["Problem solving", "Strategy", "Pitching"], topic:1,
  },
]

export function Projects() {
  const {open} = useSite()
  const [index,setIndex] = useState(0)
  const track = tracks[index]
  const [partner,setPartner] = useState(false)
  const [checked,setChecked] = useState<string[]>([])
  return <>
    <section className="container-iu project-intro">
      <div className="section-line project-boundary">
        <div><h1 className="page-title">Live <span>projects.</span></h1>
          <p className="body-copy">{partner ? "Explore six ways to bring a business question to a student team." : "Explore student fieldwork across 45+ cities, from retail audits to youth research."}</p></div>
        <StudioArt name="folder"/>
        <div role="group" aria-label="Project audience" className="switches">
          <button aria-pressed={!partner} onClick={() => setPartner(false)}><GraduationCap/>Students</button>
          <button aria-pressed={partner} onClick={() => setPartner(true)}><Building2/>Companies</button>
        </div>
      </div>
      <div className="track-browser">
        <aside><h2>Project tracks</h2>
          <div role="group" aria-label="Choose a project track">{tracks.map(({name,icon:Icon},i) =>
            <button key={name} aria-pressed={index === i} onClick={() => setIndex(i)}><Icon/>{name}</button>)}
          </div>
        </aside>
        <article className="track" aria-live="polite">
          <div className="track-photo"><img key={track.image} src={"/images/"+track.image+".webp"} alt=""/>
            <span className={"category "+(track.past ? "leadership" : "speaking")}>{track.past ? "Past project" : "Pan-India track"}</span>
            <h2 key={track.name}>{track.name}</h2>
          </div>
          <div className="track-details">
            <h3>{track.brief}</h3>
            <p>{track.text}</p>
            <ul className="tag-row">{track.skills.map(s => <li key={s}>{s}</li>)}</ul>
            {partner ?
              <button className="btn primary" onClick={() => open({kind:"partner",group:1,topic:track.topic,note:"We’d like to discuss a brief similar to "+track.name+". Could you share the next steps?"})}>Discuss a similar brief</button>
              : <button className="btn primary" onClick={() => open({kind:"join",interest:track.name})}>Ask about future openings</button>}
          </div>
        </article>
      </div>
    </section>
    <section className="dark-brief">
      <div className="two-column container-iu section-space">
        <div><h2>{partner ? "Shape your brief" : "Before you join"}</h2><p className="body-copy">Find past work on <a className="text-link" href={official.projects} target="_blank" rel="noreferrer">InteractUp.in</a>. Availability depends on each project.</p>
          <div className="brief-progress" role="status">
            <strong>{checked.filter(x=>x.startsWith(String(partner))).length} / 3</strong>
            {partner?"Brief items ready":"Preparation steps done"}
          </div></div>
        <div className="notes">
          {(partner ? [
            ["Define the decision", "Describe what you need to learn and who will use the results."],
            ["Set the scope", "Include the cities, target group and deadline you have in mind."],
            ["Agree on delivery", "Discuss supervision and whether you need a report, a presentation or an event."],
          ] : [
            ["Check the location", "Some assignments involve in-person work. Confirm your city, dates and travel expectations."],
            ["Ask for the brief", "Find out the expected time commitment, team structure and eligibility before applying."],
            ["Prepare a sample", "Bring a short report, questionnaire or case presentation to show how you work."],
          ]).map(([name, text],i) => {
            const id = String(partner)+i
            return <GlowCard customSize className="brief-card" key={name} glowColor="purple">
              <label><input type="checkbox" checked={checked.includes(id)}
                onChange={e=>setChecked(e.target.checked ? [...checked,id] : checked.filter(x=>x!==id))}/>
                <span><strong>{name}</strong><span>{text}</span></span>
              </label>
            </GlowCard>
          })}
          <Link href={partner ? "/partners/" : "/explore/"} className="text-link">{partner ? "Other ways to partner" : "More opportunities"}</Link>
        </div>
      </div>
    </section>
  </>
}
