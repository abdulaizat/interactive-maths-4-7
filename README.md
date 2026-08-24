# Interactive Maths 4–7 — brand site

A static, zero-dependency promotional site for the app. No build step, no
package manager, no backend, no paid services — it matches the app's own
cost ceiling.

## Where it lives

| Where | URL | Cost |
|---|---|---|
| GitHub Pages (public) | https://abdulaizat.github.io/interactive-maths-4-7/ | free, no server |
| Claude Artifact (private until shared) | https://claude.ai/code/artifact/b633a0ff-e5d8-4698-8a21-6d121c90e922 | free |

Both are static hosting: there is no server to pay for, patch or keep alive.
GitHub Pages serves the repo `abdulaizat/interactive-maths-4-7` from `main` at
the repository root, with HTTPS enforced and a `.nojekyll` marker so the files
are served exactly as committed.

**To publish a change:** edit the files here, then

```bash
bash web/deploy.sh          # mirrors this folder to the Pages repo and pushes
bash web/build-standalone.sh  # regenerates standalone.html and artifact.html
```

**Custom domain later** (the only thing that ever costs money — the domain
itself, roughly RM50–60/year, and it is optional): add a `CNAME` file
containing the domain to the Pages repo, point a `CNAME` DNS record at
`abdulaizat.github.io`, and GitHub issues the TLS certificate free.

## Preview locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000 --directory web
# then visit http://localhost:8000
```

## Files

| Path | What it is |
|---|---|
| `index.html` | The whole page. Motif SVGs are inline sprites at the top. |
| `assets/styles.css` | All styling. Brand tokens are CSS variables in `:root`. |
| `assets/app.js` | Language toggle, tabs, scroll reveals, ten-frame demo, form. |
| `assets/favicon.svg` | The wau-kite mark. |
| `standalone.html` | Generated. The whole site as one portable file. |
| `artifact.html` | Generated. The same page, headless, for Artifact publishing. |
| `deploy.sh` | Mirrors this folder to the GitHub Pages repo. |
| `build-standalone.sh` | Regenerates the two generated files above. |

## Brand notes

- **Palette** is taken from the app's own `WorldIdentity.kt`: batik indigo
  `#151F46` dominant, warm rice paper `#FFF6E8` ground, market gold, rambutan
  red, kuih pink, pandan green, teal, mangosteen.
- **Type**: Baloo 2 (display, rounded and cheerful), Lexend (body, drawn for
  early reading proficiency), Caveat (handwritten accents).
- **Bilingual**: every visible string carries `data-en` and `data-ms`. The
  toggle warns in the console if one is missing — the same rule the app
  enforces at build time. Add both when you add copy.
- **Claims**: the copy deliberately avoids claiming Ministry of Education
  endorsement and never presents app records as official PBD levels.

## Placeholders to fill before launch

- Google Play store URL on the two `#get` buttons and the hero badge.
- Social links (`#` hrefs) and the `@matematik47` handle.
- Legal pages: privacy policy, terms, children's data, curriculum sources.
- Support address `hello@interactivemaths47.my`.
- The launch-list form is client-side only; wire it to whatever free list
  provider you choose, or replace it with a mailto link.

## Performance notes

The site is deliberately cheap to render — it is aimed at the same low-end
Android hardware the app targets, and was tuned on an 8-thread i5-8350U with
5.8 GiB of RAM.

- No framework, no bundler, no runtime dependency. Four files, ~60 KB total
  before compression; one Google Fonts request.
- The hero atmosphere is layered static radial gradients. An earlier version
  used an animated 70px-blur conic gradient across the whole viewport, which
  repainted every frame on the integrated GPU; the look survived, the cost
  did not.
- Ambient loops (the floating phone, the world-name ticker) are suspended by
  `IntersectionObserver` when off screen, and on `visibilitychange` when the
  tab is hidden — an idle tab costs zero frames.
- Below-the-fold sections use `content-visibility: auto`, so their layout and
  paint are skipped until scrolled near.
- The scroll handler is coalesced into one `requestAnimationFrame` per frame.
- `prefers-reduced-motion: reduce` disables every animation outright.
