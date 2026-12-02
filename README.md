# Silk Vision — Ectropion page (staging)

The ectropion treatment page, built on the entropion page's design so the two
eyelid-condition pages match. The copy is the brief's website content, word
for word, from "Ectropion Treatment in Northern Virginia" to the closing call.

Staging URL: https://imageworksc.github.io/silkvision-ectropion/
Live URL (planned): https://www.silkvision.net/ectropion-treatment-northern-virginia

## Structure

```
index.html
css/   fonts → tokens → base → menu → components → sections → type → motion
js/main.js  js/menu.js
fonts/  images/  favicons  .nojekyll
```

Shared with the entropion page: the CSS and JS, the header, footer, sticky
call bar and every section pattern. Added for this page, at the end of
`css/components.css` ("The ectropion set"):

- the hero tagline under the H1,
- `.signs--six`, the symptoms list in two columns of three,
- `.urgent__list`, the prompt-care signs with their lead-in line,
- `.offices` / `.office-entry`, the two offices in the locations section,
- `.disc-mark`, the white icon in a plum disc (locations and recovery),
- `.duo`, short lists beside their marks (watery and dry),
- `.trio`, the three recovery paragraphs side by side under their discs,
- `.compare--second`, the comparison with the plum column on ectropion.

The hero photograph (`hero-drops-1800.jpg`, `hero-drops-3000.jpg` from 1920
wide and `hero-drops-4400.jpg` from 3200 wide) comes from silkvision.net: a
close crop of a woman putting in eye drops, her lower lid pulled down.

The evaluation keeps the entropion page's photograph, served at full size
(1400px) from the practice's Cloudinary, cropped to show more of Dr. Silk.
The other two section photographs come from silkvision.net:
`surgical-team.jpg` (Dr. Silk and his team in the surgical suite) and
`eye-patch-close.jpg` (what to expect: a close crop of a patient with an eye
patch after surgery). Both run landscape (`.frame--wide`, 4:3), with 2400px sources
for large screens.

`images/ectropion-diagram-v2.webp` is the entropion diagram with the lower
lid turned outward, mirrored to face right, its labels on the right and the
title changed to match. It sits left of the copy from 60rem.

The JSON-LD is the brief's schema. The FAQ answers in it match the page word
for word; keep them in step.

## Menu

The header is the new Silk Vision navigation from `silk vision/site/polished.html`
(the client's menu, word for word): `css/menu.css` is its stylesheet as it stands
and `js/menu.js` its script in ES2015. Here, the two Ectropion rows (Eye Care and
Cosmetics) link to this page. Poppins 500, which the menu uses, is served from
`fonts/poppins-500-latin.woff2`. It is staging only: in Drupal the field holds
`main` and the sticky call bar, and the site keeps its own header.

## Running inside Drupal

The live page sits in a field of the silkvision.net theme, not on its own.
These rules keep it measuring the same in both places:

- `1rem = 10px`. The theme sets `html { font-size: 62.5% }`, and `base.css`
  sets the same value, so staging matches. Media queries stay on the
  browser's 16px, so `48rem` in a query still means 768px.
- The page wrapper is `#sv-main`. Never use `id="main"` or the class
  `section`: the theme caps both at 1000px.
- `#sv-main` clears floats. The theme's main menu hangs 4px below the header
  and would otherwise narrow the hero.
- Anything the page adds to the field needs the `html-wrapper` class, or the
  theme recolours its links. `main` and `.sticky-cta` both carry it.
- Element-level rules are scoped with `:where(.field-html-code)`, so they
  don't reach the site's header and footer. `index.html` has the same
  wrapper. Keep it inside `:where()` so no `!important` is needed.
- No inline width patches in the field. If one seems needed, the fix belongs
  in these files.

Tested inside a copy of the live silkvision.net page on 2026-12-01: staging
and Drupal match element for element at 390, 768, 1440, 1920 and 2560.
The theme also carries `.measure.is-in { color: var(--text-soft) }`; this
page sets the same colour itself, so it does not depend on that rule.

Before handing off, test the page inside a copy of a live Silk Vision page,
at 390, 768, 1440, 1920 and 2560 wide. Staging alone won't show these
conflicts.

## Pending

- [ ] Add the page to the menu: Procedures & Services → Eyelid Conditions →
      Ectropion Treatment, beside Entropion Treatment.
- [ ] Upload the hero and section photos to Cloudinary (`dsjbq35es`) and swap the
      local `images/*` paths, including `og:image`.
- [ ] Confirm the practice is happy to show the team photograph here.
- [ ] Remove `<meta name="robots" content="noindex, nofollow">` at go-live.
