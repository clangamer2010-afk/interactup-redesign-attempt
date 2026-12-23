export function StudioArt({name}: {name: "compass" | "rocket" | "cap" | "chat" | "mic" | "folder" | "links" | "case"}) {
  return <div aria-hidden className={"studio-art art-"+name}><i/></div>
}

// A printed line pattern. A single SVG scales from a card edge to a full-width stage.
export function Contours({variant=0}: {variant?: number}) {
  return <svg className="contours" viewBox="0 0 760 380" fill="none" preserveAspectRatio="none" aria-hidden>
    {Array.from({length:30},(_,i)=>{
      const t = i/29
      const dy = 80*Math.sin(variant*2)
      return <path key={i} d={`M-20 ${180+t*210} C 220 ${-170+t*230+dy}, 346 ${550-t*150}, 530 ${150+t*130} S 795 ${120-120*t+dy}, 830 ${180-t*140}`}
        stroke="currentColor" vectorEffect="non-scaling-stroke" strokeWidth={i%7 === 0 ? 1.5 : .85}
        />
    })}
  </svg>
}
