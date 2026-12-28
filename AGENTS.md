# AGENTS.md

Personal website built with Astro 7 and TypeScript.

## Stack & Tooling

- **Package manager:** `pnpm` (Node `>=22.23.4`)
- **Framework:** Astro 7
- **Styling:** Plain scoped CSS with native nesting and CSS variables in `src/styles/globals.css` (no Tailwind)
- **Icons:** `@lucide/astro` for Lucide icons; import custom `.svg` files from `src/assets/` directly as Astro SVG components
- **Code quality:** ESLint, Prettier (`singleQuote`, no semicolons, no trailing commas), and Lefthook pre-commit hooks

## Development & Verification

When starting the dev server, use background mode:

```sh
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

Before finishing changes, verify with:

```sh
pnpm run build
pnpm run lint
pnpm run format:check
```

## Conventions

- Build UI with `.astro` components; prefer native HTML/CSS over client-side JavaScript, and use lightweight `<script>` blocks only when client-side behavior is needed.
- Reuse theme tokens from `src/styles/globals.css`. Theming is CSS-only via `color-scheme: light dark` (also declared via `<meta name="color-scheme" content="light dark" />` in `src/layouts/default.astro`) and `light-dark()` tokens that follow the user's `prefers-color-scheme` preference.
- Keep UI copy and metadata in `pt-BR`.
- Official Astro docs: https://docs.astro.build
