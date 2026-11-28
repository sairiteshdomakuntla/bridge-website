# Bridge — Design System (website sets the brand)

Source of truth for the Bridge brand. Built for the marketing site first;
the Android + Windows app theme should be moved to match it later.
All values exist as CSS custom properties in `src/styles.css`.

Design read: consumer product-launch landing for Android + Windows users,
Apple-keynote premium-consumer language, native CSS + scroll reveals +
characterful type. Dials: VARIANCE 7 / MOTION 6 / DENSITY 3.

## Product truth (what the site may claim)

Source: `android-continuity/PROTOCOL.md`, `DECISIONS.md`. Reference only.

- Clipboard text + images, both directions, history on both sides. Android 10+
  focus rules mean one **Sync Now** tap after copying on the phone.
- Files either way in original quality (64 KB chunks, SHA-256 verified).
- Notifications from any notifying app surface on Windows with inline
  **reply + dismiss** (Android notification-listener, revocable any time).
- Phone as remote: trackpad (~60 Hz deltas), left/right click, natural
  two-finger scroll, typed text + Enter/Backspace/Space, media
  play-pause/next/previous/volume/mute, sensitivity 0.5–3.0 (default 1.8).
- Phone as wireless HD webcam over WebRTC on the same LAN
  (shows as “Bridge Phone Camera”, front/back switch).
- Ring phone ~15 s at max volume even on silent + live battery (event-driven).
- Pairing: QR holds IP + port + fresh 256-bit secret; everything after is
  AES-256-GCM over Socket.IO on port 4000. Keys in OS keychain / Keystore.
- Sign in once, direct Wi-Fi sync, no cloud relay, no tracking. Same Wi-Fi required.
- Needs Windows 10/11 + Android 8.0+.
- **Do not claim phone-as-microphone.** `mic-signal` is parked in the protocol.

## Principle

Bridge is plumbing people trust. The interface is quiet paper and ink;
**colour means state**. One system across the website, the Android app
(`bridge_app/lib/theme/bridge_theme.dart`, `BridgePalette`) and Bridge for
Windows (`bridge-agent/src/style.css`).

## Color

Ink is the navy of the logo; accent is the logo blue. All text pairings
are ≥ 4.5:1 on paper, surface and wash.

| Token | Light | Dark (apps) | Use |
|---|---|---|---|
| paper / canvas | `#F4F5F7` | `#0B0F17` | page background |
| surface | `#FFFFFF` | `#141A26` | groups, inputs |
| wash / sunken | `#EBEDF1` | `#1B2231` | wells, tracks, tags |
| line | `#E1E4EA` | `#232B3A` | hairlines |
| line-strong | `#C9CED8` | `#34405A` | control borders |
| ink | `#111A2C` | `#E9ECF2` | text, primary buttons |
| ink-2 | `#475166` | `#A9B1C1` | secondary text |
| ink-3 | `#5F697C` | `#8B94A6` | captions |
| accent | `#1D56D1` | `#7FA6FF` | links, focus, selection, progress |
| ok / live | `#147346` | `#4CCB8A` | connected, success only |
| warn | `#975400` | `#F0B054` | needs attention |
| bad / danger | `#B3261E` | `#F38B80` | errors, destructive actions |

Rules: primary buttons are ink (inverted in dark mode). No gradients,
glows, glass, dot grids or decorative spec labels. Depth comes from 1px
hairlines; only floating layers (dialogs, menus, the hero product shot)
get a shadow.

## Type

**Instrument Sans** everywhere (OFL). Website via
`@fontsource-variable/instrument-sans`; Android bundles static
400/500/600/700 instances; Windows bundles the variable woff2. Figures that
change in place (IPs, %, sizes, counts) use tabular numbers. Sentence case
everywhere, no all-caps eyebrows, no em-dashes in UI copy.

Scale: website hero 40–64/1.02, section 30–38/1.1. App: display 32,
title 24, headline 17, body 15, small 13, tag 12.

## Spacing / layout

4pt base. Website max `1120px`, gutter 24 (18 phones). Android gutter 20,
28 between groups. Grouped lists (one surface, inset hairline dividers)
are the default container in the apps; cards are not stacked for their
own sake.

## Radius

Tags 6 · controls and buttons 12 (website 12, Windows 8) · groups 16 ·
sheets and the closing panel 24.

## Motion

`cubic-bezier(0.22, 1, 0.36, 1)`, 160–260 ms, state changes only.
Nothing loops for decoration (no pulsing dots, marquees or rotating
headlines); spinners only while work is actually happening. Respect
`prefers-reduced-motion` / Android "remove animations".

## Voice

Short, confident, specific. Numbers with units beat adjectives.
One CTA label per intent per mode: “Join the waitlist” everywhere in
waitlist mode; OS-specific download labels in public mode.
