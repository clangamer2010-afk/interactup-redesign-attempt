"use client"

import { useEffect } from "react"

const surfaces = ".program-grid .program, .mosaic img, .sights img, .founder-paths img, .workshops img, .panorama, .split-features a, .track-photo, .spotlight img, .itinerary img, .delhi"

// Delegate to the page so replacing a filtered grid never leaves listeners on old cards.
export function usePhotoDepth() {
  useEffect(() => {
    const media = matchMedia("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)")
    let active: HTMLElement | null = null
    let frame = 0
    let x = 0
    let y = 0

    function reset() {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      if (!active) return
      for (const prop of ["--cursor-x", "--cursor-y", "--tilt-x", "--tilt-y", "--slide-x", "--slide-y"]) {
        active.style.removeProperty(prop)
      }
      active = null
    }

    function light() {
      frame = 0
      if (!active) return
      const rect = active.getBoundingClientRect()
      const dx = (x - rect.left) / rect.width - .5
      const dy = (y - rect.top) / rect.height - .5
      const style = active.style
      style.setProperty("--cursor-x", (50 + dx * 100).toFixed(1) + "%")
      style.setProperty("--cursor-y", (50 + dy * 100).toFixed(1) + "%")
      style.setProperty("--tilt-x", (-dy * 10).toFixed(2) + "deg")
      style.setProperty("--tilt-y", (dx * 12).toFixed(2) + "deg")
      style.setProperty("--slide-x", (-dx * 4).toFixed(2) + "%")
      style.setProperty("--slide-y", (-dy * 4).toFixed(2) + "%")
    }

    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !(event.target instanceof Element)) return
      const surface = event.target.closest<HTMLElement>(surfaces)
      if (surface !== active) reset()
      if (!surface) return
      active = surface
      x = event.clientX
      y = event.clientY
      if (!frame) frame = requestAnimationFrame(light)
    }
    function listen() {
      reset()
      if (media.matches) document.addEventListener("pointermove", move, { passive: true })
      else document.removeEventListener("pointermove", move)
    }
    listen()
    media.addEventListener("change", listen)
    window.addEventListener("scroll", reset, {passive: true})
    window.addEventListener("blur", reset)
    document.addEventListener("pointerleave", reset)
    return () => {
      reset()
      media.removeEventListener("change", listen)
      document.removeEventListener("pointermove", move)
      document.removeEventListener("pointerleave", reset)
      window.removeEventListener("scroll", reset)
      window.removeEventListener("blur", reset)
    }
  }, [])
}
