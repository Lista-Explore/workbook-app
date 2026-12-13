# LMS Workbook

This project builds interactive workbooks that can be authored in the Builder and pasted into an LMS as readable HTML.

## Project map

- `builder/` — workbook authoring UI, preview, publish panel, and FIT stylesheet.
- `src/` — shared runtime, field renderers, persistence, validation, scoring, and PDF support.
- `test/unit/` — fast runtime and publishing tests.
- `test/e2e/` — browser-level Builder and LMS behavior tests.
- `docs/COLOUR-USE-RULES.md` — the current FIT LMS colour contract.
- `docs/BRAND-ARCHITECTURE.md` — rules for adding future brands without coupling them to FIT.

## Development

```sh
npm install
npm test
npm run check:lms-output
npm run dev
```

## Publishing contract

Published LMS HTML must be portable and brand-switchable. Brand colours are referenced through CSS custom properties using the brand namespace, for example `var(--savanna-fit-primary)`. Generated HTML must not contain hard-coded hex, RGB, HSL, or legacy `--color-*` values.

Keep the publishing path readable: block markup is emitted on separate non-empty lines, blank titles and labels do not create empty semantic tags, and repeated publish/import/publish cycles must remain stable.

## Adding a brand

Read `docs/BRAND-ARCHITECTURE.md` before adding a second brand. A brand should provide its own token namespace and assets while reusing the shared renderer, serializer, runtime behavior, and tests.
