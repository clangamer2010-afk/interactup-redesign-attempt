"use client"

import { useEffect, useRef, useState } from "react"
import { AudioLines, MessagesSquare, Mic, Newspaper, RefreshCw, RotateCcw, Rocket, Square, Timer, Theater, Zap } from "lucide-react"
import { StudioArt } from "./studio-art"
import { LabReadout } from "./breeze-effects"
import { official } from "@/lib/opportunities"
import { useSite } from "./site-shell"

const modes = [
  {name:"Quick round", icon:Zap, duration:30, tip:"Give one example and end with your main point.",
    topics: ["What would you change about your first day at college?", "Pitch a club that your campus needs.", "What would you build in a weekend with a team?", "Describe a skill you learnt outside the classroom."]},
  {name:"Just a Minute", icon:Timer, duration:60, tip:"Try to speak for one minute without repeating an idea.",
    topics: ["Take us on a walk through your favourite place.", "What can a sport teach you about teamwork?", "Explain a recent project to someone outside your field.", "How would you improve a long commute?"]},
  {name:"Turncoat", icon:MessagesSquare, duration:60, tip:"Argue for the motion, then switch sides at 30 seconds.",
    topics: ["All students should take a gap year.", "A four-day working week is better for everyone.", "Group projects should be graded individually.", "Every lecture should be recorded."]},
  {name:"Storytelling", icon:Theater, duration:60, tip:"Set the scene, describe the turning point and reveal what changed.",
    topics: ["Tell a story about a wrong turn that went right.", "Describe a time you had to change your mind.", "Tell us about someone who taught you indirectly.", "When did a small choice have a big impact?"]},
  {name:"Mock press", icon:Newspaper, duration:30, tip:"Answer the question directly, then give evidence.",
    topics: ["Your event moved online at the last minute. How will you include everyone?", "Your prototype failed on stage. What went wrong?", "Why should the college support your first event?", "What makes your project useful to a first-year student?"]},
  {name:"Pitch", icon:Rocket, duration:60, tip:"Name the problem, your solution and what you need next.",
    topics: ["Pitch your idea to a potential teammate.", "How would your idea help its first ten users?", "Explain your solution to a college looking for a pilot project."]},
]
const statsKey = "interactup-lab-v1"
type Stage = "ready" | "permission" | "speaking" | "finished"

export function SpeakingLab() {
  const {open} = useSite()
  const [choice,setChoice] = useState(0)
  const mode = modes[choice]
  const {duration: total, topics: prompts} = mode
  const [index, setIndex] = useState(0)
  const [stage, setStage] = useState<Stage>("ready")
  const [remaining, setRemaining] = useState(total)
  const [notice, setNotice] = useState("")
  const [url, setUrl] = useState("")
  const [recording, setRecording] = useState(false)
  const [review, setReview] = useState<string[]>([])
  const [stats,setStats] = useState({rounds:0,seconds:0})
  const [localOnly,setLocalOnly] = useState(false)
  const ended = useRef(false)
  const recorder = useRef<MediaRecorder | null>(null)
  const deadline = useRef(0)

  function stopAudio() {
    const audio = recorder.current
    if (audio && audio.state !== "inactive") audio.stop()
    audio?.stream.getTracks().forEach(t => t.stop())
    recorder.current = null
  }

  function finish() {
    if (!deadline.current) return
    const left = Math.max(0, Math.ceil((deadline.current - performance.now()) / 1000))
    deadline.current = 0
    stopAudio()
    setRemaining(left)
    setStage("finished")
    if (total <= left) return
    const next = {rounds: stats.rounds + 1, seconds: stats.seconds + total - left}
    setStats(next)
    try { localStorage.setItem(statsKey, JSON.stringify(next)) }
    catch { setLocalOnly(true) }
  }

  useEffect(() => {
    ended.current = false
    try {
      const stored = JSON.parse(localStorage.getItem(statsKey) ?? "null")
      if (Number.isInteger(stored?.rounds) && Number.isInteger(stored?.seconds)) setStats(stored)
    } catch { setLocalOnly(true) }
    setIndex(Math.floor(Math.random() * prompts.length))
    return () => {
      ended.current = true
      stopAudio()
    }
  }, [])

  useEffect(() => () => { if (url) URL.revokeObjectURL(url) }, [url])

  useEffect(() => {
    if (stage !== "speaking") return
    const tick = () => {
      const left = Math.max(0, Math.ceil((deadline.current - performance.now()) / 1000))
      setRemaining(left)
      if (!left) finish()
    }
    const interval = window.setInterval(tick, 100)
    const timeout = window.setTimeout(tick, total * 1000)
    return () => { clearInterval(interval); clearTimeout(timeout) }
  }, [stage, total, stats])

  async function start(withAudio: boolean) {
    setNotice("")
    if (withAudio) {
      let stream: MediaStream | undefined
      setStage("permission")
      try {
        if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") throw new Error()
        stream = await navigator.mediaDevices.getUserMedia({audio: true})
        if (ended.current) {
          stream.getTracks().forEach(t => t.stop())
          return
        }
        const rec = new MediaRecorder(stream)
        const parts: Blob[] = []
        rec.ondataavailable = e => { if (e.data.size) parts.push(e.data) }
        rec.onstop = () => {
          if (ended.current) return
          if (parts.length) setUrl(URL.createObjectURL(new Blob(parts, {type: rec.mimeType})))
          else setNotice("No audio was captured. Try a longer take or use the timer.")
          setRecording(false)
        }
        rec.onerror = () => {
          if (!ended.current) {
            setNotice("Recording stopped. You can still finish the timed round.")
            setRecording(false)
          }
          stream?.getTracks().forEach(t => t.stop())
        }
        rec.start()
        recorder.current = rec
      } catch {
        stream?.getTracks().forEach(t => t.stop())
        if (!ended.current) {
          setStage("ready")
          setNotice("The microphone is unavailable. Check your browser permissions or use the timer on its own.")
        }
        return
      }
    }
    setRecording(withAudio)
    deadline.current = performance.now() + total * 1000
    setStage("speaking")
  }

  function reset(newTopic: boolean) {
    if (newTopic) setIndex((index + 1) % prompts.length)
    setStage("ready")
    setRemaining(total)
    setNotice("")
    setUrl("")
    setReview([])
  }

  const running = stage === "speaking"
  const done = stage === "finished"
  function changeMode(i: number) {
    if (running || stage==="permission" || recording || i===choice) return
    reset(false)
    setIndex(Math.floor(Math.random() * modes[i].topics.length))
    setChoice(i)
    setRemaining(modes[i].duration)
  }
  return <>
    <div className="lab-surface">
      <div className="container-iu">
        <header className="section-line studio-head">
          <div><h1 className="page-title">Speaking <span>Lab.</span></h1>
            <p className="body-copy">Pick a format. Get a surprise prompt. Speak at your own pace.</p>
          </div>
          <StudioArt name="mic"/>
          <div className="practice-stats">
            <AudioLines/><div><strong>{stats.rounds} {stats.rounds === 1 ? "round" : "rounds"} · {Math.floor(stats.seconds/60)}m {stats.seconds%60}s</strong>
            <small>{localOnly ? "This visit" : "Practice on this browser"}</small></div>
          </div>
        </header>
        <div className="studio">
          <aside><h2>Practice formats</h2>
            <div role="group" aria-label="Practice format">
              {modes.map(({name,icon:Icon,duration},i) => <button disabled={running || stage==="permission" || recording} key={name} onClick={() => changeMode(i)} aria-pressed={choice === i}>
                <Icon/>{name}<span>{duration}s</span>
              </button>)}
            </div>
          </aside>
          <div className="lab">
            <div className="lab-prompt" data-stage={stage}>
              <LabReadout/>
              <div className="audio-ribbon" aria-hidden>{Array.from({length:66},(_,n) => (
                <i key={n} style={{height: (8+Math.round(82 * Math.sin(n*.157)**2 * (.36+.64*Math.cos(n*.415)**2)))+"%", animationDelay: (-n*.047)+"s"}}/>
              ))}</div>
              <span className="prompt-type"><mode.icon size={19}/>{mode.name} · {done ? "Review your round" : total + " seconds"}</span>
              <h2 aria-live="polite"><span key={prompts[index]}>{prompts[index]}</span></h2>
              {done ? <p role="status">{total - remaining} seconds of practice</p> : <>
                <div className="timer" role="timer">{remaining === 60 ? "01:00" : "00:"+String(remaining).padStart(2,"0")}</div>
                <div className="clock-track"><div style={{width: remaining / total * 100 + "%"}}/></div>
                {choice === 2 && running && <p role="status">{remaining > 30 ? "Argue for the motion" : "Switch sides. Argue against it."}</p>}
              </>}
            </div>
            <div className="lab-tools">
              {notice && <p role="alert" className="notice">{notice}</p>}
              {done ? (
                <>
                  {url && <audio aria-label="Your practice recording" controls src={url} />}
                  <h3 className="subhead">How did it go?</h3>
                  {["My opening was clear.", "I gave a specific example.", "I finished without rushing."].map(item =>
                    <label className="review" key={item}>
                      <input type="checkbox" checked={review.includes(item)} onChange={e => setReview(e.target.checked ? [...review, item] : review.filter(i => i !== item))}/>{item}
                    </label>
                  )}
                  <p className="helper" aria-live="polite">{review.length === 3 ? "All three covered. Try a fresh topic." : "Pick one unchecked skill to work on next time."}</p>
                  <div className="actions">
                    <button className="btn primary" disabled={recording} onClick={() => reset(false)}><RotateCcw/>Try again</button>
                    <button className="btn plain" disabled={recording} onClick={() => reset(true)}>New topic</button>
                  </div>
                </>
              ) : running ? (
                <>
                  <p role="status">{recording ? "Recording on this device" : "Timer running · Microphone off"}</p>
                  <button className="btn primary" onClick={finish}><Square size={15} fill="currentColor"/>Finish round</button>
                </>
              ) : (
                <>
                  <div className="flex justify-between items-center gap-4">
                    <p className="helper">{mode.tip}</p>
                    <button className="text-link" onClick={() => reset(true)} disabled={stage === "permission"}><RefreshCw size={16}/>New topic</button>
                  </div>
                  <div className="actions">
                    <button className="btn primary" disabled={stage === "permission"} onClick={() => start(true)}><Mic/>{stage === "permission" ? "Allow microphone…" : "Record & practise"}</button>
                    <button className="btn plain" disabled={stage === "permission"} onClick={() => start(false)}><Timer/>Timer only</button>
                  </div>
                </>
              )}
              <p className="fine">Audio stays on this device and is discarded when you start over or leave the lab.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <section className="container-iu section-space">
      <div className="spotlight">
        <img src="/images/studio.webp" loading="lazy" alt="A speaker practising on stage"/>
        <div><span className="kicker"><Mic size={18}/>Fluency &amp; Weekend Sessions</span>
          <h2>Ready for an audience?</h2>
          <p>InteractUp runs free weekly fluency groups, impromptu speeches and Turncoat debates. Ask about the next batch or try the official 30-second challenge.</p>
          <div className="actions"><button className="btn primary" onClick={() => open({kind:"join",interest:"Fluency & Weekend Sessions"})}>Find a session</button>
            <a className="btn plain" href={official.booth} target="_blank" rel="noreferrer">Speaker Booth</a></div>
        </div>
      </div>
    </section>
  </>
}
