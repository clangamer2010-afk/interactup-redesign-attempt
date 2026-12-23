"use client"

import { Check, Copy } from "lucide-react"
import { useState } from "react"

export function Draft({text,ready,label}: {text:string, ready:boolean, label:string}) {
  const [status,setStatus] = useState({value:"",message:""})
  const copied = status.value === text && status.message === "Copied"
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus({value:text,message:"Copied"})
    } catch {
      setStatus({value:text,message:"Select the draft above and copy it manually."})
    }
  }
  return <>
    <p className="draft-preview" aria-live="polite">{text}</p>
    <button className="btn plain" disabled={!ready} onClick={copy}>{copied ? <Check/> : <Copy/>}{copied ? "Copied" : label}</button>
    {status.value === text && !copied && <p role="status" className="fine">{status.message}</p>}
  </>
}
