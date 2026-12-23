"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { Bookmark, BookmarkCheck, Check, Compass, Copy, Globe, MessageCircle, MessagesSquare, X } from "lucide-react"
import { official, opportunities, partners, paths, type Opportunity } from "@/lib/opportunities"
import Link from "next/link"

export type Panel =
  | { kind: "path" | "saved" }
  | { kind: "join", interest?: string }
  | { kind: "program", item: Opportunity }
  | { kind: "partner", group: number, topic?: number, note?: string }

type Open = (next: Panel) => void

export function SaveButton({item, saved, toggle, full = false}: {item: Opportunity, saved: boolean, toggle: (id: string) => void, full?: boolean}) {
  const Icon = saved ? BookmarkCheck : Bookmark
  const title = (saved ? "Unsave " : "Save ") + item.title
  return (
    <button className={(full ? "btn plain" : "save-button") + (saved ? " is-saved" : "")} aria-pressed={saved} aria-label={title} title={title} onClick={() => toggle(item.id)}>
      <Icon size={19} strokeWidth={2}/>{full && (saved ? "Saved" : "Save")}
    </button>
  )
}

function Dialog({children, close}: {children: ReactNode, close: () => void}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    const prior = document.body.style.overflow
    document.body.style.overflow = "hidden"
    dialog.showModal()
    return () => {
      document.body.style.overflow = prior
      dialog.close()
    }
  }, [])
  return (
    <dialog ref={ref} aria-labelledby="dialog-title" onCancel={e => {e.preventDefault(); close()}}
      onClick={e => {if (e.target === ref.current) close()}}>
      <div className="dialog-inside">
        <button type="button" className="icon-button close" aria-label="Close" onClick={close}><X size={21}/></button>
        {children}
      </div>
    </dialog>
  )
}

function Pathfinder({open}: {open: Open}) {
  const [role, setRole] = useState<number | null>(null)
  const [goal, setGoal] = useState("")
  const recommended = opportunities.find(o => o.id === goal)
  const partner = goal === "company" ? 1 : 2
  return (
    <>
      <span className="kicker"><Compass size={18}/> Find my path</span>
      <h2 id="dialog-title" aria-live="polite">{role === null ? "Which describes you?" : !goal ? "What would you like to do?" : "Your starting point"}</h2>
      {role === null ?
        <div className="choices">{paths.map(({role, icon: Icon}, i) =>
          <button className="choice" key={role} onClick={() => setRole(i)}><Icon/>{role}</button>)}</div>
        : !goal ?
          <div className="choices">{paths[role].choices.map(([label,id]) =>
            <button className="choice" key={id} onClick={() => setGoal(id)}>{label}</button>)}</div>
          : recommended ? (
            <>
              <img alt="" className="panel-image" src={"/images/"+recommended.id+".webp"}/>
              <h3 className="subhead">{recommended.title}</h3><p>{recommended.summary}</p>
              <button className="btn primary" onClick={() => open({kind:"program",item:recommended})}>View opportunity</button>
            </>
          ) : (
            <>
              <h3 className="subhead">{partners[partner].title}</h3>
              <p>{partners[partner].text}</p>
              <button className="btn primary" onClick={() => open({kind:"partner", group:partner})}>Plan a collaboration</button>
            </>
          )}
      {role !== null && <button className="text-link back" onClick={() => goal ? setGoal("") : setRole(null)}>Back</button>}
    </>
  )
}

function Partnership({group, topic: initialTopic = 0, note: initialNote = "", close}: {group: number, topic?: number, note?: string, close: () => void}) {
  const partner = partners[group]
  const [topic, setTopic] = useState(partner.topics[initialTopic])
  const [org, setOrg] = useState("")
  const [note, setNote] = useState(initialNote)
  const [copied, setCopied] = useState("")
  const message = "Hi InteractUp team! " + (org.trim() ? "I'm reaching out from " + org.trim() + ". " : "") +
    "We'd like to " + topic.toLowerCase() + ". " + (note.trim() ? note.trim() : "Could you share the next steps?")
  async function copy() {
    try { await navigator.clipboard.writeText(message); setCopied("Copied") }
    catch { setCopied("Select the text above to copy it manually.") }
  }
  return <>
    <span className="kicker"><partner.icon size={19}/>For {partner.name.toLowerCase()}</span>
    <h2 id="dialog-title">{topic}</h2>
    <p>Draft a message for the InteractUp partnerships team. You can review it in WhatsApp before sending.</p>
    <div className="fields" onChange={() => setCopied("")}>
      <label>What are you planning?
        <select value={topic} onChange={e => setTopic(e.target.value)}>
          {partner.topics.map(t => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label>Organisation (optional)
        <input maxLength={100} value={org} placeholder={group === 0 ? "College name" : "Organisation name"} onChange={e => setOrg(e.target.value)}/>
      </label>
      <label>Anything to add? (optional)
        <textarea maxLength={480} rows={2} placeholder="Location, timeline or goals" value={note} onChange={e => setNote(e.target.value)}/>
      </label>
    </div>
    <p className="message-preview">{message}</p>
    <div className="actions">
      <a className="btn primary" href={official.partners+"?text="+encodeURIComponent(message)} target="_blank" rel="noreferrer"><MessageCircle/>Open WhatsApp</a>
      <button className="btn plain" onClick={copy}>{copied === "Copied" ? <Check/> : <Copy/>}{copied === "Copied" ? "Copied" : "Copy draft"}</button>
    </div>
    {copied.length > 6 && <p role="status" className="helper">{copied}</p>}
    {group === 0 && <Link href="/immersion/" onClick={close} className="text-link back">View the New Delhi immersion programme</Link>}
  </>
}

function Join({interest}: {interest?:string}) {
  return <>
    <span className="kicker"><MessagesSquare size={18}/>InteractUp community</span>
    <h2 id="dialog-title">Join for free</h2>
    <img className="panel-image" alt="" src="/images/international.webp"/>
    <p>{interest ? "Interested in " + interest + "? Join the official group and ask the team about upcoming sessions." : "Get updates on speaking circles, project openings and campus events in the official InteractUp WhatsApp group."}</p>
    <div className="actions">
      <a className="btn primary" href={official.community} target="_blank" rel="noreferrer"><MessageCircle/>Join on WhatsApp</a>
      <a className="btn plain" href={official.linkedin} target="_blank" rel="noreferrer"><Globe/>LinkedIn</a>
    </div>
    <p className="fine">Both links open InteractUp’s own channels in a new tab.</p>
  </>
}

function programmeSource(id: string) {
  switch(id) {
    case "hackathon": return official.competition
    case "speaking": return official.booth
    case "chapter": return official.chapters
    case "projects": return official.projects
    case "nutrients": return official.nutrients
    case "startup": case "founders": return official.launchpad
    default: return official.initiatives
  }
}

const destinations = {
  partner: "/partners/#chapters", practice: "/speaking-lab/", projects: "/projects/",
  founders: "/founders/", hackathon: "/hackathon/",
}

function ProgramAction({item,open,close}: {item: Opportunity, open:Open, close: () => void}) {
  const dest = item.destination
  if (dest === "join") return <button className="btn primary" onClick={() => open({kind: "join", interest: item.title})}>{item.action}</button>
  if (Object.hasOwn(destinations, dest)) return <Link className="btn primary" href={destinations[dest as keyof typeof destinations]} onClick={close}>{item.action}</Link>
  return <a className="btn primary" href={official[dest as keyof typeof official]} target="_blank" rel="noreferrer">{item.action}</a>
}

export function Panels({panel,open,close,saved,toggle,browse,storageWarning}: {
  storageWarning: boolean, panel: Panel, open: Open, close: () => void, saved: string[], toggle: (id:string) => void, browse: () => void
}) {
  const item = panel.kind === "program" ? panel.item : null
  return (
    <Dialog close={close}>
      {panel.kind === "path" && <Pathfinder open={open}/>}
      {panel.kind === "join" && <Join interest={panel.interest}/>}
      {panel.kind === "partner" && <Partnership {...panel} close={close}/>}
      {panel.kind === "saved" && <>
        <span className="kicker"><Bookmark size={18}/>My shortlist</span>
        <h2 id="dialog-title">Saved opportunities</h2>
        {saved.length ? (
          <>
            <p className="helper">{storageWarning ? "Saved until you leave this page." : "Saved in this browser."}</p>
            {opportunities.filter(o => saved.includes(o.id)).map(o =>
              <div key={o.id} className="saved-row">
                <button onClick={() => open({kind: "program", item:o})}>
                  <img src={"/images/"+o.id+".webp"} alt=""/><span>{o.title}<small>{o.format}</small></span>
                </button>
                <SaveButton item={o} toggle={toggle} saved/>
              </div>)}
          </>
        ) : <p>Use the bookmark on any opportunity to keep it here for later.</p>}
        <button className="btn primary" onClick={browse}>Explore opportunities</button>
      </>}
      {item && <>
        <span className="kicker"><item.icon size={18}/>{item.category}</span>
        <h2 id="dialog-title">{item.title}</h2>
        <img className="panel-image" alt="" src={"/images/"+item.id+".webp"}/>
        <p>{item.detail}</p>
        <h3 className="subhead">How to get started</h3>
        <ul className="steps">{item.steps.map(step => <li key={step}><Check size={18}/>{step}</li>)}</ul>
        <div className="actions">
          <ProgramAction item={item} open={open} close={close}/>
          <SaveButton item={item} full saved={saved.includes(item.id)} toggle={toggle}/>
        </div>
        <a className="source-note" href={programmeSource(item.id)} target="_blank" rel="noreferrer">
          {item.id==="hackathon" ? "Official listing on Unstop" : "Programme details on InteractUp.in"}
        </a>
      </>}
    </Dialog>
  )
}
