"use client"

import { useEffect, useRef } from "react"

// Sample the site's own wordmark once and bend rows of pixels around a passing pointer.
export function PixelSignature() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const context = ctx
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    const matrix = document.createElement("canvas")
    matrix.width = 280
    matrix.height = 65
    const mask = matrix.getContext("2d")
    if (!mask) return
    const pixels: [number,number][] = []
    let active = true
    let frame = 0
    let pulse = 0
    let x = 140, y = 25
    const blue = context.createLinearGradient(0,0,canvas.width,0)
    blue.addColorStop(0,"#0f2baf")
    blue.addColorStop(.63,"#2652ff")
    blue.addColorStop(1,"#533bf5")
    function paint() {
      frame = 0
      context.clearRect(0,0,canvas.width,canvas.height)
      const amp = media.matches ? 0 : pulse
      for (const [col,row] of pixels) {
        const d = Math.hypot(col-x,row-y)
        const k = Math.max(0,1-d/42)**2 * amp
        const size = 5.1 - k*2
        context.fillStyle = col>264 ? "#a4d515" : k>.13 ? "#5379ff" : blue
        context.fillRect(6*col+7*k*(col-x)/(d+.1),6*row+30*k*Math.sin(d*.22-amp*4),size,size)
      }
      pulse *= .93
      if (amp>.017) frame=requestAnimationFrame(paint)
    }
    function render() {
      if (!frame && active) frame=requestAnimationFrame(paint)
    }
    function target(e: PointerEvent) {
      if (media.matches) return
      const r = canvas.getBoundingClientRect()
      x=(e.clientX-r.left)/r.width*280
      y=(e.clientY-r.top)/r.height*65
      pulse=1
      render()
    }
    document.fonts.ready.then(()=>{
      if (!active) return
      mask.font="800 58px Jakarta, sans-serif"
      mask.letterSpacing="-2.9px"
      mask.fillText("interactup.",2,47,276)
      const data=mask.getImageData(0,0,280,65).data
      for(let j=0;j<65;j++) for(let i=0;i<280;i++) {
        if (data[(i+j*280)*4+3]>96) pixels.push([i,j])
      }
      render()
    })
    canvas.addEventListener("pointermove",target,{passive:true})
    return ()=>{
      active=false
      canvas.removeEventListener("pointermove",target)
      cancelAnimationFrame(frame)
    }
  },[])
  return <div className="signature">
    <canvas ref={ref} width="1680" height="390" aria-hidden/>
    <a href="#main">Back to top</a>
  </div>
}
