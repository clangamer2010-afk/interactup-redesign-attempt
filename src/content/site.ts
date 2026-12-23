/**
 * All facts here come from interactup.in, its immersion page and its event posters.
 * Where InteractUp does not publish something, the entry says so instead of guessing.
 */

export const LINKS = {
  community: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0",
  boothGroup: "https://chat.whatsapp.com/DP8whg5bU2RAB50nalQCEU?mode=ac_t",
  whatsapp: "https://wa.me/918383848516",
  linkedin: "https://www.linkedin.com/company/interactup/",
  instagram: "https://www.instagram.com/interactup/",
  site: "https://interactup.in/",
};

export const whatsappWith = (text: string) => `${LINKS.whatsapp}?text=${encodeURIComponent(text)}`;

/* ---------------------------------------------------------------- audiences */

export type AudienceId = "student" | "college" | "company" | "founder";

export interface Audience {
  id: AudienceId;
  label: string;
  /** Hex twin of the CSS --gel token, for canvas and WebGL */
  gel: string;
  glow: "orange" | "green" | "blue" | "purple";
  intro: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  heading: string;
  rows: { title: string; body: string; takes: string; href: string }[];
}

export const AUDIENCES: Audience[] = [
  {
    id: "student",
    label: "Student",
    gel: "#d63a12",
    glow: "orange",
    intro:
      "InteractUp is a free community where people practise speaking, argue both sides and take on real projects, next to others who are just as nervous.",
    primary: { label: "Speak for 30 seconds", href: "/booth" },
    secondary: { label: "Find your circle", href: "/explore" },
    heading: "Start small. Get louder.",
    rows: [
      {
        title: "Say something for 30 seconds",
        body: "Get a surprise topic, talk, and see your pace and filler words straight away.",
        takes: "Half a minute, no sign-up",
        href: "/booth",
      },
      {
        title: "Join a group of four",
        body: "Fluency Sessions are capped at four people, so everyone speaks and everyone gets feedback.",
        takes: "Weekly, free",
        href: "/explore?want=speak",
      },
      {
        title: "Put real work on your CV",
        body: "Stock audits, mystery audits and market research, done on the ground in cities across India.",
        takes: "Per project",
        href: "/explore?want=work",
      },
    ],
  },
  {
    id: "college",
    label: "College",
    gel: "#0a6e48",
    glow: "green",
    intro:
      "Bring a chapter, live projects or a New Delhi immersion to your campus. Immersions start at ₹3,000 per student per day, stay and meals included.",
    primary: { label: "Estimate a cohort", href: "/colleges#estimate" },
    secondary: { label: "Start a chapter", href: "/colleges#propose" },
    heading: "Give your students a room to practise in.",
    rows: [
      {
        title: "Price an immersion in a minute",
        body: "Set the cohort and the number of days, then copy a summary your HOD can read.",
        takes: "2 to 7 days, 20+ students",
        href: "/colleges#estimate",
      },
      {
        title: "Pick the simulations",
        body: "Ten strategy, leadership and technical games, each matched to a discipline.",
        takes: "Chosen per department",
        href: "/colleges#games",
      },
      {
        title: "Open an official chapter",
        body: "Competitions, live projects, internships and international delegate seats for your campus.",
        takes: "Starts with a conversation",
        href: "/colleges#propose",
      },
    ],
  },
  {
    id: "company",
    label: "Company",
    gel: "#1d45e0",
    glow: "blue",
    intro:
      "Audits, research, campus activations and case competitions, carried out by trained student teams in cities across India.",
    primary: { label: "Build a brief", href: "/companies#brief" },
    secondary: { label: "See the six tracks", href: "/companies#tracks" },
    heading: "Fieldwork, done by people who want the experience.",
    rows: [
      {
        title: "Check what happens in your stores",
        body: "Mystery audits, stock counts and fixed asset checks. InteractUp has run all three across India.",
        takes: "Multi-city",
        href: "/companies#tracks",
      },
      {
        title: "Hear from students directly",
        body: "Field surveys, shelf checks and Gen Z consumer insight from Tier 1, 2 and 3 cities.",
        takes: "45+ campuses",
        href: "/companies#tracks",
      },
      {
        title: "Run a competition without the admin",
        body: "Problem design, campus outreach and the jury panel, handled from start to finish.",
        takes: "Scoped with you",
        href: "/companies#brief",
      },
    ],
  },
  {
    id: "founder",
    label: "Founder",
    gel: "#b3186d",
    glow: "purple",
    intro:
      "Post the idea, say what you're missing, and let builders from engineering, medicine, law and design raise a hand.",
    primary: { label: "Post your idea", href: "/founders#post" },
    secondary: { label: "Browse the board", href: "/founders" },
    heading: "Say it out loud before you build it.",
    rows: [
      {
        title: "Find the person you're missing",
        body: "Post your idea on the board and name the skills you need. People who fit raise a hand.",
        takes: "Two minutes to post",
        href: "/founders",
      },
      {
        title: "Test it on real people",
        body: "The Start-Up Group checks in every week on prototypes, roadblocks and early feedback.",
        takes: "Weekly, free",
        href: "/explore?want=build",
      },
      {
        title: "Pitch in a safe room",
        body: "Practise in weekend showcases before the pitch arenas and funding expos.",
        takes: "Weekends",
        href: "/explore?want=build",
      },
    ],
  },
];

/* ---------------------------------------------------------------- initiatives */

export type Want = "speak" | "friends" | "work" | "build" | "lead";
export type Time = "weekly" | "weekend" | "monthly" | "project";
export type Who = "student" | "professional" | "founder" | "creative";

export const WHO: { id: Who; label: string }[] = [
  { id: "student", label: "a student" },
  { id: "professional", label: "a working professional" },
  { id: "founder", label: "a founder" },
  { id: "creative", label: "a writer or performer" },
];
export const WANTS: { id: Want; label: string; reason: string }[] = [
  { id: "speak", label: "stop freezing on stage", reason: "Built around speaking practice" },
  { id: "friends", label: "find my people", reason: "Built around friendship and support" },
  { id: "work", label: "get real work on my CV", reason: "Gives you work or visibility to show" },
  { id: "build", label: "build something of my own", reason: "Made for people building something" },
  { id: "lead", label: "learn from people ahead of me", reason: "Puts you near people with experience" },
];
export const TIMES: { id: Time; label: string; reason: string }[] = [
  { id: "weekly", label: "an evening every week", reason: "Meets through the week" },
  { id: "weekend", label: "my weekends", reason: "Happens on weekends" },
  { id: "monthly", label: "a day here and there", reason: "Light, occasional commitment" },
  { id: "project", label: "a focused stretch of work", reason: "Runs project by project" },
];

export interface Initiative {
  id: string;
  name: string;
  line: string;
  detail: string;
  cost: string;
  rhythm: string;
  who: Who[];
  want: Want[];
  time: Time[];
  apply: string;
  applyLabel: string;
  words: string;
}

const viaTeam = (name: string) => whatsappWith(`Hi! I'd like to know more about ${name}.`);

export const INITIATIVES: Initiative[] = [
  {
    id: "fluency",
    name: "Fluency Sessions",
    line: "Speaking practice in groups of four, led by trainer Shweta Shukla.",
    detail:
      "Impromptu debates, speaking games and body-language work on Monday, Wednesday and Friday. The group stays at four so feedback is personal.",
    cost: "Free",
    rhythm: "Weekly",
    who: ["student", "professional", "creative"],
    want: ["speak"],
    time: ["weekly"],
    apply: "https://forms.gle/SZy3e6jAoV2F4b1NA",
    applyLabel: "Open the sign-up form",
    words: "stage fear fluency english anxiety confidence nervous coaching trainer public speaking",
  },
  {
    id: "weekend",
    name: "Weekend Showcases",
    line: "Open debates, speech contests and fluency rounds every Saturday and Sunday.",
    detail:
      "The easiest way in. Turn up regularly and you earn CV review credits, mentoring and invitations to closed groups such as Mind Nutrients.",
    cost: "Free",
    rhythm: "Weekends",
    who: ["student", "professional", "founder", "creative"],
    want: ["speak", "friends"],
    time: ["weekend"],
    apply: LINKS.community,
    applyLabel: "Join on WhatsApp",
    words: "debate extempore jam turncoat competition contest certificate events",
  },
  {
    id: "connect",
    name: "Connect Circle",
    line: "Ten to twelve people who meet every other week and look out for each other.",
    detail:
      "A judgement-free online circle for wins, bad weeks and everything between, with offline meetups in some cities.",
    cost: "Free",
    rhythm: "Every two weeks",
    who: ["student", "professional", "founder", "creative"],
    want: ["friends"],
    time: ["weekly", "monthly"],
    apply: "https://forms.gle/EJ5njy2RpcLyCZdo7",
    applyLabel: "Open the sign-up form",
    words: "friends lonely loneliness stress mental health wellness support burnout",
  },
  {
    id: "projects",
    name: "Live Projects",
    line: "Fieldwork for real companies, from stock audits to market research.",
    detail:
      "Mystery audits, stock audits, fixed asset checks, youth research and campus activations, run across Indian cities with companies.",
    cost: "Not published",
    rhythm: "Per project",
    who: ["student", "professional"],
    want: ["work"],
    time: ["project"],
    apply: viaTeam("Live Projects"),
    applyLabel: "Ask about open projects",
    words: "internship audit experience cv resume job freelance research work",
  },
  {
    id: "nutrients",
    name: "Mind Nutrients",
    line: "Learn a hard topic this week, then teach it to six others in ten minutes.",
    detail:
      "Small groups cover AI workflows, valuation, policy, health systems and strategy. Entry is by invitation, earned at the weekend showcases.",
    cost: "Free, by invitation",
    rhythm: "Weekly",
    who: ["student", "professional", "founder"],
    want: ["lead", "work"],
    time: ["weekly"],
    apply: "https://forms.gle/HPDf9FKAobU9k91t7",
    applyLabel: "Apply for an invitation",
    words: "ai learn teach finance valuation strategy skills study tools",
  },
  {
    id: "inspire",
    name: "InspireTalk",
    line: "Vice presidents, founders and HR leads answer the questions you'd actually ask.",
    detail: "Past guests have come from Bain & Company, Paytm and Volvo India. Sessions are online and open to all.",
    cost: "Open to all",
    rhythm: "As announced",
    who: ["student", "professional", "founder"],
    want: ["lead"],
    time: ["monthly", "weekend"],
    apply: LINKS.community,
    applyLabel: "Hear about the next one",
    words: "speaker leader talk career consulting mentor industry",
  },
  {
    id: "startup",
    name: "Start-Up Group",
    line: "Weekly check-ins for people with an idea and more questions than answers.",
    detail: "Test a prototype, find a co-founder, practise your pitch and get unstuck with other early founders.",
    cost: "Free",
    rhythm: "Weekly",
    who: ["founder", "student"],
    want: ["build"],
    time: ["weekly"],
    apply: whatsappWith("Hi! I'm interested in joining the InteractUp Start-Up Group."),
    applyLabel: "Message the team",
    words: "startup founder cofounder pitch funding venture mvp business idea",
  },
  {
    id: "blueprint",
    name: "Blueprint Syndicate",
    line: "Help run InteractUp itself, from operations to new launches.",
    detail: "A partner programme with hands-on project management, team leading and design work inside the core team.",
    cost: "Free",
    rhythm: "Per project",
    who: ["student", "professional", "founder"],
    want: ["build", "work"],
    time: ["project"],
    apply: "https://forms.gle/HYiU5XBBmQqhFTzx6",
    applyLabel: "Open the partner form",
    words: "volunteer team leadership operations core member organise",
  },
  {
    id: "professionals",
    name: "InteractUp Professionals",
    line: "Meetups where people in work share referrals, openings and honest advice.",
    detail: "Online and offline networking across engineering, medicine, law, management, finance and tech.",
    cost: "Meetups listed as free",
    rhythm: "As announced",
    who: ["professional"],
    want: ["lead", "friends", "work"],
    time: ["monthly"],
    apply: "https://forms.gle/VrsZXdP883nYTSEh6",
    applyLabel: "Open the meetup form",
    words: "networking referral job switch meetup bangalore offline",
  },
  {
    id: "theatre",
    name: "Theatre Group",
    line: "Script readings, stage work and storytelling. Beginners very welcome.",
    detail: "Weekend practice for actors and writers, and for anyone who finds a character easier than a speech.",
    cost: "Free",
    rhythm: "Weekends",
    who: ["creative", "student"],
    want: ["speak", "friends"],
    time: ["weekend"],
    apply: "https://forms.gle/PW6s6u4vn4RMKpxs8",
    applyLabel: "Open the sign-up form",
    words: "acting drama script storytelling creative art perform voice",
  },
  {
    id: "social",
    name: "InteractUp Social",
    line: "Donation drives, school visits and youth mental-health support.",
    detail: "Monthly community projects in local schools and neighbourhoods, run by volunteers.",
    cost: "Free",
    rhythm: "Monthly",
    who: ["student", "professional", "creative"],
    want: ["friends", "lead"],
    time: ["monthly"],
    apply: LINKS.community,
    applyLabel: "Join on WhatsApp",
    words: "volunteer ngo charity donation social service community impact",
  },
  {
    id: "international",
    name: "InteractUp International",
    line: "A monthly online meet with delegates from other countries.",
    detail: "Global dialogue, summits and exchanges. Partner campuses can nominate students as delegates.",
    cost: "Meets listed as free",
    rhythm: "Monthly",
    who: ["student", "professional", "founder"],
    want: ["lead", "speak"],
    time: ["monthly"],
    apply: viaTeam("InteractUp International"),
    applyLabel: "Ask about the next meet",
    words: "global abroad delegate conference summit countries mun",
  },
  {
    id: "linkedin",
    name: "LinkedIn Personal Branding",
    line: "Profile audits, weekly prompts and people who engage with what you post.",
    detail: "A mutual-support group with lifetime access. This is the one paid programme InteractUp lists.",
    cost: "₹2,500 once",
    rhythm: "Lifetime access",
    who: ["student", "professional", "founder"],
    want: ["work"],
    time: ["weekly", "monthly"],
    apply: "https://lnkd.in/dD9iUi76",
    applyLabel: "Open on LinkedIn",
    words: "linkedin brand profile post visibility cv",
  },
];

/* ---------------------------------------------------------------- live projects */

export interface Track {
  id: string;
  name: string;
  /** How it reads inside a sentence */
  phrase: string;
  body: string;
  status: "Delivered" | "Open track";
}
export const TRACKS: Track[] = [
  { id: "mystery", name: "Mystery audit", phrase: "a mystery audit", status: "Delivered", body: "Trained observers visit branches as customers and report on service and compliance." },
  { id: "stock", name: "Stock audit", phrase: "a stock audit", status: "Delivered", body: "Physical counts, SKU reconciliation, and expiry and damage checks at regional hubs." },
  { id: "assets", name: "Fixed asset audit", phrase: "a fixed asset audit", status: "Delivered", body: "Verify, tag and record assets across offices, clinics and retail locations." },
  { id: "research", name: "Market and youth research", phrase: "market and youth research", status: "Open track", body: "Field surveys, shelf checks and campus consumer insight in Tier 1, 2 and 3 cities." },
  { id: "activation", name: "Campus activation", phrase: "a campus activation", status: "Open track", body: "Awareness campaigns, ambassador sprints, sampling and workshops on college campuses." },
  { id: "competition", name: "Managed competition", phrase: "a managed competition", status: "Open track", body: "Case challenges and pitch battles, from problem design to the industry jury." },
];

/* ---------------------------------------------------------------- past events */

export interface Poster {
  id: string;
  title: string;
  note: string;
  w: number;
  h: number;
}
export const POSTERS: Poster[] = [
  { id: "speaking_battle_intense", title: "The Intense Speaking Battle", note: "Debate, turncoat, JAM, mock press and extempore in one final", w: 477, h: 703 },
  { id: "bain_talk", title: "Shailendra Singh", note: "Vice President, Bain & Company", w: 473, h: 575 },
  { id: "turncoat", title: "Turncoat", note: "Argue for, then against, on command", w: 568, h: 717 },
  { id: "volvo_talk", title: "Aravind Warrier", note: "HR Lead, Volvo India", w: 508, h: 721 },
  { id: "hustle_market", title: "Hustle and Market", note: "Turn ₹100 into ₹1,000 in Connaught Place", w: 717, h: 724 },
  { id: "paytm_talk", title: "Ashish Agarwal", note: "Vice President, Paytm", w: 509, h: 718 },
  { id: "orators_arena", title: "The Orator's Arena", note: "Ten seats, first come, first served", w: 573, h: 717 },
  { id: "darpan_talk", title: "Darpan Vashishtha", note: "CEO, Chaudhary Group", w: 521, h: 724 },
  { id: "meetup_bangalore", title: "Bangalore meetup", note: "Professionals, offline, in Indiranagar", w: 478, h: 717 },
  { id: "inspire_agam", title: "Agam Agarwal", note: "On the courage to choose uncertainty", w: 541, h: 676 },
  { id: "startup_scaleup", title: "Satya Mehta", note: "Startup to scaleup, from a multi-venture founder", w: 497, h: 721 },
  { id: "inspire_rajeev", title: "Rajeev Tiwary", note: "Consulting, unlocked", w: 533, h: 679 },
  { id: "cv_review", title: "Free CV reviews", note: "With mock interviews", w: 538, h: 534 },
];

/* ---------------------------------------------------------------- booth */

export const PROMPTS = [
  "Convince me that Mondays are underrated.",
  "What should every college teach but none do?",
  "Defend your most unpopular food opinion.",
  "You run the Indian Railways for a day. What changes?",
  "Is being busy the same as being useful?",
  "Sell me the chair you're sitting on.",
  "Should attendance be compulsory?",
  "Describe your hometown to someone from Mars.",
  "What did you change your mind about this year?",
  "Phones are banned for a week. Good or bad?",
  "Tell the story of a time you nearly gave up.",
  "Is a degree worth more than a skill?",
];

/* ---------------------------------------------------------------- colleges */

export const RATE = 3000;

export const GAMES: { name: string; kind: "Strategy" | "Leadership" | "Technical"; focus: string; fit: string; body: string }[] = [
  { name: "The Sealed Brief", kind: "Strategy", focus: "Working with missing information", fit: "All disciplines", body: "Teams decode an incomplete brief while the constraints keep shifting, then defend a strategy." },
  { name: "Survival Simulation", kind: "Strategy", focus: "Managing scarce resources", fit: "All disciplines", body: "Every allocation costs something else. Teams have to decide what matters, fast." },
  { name: "The Final Code", kind: "Strategy", focus: "Observation and logic", fit: "All disciplines", body: "A high-stakes puzzle that rewards sharp eyes, pattern spotting and teamwork." },
  { name: "Blind Commander", kind: "Leadership", focus: "Clear instructions", fit: "Management, Engineering", body: "One person can see and the others can't. Only precise words get the job done." },
  { name: "The Great Negotiation", kind: "Leadership", focus: "Alliances and trade-offs", fit: "Management, Law, Policy", body: "Several parties bargain at once, balancing rivalry, alliances and InteractUp Credits." },
  { name: "Crisis Room", kind: "Leadership", focus: "Staying calm under pressure", fit: "Management, Media", body: "PR, operations and stakeholder emergencies arrive together. Someone has to decide." },
  { name: "Boardroom Ethics Dilemma", kind: "Leadership", focus: "Ethical judgement", fit: "Law, Policy, MBA", body: "What do you do when the profitable choice costs you people's trust?" },
  { name: "Build Under Pressure", kind: "Technical", focus: "Prototyping", fit: "Engineering, Design", body: "Go from idea to working model while the clock runs down." },
  { name: "The Market Pulse", kind: "Technical", focus: "Pricing and margins", fit: "Commerce, Management", body: "A live market simulation covering unit economics, demand and margins." },
  { name: "Digital and Tech Sprint", kind: "Technical", focus: "Applied technology", fit: "Computer Science, STEM", body: "Design a digital workflow or AI-assisted fix for a real city problem." },
];

export const INCLUDED = [
  "Accommodation",
  "All meals",
  "Workshops and facilitators",
  "Real Delhi market challenge",
  "Mind games and technical sprints",
  "Individual tracking and Credits",
  "Guided sightseeing",
  "On-ground coordination and materials",
];

export const CHAPTER = [
  { name: "Campus competitions", body: "Structured contests in soft skills and leadership for every stream." },
  { name: "Live projects", body: "Industry assignments brought to campus and shaped around your needs." },
  { name: "Internships", body: "Pathways that fit your academic calendar and specialisations." },
  { name: "International delegates", body: "Selected students represent your campus at monthly global meets." },
  { name: "Shared research", body: "Work with InteractUp on new ways to support students, then use them on campus." },
];

/* ---------------------------------------------------------------- FAQ */

export const FAQ = [
  { q: "Does it cost anything?", a: "Joining the community, the speaker booth, fluency batches, weekend showcases and Connect Circle are free. LinkedIn Personal Branding costs ₹2,500 once, and college immersions start at ₹3,000 per student per day." },
  { q: "I get very nervous. Will I be made to speak?", a: "You can start alone in the booth, with nobody watching. After that, Connect Circles and groups of four are a gentler step than a stage. Debates and showcases come when you want them." },
  { q: "Do I have to be in India?", a: "No. InteractUp International runs online meets every month, and most sessions happen online. Offline meetups depend on your city." },
  { q: "Which courses can join?", a: "All of them: engineering, medicine, law, management, commerce, arts and sciences. Working professionals and founders have their own groups too." },
  { q: "How does a college or company begin?", a: "Send a proposal or brief from this site and you'll get a reference number. You can pass the same details to the team on WhatsApp in one tap." },
];

export const SKILLS = ["Engineering", "Design", "Marketing", "Finance", "Law", "Medicine", "Operations", "Sales", "Content"] as const;
export const STAGES = ["Just an idea", "Building a prototype", "Testing with users", "Already selling"] as const;
