import type { LucideIcon } from "lucide-react";
import {
  Brain,
  Briefcase,
  Building2,
  ClipboardCheck,
  DraftingCompass,
  Globe,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  IdCard,
  Lightbulb,
  MapPinned,
  Megaphone,
  Mic,
  Rocket,
  Search,
  Theater,
  Trophy,
  Users,
} from "lucide-react";

/* All community facts on this page come from https://www.interactup.in */

export const SITE_URL = "https://www.interactup.in";
export const BOOTH_URL = "https://www.interactup.in/booth";

export const NAV = [
  { id: "pathways", label: "Pathways" },
  { id: "numbers", label: "Numbers" },
  { id: "programs", label: "Programs" },
  { id: "booth", label: "Booth" },
  { id: "colleges", label: "Colleges" },
  { id: "partners", label: "Partners" },
  { id: "faq", label: "FAQ" },
];

export const TICKER: [string, string][] = [
  ["Live Projects", "field audits, research & campus drives"],
  ["National", "competitions & case leagues"],
  ["Internships", "& freelancing pathways"],
  ["Global Meets", "international monthly meets"],
  ["Startup Lab", "pitching & idea testing ground"],
  ["AI & Career", "AI updates & career readiness"],
];

export interface Audience {
  id: string;
  label: string;
  icon: LucideIcon;
  title: string;
  blurb: string;
  items: string[];
  cta: { label: string; href: string };
}

export const AUDIENCES: Audience[] = [
  {
    id: "students",
    label: "Students",
    icon: GraduationCap,
    title: "Leadership, careers and real execution",
    blurb:
      "For students across every discipline: Engineering, Medical, Law, Management, Commerce, Arts and Sciences. Build the confidence first, then the CV to match it.",
    items: [
      "Leadership and future-ready skills",
      "CV building and interview prep",
      "Live projects",
      "Internships",
      "Freelancing opportunities",
      "Volunteering opportunities",
      "Resource materials with the latest AI updates",
    ],
    cta: { label: "Join as a student", href: SITE_URL },
  },
  {
    id: "professionals",
    label: "Professionals",
    icon: Briefcase,
    title: "Domain circles, wealth and meetups",
    blurb:
      "Cross-industry rooms where working professionals and leaders trade job opportunities, referrals, transitions and insights.",
    items: [
      "Online and offline networking meetups",
      "Domain communities: Engineering, Medical, Law, Management, Finance and Tech",
      "A Saving & Investment Community",
      "Additional project and freelancing opportunities",
    ],
    cta: { label: "Join as a professional", href: SITE_URL },
  },
  {
    id: "founders",
    label: "Founders",
    icon: Rocket,
    title: "Funding, summits and a global testing ground",
    blurb:
      "For startups and builders: a place where new ideas are tried and tested internationally, and by other interested builders.",
    items: [
      "Funding opportunities",
      "Latest ecosystem exposure",
      "Startup summits",
      "Business exposure and meetups",
      "Pitching competitions",
      "An international testing ground for new ideas",
    ],
    cta: { label: "Join as a founder", href: SITE_URL },
  },
  {
    id: "colleges",
    label: "Colleges",
    icon: Building2,
    title: "An official chapter on your campus",
    blurb:
      "Partner with the National Committees to bring verified campus visibility, student-support R&D, live industry projects and international delegation pathways to your students.",
    items: [
      "Campus competitions",
      "R&D integration",
      "Campus live projects",
      "Campus internships",
      "International delegation exposure",
      "Campus immersion programs",
    ],
    cta: { label: "See chapter benefits", href: "#colleges" },
  },
  {
    id: "companies",
    label: "Companies",
    icon: Megaphone,
    title: "National events, research and Pan-India reach",
    blurb:
      "Collaborate with a community of 6,000+ members across 45+ campus chapters on work that needs real people in real cities.",
    items: ["National events", "Youth engagement", "Market research", "Pan-India live audits"],
    cta: { label: "See how to partner", href: "#partners" },
  },
];

export const STATS = [
  { value: "6,000+", label: "Community members", note: "Students, professionals and founders, Pan-India" },
  { value: "45+", label: "Campus chapters", note: "Chapters and reach across India" },
  { value: "100%", label: "Free", note: "A free community for every member" },
  { value: "13", label: "Community verticals", note: "From fluency batches to a start-up group" },
];

export type Category = "stage" | "career" | "build" | "belong";

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "stage", label: "On stage" },
  { id: "career", label: "Career" },
  { id: "build", label: "Build" },
  { id: "belong", label: "Belong" },
];

export interface Program {
  name: string;
  body: string;
  cat: Category;
  icon: LucideIcon;
}

export const PROGRAMS: Program[] = [
  {
    name: "Core Student Community",
    body: "Mock interviews, national speaking competitions and peer learning across every academic stream to build real-world confidence.",
    cat: "stage",
    icon: Users,
  },
  {
    name: "InteractUp Professionals",
    body: "Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions and insights.",
    cat: "career",
    icon: Briefcase,
  },
  {
    name: "Fluency & Weekend Sessions",
    body: "Weekly certified fluency batches, impromptu debates and interpersonal skill circles designed to eliminate stage fear. 100% free.",
    cat: "stage",
    icon: Mic,
  },
  {
    name: "Mind Nutrients",
    body: "Invite-only peer sessions teaching hard skills: financial valuations, the latest AI updates and tools, and practical business strategy.",
    cat: "career",
    icon: Brain,
  },
  {
    name: "Live Projects",
    body: "Multi-city industry assignments including stock audits, mystery and fixed asset audits, market research and direct corporate collaborations.",
    cat: "career",
    icon: ClipboardCheck,
  },
  {
    name: "InspireTalk",
    body: "Exclusive leadership sessions where industry leaders, VPs and founders share candid execution playbooks and career lessons.",
    cat: "stage",
    icon: Lightbulb,
  },
  {
    name: "Theatre Group",
    body: "Expressive stage acting, storytelling and scriptwriting collectives that build vocal projection and natural stage presence.",
    cat: "stage",
    icon: Theater,
  },
  {
    name: "LinkedIn Personal Branding",
    body: "Structured profile optimisation, organic LinkedIn reach growth, CV reviews and collaborative professional visibility.",
    cat: "career",
    icon: IdCard,
  },
  {
    name: "Blueprint Syndicate",
    body: "A collaborative innovation syndicate where builders design business models, prototype concepts and test new ideas live.",
    cat: "build",
    icon: DraftingCompass,
  },
  {
    name: "Start-Up Group",
    body: "A founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas and business exposure.",
    cat: "build",
    icon: Rocket,
  },
  {
    name: "Connect Circle",
    body: "Warm, supportive peer circles where strangers become real friends, helping members beat stress, isolation and loneliness.",
    cat: "belong",
    icon: HeartHandshake,
  },
  {
    name: "InteractUp Social",
    body: "Grassroots social welfare drives across schools and local communities, delivering education support and civic impact.",
    cat: "belong",
    icon: HandHeart,
  },
  {
    name: "InteractUp International",
    body: "Monthly international youth conferences uniting delegates across countries for global dialogue, summits and cross-border exchanges.",
    cat: "belong",
    icon: Globe,
  },
];

export const COLLEGE_BENEFITS = [
  {
    tag: "Skill & Leadership",
    title: "Campus Competitions",
    body: "Structured campus competitions built to cultivate soft skills, leadership and future-leader readiness for students across every academic discipline.",
  },
  {
    tag: "Campus R&D",
    title: "Research & Development Integration",
    body: "InteractUp continuously researches new skill workflows. Campus management can collaborate in R&D and deploy proven student-support techniques on campus.",
  },
  {
    tag: "Campus Impact",
    title: "Campus Live Projects",
    body: "Industry live projects brought directly to campus, tailored to campus requirements for measurable student impact and elevated campus visibility.",
  },
  {
    tag: "Career Pathways",
    title: "Campus Internships",
    body: "Curated internship pathways aligned to campus schedules and student specialisations across Engineering, Medical, Law, Management, Commerce and Arts.",
  },
  {
    tag: "Global Delegates",
    title: "International Delegation Exposure",
    body: "InteractUp International hosts monthly meets with global delegates. Selected campus students receive exclusive international delegation opportunities.",
  },
  {
    tag: "Flagship Immersions",
    title: "Campus Immersion Programs",
    body: "Structured immersion programs, including flagship cohorts like the New Delhi Edition, hosted for partner campuses and student delegates.",
  },
  {
    tag: "Disclosed to Partner Colleges",
    title: "Many Other Evolving Benefits",
    body: "Further benefits are disclosed directly to official partner colleges as new national initiatives, summits and opportunities roll out.",
  },
];

export const PARTNER_OFFERS: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "National events",
    body: "Collaborate on national competitions, case leagues and summits run with the community.",
    icon: Trophy,
  },
  {
    title: "Youth engagement",
    body: "Meet 6,000+ students and young professionals across 45+ campus chapters, in person and online.",
    icon: Users,
  },
  {
    title: "Market research",
    body: "Run market research as a live project, carried out on the ground by student teams across cities.",
    icon: Search,
  },
  {
    title: "Pan-India live audits",
    body: "Stock audits, mystery audits and fixed asset audits, delivered as multi-city live projects.",
    icon: MapPinned,
  },
];

export const FAQS = [
  {
    q: "How can I practice public speaking online for free on InteractUp?",
    a: "Start immediately inside the free 30-Second Speaker Booth for instant speaking diagnostics, then join weekly Fluency Batches, Turncoat debates, extempore battles and InteractUp International meets at zero cost.",
  },
  {
    q: "Can students and working professionals anywhere in the world join?",
    a: "Yes. Alongside 45+ campus chapters across India, InteractUp International hosts online monthly global meets and open speaking cohorts, so participants worldwide can speak, network and collaborate across time zones.",
  },
  {
    q: "How does InteractUp help overcome stage fear and speaking anxiety?",
    a: "InteractUp pairs supportive peer-led Connect Circles with progressive live speaking rounds (JAM, Debate, Mock Press, Storytelling, Theatre) and instant pace and filler-word feedback, so hesitant talkers build real stage presence step by step.",
  },
  {
    q: "How can universities or companies partner with InteractUp?",
    a: "Universities can launch an official InteractUp College Chapter for competitions, skill research, internships and international delegations, while companies collaborate on national events, youth engagement, market research and Pan-India live audits.",
  },
];

/* Practice booth: formats the community runs, with warm-up prompts written for this page. */

export const BOOTH_FORMATS = [
  { id: "jam", name: "JAM", rule: "Just A Minute rules in half the time: no hesitation, no repetition, no drifting off topic." },
  { id: "extempore", name: "Extempore", rule: "No prep. Open with a hook, make one point, land it." },
  { id: "turncoat", name: "Turncoat", rule: "Argue for the motion. At the halfway mark, switch sides and argue against it." },
] as const;

export const BOOTH_PROMPTS = [
  "A skill no syllabus ever taught you.",
  "Describe your smartphone to someone from 1950.",
  "The best failure you have ever had.",
  "Convince us your hometown deserves its own festival.",
  "One rule you would add to every classroom.",
  "The most useful thing a stranger ever told you.",
  "If you ran your college for one day.",
  "Sell us a pen that has run out of ink.",
];

export const BOOTH_MOTIONS = [
  "Marks matter more than skills.",
  "Attendance should be compulsory in college.",
  "AI is a better teammate than a rival.",
  "Remote work builds stronger teams.",
  "Social media has made us better communicators.",
  "Every student should start a business once.",
];

export const BOOTH_CHECKS = [
  "I started speaking within three seconds",
  "I stayed on the topic the whole time",
  "I finished without leaning on filler words",
];
