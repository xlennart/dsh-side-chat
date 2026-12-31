# Changelog

## 1.2.5 (2026-12-31)

- Add DSH 0.4.0-rc.2 to the supported Web versions while retaining 0.4.0-rc.1. No compatibility exemption is required.
- Check the package and lockfile against both release candidates.

## 1.2.4 (2026-12-28)

- Support DSH 0.4.0-rc.1 without a version exemption. Use a cancellable browser timeout so Web can activate Side Chat without the timer service.
- Retain the conversation facet for both split and sidebar views so DSH renders live replies and history.
- Follow the parent session's workspace when multiple workspaces share a directory. Keep existing side session ownership.
- Restore the context tool on Web-owned agents and use native workspace deletion when available.

## 1.2.3 (2026-11-29)

- Publish as @xlennart/dsh-side-chat to avoid the unrelated unscoped npm package; preserve runtime identifiers and retained sessions. Add direct Release URL installation and correct tgz upgrade instructions (issue #3).
- Register the built browser module under the scoped package id expected by the host boot roster; exercise the actual bundle registration in the package-identity regression.
- Add an opt-in GitHub Actions npm trusted-publisher workflow with exact tag/version checks. Configure the trusted publisher before manually dispatching it for a future release.
- Verify compatibility with official DSH 0.2.2-rc.5 through an isolated Web profile and the packaged plugin.
- Align the embedded side pane's native transcript and composer width axis with the main pane, including 16px composer clearance and measured adaptive width. Keep embedded occurrence semantics for native paste routing.
- Preserve the existing 41 passing tests; verify quote acceptance, parent-context tool execution, retained history, main-draft isolation and 1908px/900px UI geometry through ego-browser.
- Record exact target identity, applicable upstream changes and local environment diagnostics in docs/compatibility/dsh-0.2.2-rc.5.md.

## 1.2.2 (2026-11-05)

- Forward DSH 0.2.2 Host acceptance callbacks through the Side Chat prompt projection so the native composer settles before the message echo.
- Retire only accepted quotes, preserve quotes added during a send, and keep rejected or cancelled drafts and references intact.
- Keep side Sessions executable by unarchiving them on open; hide their sidebar rows through a public slot instead of archival.
- Reuse the native Session header in the side pane and remove the obsolete 24px bottom offset, aligning both composers and headers.
- Read the new persistence snapshots through header and location; restore retained and cold-parent Sessions and support artifact deletion after removal of locate().
- Supply a model route fallback when resuming a blank retained side; recorded selections and requests keep native precedence.
- Add thirteen behavioral regressions for submission, persistence, retention, model fallback, deletion, sidebar identity and unload ownership.
- Align the documented Node minimum and CI with the target DSH requirement (Node 24.9+).
- Record the exact DSH 0.2.2-rc.1 compatibility checks and remaining verification limits in docs/compatibility/dsh-0.2.2-rc.1.md.

## 1.2.1 (2026-09-30)

- Restore compatibility with official DeepSeek Harness `0.2.0-rc.1` after the legacy client runtime and `conversation` slot were removed.
- Render the side Session through the new public `conversation.content` Component Factory and `SessionProvider`, while retaining the DSH 0.1 compatibility path.
- Remove the obsolete `@deepseek-ai/dsh-client-runtime` module-table dependency and add DSH engine compatibility metadata.
- Normalize source newlines in the formal package builder so clean Windows worktrees build deterministically.
- Keep the main conversation visible at every container width instead of replacing it with the side pane below 981px.
- Preserve the plugin's own header entry when Better Sidebar integration is enabled, and close the integrated tab when its side session closes.
- Let Better Sidebar's native tab close control own the integrated-page lifecycle instead of rendering a duplicate floating close button.
- Support DSH 0.2 `session.v4.jsonl(.zstd)` deletion; deletion failures now close the pane, restore the main conversation, and report that data was retained.

## 1.2.0 (2026-08-28)

- Keep Side Chat and Better Sidebar mutually exclusive: opening either panel automatically makes room by hiding the other.
- Align Side Chat controls with Better Sidebar's header controls while preserving the native header layout when Better Sidebar is not installed.
- Keep selected-text references out of the native composer draft and project them into the side-session prompt only when a message is sent, eliminating the visible `@` placeholder.
- Add viewport-safe selection actions, removable reference previews, and a remembered keep-or-delete close preference.
- Make the split layout respond to its actual container width so narrow hosts remain usable without forcing the main view wider.

## 1.1.3 (2026-08-27)

- Fix the Windows cold-start race when Side Chat loads before DSH's native conversation entry.
- Follow native conversation entry registration and hot-reload lifecycles without polling or duplicate component replacement.
- Cancel pending readiness diagnostics during plugin unload and defer child-slot contributions through `slots.inject`.

## 1.1.2

- Keep independent side-session UI state for every main conversation.
- Restore each conversation's own side pane after opening side chats in multiple main conversations.
- Scope hide, close, selected-text references, connection errors, and dialogs to the correct parent conversation.
- Prevent a previous conversation's side-session binding from flashing during navigation.

## 1.1.1

- Scoped each visible side pane to the main conversation that opened it.
- Hide the side pane, divider, selection state, and close dialog when navigating to another main conversation.
- Keep the side-chat entry available in other conversations and restore the original pane when returning to its owner.
- Verified the native conversation, composer, reference-chip, settings, and session APIs against DSH 0.1.0-rc.7.

## 1.1.0

- Replaced selected-text draft prefill with DSH's native reference-chip pipeline.
- Added a Side Chat settings section with enable and native Agent preset controls.
- Kept DSH's native model selector available inside every side conversation.
- Moved side conversations out of subagent routing and archive them from the workspace list.
- Improved native side-session connection and fixed composer/header alignment regressions.

## 1.0.0

- Rebuilt side chat as a real hidden DSH child session with native parent lineage.
- Reused DSH's complete ConversationRoot for both main and side conversations.
- Added on-demand bounded parent context without transcript seeding.
- Added aligned native composers, resizable split, hide/restore, and icon-only controls.
- Added main-text selection entry with native side-draft prefill.
- Added delete-or-keep close confirmation with delete as the documented default.
- Added a formal DSH bundle manifest and prebuilt tarball distribution path.
