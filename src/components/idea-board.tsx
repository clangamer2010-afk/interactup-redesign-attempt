"use client";

import { Hand, X } from "lucide-react";
import { useRef, useState } from "react";

import { postIdea, raiseHand } from "@/app/actions";
import { SKILLS, STAGES } from "@/content/site";
import { cn } from "@/lib/utils";

export interface IdeaCard {
  id: number;
  title: string;
  pitch: string;
  stage: string;
  lookingFor: string[];
  founder: string;
  hands: number;
}

const OFFLINE = "You seem to be offline. Check your connection and try again.";

export function IdeaBoard({ ideas }: { ideas: IdeaCard[] }) {
  const [skill, setSkill] = useState("");
  const [target, setTarget] = useState<IdeaCard | null>(null);
  const [handState, setHandState] = useState<"" | "busy" | "done">("");
  const [handError, setHandError] = useState("");
  const [need, setNeed] = useState<string[]>([]);
  const [post, setPost] = useState<"" | "busy" | "done">("");
  const [postError, setPostError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = ideas.filter((i) => !skill || i.lookingFor.includes(skill));

  const submitHand = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!target) return;
    const f = Object.fromEntries(new FormData(e.currentTarget));
    setHandState("busy");
    setHandError("");
    try {
      const res = await raiseHand({ ...f, ideaId: target.id });
      setHandState(res.ok ? "done" : "");
      if (!res.ok) setHandError(res.error);
    } catch {
      setHandState("");
      setHandError(OFFLINE);
    }
  };

  const submitIdea = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form));
    setPost("busy");
    setPostError("");
    try {
      const res = await postIdea({ ...f, lookingFor: need });
      if (!res.ok) {
        setPost("");
        return setPostError(res.error);
      }
      form.reset();
      setNeed([]);
      setSkill("");
      setPost("done");
    } catch {
      setPost("");
      setPostError(OFFLINE);
    }
  };

  return (
    <>
      <section id="board" className="wrap pb-20 md:pb-28" aria-labelledby="board-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="board-title" className="loud text-[clamp(2.1rem,4.4vw,3.6rem)]">On the board</h2>
          {ideas.length > 0 && (
            <label className="flex items-center gap-3 font-semibold">
              I can help with
              <select value={skill} onChange={(e) => setSkill(e.target.value)} className="field w-auto font-normal">
                <option value="">anything</option>
                {SKILLS.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
          )}
        </div>
        {shown.length ? (
          <ul className="mt-10 columns-1 gap-5 md:columns-2 xl:columns-3">
            {shown.map((i) => (
              <li key={i.id} className="mb-5 break-inside-avoid rounded-[1.75rem_1.75rem_1.75rem_0.35rem] bg-card p-6">
                <p className="text-base text-muted-foreground">{i.founder}, {i.stage.toLowerCase()}</p>
                <h3 className="firm mt-1 text-2xl [overflow-wrap:anywhere]">{i.title}</h3>
                <p className="mt-3 [overflow-wrap:anywhere]">{i.pitch}</p>
                <p className="mt-4 font-semibold">Needs {i.lookingFor.join(", ").toLowerCase()}</p>
                <button
                  type="button"
                  onClick={() => {
                    setTarget(i);
                    setHandState("");
                    setHandError("");
                    dialog.current?.showModal();
                  }}
                  className="bubble bubble-gel mt-5 min-h-11 py-2"
                >
                  <Hand aria-hidden className="size-5" />
                  Raise a hand
                </button>
                {i.hands > 0 && <span className="ml-3 text-base text-muted-foreground">{i.hands} raised</span>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="firm mt-10 max-w-[44rem] rounded-[2rem_2rem_2rem_0.4rem] bg-card p-8 text-2xl md:p-10">
            {ideas.length ? `No idea needs ${skill.toLowerCase()} right now. Try another skill, or post your own.` : "The board is empty, so yours would be the first thing everyone reads. Post it below."}
          </p>
        )}
      </section>

      <section id="post" className="bg-secondary">
        <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="loud text-[clamp(2.1rem,4.4vw,3.6rem)]">Post your idea</h2>
            <p className="mt-4 max-w-[26rem] text-lg">Your first name and the idea appear on the board. Your email doesn&apos;t. InteractUp uses it to introduce you to people who raise a hand.</p>
          </div>
          <form onSubmit={submitIdea} onChange={() => post === "done" && setPost("")} className="grid gap-5 sm:grid-cols-2">
            <label className="font-semibold sm:col-span-2">What&apos;s it called?<input name="title" required minLength={3} maxLength={80} className="field mt-1.5 font-normal" /></label>
            <label className="font-semibold sm:col-span-2">Explain it to a friend<textarea name="pitch" required minLength={20} maxLength={400} rows={4} placeholder="Who has the problem, and what do you do about it?" className="field mt-1.5 font-normal" /></label>
            <fieldset className="sm:col-span-2">
              <legend className="font-semibold">Who are you missing? <span className="font-normal text-muted-foreground">Pick up to four</span></legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {SKILLS.map((s) => {
                  const on = need.includes(s);
                  return (
                    <button key={s} type="button" aria-pressed={on} disabled={!on && need.length >= 4} onClick={() => setNeed((n) => (on ? n.filter((x) => x !== s) : [...n, s]))} className={cn("min-h-11 rounded-full px-4 font-semibold disabled:opacity-50", on ? "bg-gel text-white" : "bg-white")}>{s}</button>
                  );
                })}
              </div>
            </fieldset>
            <label className="font-semibold sm:col-span-2">How far along is it?<select name="stage" className="field mt-1.5 font-normal">{STAGES.map((s) => <option key={s}>{s}</option>)}</select></label>
            <label className="font-semibold">Your first name<input name="founder" required minLength={2} maxLength={40} autoComplete="given-name" className="field mt-1.5 font-normal" /></label>
            <label className="font-semibold">Email<input name="email" type="email" required maxLength={200} autoComplete="email" className="field mt-1.5 font-normal" /></label>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            {postError && <p role="alert" className="font-semibold text-destructive sm:col-span-2">{postError}</p>}
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button disabled={post === "busy"} className="bubble bubble-gel">{post === "busy" ? "Posting…" : "Post to the board"}</button>
              {post === "done" && <p role="status" className="font-semibold">It&apos;s on the board. <a href="#board" className="link">See it</a></p>}
            </div>
          </form>
        </div>
      </section>

      <dialog ref={dialog} aria-labelledby="hand-title" onClick={(e) => e.target === dialog.current && dialog.current?.close()} className="w-[min(32rem,calc(100vw-2rem))] rounded-[1.75rem] bg-card p-0 text-foreground">
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 id="hand-title" className="firm text-2xl [overflow-wrap:anywhere]">{handState === "done" ? "Hand raised" : `Help with ${target?.title ?? "this idea"}`}</h2>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="-mr-2 -mt-1 grid size-11 shrink-0 place-items-center rounded-full hover:bg-secondary"><X aria-hidden /></button>
          </div>
          {handState === "done" ? (
            <p role="status" className="mt-3 text-lg">InteractUp has your details and can introduce you to {target?.founder}.</p>
          ) : (
            <form key={target?.id} onSubmit={submitHand} className="mt-5 grid gap-4">
              <label className="font-semibold">Your name<input name="name" required minLength={2} maxLength={80} autoComplete="name" className="field mt-1.5 font-normal" /></label>
              <label className="font-semibold">Email<input name="email" type="email" required maxLength={200} autoComplete="email" className="field mt-1.5 font-normal" /></label>
              <label className="font-semibold">What do you bring?<select name="skill" defaultValue={target?.lookingFor[0]} className="field mt-1.5 font-normal">{SKILLS.map((s) => <option key={s}>{s}</option>)}</select></label>
              <label className="font-semibold">A line about you <span className="font-normal text-muted-foreground">(optional)</span><textarea name="note" rows={2} maxLength={400} className="field mt-1.5 font-normal" /></label>
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              {handError && <p role="alert" className="font-semibold text-destructive">{handError}</p>}
              <button disabled={handState === "busy"} className="bubble bubble-gel">{handState === "busy" ? "Sending…" : "Raise my hand"}</button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
