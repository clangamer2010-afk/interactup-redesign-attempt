"use client"

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import Link from "next/link"
import { Expand, Mouse, Orbit, X } from "lucide-react"

const stories = [
  { image: "projects", title: "Live", accent: "projects", alt: "Students working together around a table",
    detail: "Visit a shop, ask customers what caught their eye and share what you learn with a brand.",
    action: "Explore project tracks", href: "/projects/" },
  { image: "theatre", title: "Speaking", accent: "Lab", alt: "A speaker on stage with a microphone",
    detail: "Pick a prompt, give yourself a minute and listen back to your first take.",
    action: "Try a practice round", href: "/speaking-lab/" },
  { image: "music", title: "Community", accent: "circles", alt: "People gathering for live music in a courtyard",
    detail: "Join a conversation about your next career move, a side project or life on campus.",
    action: "Find a circle", href: "/community/#circles" },
  { image: "gate", title: "Delhi", accent: "immersion", alt: "India Gate in the morning light",
    detail: "Take your class into the markets of Delhi. Turn a day of fieldwork into a pitch for the stage.",
    action: "See the itinerary", href: "/immersion/#itinerary" },
  { image: "pitch", title: "Startup", accent: "Launchpad", alt: "A founder presenting an idea to a small audience",
    detail: "Start with a problem you know well. Write a short pitch and get ready to share it with other founders.",
    action: "Draft a pitch", href: "/founders/#pitch" },
  { image: "nutrients", title: "National", accent: "Hackathon", alt: "Two teammates at a computer",
    detail: "Reimagine InteractUp, build a working website and show the judges how people will use it.",
    action: "View the challenge", href: "/hackathon/" },
  { image: "friends", title: "Campus", accent: "chapters", alt: "A group of students taking a selfie outside",
    detail: "Bring speaking sessions, project teams and a new circle of friends to your college.",
    action: "Explore partnerships", href: "/partners/" },
]

// Continue the helix around the back at either end of the seven selectable photographs.
const lead = ["stock", "market", "studio", "lotus", "hackathon", "chapter"]
const photos = [...lead, ...stories.map(s => s.image), "cohort", "fort", "international", "assets", "speaking", "strategy"]
const last = stories.length - 1
const clamp = (x: number) => Math.min(1, Math.max(0, x))

// World units are hundredths of the lens width. Project each plane separately
// so neighbouring photos never slice through one another as they change depth.
function pose(offset: number) {
  const angle = offset * .98
  const side = Math.sin(angle)
  const depth = Math.cos(angle)
  const distance = Math.abs(offset)
  const focus = Math.exp(-offset * offset * .93)
  const x = 35 * side
  const y = 11.3 * offset
  const z = 25 * depth + focus * 3
  const roll = 6 * Math.sin(angle * 1.8) + side * 4 - 3
  const scale = .79 + .32 * focus
  return {
    transform: `translate(-50%, -50%) perspective(122cqw) translate3d(${x.toFixed(3)}cqw, ${y.toFixed(3)}cqw, ${z.toFixed(3)}cqw) rotateY(${(side * 43).toFixed(2)}deg) rotateX(${(-side * 12).toFixed(2)}deg) rotateZ(${roll.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
    zIndex: 1200 + Math.round(z * 24 - distance * 14),
    opacity: clamp((6.2 - distance) / 1.7).toFixed(3),
    "--dim": (.08 + .23 * (1 - depth) - .08 * focus).toFixed(3),
    "--pan": (-4 * side).toFixed(2) + "%",
    "--shine": (50 - side * 80).toFixed(1) + "%",
  }
}

// Project two light trails just outside the moving image planes.
function trail(radius: number) {
  return Array.from({length: 241}, (_, i) => {
    const t = (i - 120) / 18
    const a = t * .98
    const perspective = 122 / (122 - 25 * Math.cos(a))
    const x = 500 + radius * Math.sin(a) * perspective
    const y = 500 + 113 * t * perspective
    return (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1)
  }).join("")
}
const ribbons = [trail(457), trail(483)]

function trackBounds(section: HTMLElement) {
  const pinned = section.firstElementChild as HTMLElement
  const top = parseFloat(getComputedStyle(pinned).top) || 0
  return {top, travel: section.offsetHeight - pinned.offsetHeight}
}

function PhotoViewer({start, close}: {start: number, close: () => void}) {
  const modal = useRef<HTMLDialogElement>(null)
  const [photo, setPhoto] = useState(start)
  const story = stories[photo]
  useEffect(() => { modal.current?.showModal() }, [])

  function step(delta: number) {
    setPhoto(i => (i + delta + stories.length) % stories.length)
  }

  function tilt(e: PointerEvent<HTMLDivElement>) {
    const surface = e.currentTarget
    const rect = surface.getBoundingClientRect()
    const x = clamp((e.clientX - rect.left) / rect.width) - .5
    const y = clamp((e.clientY - rect.top) / rect.height) - .5
    surface.style.setProperty("--dx", String(x))
    surface.style.setProperty("--dy", String(y))
  }

  function release(e: PointerEvent<HTMLDivElement>) {
    e.currentTarget.style.removeProperty("--dx")
    e.currentTarget.style.removeProperty("--dy")
  }

  return <dialog ref={modal} className="photo-viewer" aria-labelledby="photo-title" onClose={close}
    onClick={e => { if (e.target === e.currentTarget) modal.current?.close() }}
    onKeyDown={e => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault()
        step(e.key === "ArrowLeft" ? -1 : 1)
      }
    }}>
    <div className="viewer-head">
      <h2 id="photo-title" aria-live="polite">{story.title} {story.accent}</h2>
      <button className="icon-button" onClick={() => modal.current?.close()} aria-label="Close photograph"><X/></button>
    </div>
    <div className="viewer-surface" onPointerMove={tilt} onPointerLeave={release}
      onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); tilt(e) }}
      onPointerUp={release} onPointerCancel={release}>
      <div className="viewer-print" key={photo}>
        <img src={"/images/"+story.image+".webp"} draggable="false" alt={story.alt}/>
      </div>
    </div>
    <div className="viewer-nav">
      <button className="btn outline-light" onClick={() => step(-1)}>Previous</button>
      <span>{photo + 1} / {stories.length}</span>
      <button className="btn outline-light" onClick={() => step(1)}>Next</button>
    </div>
    <p>Drag the photo to tilt it.</p>
  </dialog>
}

export function PhotoSpiral() {
  const section = useRef<HTMLElement>(null)
  const reel = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState(0)
  const current = useRef(0)
  const entry = stories[selected]
  const [expanded, setExpanded] = useState<number | null>(null)

  useEffect(() => {
    const host = section.current!
    const track = reel.current!
    const planes = Array.from(track.querySelectorAll<HTMLElement>(".spiral-photo"))
    let bounds = trackBounds(host)
    let visible = false
    let frame = 0
    let previousTime = 0
    let progress = current.current

    let lastPosition = NaN
    function render(position: number) {
      if (position === lastPosition) return
      lastPosition = position
      const index = Math.round(position)
      if (index !== current.current) {
        current.current = index
        setSelected(index)
      }
      planes.forEach((plane, i) => {
        const offset = i - lead.length - position
        if (Math.abs(offset) > 6.2) {
          if (plane.style.visibility !== "hidden") plane.style.visibility = "hidden"
          return
        }
        const { transform, opacity, zIndex, ...light } = pose(offset)
        const style = plane.style
        style.visibility = "visible"
        style.transform = transform
        style.opacity = opacity
        style.zIndex = String(zIndex)
        style.setProperty("--dim", light["--dim"])
        style.setProperty("--pan", light["--pan"])
        style.setProperty("--shine", light["--shine"])
      })
    }

    function tick(time: number) {
      frame = 0
      if (!visible || !bounds.travel) return
      const target = last * clamp((bounds.top - host.getBoundingClientRect().top) / bounds.travel)
      const dt = previousTime ? Math.min(70, time - previousTime) : 16
      progress += (target - progress) * (1 - Math.exp(-dt / 50))
      if (Math.abs(target - progress) < .001) progress = target
      // Linger at the centre of each shot without snapping or capturing scroll.
      render(progress - .78 * Math.sin(2 * Math.PI * progress) / (2 * Math.PI))
      previousTime = time
      if (progress !== target) frame = requestAnimationFrame(tick)
    }
    function scroll() {
      if (visible && bounds.travel && !frame) frame = requestAnimationFrame(tick)
    }
    function measure() {
      bounds = trackBounds(host)
      if (!bounds.travel) render(current.current)
      else scroll()
    }
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && bounds.travel) {
        progress = last * clamp((bounds.top - host.getBoundingClientRect().top) / bounds.travel)
        scroll()
      }
    }, {rootMargin: "180px"})
    const resize = new ResizeObserver(measure)
    intersection.observe(host)
    resize.observe(host)
    resize.observe(host.firstElementChild!)
    window.addEventListener("scroll", scroll, {passive: true})
    return () => {
      cancelAnimationFrame(frame)
      intersection.disconnect()
      resize.disconnect()
      window.removeEventListener("scroll", scroll)
    }
  }, [])

  function select(i: number) {
    const host = section.current!
    const {top, travel} = trackBounds(host)
    if (!travel) {
      current.current = i
      setSelected(i)
      return
    }
    const start = window.scrollY + host.getBoundingClientRect().top - top
    window.scrollTo({ top: start + travel * i / last, behavior: "smooth" })
  }

  function navigate(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const keys: Record<string, number> = { ArrowLeft: (i + last) % stories.length,
      ArrowRight: (i + 1) % stories.length, Home: 0, End: last }
    if (!(e.key in keys)) return
    e.preventDefault()
    const target = keys[e.key]
    const next = e.currentTarget.parentElement?.children[target] as HTMLButtonElement
    next.focus({preventScroll: true})
    select(target)
  }

  return <section id="gallery" aria-label="Inside InteractUp photo spiral" className="spiral" ref={section}>
    <div className="spiral-pin">
      <div className="container-iu spiral-grid">
        <div className="spiral-heading"><Orbit size={21} aria-hidden/>Inside InteractUp</div>
        <div className="spiral-stage">
          <div className="spiral-lens" ref={reel}>
            <svg aria-hidden="true" className="spiral-light" viewBox="0 0 1000 1000" fill="none">
              {ribbons.map((path,i) => <g key={i}>
                <path d={path} strokeWidth={i ? 1 : 2} stroke={i ? "#a6bcff55" : "#567effaa"}/>
                <path d={path} pathLength="1000" strokeDasharray="32 220" strokeWidth={i ? 2 : 4} stroke="#b2e9ff"/>
              </g>)}
            </svg>
            {photos.map((photo, i) => {
              const index = i - lead.length
              const story = stories[index]
              const style = {...pose(index), visibility: Math.abs(index) > 6.2 ? "hidden" as const : "visible" as const}
              const picture = <img src={"/images/"+photo+".webp"} alt="" loading="lazy" draggable="false"/>
              return story
                ? <button key={photo} type="button" className="spiral-photo" style={style}
                    tabIndex={index === selected ? 0 : -1}
                    aria-label={(index === selected ? "Enlarge " : "Select ") + story.title + " " + story.accent + " photograph"}
                    onClick={() => index === selected ? setExpanded(index) : select(index)}>
                    {picture}
                    {index === selected && <span className="expand-photo"><Expand size={17}/></span>}
                  </button>
                : <div key={photo} className="spiral-photo" style={style}>{picture}</div>
            })}
          </div>
          <button className="spiral-still" onClick={() => setExpanded(selected)} aria-label={"Enlarge " + entry.title + " " + entry.accent + " photograph"}>
            <img src={"/images/"+entry.image+".webp"} alt={entry.alt} loading="lazy"/>
            <span className="expand-photo"><Expand size={18}/></span>
          </button>
        </div>
        <div className="spiral-story">
          <div className="spiral-text" key={entry.image}>
            <h2>{entry.title} <span>{entry.accent}.</span></h2>
            <p>{entry.detail}</p>
          </div>
          <Link className="btn outline-light" href={entry.href}>{entry.action}</Link>
        </div>
        <div className="spiral-controls">
          <div className="spiral-thumbs" role="group" aria-label="Select a photograph">
            {stories.map((story, i) => <button key={story.image} aria-pressed={selected === i}
              aria-label={story.title + " " + story.accent} title={story.title + " " + story.accent}
              onClick={() => select(i)} onKeyDown={e => navigate(e, i)}>
              <img src={"/images/"+story.image+".webp"} loading="lazy" alt=""/>
            </button>)}
          </div>
          <div className="spiral-hint">
            <span><Mouse size={16} aria-hidden/>Scroll to rotate</span>
            <a href="#explore">Skip gallery</a>
          </div>
        </div>
      </div>
    </div>
    {expanded !== null && <PhotoViewer start={expanded} close={() => setExpanded(null)}/>}
  </section>
}
