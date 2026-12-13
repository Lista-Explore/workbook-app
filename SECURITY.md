# Security policy

## Reporting a vulnerability

Do not open a public issue for a security vulnerability. Report it privately through the repository owner's configured GitHub security reporting channel or security contact.

Include:

- affected file, feature, or published output;
- reproducible steps or a minimal example;
- impact and likely attack path;
- suggested mitigation, if known.

Remove credentials, learner data, personal data, and private LMS content from reports.

## Security expectations

- Treat pasted LMS HTML, workbook content, imported PDFs, and editor content as untrusted input.
- Preserve sanitization and do not weaken DOMPurify or upload restrictions without a security review.
- Do not commit secrets, tokens, credentials, or private asset URLs that require authentication.
- Keep GitHub Actions permissions minimal.
