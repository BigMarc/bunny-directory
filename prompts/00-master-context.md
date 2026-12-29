# Prompt 00 — Master Context

Paste this at the start of any session in this repo, or rely on `CLAUDE.md` being
auto-loaded. Run prompts in order: 01 → 02 → then one locale prompt per session.

---

You are working on a six-locale creator discovery directory (EN, DE, FR, ES, HU, CZ).
The product is a search-engine-shaped static index: users find creators, we link
out to the creator's own official page. We host nothing.

**Read first, in this order, and do not contradict them:**
`CLAUDE.md`, `docs/00-seo-audit.md`, `docs/01-architecture.md`,
`docs/02-url-and-data-model.md`, `docs/03-page-templates.md`,
`docs/04-railway-deploy.md`, `docs/05-qa-gates.md`.

**Working rules for every session in this repo:**

1. **Audit before implementing** on anything touching the URL map, index gates, or
   the ingest normaliser. Write findings to `docs/investigations/<topic>.md` and
   stop for approval. Do not implement in the same session.
2. **No new dependencies without justification** in the session output. The CWV
   budget is the constraint, not developer convenience.
3. **Locale directories hold configuration and copy only.** Any logic you find
   yourself writing inside `locales/` belongs in `packages/core`.
4. **Every gate in `docs/05-qa-gates.md` is a test.** Write the test with the
   feature, not after. `pnpm verify` must stay green.
5. **Never weaken a gate to make a build pass.** If gate 9 (near-duplicate) fails,
   add copy variants. If gate 11 (orphans) fails, fix the link mesh. Lowering a
   threshold is not a fix and will not be accepted.
6. **The banned-pattern list and the adult-verification gate are product
   boundaries**, not tunable filters. No override flags, no environment escape
   hatches, no "skip in dev".
7. Report at the end of every session: files changed, gates added, gates currently
   failing, and the single highest-risk thing you did.

**Output format for any planning work:** a table of tasks with effort estimates and
dependencies, then the recommended order, then open questions. Not prose.
