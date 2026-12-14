# Orthese Design Showcase & Live UI Kit Registry

**[`LukaG712/Frontwork-page`](https://github.com/LukaG712/Frontwork-page)** is the static showcase website and interactive UI kit browser for **[Orthese Design](https://github.com/LukaG712/OrtheseDesign)** (also mounted as the `website/` submodule inside the Orthese Design repository). It renders in dark mode only and uses the Orthese geometric orbital mark ([`OrtheseBrandMark.tsx`](src/components/OrtheseBrandMark.tsx)).

## Routes & Capabilities

- **`/` ([`LandingPage.tsx`](src/LandingPage.tsx))**: Dark-mode product showcase highlighting the local-first visual canvas, live React + Vite + Tailwind code editing, Meta Astryx theming, and live kit registry workflow.
- **`#/components` ([`ComponentsCatalogPage.tsx`](src/ComponentsCatalogPage.tsx))**: Interactive catalog for browsing and live-previewing synced `.frontwork-kit.json` packs under `public/kits/` (`12` kits, `199` previewable components and typography styles—including `23` commercial-free display fonts).

## Development & Verification

```bash
git clone --recurse-submodules https://github.com/LukaG712/Frontwork-page.git
cd Frontwork-page
npm ci
npm run dev
```

Build and preview locally:

```bash
npm run build
npm run preview
```

## Deployment

Pushes to `main` trigger [`.github/workflows/pages.yml`](.github/workflows/pages.yml), which checks out submodules, builds `dist/`, and deploys to GitHub Pages (`Deploy Orthese Design Showcase Website`).

## Project Terms & Family Context

This repository has no project-level `LICENSE` file, so confirm permission with the project owner before reusing or redistributing its code or content; third-party dependencies, UI kits, and bundled display fonts (MIT, SIL OFL, Apache 2.0) retain their own licenses. See **[Orthese Design](https://github.com/LukaG712/OrtheseDesign)**, the **[Orthese family index](https://github.com/LukaG712/workbench/blob/master/software/orthese/README.md)**, and the **[Workbench software backlog](https://github.com/LukaG712/workbench/blob/master/docs/plans/todo/software/README.md)**.
