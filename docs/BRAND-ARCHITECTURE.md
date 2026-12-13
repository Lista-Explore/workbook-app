# Multi-brand architecture

The workbook application is a shared product with brand-specific presentation. FIT is the first brand, not the permanent application identity.

## Separation of responsibilities

### Shared application layer

The shared layer owns:

- workbook configuration and persistence;
- field behavior and validation;
- sections, columns, tabs, scoring, and PDF behavior;
- HTML serialization and empty-line rules;
- accessibility attributes and runtime hydration;
- brand-neutral structural class names such as `lms-workbook`, `wb-field`, and `wb-section`.

The shared layer must not embed FIT colours, FIT image URLs, FIT names, or FIT-specific cover/banner markup unless that feature is explicitly part of a brand configuration.

### Brand layer

Each brand owns:

- a unique CSS custom-property namespace;
- its palette and semantic token values;
- fonts and font-loading policy;
- logo, icon, cover, banner, footer, and other image assets;
- brand-specific presentation classes;
- optional cover-page and banner composition;
- optional PDF branding values where the PDF is intentionally brand-specific.

FIT currently uses the `savanna-fit` namespace. A future brand must use a distinct namespace, such as `savanna-brand2`, and must never redefine FIT tokens under a different meaning.

## Brand contract

A brand package should expose the same semantic roles where possible:

- `light`;
- `primary`;
- `secondary`;
- `tertiary`;
- `accent`;
- interaction hover/focus variants;
- darker text variants;
- 40, 60, and 80 tint variants;
- neutral light background;
- digital/link colour;
- font family;
- logo and icon assets;
- optional cover, banner, header, footer, and character assets.

The public names must be namespaced. For example:

```css
:root {
  --savanna-brand2-primary: #123456;
  --savanna-brand2-light: #ffffff;
  --savanna-brand2-primary-80: #dfe8ef;
  --savanna-brand2-font-family: "Example Sans", sans-serif;
  --savanna-brand2-cover-image: url("/assets/branding/brand2-cover.png");
}
```

Published HTML should reference the active brand contract, never a generic `--color-primary` token. The active brand stylesheet supplies the values.

## Asset rules

- Keep brand assets under a brand-specific directory, for example `assets/brands/fit/` and `assets/brands/brand2/`.
- Do not overwrite FIT assets when adding another brand.
- Use stable, descriptive asset names: `cover`, `header`, `footer`, `logo-primary`, `logo-light`, and purpose-specific icons.
- Keep asset URLs in the brand stylesheet or brand configuration, not scattered through renderers.
- A missing optional asset must result in omitted markup or a deliberate neutral fallback, not a broken image.
- Cover and banner composition belongs to the brand layer; workbook structure belongs to the shared layer.

## Adding Brand 2 or later

1. Create the brand token and asset package.
2. Map every shared semantic role to a namespaced brand token.
3. Add brand-specific styles without changing shared field markup unless the visual requirement cannot be expressed by the existing contract.
4. Add brand fixtures covering colours, fonts, logos, cover, banner, and footer assets.
5. Verify published HTML contains the active namespace and no hard-coded colour values.
6. Verify FIT output is unchanged.
7. Verify publish/import/publish remains stable for both brands.

## Human and AI contribution rules

- Read this document and `docs/COLOUR-USE-RULES.md` before changing brand presentation.
- State whether a change belongs to the shared layer or one brand.
- Prefer semantic token names over visual names such as `blue`, `pink`, or `dark-green`.
- Do not infer a missing token from a nearby colour. Add or request an explicit semantic mapping.
- Keep brand-specific decisions documented near the brand package.
- Add or update tests when a brand contract changes.
- Do not mix a brand migration with unrelated renderer, field, or layout changes.
