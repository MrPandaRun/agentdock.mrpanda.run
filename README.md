# AgentDock Landing (Astro SSG)

Single-page marketing site for AgentDock, built with Astro + Tailwind and generated as static output.

## Local Development

```bash
bun install
bun run dev
```

## Production Build

```bash
bun run build
```

Build output is generated in `dist/`.

## Cloudflare Pages (SSG)

Use Cloudflare Pages with:

- Framework preset: `Astro`
- Build command: `bun run build`
- Build output directory: `dist`
- Node version: `18+`
