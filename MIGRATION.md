# Website adoption

The 0.1.0 release is extracted from the website’s working tree recorded in provenance.json. It does not silently change the current application.

1. Install the versioned release archive.
2. Replace the authored `@theme static` block in `src/app.css` with an import of the package’s `theme.css` immediately after Tailwind. Preserve page-specific styles and breakpoints.
3. Replace the generated `src/lib/design-tokens.ts` color object with `export { designColors } from '@electionsutah/design-system/tokens'`.
4. Update `scripts/audit-design-system.mjs` to read the imported theme when gathering token declarations and checking defined variables. Remove the old source-generation assumption from `scripts/sync-design-tokens.mjs`.
5. Replace the local EvidencePopover with a forwarding wrapper or package import. Remove its copied positioning action only once all consumers use the package. Remove duplicate global popover styles after visual comparison.
6. Adopt Button, Card, Affiliation and ResultRow where their APIs match. Keep full data-bound entity and certification components local.
7. Run the website’s checks and production build, then verify representative page families, keyboard use, native popover dismissal, route links and narrow layouts.

After migration, token edits happen here and reach the website through an explicit package version update. Never run a periodic script that overwrites accepted website changes from a stale snapshot.
