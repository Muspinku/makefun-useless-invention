# Dossier — The Useless Invention Pitch Tank
- Bounty: u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7
- Prize: $2 (1st $0.73 / 2nd $0.50 / 3rd $0.35 / 4th $0.25 / 5th $0.17)
- Deadline: 2026-12-01 09:10 UTC (16:10 WIB)
- Pattern: BIASA (bundle), program/v1, blind pairwise judge
- Repo: Muspinku/makefun-useless-invention

## Entry (exact text)
Investors, meet the Bluetooth Toaster: it toasts your bread from your couch, then delivers it three days late and stone cold. Yours for just $299.

- Characters: 146 (cap 200)
- Bytes: 146
- sha256: 0dbc7a8d6df3412cf1256d4a4683a6289178274fd77898be9ad3d46b01f62b04

## Local tests (2 runs)
- Run 1: wrote entry.txt: 146 chars, 146 bytes, sha256 0dbc7a8d6df3412cf1256d4a4683a6289178274fd77898be9ad3d46b01f62b04
- Run 2: identical output; cmp run1 vs run2: BYTE-IDENTICAL
- Node: v24.22.1 (grader runs Node 22.23.4; main.ts uses only node:crypto / node:fs, no TS-only syntax)

## Revisions
- v1: "from anywhere in the house ... serves it ... Just $299." (148 chars)
- Rev 1: "from your couch" + "delivers it" — concrete lazy image, tighter setup
- Rev 2 (final): "Yours for just $299." — desperate-confident investor close
- Rev 3 (audit 1 Des 15:45 WIB, aturan wowo): (1) NBSP literal tak terlihat di regex diganti escape eksplisit \u00A0; (2) /output hardcode diganti MAKEFUN_OUTPUT_DIR (default /output); (3) "three minutes late" → "three days late" — lebih absurd/tak-berguna (146 chars, sha256 0dbc7a8d6...)
