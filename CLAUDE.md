# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running the app

Open `index.html` directly in a browser — no build step, no server, no dependencies. Everything is a single self-contained file.

## Architecture

The entire app lives in `index.html` as inline CSS + vanilla JS. There is no framework, no bundler, and no external libraries.

**State** is a single plain object (`state`) holding:
- `words.left` / `words.right` — arrays of `{ id, text, connected }` word objects
- `connections` — array of `{ id, leftId, rightId }` pairs linking left and right words
- `selectedLeftId` — tracks the pending left-side dot click for click-to-connect
- `columnType` — `'verbs'` or `'adjectives'`
- `pairingsManuallyEdited` — flag that suppresses auto-sync to the pairings textarea

**Render loop** is manual: `render()` calls `renderColumn('left')`, `renderColumn('right')`, `renderSVG()` (via rAF), and `syncPairings()`. DOM elements are reused by `data-id` — existing nodes are updated in place, missing nodes are created, extra nodes are removed.

**SVG lines** are drawn in `renderSVG()` over the columns section using absolute coordinates derived from `getBoundingClientRect()`. A `ResizeObserver` triggers redraws on layout changes.

**Interaction modes:**
- *Click-to-connect*: click a left dot (selects it), then click a right dot to pair them
- *Drag-to-connect*: mousedown on any dot and drag to the opposite column
- *Move*: dragging an already-connected dot lifts its existing connection; dropping on a free dot re-connects, dropping nowhere restores the original
- *Cut gesture*: mousedown on the canvas (not a dot) draws a red slash line; on mouseup, any connection lines it intersects are deleted via `segmentsIntersect()`

**Autofill** calls the Anthropic Messages API directly from the browser (`claude-haiku-4-5-20251001`). The API key is stored in `localStorage` under key `wl_api_key` and never leaves the browser. The header `anthropic-dangerous-direct-browser-access: true` is required for direct browser calls.

**Pairings textarea** auto-populates from connections as `"leftWord rightWord"` per line. Once the user edits it manually, `pairingsManuallyEdited` is set and auto-sync stops. The "↺ reset pairs" button clears that flag and re-syncs.
