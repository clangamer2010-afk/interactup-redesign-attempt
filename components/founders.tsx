"use client"

import { useState } from "react"
import { FileUp, Lightbulb, Mic, Rocket } from "lucide-react"
import Link from "next/link"
import { official } from "@/lib/opportunities"
import { useSite } from "./site-shell"
import { StudioArt, Contours } from "./studio-art"
import { Draft } from "./draft"

const prompts = [
  ["Who needs your idea?", "First-year students"],
  ["What gets in their way?", "find it hard to meet project teammates"],
  ["How would you help?", "We match students through weekly build sessions."],
  ["What do you need next?", "a campus club to help us test a pilot"],
]

export function Founders() {
  const [values,setValues] = useState(["","","",""])
  const [who,need,idea,ask] = values.map(v=>v.trim().replace(/[.]+$/,""))
  const pitch = (who || "[Your audience]") + " " + (need || "[faces a problem]") + ".\n\n" +
    (idea || "[How you solve it]") + ".\n\nWe’re looking for " + (ask || "[your next step]") + "."
  const {open} = useSite()
  const answered = values.filter(v => v.trim()).length
  const wordCount = values.join(" ").split(/\s+/).filter(Boolean).length
  return <>
    <section className="launchpad">
      <div className="container-iu">
        <div>
          <span className="kicker"><Rocket size={19}/>For founders &amp; builders</span>
          <h1 className="page-title">Startup <br/><span>Launchpad.</span></h1>
          <p className="body-copy">Bring a prototype to a weekly peer check-in. Find a co-founder with skills you need and prepare for a weekend pitch showcase.</p>
          <div className="actions">
            <a href="#pitch" className="btn primary">Build my pitch</a>
            <a href={official.pitch} target="_blank" rel="noreferrer" className="btn plain"><FileUp/>Submit a deck</a>
          </div>
          <a href={official.launchpad} className="source-note" target="_blank" rel="noreferrer">See InteractUp’s check-in guidelines</a>
        </div>
        <div className="launch-art"><StudioArt name="rocket"/></div>
      </div>
    </section>
    <section className="container-iu section-space founder-paths">
      <div><img src="/images/startup.webp" alt="People discussing a new venture" loading="lazy"/><Lightbulb/><h2>Blueprint Syndicate</h2>
        <p>Still working out what to build? Compare business models with peers, sketch a prototype and run a small test before you invest more time.</p>
        <button className="text-link" onClick={() => open({kind:"join",interest:"Blueprint Syndicate"})}>Find collaborators</button></div>
      <div><img src="/images/pitch.webp" alt="A founder presenting to an audience" loading="lazy"/><Rocket/><h2>Start-Up Group</h2>
        <p>Have an early version? Connect with founders, prepare for pitch events and ask the community about upcoming business summits and funding expos.</p>
        <button className="text-link" onClick={() => open({kind:"join",interest:"Start-Up Group"})}>Meet other founders</button></div>
    </section>
    <section id="pitch" className="tinted">
      <div className="container-iu section-space two-column">
        <div><h2>Write a short pitch</h2>
          <p className="body-copy">Start with the people you want to help. Your draft stays on this page.</p>
          <div className="fields">
            {prompts.map(([title,example],i) => <label key={title}>{title}
              <textarea rows={i === 2 ? 3 : 2} placeholder={example} maxLength={320} value={values[i]} onChange={e => setValues(values.map((v,j)=>i===j ? e.target.value : v))}/>
            </label>)}
          </div>
        </div>
        <div className="draft-card">
          <div className="draft-cover"><Contours variant={2}/><Rocket/>Pitch preview</div>
          <div className="pitch-meter">{prompts.map(([label],i)=><i key={label} data-complete={!!values[i].trim()}/>)}</div>
          <p className="pitch-status">{answered} of 4 prompts · {wordCount} {wordCount===1?"word":"words"} entered</p>
          <h3>Your elevator pitch</h3>
          <Draft text={pitch} ready={!!(who && need && idea && ask)} label="Copy pitch"/>
          <div className="actions"><Link href="/speaking-lab/" target="_blank" className="text-link"><Mic size={17}/>Rehearse in a new tab</Link></div>
          <p className="fine">To share a complete deck, use <a className="text-link" href={official.pitch} target="_blank" rel="noreferrer">InteractUp’s pitch form</a>.</p>
        </div>
      </div>
    </section>
  </>
}
