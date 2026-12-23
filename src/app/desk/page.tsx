import { createHash, timingSafeEqual } from "crypto";
import { desc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { db } from "@/db";
import { enquiries, ideaHands, ideas } from "@/db/schema";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Team desk", robots: { index: false, follow: false } };

const COOKIE = "iu_desk";
const hash = (s: string) => createHash("sha256").update(`interactup-desk:${s}`).digest("hex");
const matches = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

async function signIn(form: FormData) {
  "use server";
  const key = process.env.DESK_KEY;
  const given = hash(String(form.get("key") ?? ""));
  if (!key || !matches(given, hash(key))) redirect("/desk?wrong=1");
  (await cookies()).set(COOKIE, given, { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/desk", maxAge: 60 * 60 * 12 });
  redirect("/desk");
}

const when = (d: Date) => d.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

export default async function DeskPage({ searchParams }: PageProps<"/desk">) {
  const key = process.env.DESK_KEY;
  const { wrong } = await searchParams;
  if (!key)
    return (
      <div className="wrap min-h-[60vh] py-20">
        <h1 className="loud text-5xl">Team desk</h1>
        <p className="mt-5 max-w-[36rem] text-lg">The desk is switched off. Set <strong>DESK_KEY</strong> in the server&apos;s environment to read proposals, briefs and raised hands here.</p>
      </div>
    );

  const cookie = (await cookies()).get(COOKIE)?.value ?? "";
  if (!matches(cookie, hash(key)))
    return (
      <div className="wrap min-h-[60vh] py-20">
        <h1 className="loud text-5xl">Team desk</h1>
        <form action={signIn} className="mt-8 grid max-w-sm gap-4">
          <label className="font-semibold">Desk key<input name="key" type="password" required autoComplete="current-password" className="field mt-1.5 font-normal" /></label>
          {wrong && <p role="alert" className="font-semibold text-destructive">That key doesn&apos;t match. Check it and try again.</p>}
          <button className="bubble bubble-ink">Open the desk</button>
        </form>
      </div>
    );

  const [mail, hands] = await Promise.all([
    db.select().from(enquiries).orderBy(desc(enquiries.createdAt)).limit(100),
    db
      .select({ id: ideaHands.id, name: ideaHands.name, email: ideaHands.email, skill: ideaHands.skill, note: ideaHands.note, at: ideaHands.createdAt, idea: ideas.title, founder: ideas.founder, founderEmail: ideas.email })
      .from(ideaHands)
      .innerJoin(ideas, eq(ideas.id, ideaHands.ideaId))
      .orderBy(desc(ideaHands.createdAt))
      .limit(100),
  ]);

  return (
    <div className="wrap grid gap-16 py-16 lg:grid-cols-[1.5fr_1fr]">
      <h1 className="loud text-5xl lg:col-span-2">Team desk</h1>
      <section>
        <h2 className="firm text-2xl">Proposals and briefs</h2>
        {!mail.length && <p className="mt-4">Nothing has come in yet.</p>}
        <ul className="mt-5 border-b border-foreground/80">
          {mail.map((m) => (
            <li key={m.id} className="border-t border-foreground/80 py-5">
              <p className="firm text-xl">{m.organisation}</p>
              <p className="text-muted-foreground">{m.ref}, {m.kind}, {when(m.createdAt)}</p>
              <p className="mt-2">{m.name}, <a className="link" href={`mailto:${m.email}?subject=${encodeURIComponent(`InteractUp ${m.ref}`)}`}>{m.email}</a></p>
              {Object.entries(m.details).map(([k, v]) => <p key={k}><strong className="font-semibold">{k}:</strong> {v}</p>)}
              {m.message && <p className="mt-2 whitespace-pre-line">{m.message}</p>}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="firm text-2xl">Introductions to make</h2>
        {!hands.length && <p className="mt-4">No hands raised yet.</p>}
        <ul className="mt-5 border-b border-foreground/80">
          {hands.map((h) => (
            <li key={h.id} className="border-t border-foreground/80 py-5">
              <p className="firm text-xl">{h.name} for {h.idea}</p>
              <p className="text-muted-foreground">{h.skill}, {when(h.at)}</p>
              {h.note && <p className="mt-2">{h.note}</p>}
              <a className="link mt-2 inline-block" href={`mailto:${h.email},${h.founderEmail}?subject=${encodeURIComponent(`InteractUp: ${h.name}, meet ${h.founder}`)}`}>Email both</a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
