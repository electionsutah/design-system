# Changelog

## 0.2.0

- Extract website navigation, index-card variants, result layout and candidate rows, avatars, directory headings, search/filter controls, combobox, sortable headers, breadcrumbs, and icon presentation.
- Keep application data, route construction, identity resolution, result calculations, and certification outside the package.
- Document components with working examples and adoption guidance; distribute the existing self-hosted icon subset with its license.
- Place opt-in component CSS in the `components` cascade layer and export the pure anchored-popover module for standalone report generation.
- Main website adoption uses a versioned vendored archive and shared token/font/style imports.


## 0.1.0 — 2026-12-07

- Extract website design tokens with CSS, Tailwind, JSON, and TypeScript exports.
- Add opt-in self-hosted Noto Sans and Source Serif 4 font styles.
- Package Button, Card, EvidencePopover, Affiliation, and ResultRow for Svelte 5.
- Document foundations, installation, components, accessibility, election semantics, migration, and contributing in Storybook.
- Add token/positioning contracts, package validation, CI, and release archives.
