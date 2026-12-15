# Verification

Run `npm test`, then `GITHUB_SHA="$(git rev-parse HEAD)" npm run build`. Install the pinned developer browser tools with `npm ci` and `npx playwright install chromium`, then `npm run test:browser`. Set `CHROMIUM_BIN` to point to an existing compatible binary and `PROJECT_EVIDENCE` to save screenshots. Browser checks serve the built static files. Verification of GitHub Pages, hosted workflows, releases and registries is separate.
