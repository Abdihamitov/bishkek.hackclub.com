# Hack Club Bishkek

A production-ready, single-page landing site for **Hack Club Bishkek**, a student-led community of young makers in Bishkek, Kyrgyzstan.

The design combines a retro platformer interface with Hack Club's brand palette: pixel typography, chunky hard-shadow cards, game HUD navigation, a playable Mario corner, a quest log, and an inventory-style project showcase.

**Live deployment:** [hack-club-bishkek.vercel.app](https://hack-club-bishkek.vercel.app/)

---

## Stack

- **React 19** + **TypeScript**
- **Vite 7**
- Custom CSS (no UI or animation libraries)
- Self-hosted Pixelify Sans and Figtree fonts
- Deployed as a static site on **Vercel**

No backend, database, API keys, or third-party form services are used. Every contact action is a real `mailto:` or external link.

## Commands

```bash
npm install
npm run dev      # local development
npm run build    # type-check + production build
npm run preview  # preview the production build
npm run lint     # ESLint
```

Requires Node.js 20.19+ (Node 22 LTS recommended).

## Structure

```text
src/
  App.tsx                  page composition + shared coin/path state
  data/site.ts             all editable content: links, paths, quests,
                           FAQ, projects, footer links
  components/
    Hud.tsx                sticky game HUD + accessible mobile dialog
    Hero.tsx               hero copy + game stage wrapper
    GameStage.tsx          interactive Mario world, coins, stage HUD
    MarioSprite.tsx        16×16 pixel Mario, drawn as SVG
    About.tsx               About section + four power-up cards
    Paths.tsx               six level-select cards
    PathArt.tsx            pixel illustrations for each path
    SelectionTray.tsx      fixed "selected level" tray
    QuestLog.tsx           expandable five-quest progression
    Showcase.tsx           empty project inventory + workshop lineup
    Makerspace.tsx         makerspace section + 2GIS location card
    MakerspaceArt.tsx      large pixel-art makerspace illustration
    Join.tsx               contact/CTA section
    Faq.tsx                accessible accordion
    Footer.tsx             retro footer
  styles/
    base.css               reset, tokens, typography, motion preferences
    components.css         buttons, HUD, mobile menu, selection tray
    sections.css           every page section + responsive rules
```

## Editing content

Almost everything lives in **`src/data/site.ts`**:

- `site` — email, Instagram, 2GIS link, Hack Club links, club invite URL, canonical URL
- `navItems` — HUD navigation
- `pillars` — "What is Hack Club?" cards
- `paths` — "What do you want to build?" levels
- `quests` — quest log steps and XP labels
- `workshops` — four featured workshops from Hack Club’s official catalog
- `projects` — real shipped projects; keep empty until organizers provide them
- `faqs` — accordion questions and answers
- `footerLinks` — footer navigation

### Adding a real project

Add an object to `projects` in `src/data/site.ts`:

```ts
{
  name: 'Project name',
  description: 'One or two sentences about what it is.',
  technologies: ['React', 'Python'],
  image: '/projects/project-name.png', // optional
  githubUrl: 'https://github.com/...',  // optional
  demoUrl: 'https://...',               // optional
}
```

Missing optional fields are hidden automatically. Do not add invented projects, statistics, testimonials, or achievements: the showcase intentionally starts empty.

## Design + trust notes

- The site is honest that the local community is **preparing to open**.
- Opening dates, schedules, exact address details, equipment, prices, and age requirements are not invented.
- The Makerspace image is clearly labelled **artist's impression**; real photos are not fabricated.
- The project inventory is empty on purpose. Workshop cards are real programs from the official [Hack Club workshop catalog](https://clubs.hackclub.com/workshops); local dates and availability are not claimed.
- Workshop logos and artwork belong to Hack Club.
- Mario is a decorative, fan-made homage and is not part of Hack Club branding or affiliated with Nintendo.
- The official Hack Club flag is used from [hackclub.com/brand](https://hackclub.com/brand) without recoloring or stretching.

## Deployment

The repo includes `vercel.json` with the Vite framework preset, build command, output directory, cache headers, and basic security headers.

1. Import the repository in Vercel (or run `vercel --prod`).
2. Framework preset: **Vite**
3. Build command: `npm run build`
4. Output directory: `dist`
5. No environment variables are required.

If the production domain changes from `hack-club-bishkek.vercel.app`, update the canonical URL and Open Graph URLs in `index.html`, `public/robots.txt`, `public/sitemap.xml`, and `site.url` in `src/data/site.ts`.

## Accessibility

- Semantic landmarks, one `h1`, skip link, visible focus styles
- Keyboard-operable navigation, accordions, quest log, path selection, Mario jump, and coin buttons
- Mobile menu implemented with a native `<dialog>` with focus management and Escape support
- `prefers-reduced-motion` support for all animations and reveals
- AA contrast verified with axe; decorative SVG marked hidden, illustrations have accessible labels
- Copy remains readable without pixel fonts (system fallbacks)

## Assets

- Hack Club brand: [official brand assets](https://hackclub.com/brand)
- Workshop art: [official Hack Club workshop catalog](https://clubs.hackclub.com/workshops); local copies live in `public/workshops/`
- Club logo: supplied by Hack Club Bishkek in `public/assets/brand/hackclub-bishkek-logo.webp` and `hackclub-bishkek-emblem.webp`; used in the HUD, mobile menu, footer, favicon and social preview
- Fonts: Pixelify Sans and Figtree under the SIL Open Font License; license files are in `public/fonts/`
- Favicons and `public/og.png` are generated for this project.

---

Made by young makers, for young makers.