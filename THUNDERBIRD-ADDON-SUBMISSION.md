# Thunderbird Add-on Submission Notes

## Current submission blocker

Do not submit this version to the Firefox AMO upload page:

https://addons.mozilla.org/en-US/developers/upload/

The correct Thunderbird add-on portal is:

https://addons.thunderbird.net/en-US/developers/

However, the current Thunderbird add-on validator explicitly rejects new submissions containing custom Experiment APIs, except unmodified copies of the latest published drafts from:

https://github.com/thunderbird/webext-experiments

This fork currently declares seven custom Experiment APIs in `addon/manifest.json`:

- `conversations`
- `convCalendar`
- `convCompose`
- `convContacts`
- `convGloda`
- `convMsgWindow`
- `convOpenPgp`

These are not interchangeable with the published draft APIs. Do not remove them as a superficial workaround: existing Conversations functionality depends on them.

Before attempting an ATN upload, obtain confirmation from the Thunderbird Add-ons team about whether an exception or privileged signing route is available for this existing fork. The public review policy says internal/private add-ons should not be publicly listed; it does not establish that a self-service signing route is available for this privileged add-on.

Policy and validator references:

- https://github.com/thunderbird/webext-linter/blob/main/assets/registry.yaml
- https://github.com/thunderbird/atn-review-policy
- https://thunderbird.topicbox.com/groups/addons/T6ff545fb6d479da5/temporary-pause-on-new-experiment-api-add-on-reviews

## Manifest and identity

- Add-on name (English): STIHVAC Conversations for Thunderbird
- Current add-on ID: `gconversation@xulforum.org` (inherited from the upstream Thunderbird Conversations add-on).
- This ID must not be used for an independently distributed STIHVAC fork unless the upstream listing owner authorizes it. A private fork needs a unique ID on a domain controlled by STIHVAC. Changing the ID makes it a separate add-on; it will not update an existing upstream installation in place.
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
