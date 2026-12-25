# bunshn.dev — Website Spec

Marketing and docs site for **Bunshn**, the native Rust desktop app for running coding agents
(source: [Bunshn/bunshn](https://github.com/Bunshn/bunshn)).

## Hosting

- GitHub Pages, repo `Bunshn/bunshn.github.io`, served from `main` branch root.
- Custom domain `bunshn.dev` (see `CNAME`), HTTPS enforced.
- DNS (at the registrar):
  - Apex `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  - Apex `AAAA` records: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
  - `www` `CNAME` → `bunshn.github.io`
- Verify the domain under the Bunshn org (Settings → Pages → Verified domains) to prevent takeover.

## Principles

- Static HTML/CSS, no build step and no framework unless a page genuinely needs one.
- Fast and light, matching the app's pitch: no tracking scripts, minimal JS, system or one
  self-hosted font.
- British English.
- Light and dark themes via `prefers-color-scheme`.
- Works at phone width; accessible (semantic HTML, alt text, contrast AA).

## Brand

- Mark: a prompt chevron with two fading clones (分身, "body double": one you, many agents) on an
  ink tile. Source: `logo/bunshn.svg` in github.com/Bunshn/brand. Replaces the app's old tern icon.
- Wordmark: lowercase `bunshn` beside the mark; "Bunshn" in running text.
- All of it (colours, fonts, logo, base elements, header, buttons, code, footer) comes from
  github.com/Bunshn/brand: every page links `https://bunshn.dev/brand/brand.css` and adds only its
  own layout. Guide: https://bunshn.dev/brand/. Never hard-code a colour or font here.
- Colour: vermilion on indigo ink (the Ai palette). Type: Inter, JetBrains Mono for labels and code.

## Pages

1. **Home (`/`)**
   - Hero: name, one-line pitch ("Run every coding agent from one fast, native desktop app"),
     primary CTA "Download", secondary "View on GitHub".
   - Screenshot of the app (from `Bunshn/bunshn` `docs/screens`).
   - Feature grid, from the README "What it does": every agent in one place, review every
     change, git built in, threads that work together, understands your code, tools beside the
     chat, rich chat, overview, remote machines, dictation.
   - "Why native": Rust, GPU-drawn UI, no Electron, low memory and CPU.
   - Mobile: the Android companion app (`mobile/` in `Bunshn/bunshn`), what it does, and its newest
     release and dev build, tagged `mobile-v*` there (`mobile-build.js`).
   - Supported agents: Claude Code, Codex, OpenCode, Grok Build.
   - Footer: GitHub, licence (MIT or Apache-2.0), security policy link.
2. **Download (`/download/`)** — latest release per platform, linking to GitHub Releases;
   build-from-source steps as fallback.
3. **Docs (`/docs/`)** — getting started, plus links to the reference docs in the repo's `docs/`.
4. **Dev builds (`/dev/`)** — the newest dev build and the changelog of every dev build since the
   latest release, read from the GitHub releases API in the browser (`releases.js`, `dev/dev.js`).

## Out of scope (for now)

Blog, analytics, newsletter sign-up, i18n.

## Done when

- `https://bunshn.dev` serves the home page over HTTPS.
- Download links resolve to the latest GitHub release; the home page's "Dev build" section (`dev-build.js`)
  resolves to the newest dev build.
- Lighthouse performance and accessibility ≥ 95.
