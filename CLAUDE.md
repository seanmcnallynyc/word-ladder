# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running the app

Open `index.html` directly in a browser — no server, no dependencies. It loads one sibling file, `word-banks.js`, via a plain `<script>` tag (works over `file://`).

## Files

- `index.html` — the entire app: inline CSS + vanilla JS, no framework/bundler/libraries.
- `word-banks.js` — **generated**. Sets `window.WORD_BANKS = { roles, verbs, adjectives }` (plain string arrays). Do not hand-edit.
- `build-banks.js` — the generator. Edit the raw newline-separated lists at the top, then run `node build-banks.js` to regenerate `word-banks.js` (dedupes, lowercases, sorts, prints counts + file size). This is the only build step and it's only needed when changing the word banks.
- `make_plan.js` — unrelated one-off docx generator; not part of the app.

## Architecture

The app lives in `index.html` as inline CSS + vanilla JS.

**State** is a single plain object (`state`) holding:
- `words.left` / `words.right` — arrays of `{ id, text, connected }` word objects
- `connections` — array of `{ id, leftId, rightId }` pairs linking left and right words
- `selectedLeftId` — tracks the pending left-side dot click for click-to-connect
- `columnType` — `'verbs'` or `'adjectives'`
- `pairingsManuallyEdited` — flag that suppresses auto-sync to the pairings textarea
- `leftIsRandom` — set true by the "🎲 random" fill; shows the `#random-note` callout. Cleared by `seedBlank()` and by any hand-edit of a left word.

**Startup / reset:** `seedBlank()` builds an empty board (no role, blank rows, no connections, verbs mode). It's called by both `init()` (so the tool always opens blank — no demo content) and `clearAll()` ("Start Fresh").

**Sizing:** `html { font-size: 118.75% }` sets a larger base (older-adult audience); everything else is in `rem`, so it scales from there and still respects the reader's own browser font setting. Text colors were also lifted for contrast on the dark background.

**Render loop** is manual: `render()` calls `renderColumn('left')`, `renderColumn('right')`, `renderSVG()` (via rAF), and `syncPairings()`. DOM elements are reused by `data-id` — existing nodes are updated in place, missing nodes are created, extra nodes are removed.

**SVG lines** are drawn in `renderSVG()` over the columns section using absolute coordinates derived from `getBoundingClientRect()`. A `ResizeObserver` triggers redraws on layout changes.

**Interaction modes:**
- *Click-to-connect*: click a left dot (selects it), then click a right dot to pair them
- *Drag-to-connect*: mousedown on any dot and drag to the opposite column
- *Move*: **drag** an already-connected dot to lift its connection; drop on a free dot to re-connect, drop nowhere to restore the original
- *Click-to-disconnect*: a plain **click** (no drag) on a connected dot unlinks it. The connection is lifted on mousedown either way; `onDragEnd` restores it only when a drag missed a target — a bare click just leaves it removed.
- *Cut gesture*: mousedown on the canvas (not a dot) draws a red slash line; on mouseup, any connection lines it intersects are deleted via `segmentsIntersect()`. Kept as a bonus for clearing several lines at once.

**Header** is deliberately light: a one-line "why" (`.subtitle`) plus a compact 3-step strip (`#how`, horizontal on desktop, stacks under `max-width: 620px`). The old numbered 1–5 list is gone — the connect/unlink/cut gestures are taught by `#board-hint` instead.

**Board hint** (`#board-hint`, `updateBoardHint()` called from `render()` and `updateWordText()`) is a single contextual line above the controls: shows the "click a dot on each side" prompt once both columns have text, swaps to the "click to unlink / drag to cut" message once any connection exists, hidden otherwise.

**Role input** (`#role-input`) personalizes the left-column instruction text (`updateLeftInstruction()`). It has no other effect — there is no network call anywhere in the app.

**Dice buttons** (`#random-role-btn`, `#random-words-btn`) pull from `window.WORD_BANKS` (loaded from `word-banks.js`). "random role" fills the role input; "🎲 random" replaces the whole left column with a fresh sample (via `sampleBank()`, which reuses `fisherYates`), drops connections to the old left words, and sets `state.leftIsRandom`. The two banks are independent — random words are *not* filtered by the chosen role, so `fillRandomWords()` shows the `#random-note` callout to make that explicit. If `word-banks.js` fails to load, `BANKS` is `null` and both buttons are disabled rather than throwing. The button's tooltip tracks the verbs/adjectives toggle (`updateRandomWordsLabel()`).

**Pairings textarea** auto-populates from connections as `"leftWord rightWord"` per line. Once the user edits it manually, `pairingsManuallyEdited` is set and auto-sync stops. The "↺ reset pairs" button clears that flag and re-syncs.
