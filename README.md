# enzobreisc.github.io

My portfolio, in Portuguese at [enzobreisc.github.io](https://enzobreisc.github.io/) and in English at [/en](https://enzobreisc.github.io/en/).

Static site built with Astro and TypeScript, deployed to GitHub Pages. Versions and commit counts are read from the GitHub API at build time, and the site is rebuilt weekly.

## Development

Requires Node 22 and pnpm.

```bash
pnpm install
pnpm dev
```

| Command            | Purpose                     |
| ------------------ | --------------------------- |
| `pnpm check`       | Check formatting            |
| `pnpm types:check` | Type check Astro and TS     |
| `pnpm test`        | Run the tests               |
| `pnpm build`       | Build the site into `dist/` |

## Editing content

- Text: `src/content/pt-BR.ts` and `src/content/en.ts`. Both follow `SiteContent`, so a missing translation fails the type check.
- Links, stacks and contact data: `src/data/profile.ts`.
