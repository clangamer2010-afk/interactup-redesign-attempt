"use client"

import { useState } from "react"
import Link from "next/link"
import { CalendarDays, Globe2, MessageCircle, Mic, PenLine } from "lucide-react"
import { official, opportunities } from "@/lib/opportunities"
import { useSite } from "./site-shell"
import { CommunityCards } from "./community-cards"
import { CommunityFan } from "./breeze-effects"
import { Contours } from "./studio-art"
import { Draft } from "./draft"
import { Faq } from "./faq"

const circles = [
  {group:"Students", items:["students","network","theatre","social"]},
  {group:"Professionals", items:["careers","branding","nutrients","mentors"]},
  {group:"Founders", items:["startup","founders","projects","mentors"]},
  {group:"Everyone", items:["circle","international","social","network"]},
]

function Milestone() {
  const [win,setWin] = useState("")
  const [lesson,setLesson] = useState("")
  const [next,setNext] = useState("")
  const text = [
    win.trim() || "What did you accomplish this week?",
    lesson.trim() && "What I learnt — " + lesson.trim(),
    next.trim() && "Next up — " + next.trim(),
    "#InteractUp",
  ].filter(Boolean).join("\n\n")
  return <section className="tinted" id="milestone">
    <div className="container-iu two-column section-space">
      <div>
        <span className="kicker"><PenLine size={18}/>Community wins</span>
        <h2>Share a milestone</h2>
        <p className="body-copy">Draft a LinkedIn post about your first speech or a new project. Only you see this draft until you share it.</p>
        <div className="fields">
          <label>What did you do?<textarea rows={2} maxLength={450} value={win} onChange={e=>setWin(e.target.value)} placeholder="I spoke in my first Turncoat debate."/></label>
          <label>What did you learn?<input maxLength={300} value={lesson} onChange={e=>setLesson(e.target.value)} placeholder="A pause can give an idea room to land."/></label>
          <label>What’s next?<input maxLength={300} value={next} onChange={e=>setNext(e.target.value)} placeholder="Try a one-minute speech."/></label>
        </div>
      </div>
      <div className="draft-card"><div className="draft-cover"><Contours variant={1}/><PenLine/>Community wins</div><h3>Post preview</h3><Draft text={text} ready={!!win.trim()} label="Copy post"/></div>
    </div>
  </section>
}

export function CommunityHub() {
  const {open} = useSite()
  const [choice,setChoice] = useState(0)
  return <>
    <section className="print-intro" id="patterns">
      <div className="container-iu community-hero">
      <div>
        <span className="kicker"><Globe2 size={19}/>InteractUp community</span>
        <h1 className="page-title">Find your <span>people.</span></h1>
        <p className="body-copy">A free community for students, working professionals and founders. Meet peers across 45+ campuses in India and join conversations with members around the world.</p>
        <div className="actions">
          <button className="btn primary" onClick={() => open({kind:"join"})}><MessageCircle/>Join the community</button>
          <a href="#circles" className="btn plain">Find a circle</a>
        </div>
      </div>
      <CommunityCards/>
      </div>
    </section>
    <section className="rhythm"><Contours/>
      <div className="container-iu">
        <button onClick={() => open({kind:"join",interest:"Weekend fluency"})}><Mic/><span><strong>Weekly</strong>Fluency sessions</span></button>
        <button onClick={() => open({kind:"join",interest:"InteractUp International"})}><Globe2/><span><strong>Monthly</strong>International meets</span></button>
        <a href={official.events} target="_blank" rel="noreferrer"><CalendarDays/><span><strong>Events &amp; contests</strong>See official updates</span></a>
      </div>
    </section>
    <section className="container-iu section-space two-column circles" id="circles">
      <div><h2>Choose a circle</h2>
        <p className="body-copy">Find a group by interest, then open its guide to see how to get involved.</p>
        <div className="switches" role="group" aria-label="Circle audience">
          {circles.map(({group},i)=><button key={group} aria-pressed={choice===i} onClick={() => setChoice(i)}>{group}</button>)}
        </div>
        <div className="mosaic circle-photos">
          <img loading="lazy" src="/images/friends.webp" alt="Students posing together"/>
          <img loading="lazy" src="/images/music.webp" alt="An outdoor music session"/>
          <img loading="lazy" src="/images/mentors.webp" alt="A small group workshop"/>
        </div>
      </div>
      <div className="circle-list" key={choice}>
        {circles[choice].items.map(id => {
          const item = opportunities.find(item => item.id === id)!
          return <button key={id} onClick={()=>open({kind:"program",item})}>
            <img alt="" loading="lazy" src={"/images/"+id+".webp"}/>
            <span><strong>{item.title}</strong>{item.summary}</span>
          </button>
        })}
        <Link href="/explore/" className="text-link">See all opportunities</Link>
      </div>
    </section>
    <section className="learning-circle" aria-labelledby="learn-title">
      <div className="container-iu two-column section-space">
        <div className="circle-photo">
          <img src="/images/nutrients.webp" loading="lazy" alt=""/>
          <span>10 min</span>
        </div>
        <div>
          <span className="kicker">Mind Nutrients · Weekly</span>
          <h2 id="learn-title">Teach it in ten minutes.</h2>
          <p className="body-copy">Each week, six or seven members pick a topic to research on their own. When the group meets, everyone gets ten minutes to teach what they found. Topics range from health technology to public policy and business strategy.</p>
          <div className="actions">
            <a className="btn primary" href={official.invitation} target="_blank" rel="noreferrer">Request an invitation</a>
            <a className="text-link" href={official.nutrients} target="_blank" rel="noreferrer">How it works</a>
          </div>
        </div>
      </div>
    </section>
    <CommunityFan/>
    <Milestone/>
    <Faq/>
  </>
}
