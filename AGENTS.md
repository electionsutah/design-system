# Elections Utah design system

Edit tokens in src/tokens.css; run npm run tokens and commit generated exports. Preserve original names and source provenance. Preview tokens visually alongside their names and values. Prefer the shared EvidencePopover and anchoredPopover action for sources and notes. Keep election data, entity identity resolution and certification logic in the website repository.

Run npm run check and npm run build for relevant changes. Do not claim a browser or accessibility audit from build results. Follow semantic HTML and target WCAG 2.2 AA. Maintain long-label and narrow-viewport behavior.

Use existing Keychain-backed Firecrawl credentials through /Users/trobbins/.local/bin/with-firecrawl; never copy credentials to the project. Do not publish to npm without confirming registry ownership and configuring trusted publishing.
