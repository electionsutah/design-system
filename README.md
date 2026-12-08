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
npm run build:package
npm pack
# In a consuming project, copy the archive to vendor/ and install it:
npm install ./vendor/electionsutah-design-system-0.2.0.tgz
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
- `src/`: navigation, index cards, result presentation, avatars, search/filter controls, and supporting primitives
- `docs/`, `.storybook/`: live component documentation and guidance
- `tests/`: token and anchoring contract checks
- `provenance.json`: original website source hashes and extraction scope

`npm run tokens` regenerates exports. `npm run check` rejects stale generated files. `npm run build:package` writes distributable files into `dist`; `npm pack` creates an installable archive. Release tags build and attach archives to GitHub Releases; npm-registry publishing is not configured.

The main website now consumes the versioned shared package from its committed `vendor/` archive. It retains data, routing, identity resolution, and certification logic. See [MIGRATION.md](MIGRATION.md), [DEPLOYMENT.md](DEPLOYMENT.md), and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Shared website UI (0.2.0)

Exports include SiteHeader, IndexHeader, IndexCard (person/place/party/office/election presentations), Avatar, ResultCardFrame, ResultCandidate, SearchField, IndexControls, Combobox, Breadcrumbs, SortHeader, and Icon, alongside the existing primitives. Component CSS is opt-in and lives in the `components` cascade layer.

The main site uses direct shared imports and keeps thin data adapters for PersonAvatar, Combobox ranking, and its full ResultCard. ResultCardFrame and ResultCandidate accept supplied content through slots so the consuming application retains maps, identity links, formatted totals, status, and certification.

Standalone report generators can resolve the pure positioning module with `import.meta.resolve('@electionsutah/design-system/anchored-popover')`; they must not copy a website implementation.
