# Deployment

Netlify serves `storybook-static/` after `npm ci && npm run build`. Node 22 is set in netlify.toml.

Production site: `https://design.electionsutah.org`.

The Netlify site belongs to the existing Elections Utah team. A GitHub-connected build uses the main branch and repository configuration. If automatic linking is unavailable, deploy a validated local build with `netlify deploy --prod --dir storybook-static --no-build --site <site-id>`.

DNS must point `design.electionsutah.org` to the new Netlify site. If the domain is managed outside Netlify, add the CNAME at that DNS provider. Do not alter the website’s apex or www records.

The package release workflow attaches an npm archive to a GitHub Release for a version tag. It does not require an npm token. Registry publishing can be added later with an explicitly configured registry owner and trusted publishing.

## Provisioned site

Netlify site ID: `7153d580-a9f6-40d2-b486-7cc675c5536b`.
Fallback URL: https://electionsutah-design.netlify.app.
GitHub integration: `electionsutah/design-system`, branch `main`, using the existing Elections Utah GitHub app installation.

Cloudflare manages the domain. Add a DNS-only CNAME named `design` pointing to `electionsutah-design.netlify.app`. The existing Wrangler session has no DNS-write scope; no apex or www records were changed. Netlify can provision HTTPS once DNS resolves.
