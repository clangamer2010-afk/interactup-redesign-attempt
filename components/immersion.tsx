"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, CalendarDays, Check, IndianRupee, MapPin, Plus, UsersRound, X } from "lucide-react"
import { StudioArt } from "./studio-art"
import { official } from "@/lib/opportunities"
import { useSite } from "./site-shell"

const schedule = [
  { label: "Day 1", name: "Meet the team", photo: "cohort",
    events: ["Arrive early in New Delhi and check in.", "Form teams and work through a warm-up challenge.", "Try a guided workshop on communication and leadership.", "Start the Delhi Market Challenge with your team.", "Meet the other groups over live music."] },
  { label: "Day 2", name: "Out in the city", photo: "market",
    events: ["Complete the market challenge in the field.", "Make decisions under pressure in strategy games and technical sprints.", "Take a guided tour of Delhi landmarks.", "Perform at the open stage.", "Celebrate standout contributions at the closing awards."] },
  { label: "Check-out", name: "The morning after", photo: "music",
    events: ["For the standard two-day programme, check out by 11 am on day three.", "Review the experience with faculty and discuss follow-up opportunities before departing."] },
  { label: "Days 3–7", name: "Extend your visit", photo: "strategy",
    events: ["Arrange an industry or startup visit in Delhi NCR.", "Add a hackathon, policy debate or case competition.", "Explore the National Museum, Dilli Haat or Pradhanmantri Sangrahalaya.", "End the extended itinerary with awards, faculty feedback and departure."] },
]
const sights = [
  ["gate","India Gate"], ["qutub","Qutub Minar"], ["humayun","Humayun’s Tomb"], ["lotus","Lotus Temple"], ["fort","Red Fort"],
]
const fieldQuestions = [
  "How does the space around the arch change the way a crowd moves?",
  "Which details on the tower can you still pick out from a distance?",
  "What draws your eye from the garden entrance towards the tomb?",
  "How does the building suggest a flower without using colour?",
  "Which features of the fort make an entrance feel ceremonial?",
]
// The ten simulations from InteractUp’s New Delhi programme, grouped by learning goal.
const games = [
  ["The Sealed Brief", "Strategy", "Read a brief with missing details. Agree on a plan your team can defend when the constraints change."],
  ["Blind Commander", "Leadership", "Direct a teammate without seeing what they see. Find out how much precision a simple instruction needs."],
  ["Survival Simulation", "Strategy", "Decide which resources your group needs most when every choice rules out another."],
  ["Build Under Pressure", "Engineering & design", "Race the clock to turn an idea into a working structure or a process your peers can test."],
  ["The Great Negotiation", "Management & law", "Negotiate with several groups. Form alliances and decide when to spend your InteractUp Credits."],
  ["The Final Code", "Logic", "Pool your observations and look for the pattern that solves the team puzzle."],
  ["The Market Pulse", "Commerce", "Estimate demand and compare prices to see how small changes affect the margin on a product."],
  ["Digital & Tech Sprint", "Technology", "Design a digital workflow or an AI-assisted solution for a problem in the city."],
  ["Crisis Room Simulation", "Management & media", "Plan a response to a simulated emergency while managing operations and public communication."],
  ["Boardroom Ethics Dilemma", "Law & policy", "Weigh a business incentive against the trust of the people affected by your choice."],
]

function Challenges({choices,toggle}: {choices:string[], toggle:(title:string)=>void}) {
  const [index,setIndex] = useState(0)
  const [title,topic,summary] = games[index]
  const added = choices.includes(title)
  return <section className="arena" id="challenges" aria-labelledby="arena-title">
    <div className="container-iu section-space">
      <div>
        <span className="kicker">Delhi immersion · Simulations</span>
        <h2 id="arena-title">Pick a team challenge</h2>
        <p className="body-copy">Explore ten activities from InteractUp’s programme. Add your favourites to the proposal enquiry below.</p>
        <div className="game-chooser">
          <button className="icon-button" aria-label="Previous challenge" onClick={()=>setIndex((index+games.length-1)%games.length)}><ChevronLeft/></button>
          <select aria-label="Select a challenge" value={index} onChange={e=>setIndex(Number(e.target.value))}>
            {games.map(([name],i)=><option value={i} key={name}>{name}</option>)}
          </select>
          <button className="icon-button" aria-label="Next challenge" onClick={()=>setIndex((index+1)%games.length)}><ChevronRight/></button>
        </div>
        <a className="source-note" href={official.immersion+"#simulations"} target="_blank" rel="noreferrer">Official programme activities</a>
      </div>
      <article className="arena-sheet">
        <div className="arena-wheel" aria-hidden><span key={title}>{String(index+1).padStart(2,"0")}</span></div>
        <div aria-live="polite" aria-atomic="true" key={title}>
          <span>{index+1} / {games.length} · {topic}</span>
          <h3>{title}</h3><p>{summary}</p>
        </div>
        <div className="actions"><button className="btn primary" onClick={()=>toggle(title)} aria-pressed={added}>
          {added ? <Check/> : <Plus/>}{added ? "Added to enquiry" : "Add to enquiry"}</button>
          {choices.length>0 && <a className="text-link" href="#estimate">Review ({choices.length})</a>}
        </div>
      </article>
    </div>
  </section>
}

const rupees = new Intl.NumberFormat("en-IN", {style:"currency",currency:"INR",maximumFractionDigits:0})

export function Immersion() {
  const {open} = useSite()
  const [index,setIndex] = useState(0)
  const [stop,setStop] = useState(0)
  const [students,setStudents] = useState(20)
  const [days,setDays] = useState(2)
  const [choices,setChoices] = useState<string[]>([])
  function toggle(title:string) {
    setChoices(previous=>previous.includes(title) ? previous.filter(t=>t!==title) : [...previous,title])
  }
  const request = "We are considering a "+days+"-day New Delhi programme for "+students+" students. " +
    (choices.length ? "We’re interested in "+choices.join(", ")+". " : "") + "Could you provide a tailored quote?"
  const perStudent = 3000 * days
  const entry = schedule[index]
  return <>
    <section className="container-iu delhi">
      <img src="/images/gate.webp" alt="India Gate in New Delhi"/>
      <div>
        <span className="kicker"><MapPin size={18}/>University immersion</span>
        <h1 className="page-title">New Delhi.</h1>
        <p>Turn the city into a classroom. Take a market challenge into the field and bring your team’s ideas back to the stage.</p>
        <div className="actions"><a className="btn primary" href="#estimate">Estimate group cost</a><a className="btn outline-light" href="#itinerary">See itinerary</a></div>
      </div>
    </section>
    <div className="container-iu fact-strip">
      <span><CalendarDays/>2–7 days</span><span><UsersRound/>Typically 20+ students</span><span><IndianRupee/>From ₹3,000 per student per day</span>
    </div>
    <section className="container-iu section-space" id="itinerary">
      <div className="section-line"><h2>Inside the itinerary</h2>
        <div role="group" aria-label="Itinerary day" className="switches">{schedule.map(({label},i)=><button key={label} aria-pressed={index === i} onClick={()=>setIndex(i)}>{label}</button>)}</div>
      </div>
      <div className="itinerary" aria-live="polite" key={index}>
        <div className="day-shot"><img src={"/images/"+entry.photo+".webp"} alt=""/><span><CalendarDays/>{entry.label}</span></div>
        <div><h3>{entry.name}</h3><ul>{entry.events.map(event=><li key={event}>{event}</li>)}</ul></div>
      </div>
    </section>
    <section className="tinted"><div className="container-iu section-space">
      <h2>From a brief to the stage</h2>
      <div className="workshops">
        {[
          ["AdMack","Get an unexpected product and turn it into an ad that persuades a room."],
          ["Business Pitch","Shape a rough idea into a case your team can defend under time pressure."],
          ["Spotlight Arena","Think on your feet in an impromptu speaking round or creative team challenge."],
          ["Delhi Market Challenge","Find a customer need, compare prices and negotiate with limited resources."],
        ].map(([title,text],i)=><div key={title}>
          <img src={"/images/"+["branding","pitch","theatre","market"][i]+".webp"} alt="" loading="lazy"/>
          <h3>{title}</h3><p>{text}</p>
        </div>)}
      </div>
      <p className="body-copy">Facilitators observe how participants communicate, take responsibility and work together. Teams earn InteractUp Credits during the challenges.</p>
    </div></section>
    <Challenges choices={choices} toggle={toggle}/>
    <section className="container-iu section-space">
      <h2>Along the Delhi route</h2>
      <p className="body-copy">The final stops depend on your itinerary and the time available.</p>
      <div className="landmarks">
        <div className="panorama" aria-live="polite">
          <img key={stop} src={"/images/"+sights[stop][0]+".webp"} loading="lazy" alt={sights[stop][1]}/>
          <div className="panorama-copy">
            <span><MapPin size={18}/>New Delhi</span>
            <h3>{sights[stop][1]}</h3><p>{fieldQuestions[stop]}</p>
          </div>
        </div>
        <div className="sights" role="group" aria-label="View a landmark">
          {sights.map(([src,name],i)=><button key={src} aria-pressed={stop===i} onClick={()=>setStop(i)}>
            <img src={"/images/"+src+".webp"} alt="" loading="lazy"/><span>{name}</span>
          </button>)}
        </div>
      </div>
    </section>
    <section id="estimate" className="estimate">
      <div className="container-iu two-column section-space">
        <div>
          <h2>Estimate your group’s cost</h2>
          <p className="body-copy">Use the programme’s starting rate of ₹3,000 per student per day to plan a first budget.</p>
          <ul className="steps">{["Accommodation and meals","Workshops, facilitators and materials","Market challenges and guided city visits","Local programme coordination"].map(x => <li key={x}><Check size={18}/>{x}</li>)}</ul>
          {choices.length>0 && <div className="selected-games">
            <h3>Your challenges</h3>
            {choices.map(t=><button key={t} aria-label={"Remove "+t} onClick={()=>toggle(t)}>{t}<X size={15}/></button>)}
          </div>}
          <p className="fine">Accommodation level, custom workshops and industry visits can change the final quote. Confirm the details on the <a href={official.immersion} target="_blank" rel="noreferrer">official programme page</a>.</p>
        </div>
        <div className="estimate-card">
          <div className="pass-heading"><StudioArt name="case"/><strong>Delhi immersion</strong></div>
          <label>Group size <output>{students} students</output>
            <input type="range" aria-label="Group size" min="15" max="120" step="5" value={students} onChange={e=>setStudents(+e.target.value)}/></label>
          <label>Duration <output>{days} days</output>
            <input type="range" aria-label="Duration in days" min="2" max="7" value={days} onChange={e=>setDays(+e.target.value)}/></label>
          <div aria-live="polite">
            <p>Estimated starting total</p><strong>{rupees.format(students*perStudent)}</strong>
            <p>{rupees.format(perStudent)} per student</p>
            {students<20 && <p>For groups under 20, confirm availability with InteractUp.</p>}
          </div>
          <button className="btn primary" onClick={() => open({kind:"partner",group:0,topic:2,note:request})}>Request a proposal</button>
        </div>
      </div>
    </section>
  </>
}
