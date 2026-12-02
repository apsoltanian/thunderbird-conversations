# Thunderbird Add-on Submission Notes

## Submission status and portal

Submit Thunderbird add-ons through the official Thunderbird Add-ons (ATN) developer portal, not Firefox AMO:

https://addons.thunderbird.net/en-US/developers/

For an internal/private company add-on, choose self-distribution ("On your own") rather than public listing. The ATN review policy states that private add-ons may be uploaded for self-distribution. This does not guarantee approval or signing.

This fork declares seven custom Experiment APIs in `addon/manifest.json` (`conversations`, `convCalendar`, `convCompose`, `convContacts`, `convGloda`, `convMsgWindow`, and `convOpenPgp`). Their presence can trigger manual review. They must not be removed as a superficial workaround because existing Conversations functionality depends on them. Reviewers may reject an Experiment if equivalent functionality is available through a built-in WebExtension API; this is a review question, not a blanket claim that every Experiment is automatically rejected.

Provide a human-readable source archive and reproducible build instructions with the submission. Do not claim that the XPI is signed or approved until ATN returns the signed package.

Policy references:

- https://github.com/thunderbird/atn-review-policy
- https://thunderbird.github.io/webext-docs/

## Manifest and identity

- Add-on name (English): STIHVAC Conversations for Thunderbird
- Current add-on ID: `stihvac-conversations@corp.stihvac.com` (unique STIHVAC identity).
- This is a separate add-on identity from upstream Conversations. Existing upstream installations will not update in place; deployment must handle migration and avoid leaving both add-ons enabled.
- Manifest uses `browser_specific_settings.gecko`.
- Version: `4.3.22`
- Supported Thunderbird range: `153.0a1` through `162.0a1`.

## Build reproduction

- Node.js: 26.13.x
- Install dependencies: `npm ci`
- Run checks: `npm test`
- Build the production XPI: `npm run prod`
- Expected output: `conversations.xpi`

The GitHub Actions workflow runs the same checks and build, refreshes the dependency lockfile using compatible security fixes, and publishes:
- `conversations-newest-first-xpi`: the production XPI
- `conversations-source-code`: a ZIP archive of the tracked human-readable source

The most recent successful build run is linked from the repository's Actions page. The CI XPI is unsigned and must not be deployed as a signed release.

## Reviewer notes

The fork is named **STIHVAC Conversations for Thunderbird** to distinguish it from the upstream add-on. The change adds configurable newest-message-first ordering.

The add-on retains the upstream Conversations Experiment APIs because existing functionality depends on them. Any future review request must explicitly address the current Thunderbird policy restriction on new Experiment API submissions.
