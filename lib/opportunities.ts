import {
  BookOpen, BrainCircuit, ContactRound, HeartHandshake, MessagesSquare, Sprout,
  BriefcaseBusiness, CodeXml, Globe2, GraduationCap, Handshake, Layers3, Lightbulb,
  Mic2, Presentation, Rocket, Theater, UsersRound,
  type LucideIcon,
} from "lucide-react"

export const official = {
  site: "https://interactup.in/",
  instagram: "https://www.instagram.com/interactup/",
  pitch: "https://forms.gle/HYiU5XBBmQqhFTzx6",
  invitation: "https://forms.gle/HPDf9FKAobU9k91t7",
  community: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0",
  linkedin: "https://www.linkedin.com/company/interactup/",
  partners: "https://wa.me/918383848516",
  immersion: "https://interactup.in/immersion.html",
  competition: "https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645",
  announcements: "https://interactup.in/#announcements",
  launchpad: "https://interactup.in/#startup",
  nutrients: "https://interactup.in/#nutrients",
  booth: "https://interactup.in/#booth",
  chapters: "https://interactup.in/#home-campus-collab-section",
  initiatives: "https://interactup.in/#home-initiatives-section",
  events: "https://interactup.in/#events-carousel-container",
  projects: "https://interactup.in/#home-live-projects-section",
}

export const categories = ["All", "Speaking", "Projects", "Leadership", "Community"] as const
export type Category = typeof categories[number]
export interface Opportunity {
  id: string
  title: string
  category: Exclude<Category, "All">
  icon: LucideIcon
  format: string
  summary: string
  detail: string
  steps: string[]
  action: string
  destination: "practice" | "partner" | "join" | "founders" | "hackathon" | keyof typeof official
}

export const opportunities: Opportunity[] = [
  {
    id: "speaking", title: "Speaking Lab", category: "Speaking", icon: Mic2,
    format: "30-second practice",
    summary: "Get a surprise topic and practise speaking off the cuff.",
    detail: "Take a short practice round right here. Pick a prompt, speak for half a minute and listen back if you chose to record. No account needed.",
    steps: ["Open with a clear opinion.", "Give one specific example.", "Finish with a point worth remembering."],
    action: "Start practising", destination: "practice",
  },
  {
    id: "projects", title: "Live Industry Projects", category: "Projects", icon: Layers3,
    format: "Across India",
    summary: "Work with a team on research and field assignments.",
    detail: "Explore how student teams carry out customer experience audits, field research and campus campaigns for organisations across India. Openings depend on each project.",
    steps: ["Pick a type of project you want to try.", "Check the location and availability with the team.", "Ask about the brief, deliverables and time commitment."],
    action: "Explore project tracks", destination: "projects",
  },
  {
    id: "chapter", title: "Campus Chapters", category: "Leadership", icon: GraduationCap,
    format: "On campus",
    summary: "Start a chapter or bring a student event to your college.",
    detail: "Build a team on campus and work with InteractUp to host debates, competitions, immersion programmes and industry projects for your peers.",
    steps: ["Find a student lead and a faculty contact.", "Choose an activity to host first.", "Share your plan with the InteractUp team."],
    action: "Explore campus chapters", destination: "partner",
  },
  {
    id: "hackathon", title: "National Hackathon", category: "Projects", icon: CodeXml,
    format: "3 rounds · Teams of 1–3",
    summary: "Redesign, build and deploy a new InteractUp website.",
    detail: "The InteractUp Nexus National Hackathon has three rounds. Enter solo or with up to two teammates. Your first task is to publish a working redesign for students, professionals, colleges and partners.",
    steps: ["Choose one problem visitors face.", "Prototype a better experience and test it on phones.", "Deploy your website and check official updates for submission details."],
    action: "Explore the challenge", destination: "hackathon",
  },
  {
    id: "startup", title: "Blueprint Syndicate", category: "Leadership", icon: Rocket,
    format: "Startup community",
    summary: "Find collaborators and put an early idea to the test.",
    detail: "Bring a problem you have seen first-hand. Work with other builders to turn a hunch into a testable idea, then collect feedback before committing to a full build.",
    steps: ["Describe who needs your idea and why.", "Choose one assumption you can test this week.", "Ask the community for builders and early testers."],
    action: "Try the pitch workshop", destination: "founders",
  },
  {
    id: "international", title: "InteractUp International", category: "Community", icon: Globe2,
    format: "Monthly global meets",
    summary: "Exchange ideas with peers beyond your own campus.",
    detail: "Take part in international youth conversations and meet delegates from other countries. Ask in the official community for the next topic and how to take part.",
    steps: ["Choose an issue you care about.", "Bring a local example to explain your view.", "Prepare a question for someone from another country."],
    action: "Find the next meet", destination: "join",
  },
  {
    id: "mentors", title: "InspireTalk", category: "Leadership", icon: Presentation,
    format: "Speaker series",
    summary: "Hear how founders and industry leaders make decisions.",
    detail: "Learn about the decisions behind a career or a company directly from the people involved. Check the community announcements for speakers and sign-up details.",
    steps: ["Read about the next speaker.", "Bring one question about a real decision.", "Choose one idea from the talk to apply."],
    action: "See announcements", destination: "announcements",
  },
  {
    id: "theatre", title: "Theatre Group", category: "Speaking", icon: Theater,
    format: "Storytelling and stagecraft",
    summary: "Use acting and storytelling to build stage presence.",
    detail: "Join a group interested in theatre, scriptwriting and live performance. Try a scene together and hear how your timing and delivery land with an audience.",
    steps: ["Pick a short monologue or write your own.", "Read it aloud at two different speeds.", "Ask how to join the next group session."],
    action: "Find the theatre group", destination: "join",
  },
  {
    id: "careers", title: "InteractUp Professionals", category: "Community", icon: BriefcaseBusiness,
    format: "Professional meetups",
    summary: "Meet peers in your field and compare career paths.",
    detail: "Meet online or in person to trade referrals and discuss changing roles. InteractUp lists circles in engineering, medicine, law, management, finance and technology.",
    steps: ["Pick the field you want to explore.", "Prepare a short introduction and a career question.", "Ask the team about the relevant professional circle."],
    action: "Find a professional circle", destination: "join",
  },
  {
    id: "network", title: "Fluency & Weekend Sessions", category: "Speaking", icon: UsersRound,
    format: "Weekly sessions",
    summary: "Practise speaking and debating with a small group.",
    detail: "Prepare for an impromptu speech, try arguing both sides in a debate or work on your conversational English. The community shares details of the next batch.",
    steps: ["Try a short solo round in the Speaking Lab.", "Ask about the next fluency batch.", "Join a round and exchange feedback with a peer."],
    action: "Find a fluency circle", destination: "join",
  },
  {
    id: "students", title: "Core Student Community", category: "Community", icon: BookOpen,
    format: "All academic disciplines",
    summary: "Prepare for interviews and speaking contests with a peer.",
    detail: "Meet students across courses and colleges. Try a mock interview, exchange feedback or practise a speech before a national competition.",
    steps: ["Choose a role or speaking topic.", "Ask a peer to run a five-minute interview.", "Swap roles and share a suggestion each."],
    action: "Meet student members", destination: "join",
  },
  {
    id: "nutrients", title: "Mind Nutrients", category: "Projects", icon: BrainCircuit,
    format: "By invitation",
    summary: "Study AI tools, business strategy and company valuation.",
    detail: "Six or seven peers meet weekly. Each member researches a topic in technology, policy, healthcare or business and teaches it to the rest of the group in ten minutes. Entry is by invitation.",
    steps: ["Choose a question to explore.", "List a tool or technique you have tried.", "Use the form to request an invitation."],
    action: "Request an invitation", destination: "invitation",
  },
  {
    id: "branding", title: "LinkedIn Personal Branding", category: "Leadership", icon: ContactRound,
    format: "Profile and CV reviews",
    summary: "Turn a recent project into a stronger CV and LinkedIn profile.",
    detail: "Work with peers on your professional profile, get feedback on your CV and learn to describe your contribution to a team.",
    steps: ["Pick a project.", "Write what you did and what changed.", "Ask another member to review your description."],
    action: "Find a peer reviewer", destination: "join",
  },
  {
    id: "founders", title: "Start-Up Group", category: "Leadership", icon: Sprout,
    format: "Pitches and summits",
    summary: "Prepare a founder pitch and explore startup showcases.",
    detail: "Bring an early-stage company to the founder community. Learn about pitch events, funding expos and business summits.",
    steps: ["Name the people who face the problem.", "Show what you have tested so far.", "Describe the support you need next."],
    action: "Submit a pitch deck", destination: "pitch",
  },
  {
    id: "circle", title: "Connect Circle", category: "Community", icon: MessagesSquare,
    format: "Peer conversations",
    summary: "Make friends and find a supportive group outside class.",
    detail: "Join informal conversations to talk about shared interests, listen to other members and build friendships at your own pace.",
    steps: ["Think of a hobby you could share.", "Ask about the next group conversation.", "Introduce yourself and invite someone else to speak."],
    action: "Find a circle", destination: "join",
  },
  {
    id: "social", title: "InteractUp Social", category: "Community", icon: HeartHandshake,
    format: "School and neighbourhood projects",
    summary: "Support education and local community initiatives.",
    detail: "Volunteer with other members on education and social welfare activities for schools and neighbourhoods. Check local participation criteria with the team.",
    steps: ["Choose a skill you could share.", "Ask the team about a local initiative.", "Confirm the schedule and organiser before taking part."],
    action: "Ask about volunteering", destination: "join",
  },
]

export const initiatives = opportunities.filter(item => !["speaking", "chapter", "hackathon"].includes(item.id))

export const partners = [
  { name: "Colleges", icon: GraduationCap, title: "Start a campus chapter", text: "Bring debates, competitions and industry projects to your students.", topics: ["Launch a campus chapter", "Host a speaking workshop", "Plan an immersion programme"] },
  { name: "Companies", icon: BriefcaseBusiness, title: "Work with student teams", text: "Set a research brief, run a field project or host a national challenge.", topics: ["Plan a field research project", "Host a student competition", "Run a campus campaign"] },
  { name: "Communities", icon: Handshake, title: "Co-host an event", text: "Organise a meetup, a pitch session or a workshop with other builders.", topics: ["Co-host a community event", "Organise a founder session", "Lead a skills workshop"] },
]

export const paths = [
  { role: "Student", icon: GraduationCap, choices: [
    ["Get comfortable on stage", "speaking"], ["Work on a real brief", "projects"], ["Lead a campus group", "chapter"], ["Enter a competition", "hackathon"], ["Find a mock interview", "students"],
  ] },
  { role: "Young professional", icon: BriefcaseBusiness, choices: [
    ["Meet people in my field", "careers"], ["Practise public speaking", "network"], ["Learn from founders", "mentors"], ["Improve my LinkedIn profile", "branding"],
  ] },
  { role: "Founder or builder", icon: Lightbulb, choices: [
    ["Test an idea", "startup"], ["Build a working prototype", "hackathon"], ["Practise a pitch", "founders"],
  ] },
  { role: "College or organisation", icon: Handshake, choices: [
    ["Open a college chapter", "chapter"], ["Partner on a project", "company"], ["Co-host an event", "community"],
  ] },
]
