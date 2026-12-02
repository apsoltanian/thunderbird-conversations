# Thunderbird Add-on Submission Notes

## Submission destination and distribution choice

Submit this Thunderbird extension through the Thunderbird Add-ons developer hub:

https://addons.thunderbird.net/en-US/developers/

This is not the Firefox AMO upload page at addons.mozilla.org.

Because this fork is intended for private/internal distribution, choose **On your own** (self-distribution) if that option is presented. Do not request public listing on ATN for an extension intended only for internal use. The Thunderbird review policy says internal/private add-ons may not be listed publicly and may instead be uploaded for self-distribution.

The add-on still needs the Thunderbird signing/review path. Do not use the Firefox AMO signing endpoint or `web-ext sign` for this XPI.

## Why this add-on needs Thunderbird review

The Conversations extension uses seven Thunderbird Experiment APIs declared under `experiment_apis` in `addon/manifest.json`. These APIs are used by existing product functionality to access Thunderbird internals that are not exposed through standard MailExtension APIs.

Do not remove `experiment_apis` or its implementation files as a signing workaround. That would break existing Conversations functionality. Thunderbird's review policy requires manual review for add-ons containing Experiments.

The manifest uses `browser_specific_settings.gecko` for the add-on ID and Thunderbird compatibility range, as required by current Thunderbird add-on documentation.

## Build reproduction

- Node.js: 26.13.x
- Install dependencies: `npm ci --force`
- Run checks: `npm test`
- Build the production XPI: `npm run prod`
- Expected output: `conversations.xpi`

The GitHub Actions workflow runs the same checks and build, and publishes:

- `conversations-newest-first-xpi`: the production XPI
- `conversations-source-code`: a ZIP archive of the tracked human-readable source

When asked for source code during submission, provide the source archive and these reproduction instructions. Do not submit only the built XPI if the submission form requests the source archive.

## Reviewer notes

Please route this version for manual Thunderbird review. It contains the existing Conversations Experiment APIs and requests the corresponding full Thunderbird access because the APIs interact with Thunderbird internals.

The fork is named **STIHVAC Conversations for Thunderbird** to distinguish it from the upstream add-on. The change adds the configurable newest-message-first behavior. Please verify that:

1. The add-on installs and starts on the declared Thunderbird versions.
2. Existing Conversations functionality remains operational.
3. The newest-message-first setting is available to the user and its selected behavior is respected.
4. The Experiment APIs are limited to the functionality required by Conversations.
