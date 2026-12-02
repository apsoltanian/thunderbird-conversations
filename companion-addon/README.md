# STIHVAC Conversations Enhancer

A separate Thunderbird add-on that adds one persistent option for the Conversations add-on:

- **Show newest message first** — reverses the visual order of the message list.
- Disabled by default. On a fresh installation, the settings page opens automatically so the user can choose whether to enable it.
- Does not edit message data, message bodies, quotes, or attachments.

## Compatibility

- Thunderbird 128 or later (Experiment API required).
- Designed to complement Conversations, not replace or fork its runtime code.

## Implementation note

The current implementation uses CSS flex ordering on Conversations' message list. It deliberately leaves the React-managed DOM and Redux message array untouched. The visual order changes without changing message data. Keyboard traversal and some scroll-to-message behavior may still follow the underlying chronological DOM order; validate these on the target Thunderbird/Conversations build before organization-wide rollout.

## Install

Build a ZIP/XPI containing the contents of this directory (the manifest must be at the archive root), then install it in Thunderbird using Add-ons Manager > Install Add-on From File.

The add-on uses a Thunderbird Experiment API and therefore requests **Have full, unrestricted access to Thunderbird, and your computer**. This is required for observing Conversations windows and applying the stylesheet.

## Development

The add-on is isolated under companion-addon/ on its own branch. No files in the Conversations add-on itself are changed.
