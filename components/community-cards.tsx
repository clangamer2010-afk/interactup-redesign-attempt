"use client"

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react"
import { Download, Hand, Shuffle } from "lucide-react"
import { opportunities } from "@/lib/opportunities"
import { useSite } from "./site-shell"

// A set of original InteractUp prints. Each colourway leads to a different programme.
const prints = [
  ["Maker", "projects", "#ddfc50", "#0b2051", "#2a4bff", "#fb6940"],
  ["Performer", "theatre", "#ffd5e8", "#340956", "#ff377b", "#8d49ff"],
  ["Explorer", "international", "#99e8fc", "#071a60", "#085bea", "#fffdbb"],
  ["Thinker", "nutrients", "#ffc45c", "#3c1956", "#ff5342", "#ffffcb"],
  ["Speaker", "speaking", "#143bfe", "#ecf8ff", "#a9fffb", "#ddff46"],
  ["Founder", "startup", "#e1ceff", "#1c0871", "#6343ff", "#fc658e"],
  ["Connector", "circle", "#a5ffcf", "#012e4a", "#0fb777", "#ff663e"],
  ["Leader", "chapter", "#ff684d", "#181136", "#fff4eb", "#faccff"],
  ["Creator", "branding", "#fff1aa", "#311747", "#ff476a", "#6962ff"],
]
const wrap = (i: number) => (i % prints.length + prints.length) % prints.length

// Paint at export resolution so downloading never needs a server or a screen capture.
function drawPrint(canvas: HTMLCanvasElement, index: number, edition: number) {
  const ctx = canvas.getContext("2d")
  if (!ctx) return
  const [name,,paper,ink,accent,flash] = prints[index]
  ctx.fillStyle = paper
  ctx.fillRect(0,0,800,1100)
  ctx.lineWidth = 13
  ctx.lineJoin = "round"
  ctx.lineCap = "round"
  ctx.strokeStyle = ink
  ctx.fillStyle = ink
  for (const y of [73,98]) {
    ctx.beginPath()
    ctx.moveTo(56,y+23)
    ctx.lineTo(80,y)
    ctx.lineTo(104,y+23)
    ctx.stroke()
  }
  ctx.font = "800 48px Jakarta, sans-serif"
  ctx.fillText("interactup.",126,113)
  ;[ink,accent,flash].forEach((color,i) => {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(632+i*44,93,19,0,Math.PI*2)
    ctx.fill()
  })
  const seed = (index * 37 + edition * 19 + 13)
  const folds = [6, 8, 10, 12][seed % 4]
  const size = 12
  // Polar bands intersect stepped petals and a diamond lattice.
  for (let row=-29;row<=29;row++) {
    for (let col=-29;col<=29;col++) {
      const r = Math.hypot(col,row)
      const a = Math.atan2(row,col)
      const wave = Math.cos(a * folds)
      const petals = Math.abs(Math.cos(folds * a / 2))
      const lobe = (1 + Math.sin(r * .4 + seed)) * (2.7 + seed % 5)
      const band = r + wave * lobe + 1.5 * Math.cos(2 * folds * a)
      const lattice = (Math.abs(row) + Math.abs(col) + seed) % 9
      const stripe = Math.floor(band * .86 + seed) % 7
      let color = [ink, ink, accent, paper, flash, accent, ink][stripe]
      if (r > 26 + 3 * wave) color = lattice === 1 && r < 29 ? ink : paper
      else if (r > 22 && petals < .45) color = paper
      else if (petals > .94 && r > 7) color = r % 6 < 2 ? flash : ink
      else if (lattice === 0 && r > 10) color = paper
      if (r < 5.7 + 1.9 * wave) color = r < 2.6 ? flash : ink
      if (Math.min(Math.abs(col),Math.abs(row)) > 23 && lattice < 4) color = accent
      ctx.fillStyle = color
      ctx.fillRect(394 + size*col,522 + size*row,size,size)
    }
  }
  ctx.fillStyle = ink
  ctx.fillRect(52,915,696,4)
  ctx.font = "800 91px Jakarta, sans-serif"
  ctx.fillText(name,48,1036)
  ctx.font = "600 66px Inter, sans-serif"
  ctx.fillText("✳",686,1034)
}

function Print({index, edition}: {index: number, edition: number}) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    drawPrint(canvas,index,edition)
    let mounted = true
    document.fonts.ready.then(() => { if (mounted) drawPrint(canvas,index,edition) })
    return () => {mounted = false}
  },[index,edition])
  return <canvas key={edition} aria-hidden ref={ref} width="800" height="1100"/>
}

export function CommunityCards() {
  const {open} = useSite()
  const [active,setActive] = useState(4)
  const [editions,setEditions] = useState(() => prints.map(()=>0))
  const [drag,setDrag] = useState(0)
  const board = useRef<HTMLDivElement>(null)
  const pointer = useRef<{x:number, distance:number, scale:number} | null>(null)
  const moved = useRef(false)
  const group = opportunities.find(o => o.id === prints[active][1])!

  function remix() {
    setEditions(list => list.map((e,i) => i === active ? e+1 : e))
  }

  const filename = "interactup-" + prints[active][0].toLowerCase() + "-" + (editions[active]+1) + ".png"
  const [download,setDownload] = useState<{name:string,href:string}>()
  useEffect(() => {
    const canvas = board.current?.querySelector<HTMLCanvasElement>('[aria-pressed="true"] canvas')
    if (!canvas) return
    let alive = true
    let url = ""
    document.fonts.ready.then(() => {
      if (!alive) return
      canvas.toBlob(blob => {
        if (!alive) return
        url = blob ? URL.createObjectURL(blob) : canvas.toDataURL("image/png")
        setDownload({name:filename,href:url})
      }, "image/png")
    })
    return () => {
      alive = false
      if (url.startsWith("blob:")) URL.revokeObjectURL(url)
    }
  },[filename])

  function move(e: PointerEvent<HTMLDivElement>) {
    const start = pointer.current
    if (!start) return
    start.distance = (e.clientX - start.x) / start.scale
    if (Math.abs(e.clientX - start.x)>6) moved.current = true
    if (moved.current) setDrag(start.distance)
  }

  function finish() {
    const d = pointer.current?.distance ?? 0
    if (moved.current) setActive(wrap(active - Math.sign(d)*Math.round(Math.abs(d)+.16)))
    setDrag(0)
    pointer.current = null
  }

  return <div className="print-studio">
    <div className="print-fan" role="group" aria-label="Community card designs" ref={board}
      data-dragging={drag !== 0}
      onPointerDown={e => {
        if (e.button !== 0 || !e.isPrimary) return
        moved.current = false
        pointer.current = {x:e.clientX,distance:0,scale:e.currentTarget.clientWidth*.18}
        const surface = (e.target as HTMLElement).closest("button") || e.currentTarget
        surface.setPointerCapture(e.pointerId)
      }} onPointerMove={move} onPointerUp={finish}
      onPointerCancel={()=>{setDrag(0);pointer.current=null}}
      onKeyDown={e=>{
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return
        e.preventDefault()
        const next = wrap(active+(e.key==="ArrowLeft" ? -1 : 1))
        setActive(next)
        board.current?.querySelectorAll("button")[next].focus({preventScroll:true})
      }}>
      {prints.map(([name,,paper],i) => {
        const slot = wrap(i-active+drag+4.5)-4.5
        const abs = Math.abs(slot)
        const style: CSSProperties = {
          background:paper, zIndex:Math.round(100-abs*20),
          opacity:Math.min(1,Math.max(0,(2.52-abs)*2)),
          transform:`translate(-50%,-50%) translate(${slot*56}%,${abs*abs*5.5}%) rotate(${slot*12}deg) scale(${1-Math.min(.24,abs*.085)})`,
          pointerEvents:abs>2.45?"none":"auto",
        }
        return <button key={name} style={style} aria-pressed={i===active} tabIndex={i===active ? 0:-1}
          aria-label={i===active ? "Remix "+name+" design" : "Show "+name+" design"}
          onClick={e=>{
            if (moved.current && e.detail) return
            if (i===active) remix()
            else setActive(i)
          }}>
          <Print index={i} edition={editions[i]}/>
        </button>
      })}
    </div>
    <div className="print-tools">
      <div className="print-tip"><Hand size={16}/>Drag to spin. Tap the centre to remix.</div>
      <div className="print-buttons">
        <button type="button" className="icon-button" aria-label="Random card" title="Random card" onClick={()=>setActive(wrap(active+1+Math.floor(Math.random()*8)))}><Shuffle size={19}/></button>
        <a className="btn plain" download={filename} href={download?.name===filename ? download.href : undefined}
          aria-disabled={download?.name!==filename}><Download size={18}/>Save card</a>
        <button className="btn primary" onClick={()=>open({kind:"program",item:group})} aria-live="polite">{group.title}</button>
      </div>
    </div>
  </div>
}
