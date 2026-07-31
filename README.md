# Okietronics

A pretend business, built in public.

Okietronics is a practice run: a real engineer with a real skill set — 25 years of PCB design
and embedded firmware — working out whether there's a real consulting business in legacy
hardware modernization. The point is to sharpen the ideas without drowning in the
administrative minutia of actually forming a company.

**The website is the container, the crucible, and the workshop.** There's no separate `docs/`
folder holding the thinking — the thinking *is* the site. Working documents live in
[`site/workshop/`](site/workshop/) with their open questions and rejected ideas left visible,
and the dated record of building it lives in [`site/log/`](site/log/).

## Layout

```
site/
├── index.html              home — the pitch
├── styles.css              all styles; palette documented at the top
├── theme.js                theme toggle + footer year
├── favicon.svg
├── services/               what the practice would take on
├── about/                  the 25 years, and why legacy work specifically
├── workshop/               ← the crucible
│   ├── index.html          how to read these
│   ├── positioning/        what am I actually selling?
│   ├── who-is-this-for/    six candidate buyers, scored
│   ├── pricing/            the arithmetic of not going broke
│   └── service-ideas/      what made the cut, and what didn't
└── log/                    dated, append-only
.github/workflows/pages.yml deploys site/ on push to main
```

## Conventions

- **No build step.** Plain HTML and CSS. Every path is relative, so the site works both from
  the filesystem and at a project-Pages base path like `/Okietronics/`.
- **Header, footer, and banner markup are duplicated per page.** That's the cost of no
  toolchain. It's fine at nine pages. Past ~15 log entries, move to
  [11ty](https://www.11ty.dev/) — the CSS and markup carry over unchanged.
- **Workshop pages get revised; log entries don't.** A log entry is what was believed on that
  date, which is what makes it possible to notice later that it was wrong.
- **Callouts mean things.** `.callout.q` is an open question, `.callout.decided` is settled
  with reasoning attached, `.callout.dropped` is an idea that didn't survive. Dropped ideas
  stay on the page — they explain the chosen option better than the chosen option does.
- **Status chips**: `raw` → `thinking` → `settled`.

## Running it

```powershell
python -m http.server 8000 --directory site
```

<http://localhost:8000>

## Deploying

Push to `main`. The workflow publishes `site/` to GitHub Pages.

One-time setup: **Settings → Pages → Source: GitHub Actions**. The repo must be public for
Pages on a free plan.

## Placeholders

Real-world facts that this repo doesn't have are marked `TODO` in the HTML — name, city,
contact address, toolchain, bench equipment, and the domains worked in.

```powershell
Select-String -Path .\site\ -Include *.html -Recurse -Pattern 'TODO|\[Your Name\]'
```

The biggest gap isn't any of those. It's that there's no published proof of 25 years of work
anywhere on the site yet — see the [log](site/log/).
