"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { CalendarDays, Check, CodeXml, ListChecks, Trophy, UsersRound } from "lucide-react"
import { official, opportunities } from "@/lib/opportunities"
import { CodePlanet } from "./code-planet"
import { StudioArt } from "./studio-art"
import { ChallengeSwarm } from "./breeze-effects"
import { SaveButton } from "./panels"
import { useSite } from "./site-shell"

const tasks = [
  "Deploy the project and open the link on another device.",
  "Share a code repository or include the source files in Drive.",
  "Record a walkthrough of the site and its features.",
  "Document the concept, design decisions and development process.",
  "List the technologies, tools and AI assistance you used.",
  "Put the video and supporting files in a Google Drive folder.",
  "Collect the links and details in one Word document (.docx).",
]
const key = "interactup-hackathon-checklist"
const item = opportunities.find(o => o.id === "hackathon")!

export function Hackathon() {
  const {open,saved,toggle} = useSite()
  const [completed,setCompleted] = useState<string[]>([])
  const [temporary,setTemporary] = useState(false)
  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem(key) || "[]")
      if (Array.isArray(data)) setCompleted(tasks.filter(t => data.includes(t)))
    } catch { setTemporary(true) }
  },[])
  function change(task: string,checked: boolean) {
    const next = checked ? [...completed,task] : completed.filter(t=>t!==task)
    setCompleted(next)
    try { localStorage.setItem(key,JSON.stringify(next)) }
    catch { setTemporary(true) }
  }
  return <>
    <section className="hack-hero">
      <div className="container-iu">
        <div className="hack-split">
        <div className="hack-copy"><span className="kicker"><CodeXml size={20}/>InteractUp Nexus · Three rounds</span>
        <h1 className="page-title">National <span>Hackathon.</span></h1>
        <p>Reimagine InteractUp. Design, build and deploy a website that students want to explore and partners can actually use.</p>
        <div className="actions">
          <a href={official.competition} target="_blank" rel="noreferrer" className="btn primary">View on Unstop</a>
          <SaveButton full item={item} toggle={toggle} saved={saved.includes(item.id)}/>
        </div>
        </div><CodePlanet/>
        </div>
        <ChallengeSwarm/>
      </div>
    </section>
    <div className="container-iu fact-strip competition-facts">
      <span><UsersRound/>1–3 per team</span>
      <span><Trophy/>₹50,000 prize pool</span>
      <span><CalendarDays/><time dateTime="2026-12-31T00:00:00+05:30">Registration deadline · 31 Dec 2026, 12:00 am IST</time></span>
    </div>
    <section className="container-iu section-space two-column">
      <div>
        <span className="kicker">Round 1</span><h2>The website challenge</h2>
        <p className="body-copy">Explore <a className="text-link" href={official.site} target="_blank" rel="noreferrer">InteractUp’s website</a>, then rebuild a journey for each audience. You can use any language, framework or AI tool. Try these four tests.</p>
        <ul className="steps">{[
          "Can a student start practising a speech in a few taps?",
          "Can a college plan a workshop for its students?",
          "Can a company explain a live project to a team?",
          "Can a founder find collaborators or a place to pitch?",
        ].map(t=><li key={t}><Check size={19}/>{t}</li>)}</ul>
        <Link href="/explore/" className="text-link">Explore the programmes</Link>
        <p className="body-copy">The five winners each receive ₹10,000 and an internship opportunity. Check the <a className="text-link" href={official.competition} target="_blank" rel="noreferrer">organiser’s rules</a> for judging and later rounds.</p>
      </div>
      <div className="checklist">
        <div className="check-top">
          <div><h2><ListChecks/>Submission checklist</h2>
            <p role="status">{completed.length} of {tasks.length} done · {temporary ? "This visit only" : "Saved on this browser"}</p>
          </div>
          <div className="check-ring" aria-hidden>
            <svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="35" stroke="#dfe6ff"/>
              <circle pathLength={tasks.length} cx="40" cy="40" r="35" stroke="currentColor" strokeDasharray={tasks.length} strokeDashoffset={tasks.length-completed.length} strokeLinecap="round"/></svg>
            {Math.round(100*completed.length/tasks.length)}%
          </div>
        </div>
        {tasks.map(task=><label key={task}><input type="checkbox" checked={completed.includes(task)} onChange={e=>change(task,e.target.checked)}/><span>{task}</span></label>)}
      </div>
    </section>
    <section className="tinted">
      <div className="container-iu section-line section-space hack-links">
        <StudioArt name="links"/><div><h2>Before you submit</h2><p className="body-copy">The registration cut-off is midnight at the start of 31 December. Check Unstop for the separate submission window and the full Round 1 guidelines.</p></div>
        <div className="actions"><a href={official.competition} className="btn primary" target="_blank" rel="noreferrer">Check guidelines</a>
          <button className="btn plain" onClick={()=>open({kind:"join",interest:"National Hackathon"})}>Ask the community</button></div>
      </div>
    </section>
  </>
}
