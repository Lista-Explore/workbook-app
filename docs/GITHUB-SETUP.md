# GitHub repository setup

This file records the GitHub settings needed to make the repository safe to hand over and maintain.

## Branch protection for `main`

Configure a branch rule or ruleset for `main` with:

- Require a pull request before merging.
- Require at least one approving review.
- Dismiss stale approvals when new commits are pushed.
- Require conversation resolution before merging.
- Require the `Quality checks / test-and-check` status check.
- Require branches to be up to date before merging.
- Block force pushes and branch deletion.
- Allow direct pushes only for an explicitly maintained release process.

The exact reviewer or team should be selected by the repository owner in GitHub. Do not encode personal accounts in project code.

## GitHub Pages

The existing `.github/workflows/pages.yml` deploys the `main` branch through GitHub Pages. Keep the `github-pages` environment protected according to the organisation's release policy.

## Actions

The quality workflow runs on pull requests and pushes to `main`. The Pages workflow also validates the LMS output contract and unit tests before deployment.

Do not add write permissions to the quality workflow. Keep secrets out of workflow files and repository content.

## Ownership

`.github/CODEOWNERS` provides a repository-level default owner and identifies high-risk publishing, runtime, brand, and documentation paths. Update it when the repository moves to a maintained team.

## Handover checklist

- Confirm the repository owner or team in `CODEOWNERS`.
- Confirm branch protection and required status checks.
- Confirm GitHub Pages source and environment protection.
- Confirm the active Node.js version and dependency update process.
- Confirm who maintains FIT assets and who approves future brands.
- Confirm no credentials or personal data are committed.
