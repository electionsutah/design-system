# Elections Utah design system

Shared tokens, styles, Svelte 5 components, and Storybook documentation for Elections Utah.

- Documentation: https://design.electionsutah.org
- Repository: https://github.com/electionsutah/design-system
- Website: https://www.electionsutah.org

## Develop

Node 22.12+ is required.

```sh
npm ci
npm run dev
npm run check
npm run build
```

## Install

```sh
npm install https://github.com/electionsutah/design-system/releases/download/v0.1.0/electionsutah-design-system-0.1.0.tgz
```

Import `@electionsutah/design-system/tokens.css`, optionally `fonts.css`, and `components.css` once. With Tailwind v4, import `theme.css` after Tailwind instead of maintaining a copied theme. Import Svelte components from `@electionsutah/design-system` and `designColors`/`tokens` from `@electionsutah/design-system/tokens`.

```svelte
<script>
  import { Button, EvidencePopover } from '@electionsutah/design-system';
</script>
<Button popovertarget="record-evidence">Sources and notes</Button>
<EvidencePopover id="record-evidence" title="Sources and notes">
  <p>Include a source link alongside the claim it supports.</p>
</EvidencePopover>
```

## Contents

- `src/tokens.css`: canonical authored tokens
- `src/tokens.ts`, `src/tokens.json`, `src/theme.css`: generated exports
- `src/`: Button, Card, EvidencePopover, Affiliation, ResultRow and positioning action
- `docs/`, `.storybook/`: live component documentation and guidance
- `tests/`: token and anchoring contract checks
- `provenance.json`: original website source hashes and extraction scope

`npm run tokens` regenerates exports. `npm run check` rejects stale generated files. `npm run build:package` writes distributable files into `dist`; `npm pack` creates an installable archive. Release tags build and attach archives to GitHub Releases; npm-registry publishing is not configured.

The website continues to own its current source until its consumer migration is reviewed. See [MIGRATION.md](MIGRATION.md), [DEPLOYMENT.md](DEPLOYMENT.md), and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
