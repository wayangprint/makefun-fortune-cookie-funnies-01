# Build report — makefun-fortune-cookie-funnies-01

- Competition: Fortune Cookie Funnies for Engineers (`u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a`), $2, closes 2026-11-26 21:50 WIB.
- Bounty page: https://make.fun/bounty/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a

## Entry

> The bug you cannot reproduce will demo itself perfectly in front of your manager.

- Characters: 81 (max 120), bytes: 81, single line, no trailing newline.
- `entry.txt` sha256: `58809407b846b16c22c0d710acae50bca7173d32a9775caca15b0fb36a7e8079`

Why this line: a real fortune-cookie message (declarative future, "will ..."),
aimed squarely at a software engineer (an unreproducible bug demoing itself),
punchline at the very end ("in front of your manager"), and phrased fresh —
not the stock "works on my machine" / "99 little bugs" mug jokes.

## Program

`main.ts` (Node 22+, stdlib only) writes the fixed line to `entry.txt` in
`MAKEFUN_OUTPUT_DIR` when set, `/output` when it exists, otherwise the repo
folder. No clock, network, or randomness. A guard rejects anything outside
1–120 characters or containing a line break.

## Determinism

Ran twice with `MAKEFUN_OUTPUT_DIR=out`:

- Run 1 sha256: `58809407b846b16c22c0d710acae50bca7173d32a9775caca15b0fb36a7e8079`
- Run 2 sha256: `58809407b846b16c22c0d710acae50bca7173d32a9775caca15b0fb36a7e8079`
- Byte-identical (`cmp` clean), and identical to the committed `entry.txt`.
- Result: OK.

## Kit — fresh

- Kit downloaded fresh 2026-11-26 13:49 WIB from
  `https://make.fun/c/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/kit`
  to `~/workspace/superteam-raenest/makefun/kits/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a-kit/`
  (tarball kept beside it).
- `kit.json` bundle_sha256:
  `70a27b2815ad78e372ba5071e1ad2fbbbeb52a72d0e03451ce8352030d8a7f26`
- Escrow `rules_sha256` from requirements: same value — MATCH.
- All 8 files in `kit.json` verified by sha256 + size: OK (RULES.txt, cli/,
  competition.yaml, harness/).
- No `rules/` sidecars in this kit, so `rules_sha256` = `bundle_sha256` by the
  kit rule; no recomputation needed.
- RULES.txt read: gate = UTF-8 text, 1–120 chars, not whitespace-only;
  program writes `/output/entry.txt`; judge = pairwise AI judge, criteria in
  order: fortune-cookie-for-engineer, funny on first read, sounds like a
  fortune cookie, fresh, tight with the funniest word last.

## Gate check (competition opened 12:42–13:01 WIB 2026-11-26)

- Requirements file: `requirements.json` (copy of the competition requirements).
- Build started after the competition opened; all session timestamps fall
  inside the entry window.
