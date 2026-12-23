"use client"

import { SaveButton } from "./panels"
import { useSite } from "./site-shell"
import type { Opportunity } from "@/lib/opportunities"

export function OpportunityCards({items, list = false}: {items: Opportunity[], list?: boolean}) {
  const {saved, open, toggle, storageWarning} = useSite()
  return <>
    {storageWarning && <p role="status">Storage is unavailable. Your bookmarks will only last for this visit.</p>}
    <p className="sr-only" role="status">{items.length} opportunities shown</p>
    <div className={list ? "program-list" : "program-grid"}>
      {items.map(item => (
        <article key={item.id} className={"program "+item.id}>
          <button className="program-body" onClick={() => open({kind:"program",item})}>
            <img loading="lazy" alt="" src={"/images/"+item.id+".webp"}/>
            <span className={"category "+item.category.toLowerCase()}><item.icon size={16}/>{item.category}</span>
            <span className="program-label"><strong>{item.title}</strong><span>{item.summary}</span></span>
          </button>
          <SaveButton item={item} saved={saved.includes(item.id)} toggle={toggle}/>
        </article>
      ))}
    </div>
  </>
}
