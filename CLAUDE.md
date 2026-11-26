# Portfolio – Engineering Standards

This project is itself a portfolio piece.

- Code, identifiers, file names, comments, commits and PR descriptions are in English. Only user-facing copy lives in `src/content`, in pt-BR and English.
- No unnecessary comments; a short comment only explains why something non-obvious is done.
- Strict TypeScript, no `any`. Components stay small; copy never lives inside components.
- Static output first: add client-side JavaScript only when a feature needs it.
- The `/releia/` path belongs to the releia repository demo. Never add a route there.
- Before finishing: `pnpm check`, `pnpm types:check`, `pnpm test` and `pnpm build` pass.
- Conventional Commits, small logical commits. Commit and push only when asked.
- When in doubt, ask.
