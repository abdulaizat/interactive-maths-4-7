# Interactive Maths 4–7 — brand site

A static, zero-dependency promotional site for the app. No build step, no
package manager, no backend, no paid services — it matches the app's own
cost ceiling.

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
