# Contributing

Thank you for helping maintain LMS Workbook. Keep changes small, explicit, and easy for a future human or AI contributor to understand.

## Before changing code

1. Read `README.md`.
2. Read `docs/BRAND-ARCHITECTURE.md` for brand, asset, or visual changes.
3. Read `docs/COLOUR-USE-RULES.md` for any colour or LMS-output change.
4. Identify whether the change belongs to the shared runtime or one brand.
5. Check the current branch and working tree before editing.

## Development checks

Run these before opening a pull request:

```sh
npm run check:lms-output
npm test
```

Run `npm run test:e2e` when changing Builder interactions, publishing, browser rendering, or LMS hydration.

## Change rules

- Do not mix unrelated refactors with a feature or brand change.
- Preserve existing user-authored workbook data and import/export behavior.
- Keep published LMS HTML readable, multiline, and free of empty output lines.
- Omit empty semantic elements rather than emitting empty tags.
- Use namespaced brand tokens; do not introduce generic or hard-coded brand colours.
- Keep brand assets isolated in brand-specific directories.
- Add or update tests for behavior changes and output-contract changes.
- Do not commit secrets, credentials, generated local state, or personal data.

## Pull requests

Use the pull-request template. Explain the user-visible result, files changed, tests run, and whether the shared layer or a specific brand is affected.

Pull requests must pass the repository quality workflow before merging. Changes to `main` should be made through a reviewed pull request.
