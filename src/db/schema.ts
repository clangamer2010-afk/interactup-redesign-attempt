import { index, integer, jsonb, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const enquiries = pgTable("enquiries", {
  id: serial("id").primaryKey(),
  ref: text("ref").notNull().unique(),
  kind: text("kind").notNull(), // college | company
  name: text("name").notNull(),
  email: text("email").notNull(),
  organisation: text("organisation").notNull(),
  message: text("message").notNull().default(""),
  details: jsonb("details").$type<Record<string, string>>().notNull().default({}),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const boothRuns = pgTable(
  "booth_runs",
  {
    id: serial("id").primaryKey(),
    nickname: text("nickname").notNull(),
    prompt: text("prompt").notNull(),
    mode: text("mode").notNull(), // speak | type
    score: integer("score").notNull(),
    wpm: integer("wpm").notNull(),
    fillers: integer("fillers").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("booth_runs_created_idx").on(t.createdAt)],
);

export const ideas = pgTable("ideas", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  pitch: text("pitch").notNull(),
  stage: text("stage").notNull(),
  lookingFor: text("looking_for").array().notNull(),
  founder: text("founder").notNull(),
  email: text("email").notNull(), // never sent to the browser
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const ideaHands = pgTable(
  "idea_hands",
  {
    id: serial("id").primaryKey(),
    ideaId: integer("idea_id")
      .notNull()
      .references(() => ideas.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    email: text("email").notNull(),
    skill: text("skill").notNull(),
    note: text("note").notNull().default(""),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("idea_hands_idea_idx").on(t.ideaId)],
);
