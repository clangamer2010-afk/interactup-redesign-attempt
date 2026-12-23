"use client"

import { useState } from "react"
import { Bookmark, Compass, LayoutGrid, List, Search, SlidersHorizontal, Shuffle } from "lucide-react"
import { categories, initiatives, opportunities, type Category } from "@/lib/opportunities"
import { StudioArt } from "./studio-art"
import { OpportunityCards } from "./opportunity-cards"
import { useSite } from "./site-shell"

export function Directory() {
  const {saved,open} = useSite()
  const [category,setCategory] = useState<Category>("All")
  const [query,setQuery] = useState("")
  const [list,setList] = useState(false)
  const [onlySaved,setOnlySaved] = useState(false)
  const [onlyInitiatives,setOnlyInitiatives] = useState(false)
  const [sort,setSort] = useState("featured")
  const [expanded,setExpanded] = useState(false)
  const active = [category!=="All",onlySaved,onlyInitiatives].filter(Boolean).length
  const words = query.trim().toLowerCase().split(/\s+/)
  const results = (onlyInitiatives ? initiatives : opportunities).filter(item => {
    const haystack = [item.title,item.summary,item.detail,item.category,item.format,...item.steps].join(" ").toLowerCase()
    return (!onlySaved || saved.includes(item.id)) && words.every(word => haystack.includes(word))
  })
  const matches = (c: Category) => results.filter(o => c === "All" || c === o.category)
  const items = matches(category)
  if (sort === "az") items.sort((a,b) => a.title.localeCompare(b.title,"en"))
  function clear() {
    setCategory("All")
    setQuery("")
    setOnlySaved(false)
    setOnlyInitiatives(false)
    setSort("featured")
  }
  return <>
    <section className="directory-top">
      <div className="container-iu discovery">
        <div><h1 className="page-title">Explore <span>opportunities.</span></h1>
          <p className="body-copy">Browse 13 community initiatives, campus chapters, the hackathon and Speaking Lab.</p>
          <div className="actions">
            <button className="btn primary" onClick={() => open({kind:"path"})}><Compass/>Find my path</button>
            <button className="btn plain" disabled={!items.length} onClick={() => open({kind:"program",item:items[Math.floor(Math.random()*items.length)]})}><Shuffle/>Surprise me</button>
          </div>
        </div>
        <StudioArt name="compass"/>
      </div>
    </section>
    <div className="container-iu directory">
      <aside aria-label="Filter opportunities">
        <div className="filter-title">
          <strong><SlidersHorizontal size={18}/>Filters</strong>
          <button aria-expanded={expanded} aria-controls="filters" onClick={()=>setExpanded(!expanded)}><SlidersHorizontal size={18}/>{expanded ? "Hide filters" : "Filters"}{active ? " ("+active+")" : ""}</button>
          <button onClick={clear} className="text-link">Reset</button>
        </div>
        <div id="filters" className={expanded ? "expanded" : ""}>
          <div className="topic-select" role="group" aria-label="Topic">
            {categories.map(c => <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>
              {c === "All" ? "All topics" : c}<span>{matches(c).length}</span>
            </button>)}
          </div>
          <div className="choices-check">
            <label><input type="checkbox" checked={onlyInitiatives} onChange={e => setOnlyInitiatives(e.target.checked)}/>Initiatives only</label>
            <label><input type="checkbox" checked={onlySaved} onChange={e => setOnlySaved(e.target.checked)}/><Bookmark size={15}/>Saved ({saved.length})</label>
          </div>
        </div>
      </aside>
      <section className="results" aria-label="Directory results">
        <div className="result-tools">
          <label className="search-field"><Search size={20}/>
            <input type="search" placeholder="Search by name, topic or skill" aria-label="Search opportunities" value={query} onChange={e => setQuery(e.target.value)}/>
          </label>
          <select aria-label="Sort opportunities" value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="az">A to Z</option></select>
          <div role="group" aria-label="View" className="switches">
            <button aria-label="Grid view" aria-pressed={!list} onClick={() => setList(false)}><LayoutGrid/></button>
            <button aria-label="List view" aria-pressed={list} onClick={() => setList(true)}><List/></button>
          </div>
        </div>
        <div className="result-status"><p className="results-count">{items.length} {items.length === 1 ? "opportunity" : "opportunities"}</p>
          <button aria-pressed={onlySaved} className="shortlist" onClick={()=>setOnlySaved(!onlySaved)}><Bookmark size={16} fill={onlySaved?"currentColor":"none"}/>{onlySaved?"Show all results":"Saved"} ({saved.length})</button>
        </div>
        <OpportunityCards items={items} list={list}/>
        {!items.length && <div className="no-results">
          <h3>{onlySaved && !saved.length ? "Your shortlist is empty" : "No matches found"}</h3>
          <p>{onlySaved && !saved.length ? "Use the bookmark on a card to save it here." : "Try a different topic or a shorter search."}</p>
          <button className="btn plain" onClick={clear}>Show all opportunities</button>
        </div>}
      </section>
    </div>
  </>
}
