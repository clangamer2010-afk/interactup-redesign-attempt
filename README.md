# InteractUp Nexus

An independent nine-page redesign for the InteractUp National Hackathon. The app is a static Next.js export with TypeScript, Tailwind CSS v4, shadcn/ui and Lucide React. Content and destination links are based on [InteractUp](https://interactup.in/) and the challenge brief.

## Run locally

Use Node 22 or 24 with npm. From the repository root run

```sh
npm ci
npm run dev
```

Open the local URL printed by Next.js. Run `npm run check` for strict TypeScript checking. Run `npm run build` to generate the static `out/` directory. Serve that directory from the domain root over HTTPS. Microphone recording requires a secure context or localhost and browser permission. Timer-only practice requires neither an account nor microphone access.

## Project structure

- `components.json` maps `@/components/ui` to `components/ui/` and points Tailwind at `app/globals.css`. The project was initialised with `npx shadcn@latest init -d --no-monorepo`. The shadcn configuration and generated button are already included.
- `app/layout.tsx` mounts the shared shell with navigation, dialogs and local bookmarks. The home page leads to /explore/, /speaking-lab/, /community/, /projects/, /partners/, /immersion/, /founders/ and /hackathon/. Each route exports its own HTML file. Serve directory requests with index.html.
- `lib/opportunities.ts` contains the 13 official initiatives, practice tool, campus chapters, hackathon, path recommendations and official destinations. Check the [official homepage](https://interactup.in/) when updating project types, announcements and links. The [New Delhi immersion page](https://interactup.in/immersion.html) supplies the itinerary, images and starting rates. The guide and planning exercises are editorial additions. Content is static and project listings do not imply availability.
- `app/pages.css` supplies the section layouts and responsive breakpoints alongside the shared styles in `app/globals.css`.
- `components/ui/spotlight-card.tsx` exports GlowCard. The client directive and inline style typing allow hooks, custom properties and dimensions to compile under Next.js.
- `components/ui/warp-carousel.tsx` contains the supplied Louis Studios carousel with escaped line breaks. `components/community.tsx` supplies four InteractUp statistics, single-step rotation, captions and a pause control. Both supplied demos live under `components/demos/`.
- `components/panels.tsx` and `components/speaking-lab.tsx` implement the dialogs and practice rounds. Practice totals, the hackathon checklist and saved opportunities use browser storage. Audio, community posts and pitch drafts stay in memory. The group's starting cost is the number of participants multiplied by the length in days and ₹3,000. The official team confirms pricing.
- `public/images/` holds local WebP assets. See [photo credits](PHOTOS.md). Fonts are bundled from Fontsource.

## Behaviour

The four orbit buttons filter the catalogue. Find my path recommends a programme based on role and goal. Bookmarks use browser local storage. Recordings stay in memory until the visitor retries or closes the exercise. Partner messages open as drafts in WhatsApp when the visitor chooses that action. The site links to official contact and competition channels. It does not claim to accept entries, send messages or enrol visitors directly.

## Source notes

These pages use a static snapshot checked on 22 December 2026. Follow the source links to confirm current details before each release.

- [InteractUp](https://interactup.in/) reports 6,000+ members and 45+ campuses. The 45+ cities in [the project catalogue](https://interactup.in/#home-live-projects-section) refer to fieldwork. The first three audits are past examples. Keep those labels when editing `components/projects.tsx`.
- The three [May 2026 announcements](https://interactup.in/#announcements) are historical. `components/bulletin.tsx` records the earlier 5,000-member milestone, a Bengaluru mixer and a coaching announcement. The adjacent links lead to ongoing activities.
- [Mind Nutrients](https://interactup.in/#nutrients), [Startup Launchpad](https://interactup.in/#startup) and the [Speaker Booth](https://interactup.in/#booth) provide the group formats and next steps. The exercises in this redesign run locally.
- [Delhi immersion](https://interactup.in/immersion.html) lists ten simulations, workshop formats, sample days and terms. The calculator mirrors the original 15–120 slider and flags sizes below the stated 20+ cohort. Selected activities appear only in a draft.
- [InteractUp’s Unstop listing](https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645) supplies the team limit, three rounds, prizes, registration deadline and submission materials. Submission timing stays with the organiser.

## Photos and motion

The homepage’s [photo spiral](/#gallery) uses the browser’s scroll position to move local WebP photographs around a helix. Its seven programme links and pictures are in `components/photo-spiral.tsx`. The stage releases naturally at either end. Use the thumbnails or the arrow keys to jump between programmes. The centre photo opens a larger viewer with pointer and touch tilt, arrow keys and Escape. Closing the viewer preserves the page position.

`app/motion.css` controls perspective, lighting and responsive layouts. `components/use-photo-depth.ts` adds pointer-based depth to photo surfaces throughout the site. The gallery switches to a manual selector on short screens and when the operating system requests reduced motion. The spiral and viewer require no registry access.

The Community page also includes `components/community-cards.tsx`, an original printable card studio with nine programme designs. Each PNG is generated in the browser. `components/code-planet.tsx`, `components/pixel-signature.tsx` and `app/studio.css` handle the hackathon globe, responsive footer, brand illustrations and section transitions. Motion responds to the visitor’s reduced-motion preference.

## Optional Breeze UI setup

The private registry URL and bearer header are configured. The three Breeze components were deferred. The site works without a registry credential. To add them later, follow the [Breeze installation guide](https://www.breezeui.com/docs/installation.md). Set the purchased `BREEZE_TOKEN` in the ignored `.env.local` using `.env.example` as a template. Never commit a real token or expose it in a public environment variable.

```sh
npx shadcn@latest add @breeze/kaleido-fan
npx shadcn@latest add @breeze/readout
npx shadcn@latest add @breeze/swarm
```

Alternatively, `npm run breeze:install` runs all three commands. Run `npm run check` and restart the dev server or rebuild and redeploy. The original registry files stay untouched.

Before each dev, check and build, `scripts/prepare-breeze.mjs` creates an ignored module of available named exports. `components/breeze-effects.tsx` mounts Kaleido Fan in Community to select an initiative, Readout behind the Speaking Lab prompt and Swarm on the hackathon page. An absent effect renders nothing. The token belongs only in the local environment used for installation.
