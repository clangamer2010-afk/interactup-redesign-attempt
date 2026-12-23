"use client";

import { useRef, useState } from "react";

import { sendEnquiry } from "@/app/actions";
import { whatsappWith } from "@/content/site";

export function EnquiryForm({
  kind,
  orgLabel,
  messageLabel,
  submit,
  details,
}: {
  kind: "college" | "company";
  orgLabel: string;
  messageLabel: string;
  submit: string;
  details: Record<string, string>;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ ref: string; text: string; email: string } | null>(null);
  const doneEl = useRef<HTMLDivElement>(null);

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setBusy(true);
    setError("");
    try {
      const res = await sendEnquiry({ kind, ...f, details });
      if (!res.ok) return setError(res.error);
      const lines = Object.entries(details).map(([k, v]) => `${k}: ${v}`);
      setDone({
        ref: res.ref!,
        email: f.email,
        text: [`Hi InteractUp, this is ${f.name} from ${f.organisation}.`, `Reference: ${res.ref}`, ...lines, f.message].filter(Boolean).join("\n"),
      });
      requestAnimationFrame(() => doneEl.current?.focus());
    } catch {
      setError("You seem to be offline. Check your connection and send it again.");
    } finally {
      setBusy(false);
    }
  };

  if (done)
    return (
      <div ref={doneEl} tabIndex={-1} role="status" className="rounded-[2rem_2rem_2rem_0.4rem] bg-card p-7 outline-none md:p-10">
        <h3 className="loud text-4xl">Saved as {done.ref}</h3>
        <p className="mt-4 max-w-[34rem] text-lg">Your details are with the team. For a quicker answer, send the same message on WhatsApp. It&apos;s already written for you.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={whatsappWith(done.text)} target="_blank" rel="noreferrer" className="bubble bubble-gel">Send on WhatsApp</a>
          <button type="button" onClick={() => setDone(null)} className="bubble bubble-line">Send another</button>
        </div>
      </div>
    );

  return (
    <form onSubmit={send} className="grid gap-5 sm:grid-cols-2">
      <label className="font-semibold">Your name<input name="name" required minLength={2} maxLength={100} autoComplete="name" className="field mt-1.5 font-normal" /></label>
      <label className="font-semibold">Email<input name="email" type="email" required maxLength={200} autoComplete="email" className="field mt-1.5 font-normal" /></label>
      <label className="font-semibold sm:col-span-2">{orgLabel}<input name="organisation" required minLength={2} maxLength={160} autoComplete="organization" className="field mt-1.5 font-normal" /></label>
      <label className="font-semibold sm:col-span-2">{messageLabel} <span className="font-normal text-muted-foreground">(optional)</span><textarea name="message" rows={4} maxLength={2000} className="field mt-1.5 font-normal" /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {error && <p role="alert" className="font-semibold text-destructive sm:col-span-2">{error}</p>}
      <button disabled={busy} className="bubble bubble-gel sm:col-span-2 sm:justify-self-start">{busy ? "Sending…" : submit}</button>
    </form>
  );
}
