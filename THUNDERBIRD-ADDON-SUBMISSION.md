# Thunderbird Add-on Submission Notes

## Correct submission destination

Submit this add-on through the Thunderbird Add-ons developer hub:

https://addons.thunderbird.net/en-US/developers/

Choose the option to submit the extension for Thunderbird. Do not use the generic addons.mozilla.org self-distribution signing endpoint or the Firefox `web-ext sign` flow for this build.

## Why this add-on needs Thunderbird review

The Conversations extension uses Thunderbird Experiment APIs declared under `experiment_apis` in `addon/manifest.json`. These APIs are used by the existing product functionality to access Thunderbird internals that are not exposed through standard MailExtension APIs.

Do not remove `experiment_apis` or the implementation files as a signing workaround. Doing so would break core Conversations features. Thunderbird's add-on review policy explicitly routes add-ons containing Experiments to manual review.

## Build reproduction

- Node.js: 26.13.x
- Install dependencies: `npm ci --force`
- Run checks: `npm test`
- Build the production XPI: `npm run prod`
- Expected output: `conversations.xpi`

The GitHub Actions workflow runs the same checks and build, and publishes both the XPI and a ZIP archive of the human-readable tracked source.

## Reviewer notes

Please review the declared Experiment APIs as part of the Thunderbird-specific manual review. They are part of the existing Conversations implementation and are not intended to bypass review or conceal functionality.
