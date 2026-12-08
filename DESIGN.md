# Documentation design direction

Reference: https://propublica.design/ (captured December 7, 2026).
Evidence: `.firecrawl/design-reference.json` and downloaded `.firecrawl/design-reference.png` (local ignored research files).

ProPublica uses a Storybook sidebar grouped into Getting Started, Foundations, Utilities, Components, and migration guidance. Its welcome page combines a prominent editorial title and introduction with role-based starting points and section directories. The screenshot confirms the sidebar and large serif heading; the full directory content is supported by extracted page text. Automated branding extraction primarily describes Storybook’s shell rather than the embedded editorial page, so those colors and font values were not adopted. The capture does not establish mobile behavior.

## Elections Utah mapping

- Keep Storybook navigation, search, live controls, and accessibility panel.
- Add design, development, and editorial entry points; split foundation guidance into color, typography, spacing, and layout pages.
- Provide linked directories on the welcome page, dedicated stories for every exported presentation component, a utility page for anchored overlays, and a consumer migration guide.
- Preserve Source Serif 4, Noto Sans, canonical neutral surfaces, blue actions, and all existing token names. Use a typographic banner in place of ProPublica’s newsroom collage; no third-party brand assets are copied.
- Use local fluid display sizes, flexible columns, wrapped labels, and scrollable code/table regions. These layout choices are proposed implementation decisions, not extracted ProPublica measurements.
- Keep election data and certification logic in the website. Label all example results as illustrative.

Accessibility target remains WCAG 2.2 AA: https://www.w3.org/TR/WCAG22/. Build and static checks do not establish browser or assistive-technology conformance.
