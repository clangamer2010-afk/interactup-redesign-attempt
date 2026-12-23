"use client"

import { useState } from "react"
import Link from "next/link"
import { MapPin, Mic, Newspaper, UsersRound } from "lucide-react"
import { official } from "@/lib/opportunities"
import { Contours } from "./studio-art"

const stories = [
  {
    headline:"The first 5,000 members", mark:"5K", label:"Membership milestone", icon:UsersRound,
    copy:"In May, InteractUp celebrated 5,000 members. It also reported more than 400 business case outlines and over 300 students who had overcome stage anxiety.",
    action:"Meet the community", href:"/community/",
  },
  {
    headline:"Connect Circle in Bengaluru", mark:"BLR", label:"City meetup", icon:MapPin,
    copy:"The Bengaluru chapter invited students and working professionals to an in-person mixer to review CVs, exchange referrals and meet people from other fields.",
    action:"Explore the circles", href:"/community/#circles",
  },
  {
    headline:"A room for four speakers", mark:"04", label:"Fluency coaching", icon:Mic,
    copy:"Shweta Shukla announced Monday and Wednesday coaching groups for impromptu speaking. Each group was capped at four so every speaker could get individual feedback.",
    action:"Try a practice round", href:"/speaking-lab/",
  },
]

export function Bulletin() {
  const [active,setActive] = useState(0)
  const story = stories[active]
  return <section className="container-iu section-space bulletin" id="news" aria-labelledby="news-title">
    <div className="section-line">
      <div><span className="kicker"><Newspaper size={18}/>From the archive · May 2026</span>
        <h2 id="news-title">Community news</h2></div>
      <a href={official.announcements} target="_blank" rel="noreferrer" className="text-link">Official announcements</a>
    </div>
    <div className="bulletin-grid">
      <div className="story-choices" role="group" aria-label="Choose an announcement">
        {stories.map(({headline,label,icon:Icon},i) => <button key={label} aria-pressed={active===i} onClick={()=>setActive(i)}>
          <Icon aria-hidden/><span><small>{label}</small>{headline}</span>
        </button>)}
      </div>
      <article className="story-cover" data-issue={active} aria-live="polite" aria-atomic="true">
        <Contours variant={active}/>
        <div key={story.label}>
          <strong aria-hidden>{story.mark}</strong>
          <h3>{story.headline}</h3>
          <p>{story.copy}</p>
          <Link className="text-link" href={story.href}>{story.action}</Link>
        </div>
      </article>
    </div>
  </section>
}
