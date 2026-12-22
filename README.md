# Jaii Mukundh A — Portfolio

Personal portfolio for Jaii Mukundh A: backend engineering, applied ML, and IEEE AIEI 2027 research. Static GitHub Pages site with hand-built SVG artwork and transform-only transitions.

**Live:** https://jaiimukundh.github.io/

## Stack

Static GitHub Pages deployment with no build step:

- `index.html` — markup for five sections: Home (port terminal), Research, Projects, About, Contact.
- `style.css` — theme, responsive layouts, and transition styling. Self-hosted SIL OFL-1.1 Latin variable fonts in `fonts/`.
- `motion.js` — ambient dust canvas, decorative line work, and the layered terminal-to-rail premiere (about 6 seconds).
- `scene.js` — section state machine, gesture and keyboard navigation, transitions, project demos, paper reader, and email copy.
- `assets/` — original SVG illustrations and header logo (`hero-scene.svg`, `premiere-*.svg`, `logo.png`, `logo-mark.svg`).
- `favicon.svg` — JM monogram favicon.
- `paper-pages/`, `paper.pdf`, `resume.pdf`, `resume-ml.pdf` — paper reader pages, IEEE AIEI 2027 paper, and résumés.

## Navigation

- Scroll or swipe: the first distinct gesture after arriving is ignored; the next distinct gesture moves to the next or previous section.
- Arrow keys / Page Up / Page Down / Space: direct section navigation. Left and Right switch projects while on Projects.
- Nav buttons, the step button, and the header logo jump directly to a section.
- Pause (`Ⅱ Pause`) freezes transitions and ambient motion. `prefers-reduced-motion` starts paused with instant section changes.
- Research opens a 7-page paper reader (scroll / arrow keys to turn pages, zoom, PDF link).

## Content

- **Research:** *Building Resource-Efficient Structured Event Extraction Systems with Small Language Models* — Jaii Mukundh A, Anuj Kumar, Suresh Srinivasan — accepted at IEEE AIEI 2027. 30 annotated reports, 83.71% overall F1, schema-validated outputs.
- **Projects:** Supply-chain event extraction (83.71% overall F1), MLPlatform (pod failover, recovery in about 10 seconds), Exam booking portal (in progress), RouteSentinel (100 passing tests). Each has an interactive example.
- **About:** MIT Manipal (computer science), IIT Madras (data science), FORMCEPT internship (May–July 2026, deep learning & LLM engineering).
- **Contact:** email (`ajaiimukundh@gmail.com`), GitHub, LinkedIn, and copy-email button.

## Local preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. The site also works when opened directly from disk (`file://`).

## Checks

Test over HTTP and directly from disk: section transitions via wheel, swipe, keyboard, nav buttons, and step button; project carousel and demos; paper reader and zoom; copy email; pause; reduced motion; and layouts from 320×568 to 1920×1080 with no internal section scrolling.
