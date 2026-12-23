"use server";

import { randomBytes } from "crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { SKILLS, STAGES } from "@/content/site";
import { db } from "@/db";
import { boothRuns, enquiries, ideaHands, ideas } from "@/db/schema";

export type Result = { ok: true; ref?: string } | { ok: false; error: string };

const text = (label: string, min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min, `${label} needs at least ${min} characters.`)
    .max(max, `${label} can be up to ${max} characters.`);
const email = z.string().trim().max(200).email("Enter an email address we can reply to.");

const firstError = (e: z.ZodError) => e.issues[0]?.message ?? "Check the form and try again.";
const FAILED = "That didn't save. Try again, or message the team on WhatsApp.";

const enquirySchema = z.object({
  kind: z.enum(["college", "company"]),
  name: text("Your name", 2, 100),
  email,
  organisation: text("Organisation", 2, 160),
  message: z.string().trim().max(2000, "Keep the message under 2,000 characters."),
  details: z.record(z.string().max(60), z.string().max(400)),
  website: z.string().max(0).optional(), // honeypot
});

export async function sendEnquiry(input: unknown): Promise<Result> {
  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: firstError(parsed.error) };
  const { kind, name, email, organisation, message, details } = parsed.data;
  const ref = `IU-${randomBytes(3).toString("hex").toUpperCase()}`;
  try {
    await db.insert(enquiries).values({ ref, kind, name, email, organisation, message, details });
    return { ok: true, ref };
  } catch (err) {
    console.error("sendEnquiry", err);
    return { ok: false, error: FAILED };
  }
}

const runSchema = z.object({
  nickname: text("Nickname", 2, 24),
  prompt: z.string().trim().min(1).max(200),
  mode: z.enum(["speak", "type"]),
  score: z.number().int().min(0).max(100),
  wpm: z.number().int().min(0).max(400),
  fillers: z.number().int().min(0).max(200),
});

export async function saveRun(input: unknown): Promise<Result> {
  const parsed = runSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: firstError(parsed.error) };
  try {
    await db.insert(boothRuns).values(parsed.data);
    revalidatePath("/booth");
    return { ok: true };
  } catch (err) {
    console.error("saveRun", err);
    return { ok: false, error: FAILED };
  }
}

const ideaSchema = z.object({
  title: text("The name", 3, 80),
  pitch: text("The pitch", 20, 400),
  stage: z.enum(STAGES),
  lookingFor: z.array(z.enum(SKILLS)).min(1, "Pick at least one skill you need.").max(4, "Pick up to four skills."),
  founder: text("Your first name", 2, 40),
  email,
  website: z.string().max(0).optional(),
});

export async function postIdea(input: unknown): Promise<Result> {
  const parsed = ideaSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: firstError(parsed.error) };
  const { title, pitch, stage, lookingFor, founder, email } = parsed.data;
  try {
    await db.insert(ideas).values({ title, pitch, stage, lookingFor, founder, email });
    revalidatePath("/founders");
    return { ok: true };
  } catch (err) {
    console.error("postIdea", err);
    return { ok: false, error: FAILED };
  }
}

const handSchema = z.object({
  ideaId: z.number().int().positive(),
  name: text("Your name", 2, 80),
  email,
  skill: z.enum(SKILLS),
  note: z.string().trim().max(400, "Keep the note under 400 characters."),
  website: z.string().max(0).optional(),
});

export async function raiseHand(input: unknown): Promise<Result> {
  const parsed = handSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: firstError(parsed.error) };
  const { ideaId, name, email, skill, note } = parsed.data;
  try {
    await db.insert(ideaHands).values({ ideaId, name, email, skill, note });
    revalidatePath("/founders");
    return { ok: true };
  } catch (err) {
    console.error("raiseHand", err);
    return { ok: false, error: FAILED };
  }
}
