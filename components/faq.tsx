import { StudioArt } from "./studio-art"
import { Plus } from "lucide-react"
import { official } from "@/lib/opportunities"

const questions = [
  ["Can I join if I’m new to public speaking?", "Yes. Start with a private 30-second prompt in the Speaking Lab. When you feel ready, try an impromptu round or a weekend fluency circle with other members."],
  ["Who can take part?", "Students from any discipline, professionals and aspiring founders can join. InteractUp International brings together delegates from different countries for monthly conversations."],
  ["What’s free?", "Community membership and the speaking practice tools are free. Travel programmes such as the New Delhi immersion have a separate cost. Some groups, including Mind Nutrients, require an invitation."],
  ["How do I find the next event?", "Use Join for free to reach InteractUp’s official WhatsApp community, or check its LinkedIn page for announcements. The organiser confirms dates, places and eligibility."],
  ["Can my college host a programme?", "Yes. The partnerships page lets you plan a campus chapter, discuss a project or prepare an enquiry for a Delhi immersion. You can review your message before sending it."],
]

export function Accordion({items}: {items:string[][]}) {
  return <div className="faq">{items.map(([q,a]) => <details key={q}><summary>{q}<Plus size={21}/></summary><p>{a}</p></details>)}</div>
}

export function Faq() {
  return <section className="container-iu section-space two-column answers">
    <div><h2>Common questions</h2><p className="body-copy">Explore the full guide on <a href={official.site} target="_blank" rel="noreferrer" className="text-link">InteractUp.in</a>.</p><StudioArt name="chat"/></div>
    <Accordion items={questions}/>
  </section>
}
