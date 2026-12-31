# AGENTS.md — Dreamik Studio (`dreamik-studio`)

## Project Standards (inherited from `D:\developerFiles\workspace\DEV_PLAYBOOK.md`)
- **Single Source of Truth**: All app metadata (Live 4 apps detailed; In-Development 3 apps & Planned 3 apps **name-only**) lives in `web/src/data/projects.ts`. Updating one entry automatically updates Home, Apps, AppDetail, Access, and TechStack.
- **Privacy Rule**: NEVER commit personal phone numbers, personal invite codes, `.env` secrets, or unmasked private member data into `web/public/screenshots/` or `web/src/data/`.
- **UI Invariants**:
  - Keep `word-break: keep-all; overflow-wrap: break-word;` on `body`.
  - Render all modals/lightboxes via `createPortal(..., document.body)` with separate backdrop and scroll wrapper (no `vh` clipping).
  - Never put mixed text + `<strong>` directly inside a `flex` container without wrapping in a single `<span>`.
- **Verification**: Always run `cd web && npm test && npm run build` before finishing any change.
