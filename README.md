# Prathmesh Barapatre | Robotics Engineer Portfolio

A multi-page portfolio website for **Prathmesh Barapatre**, MS Robotics Engineering candidate at Northeastern University and ISU SSP '24 alumnus (Rice / NASA JSC). Built with a high-contrast dark aerospace design system using **Space Grotesk**, **Inter**, and **JetBrains Mono**.

**Live URL**: `https://prathameshbarapatre5.github.io/Portfolio/`

---

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build static export (outputs to ./out)
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Pages & Routes

| Route | Description |
| :--- | :--- |
| `/` | Home page with headline, seamless ASCII human-hand & robotic-arm animation, key figures (`07` papers, `02` EV builds, `500+` mentored, `SSP '24`), top 3 featured projects, Tsiolkovsky quote, and route cards. |
| `/projects` | Filterable archive of **8** robotics, autonomy, RL, computer vision, and embedded projects (`All`, `Autonomy`, `RL & Control`, `Perception`, `Hardware`). |
| `/projects/[slug]` | Dedicated statically generated case-study pages for each project with system dataflow, problem/approach/validation breakdown, repository link, and previous/next navigation. |
| `/designs` | CAD & Hardware Studio placeholder (`Coming Soon`). |
| `/publications` | **7** conference papers (`IAC` / `SpaceOps` filter, expandable abstracts, one-click BibTeX copy) and 2 recorded talks. |
| `/articles` | Press features & official profiles (NSS 30 Under 30, Northeastern University spotlight, NSS Space Ambassador, ISEC), video interviews, **3** NSS Mumbai podcast episodes, and **4** CosmicWeb Magazine editions. |
| `/about` | Biography & stats, 6 technical expertise categories, professional journey (incl. DigitalReady Robotics Lab Manager internship & TEC TEAM Aditya EV builds), affiliations & certifications (ISEC, GWIW Nov 2024, LIGO-India, REC Foundation, Northeastern Mentorship), education, and honors & awards. |

---

## Project Structure

```text
Portfolio/
├── .github/workflows/
│   └── deploy.yml                  # GitHub Pages deployment
├── app/
│   ├── about/page.tsx              # Biography, skills, experience, education & honors
│   ├── articles/page.tsx           # Press features, talks, podcasts & CosmicWeb
│   ├── designs/page.tsx            # CAD Studio (Coming Soon)
│   ├── projects/
│   │   ├── page.tsx                # Filterable engineering projects archive
│   │   └── [slug]/page.tsx         # Static case-study pages (SSG)
│   ├── publications/page.tsx       # 7 papers (BibTeX copy) & recorded talks
│   ├── globals.css                 # Theme CSS variables & typography utilities
│   ├── layout.tsx                  # Google Fonts (Space Grotesk, Inter, JetBrains Mono)
│   └── page.tsx                    # Home page
├── components/
│   ├── AsciiHandsCanvas.tsx        # Animated ASCII human hand & robotic arm
│   ├── BackgroundEffects.tsx       # Subtle background grid
│   ├── Footer.tsx                  # Colophon & one-click email copy
│   └── Navbar.tsx                  # Sticky navigation bar with active indicators
├── lib/
│   ├── assetPath.ts                # Automatic dev / GitHub Pages basePath helper
│   └── siteData.ts                 # Single typed source of truth for site content
├── public/
│   └── images/                     # Portfolio image assets
├── next.config.js                  # Static export config (basePath: '/Portfolio')
├── tailwind.config.ts              # Theme tokens & font family mapping
└── package.json
```

---

## Updating Content

All projects, publications, talks, press features, podcasts, magazines, skills, experience, affiliations, certifications, education, and awards live in one typed file:

- **`lib/siteData.ts`**

Edit entries there and run `npm run build` (or push to `main` to trigger automatic GitHub Pages deployment).

---

## Tech Stack

- **Framework**: Next.js 14 (App Router, static export via `output: 'export'`)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Typography**: `Space Grotesk` (display), `Inter` (body), `JetBrains Mono` (telemetry/specs) via `next/font/google`
- **Icons**: Lucide React
- **Deployment**: GitHub Pages via GitHub Actions

---

## License

MIT License. See [LICENSE](LICENSE) for details.
