# Website adoption — 0.2.0

The main site consumes `vendor/electionsutah-design-system-0.2.0.tgz` with a file dependency and lockfile integrity. No sibling checkout or registry publication is needed for a clean consumer build.

## Adopted

- Canonical Tailwind theme, bundled fonts (including the existing icon subset), and component styles imported after Tailwind in `src/app.css`.
- The TypeScript palette re-exports `designColors` from the package; the audit reads installed shared tokens and component variables. The old synchronization command validates the re-export instead of generating another palette.
- SiteHeader replaces the menu-bar markup while the application supplies route state, brand assets, search, and donation actions.
- IndexCard replaces person, place, office, party, and election-year tile anatomy. EntityViews and ElectionViews still compute card content and links.
- ResultCardFrame and ResultCandidate provide full result layout and candidate-row presentation. The website’s ResultCard retains result calculations, map integration, identity links, formatting, historical comparisons, and ResultCertification.
- Icon, SearchField, IndexControls, IndexHeader, Breadcrumbs, SortHeader, and EvidencePopover are imported from the package.
- PersonAvatar resolves its image and palette before rendering Avatar. The website Combobox adapter supplies its existing defaults and domain-specific ranking.
- The website’s positioning action re-exports the shared action. Standalone report generators resolve the package’s pure action subpath to embed its implementation.

## Update the consumer

1. Run `npm run check` and `npm run build` here.
2. Run `npm pack`; copy the archive into the website’s `vendor/` directory.
3. In the website run `npm install ./vendor/electionsutah-design-system-<version>.tgz`.
4. Run the website’s checks and production build; review navigation, directories, overlays, and result displays in a browser.
5. Commit the package source, generated token exports when changed, and the consumer archive and lockfile together in their respective repositories.

Neither extraction nor package installation publishes a registry package or deploys either site. Browser validation is separate from successful type checks, rendering tests, and builds.
