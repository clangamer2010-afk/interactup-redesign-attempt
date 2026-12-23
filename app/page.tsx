"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import {
  BriefcaseBusiness, CodeXml, Compass, GraduationCap, Handshake, Layers3, Mic,
  Rocket, Search, Trophy, UsersRound, X,
} from "lucide-react"
import { categories, opportunities, type Category } from "@/lib/opportunities"
import { Community } from "@/components/community"
import { OpportunityCards } from "@/components/opportunity-cards"
import { PartnerCards } from "@/components/partner-cards"
import { useSite } from "@/components/site-shell"
import { PhotoSpiral } from "@/components/photo-spiral"
import { Bulletin } from "@/components/bulletin"
import { Faq } from "@/components/faq"

const paths = [
  { name: "Speak", icon: Mic, category: "Speaking" },
  { name: "Lead", icon: Trophy, category: "Leadership" },
  { name: "Connect", icon: UsersRound, category: "Community" },
  { name: "Build", icon: Layers3, category: "Projects" },
] as const

function Orbit({browse}: {browse: (category: Category) => void}) {
  return (
    <div className="orbit" role="group" aria-label="Explore by goal" onPointerMove={e => {
      if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return
      const el = e.currentTarget
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - .5
      const y = (e.clientY - rect.top) / rect.height - .5
      el.style.setProperty("--ox", x * 18 + "px")
      el.style.setProperty("--oy", y * 18 + "px")
      el.style.setProperty("--yaw", x * 17 + "deg")
      el.style.setProperty("--pitch", -y * 15 + "deg")
    }} onPointerLeave={e => {
      for (const prop of ["--ox","--oy","--yaw","--pitch"]) e.currentTarget.style.removeProperty(prop)
    }}>
      <img className="planet" fetchPriority="high" width="1536" height="1024" src="/images/orbit.webp" alt="" draggable="false"/>
      <div className="orbit-glints" aria-hidden><i/><i/><i/></div>
      {paths.map(({name, icon: Icon, category}) => (
        <button key={name} className={"orbit-item " + name.toLowerCase()} onClick={() => browse(category)} title={"Explore " + category.toLowerCase()}>
          <Icon strokeWidth={2.3}/>{name}
        </button>
      ))}
    </div>
  )
}

const routes = [
  { name: "Students", icon: GraduationCap, image: "students", title: "Try your first live brief.",
    text: "See how student teams check a shop’s service, interview customers and turn what they find into a report for a company.",
    action: "Explore project tracks", href: "/projects/" },
  { name: "Professionals", icon: BriefcaseBusiness, image: "careers", title: "Meet people in your field.",
    text: "Compare career moves with working professionals, practise your introduction or ask for a second opinion on your LinkedIn profile.",
    action: "Find your circle", href: "/community/" },
  { name: "Founders", icon: Rocket, image: "pitch", title: "Test an idea out loud.",
    text: "Describe a problem, build a first pitch and take it to Blueprint Syndicate for feedback. When you’re ready, share your deck with InteractUp.",
    action: "Open Startup Launchpad", href: "/founders/" },
  { name: "Colleges", icon: Handshake, image: "gate", title: "Bring your class to Delhi.",
    text: "Combine a market challenge with workshops and time to explore the city. Plan a stay of two to seven days and estimate your group’s budget.",
    action: "Plan an immersion", href: "/immersion/" },
]

function StartingPoints() {
  const [index,setIndex] = useState(0)
  const route = routes[index]
  return <section className="container-iu section-space starting">
    <div className="section-line">
      <h2>Where will you start?</h2>
      <div className="switches" role="group" aria-label="Explore by audience">
        {routes.map(({name,icon:Icon},i) => <button key={name} aria-pressed={i===index} onClick={() => setIndex(i)}><Icon/>{name}</button>)}
      </div>
    </div>
    <div className="spotlight" key={route.href}>
      <img src={"/images/"+route.image+".webp"} loading="lazy" alt=""/>
      <div aria-live="polite"><h3>{route.title}</h3><p>{route.text}</p>
        <Link href={route.href} className="btn primary">{route.action}</Link>
      </div>
    </div>
  </section>
}

export default function Home() {
  const {open} = useSite()
  const [category,setCategory] = useState<Category>("All")
  const [searching,setSearching] = useState(false)
  const [query,setQuery] = useState("")
  const searchField = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (searching) searchField.current?.focus()
  }, [searching])

  function browse(c: Category = "All") {
    setCategory(c)
    setQuery("")
    setSearching(false)
    document.getElementById("explore")?.scrollIntoView()
  }
  const cleanQuery = query.trim().toLowerCase()
  const matches = opportunities.filter(o => (category === "All" || o.category === category) &&
    [o.title, o.category, o.summary, o.detail, o.format].join(" ").toLowerCase().includes(cleanQuery))
  const visible = category === "All" && !cleanQuery ? matches.slice(0, 3) : matches

  return <>
      <section className="hero" aria-labelledby="home-title">
        <div className="container-iu hero-grid">
          <div className="hero-copy">
            <Link href="/hackathon/" className="challenge-label"><CodeXml size={17}/>National Hackathon<span>View challenge</span></Link>
            <h1 id="home-title">Your next move<br/>starts <span>here.<svg aria-hidden viewBox="0 0 241 21" fill="none" preserveAspectRatio="none"><path d="M5 15C60 3 178 0 235 13C202 9 149 10 117 15" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="8"/></svg></span></h1>
            <p>Build confidence, lead projects and meet your people in a free community for students and young professionals.</p>
            <div className="actions hero-actions">
              <button className="btn primary" onClick={() => open({kind:"path"})}><Compass/>Find my path</button>
              <Link className="btn plain" href="/speaking-lab/"><Mic/>Try Speaking Lab</Link>
            </div>
            <div className="social-proof">
              <div className="faces" aria-hidden>{[1,2,6,5,3].map(i => <img key={i} src={"/images/face-"+i+".webp"} alt="" width="38" height="38"/>)}</div>
              <span><strong>6,000+</strong> members</span><i/><span><strong>45+</strong> campuses</span>
            </div>
          </div>
          <Orbit browse={browse}/>
        </div>
      </section>

      <PhotoSpiral/>

      <section id="explore" aria-labelledby="explore-title" className="container-iu explore">
        <div className="explore-head">
          <h2 id="explore-title">Explore opportunities</h2>
          <div className="filters">
            <div role="group" aria-label="Filter opportunities">
              {categories.map(c => <button key={c} onClick={() => setCategory(c)} aria-pressed={c === category}>{c}</button>)}
            </div>
            <button aria-expanded={searching} aria-label={searching ? "Close search" : "Search opportunities"} title="Search" className="icon-button search-toggle" onClick={() => {setSearching(!searching); setQuery("")}}>
              {searching ? <X size={19}/> : <Search size={19}/>}
            </button>
          </div>
        </div>
        {searching && <div className="search-field">
          <Search size={21}/>
          <input type="search" ref={searchField} aria-label="Search opportunities" placeholder="Search by programme, topic or skill" onKeyDown={e => {if(e.key==="Escape"){setQuery("");setSearching(false)}}} value={query} onChange={e => setQuery(e.target.value)}/>
        </div>}
        <OpportunityCards items={visible}/>
        {!matches.length && <div className="no-results"><h3>No matches found</h3><p>Try a different keyword or category.</p><button className="text-link" onClick={() => browse()}>Clear filters</button></div>}
        <div className="flex justify-center mt-8"><Link href="/explore/" className="btn plain">View all opportunities</Link></div>
      </section>
      <Community join={() => open({kind:"join"})}/>
      <StartingPoints/>
      <section id="partners" className="partner-section">
        <div className="container-iu">
          <span className="kicker"><Handshake size={19}/>For partners</span>
          <div className="section-line"><h2>Build with InteractUp</h2><Link className="btn outline-light" href="/partners/">Explore partnerships</Link></div>
          <PartnerCards/>
        </div>
      </section>
      <Bulletin/>
      <Faq/>
  </>
}
