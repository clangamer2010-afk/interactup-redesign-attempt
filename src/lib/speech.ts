/** Minimal typing for the browser's speech recognition, which TypeScript's DOM lib leaves out. */
interface RecognitionEvent {
  results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }>;
}
export interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: RecognitionEvent) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start(): void;
  stop(): void;
}

export function createRecognition(): Recognition | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as Record<string, (new () => Recognition) | undefined>;
  const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  if (!Ctor) return null;
  const r = new Ctor();
  r.lang = "en-IN";
  r.interimResults = true;
  return r;
}

export const transcriptOf = (e: RecognitionEvent) =>
  Array.from(e.results, (r) => r[0].transcript.trim())
    .filter(Boolean)
    .join(" ");

/* ---- diagnostics ---- */

const FILLERS = ["you know", "i mean", "sort of", "kind of", "um", "umm", "uh", "uhh", "hmm", "like", "basically", "actually", "literally"];
export const FILLER_RE = new RegExp(`\\b(${FILLERS.join("|")})\\b`, "gi");

export interface Report {
  words: number;
  wpm: number;
  fillers: number;
  score: number;
  parts: { label: string; got: number; of: number; tip: string }[];
}

/**
 * Pace is worth 40, clean speech 30, using the time 30. The same sums are shown to the speaker.
 * `voiced` is the share of the 30 seconds with sound in it; typed answers use word count instead.
 */
export function diagnose(transcript: string, seconds: number, voiced: number | null): Report {
  const words = transcript.trim() ? transcript.trim().split(/\s+/).length : 0;
  const wpm = Math.round((words / Math.max(seconds, 1)) * 60);
  const fillers = (transcript.match(FILLER_RE) ?? []).length;
  const typed = voiced === null;
  // comfortable range: 110–165 spoken words a minute, 30–70 typed
  const [lo, hi] = typed ? [30, 70] : [110, 165];
  const miss = wpm < lo ? (lo - wpm) / lo : wpm > hi ? (wpm - hi) / hi : 0;
  const pace = words ? Math.round(40 * Math.max(0, 1 - miss)) : 0;
  const clean = words ? Math.round(30 * Math.max(0, 1 - (fillers / words) * 6)) : 0;
  const fill = Math.round(30 * Math.min(1, typed ? words / 30 : voiced / 0.6));
  return {
    words,
    wpm,
    fillers,
    score: pace + clean + fill,
    parts: [
      {
        label: "Pace",
        got: pace,
        of: 40,
        tip: !words ? "No words were caught this time." : wpm < lo ? `${wpm} words a minute. Aim for ${lo} or more.` : wpm > hi ? `${wpm} words a minute. Slow down and breathe.` : `${wpm} words a minute, right in the comfortable range.`,
      },
      {
        label: "Clean speech",
        got: clean,
        of: 30,
        tip: !words ? "Nothing to check yet." : fillers === 0 ? "No filler words." : `${fillers} filler ${fillers === 1 ? "word" : "words"}. Try a short silence instead.`,
      },
      {
        label: "Using the time",
        got: fill,
        of: 30,
        tip: typed ? `${words} words written before the bell.` : `Your voice filled ${Math.round(voiced * 100)}% of the time.`,
      },
    ],
  };
}
