"use client"

import { useEffect, useRef } from "react"

type Dot = [number,number,number]

// A rotating point sphere with orbital paths and an extruded code mark.
const dots: Dot[] = []
for (let i=1;i<40;i++) {
  const latitude = Math.PI * i / 40
  const radius = Math.sin(latitude) * 141
  const total = Math.round(radius * .54)
  for (let j=0;j<total;j++) {
    const angle = 2*Math.PI*j/total
    dots.push([Math.sin(angle)*radius,Math.cos(latitude)*141,Math.cos(angle)*radius])
  }
}

export function CodePlanet() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const target = canvas.current!
    const ctx = target.getContext("2d")
    if (!ctx) return
    const c = ctx
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    let raf = 0
    let seen = false
    let x = 0, y = 0, tx = 0, ty = 0
    const mist = c.createRadialGradient(0,0,5,0,0,214)
    mist.addColorStop(0,"#4465ffbd")
    mist.addColorStop(.58,"#1e45ffc2")
    mist.addColorStop(.71,"#2f61ff40")
    mist.addColorStop(1,"transparent")
    function paint(time: number) {
      raf = 0
      if (!seen || document.hidden) return
      const t = media.matches ? 0 : time/1000
      x += ((media.matches ? 0 : tx)-x)*.08
      y += ((media.matches ? 0 : ty)-y)*.08
      c.clearRect(0,0,target.width,target.height)
      c.save()
      c.translate(560,430)
      c.scale(2,2)
      c.fillStyle = mist
      c.fillRect(-240,-230,480,460)
      const theta = t*.2+x*.46
      const cs = Math.cos(theta), sn = Math.sin(theta)
      const angle = .29 + y*.26
      const ca = Math.cos(angle), sa = Math.sin(angle)
      c.rotate(-.19)
      c.fillStyle = "#b1e4ff"
      for (const [a,b,d] of dots) {
        const px = a*cs + d*sn
        const pz = d*cs - a*sn
        const py = b*ca - pz*sa
        const z = b*sa + pz*ca
        const gain = 650/(650-z)
        const size = Math.max(.8,2.3+z/97)
        c.globalAlpha = z < 0 ? .09 : .39+.42*(1-z/141)
        c.fillRect(px*gain,py*gain,size,size)
      }
      c.globalAlpha = 1
      for(let i=0;i<3;i++) {
        c.save()
        c.rotate([-.31,.72,-.43][i]+y*.26)
        const rx = i===2?220:239, ry=55+i*11
        c.lineWidth = i===0?1.4:.9
        c.strokeStyle = ["#87ceffac","#96adff94","#77eeff69"][i]
        c.beginPath()
        c.ellipse(0,0,rx,ry,0,0,Math.PI*2)
        c.stroke()
        const a = t*(.58+.16*i)+i*2.7+.2+x*.22
        c.shadowColor = c.fillStyle = ["#d1ff44","#ffffff","#65e9ff"][i]
        c.shadowBlur=22
        c.beginPath()
        c.arc(rx*Math.cos(a),ry*Math.sin(a),[6,3,4][i],0,Math.PI*2)
        c.fill()
        c.restore()
      }
      c.rotate(.10)
      c.translate(x*18,y*13+7*Math.sin(t*1.35))
      c.transform(1,y*.07,x*.09,1,0,0)
      c.lineWidth = 18
      c.lineJoin = c.lineCap = "round"
      const code = new Path2D("M -53 -40 L -103 0 L -53 40 M 53 -40 L 103 0 L 53 40")
      const slash = new Path2D("M 20 -61 L -20 61")
      for (let k=9;k>=0;k--) {
        c.save()
        c.translate(k*.72,k*1.3)
        c.strokeStyle = k ? "#1326a3" : "#fff"
        c.stroke(code)
        c.strokeStyle = k ? "#427c48" : "#d4ff43"
        c.stroke(slash)
        c.restore()
      }
      c.restore()
      if (!media.matches) raf = requestAnimationFrame(paint)
    }
    function update() {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(paint)
    }
    const intersection = new IntersectionObserver(([entry])=>{ seen=entry.isIntersecting;update() })
    const point = (e: PointerEvent) => {
      const rect = target.getBoundingClientRect()
      tx = (e.clientX-rect.left)/rect.width*2-1
      ty = (e.clientY-rect.top)/rect.height*2-1
    }
    const reset = () => {tx=ty=0}
    intersection.observe(target)
    target.addEventListener("pointermove",point)
    target.addEventListener("pointerleave",reset)
    document.addEventListener("visibilitychange",update)
    media.addEventListener("change",update)
    return () => {
      cancelAnimationFrame(raf)
      intersection.disconnect()
      target.removeEventListener("pointermove",point)
      target.removeEventListener("pointerleave",reset)
      document.removeEventListener("visibilitychange",update)
      media.removeEventListener("change",update)
    }
  },[])
  return <canvas ref={canvas} className="code-planet" aria-hidden width="1120" height="860"/>
}
