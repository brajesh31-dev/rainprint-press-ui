# Rainprint Press UI

[![Pages workflow](https://github.com/brajesh31-dev/rainprint-press-ui/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/brajesh31-dev/rainprint-press-ui/actions/workflows/pages.yml) · [MIT](LICENSE)

![Original rain and water linocut](docs/hero.svg)

Three working instruments for browser-based print studios: align two impressions, check the sheet around a trim area, and log accepted and spoiled prints.

- [Try it locally](#try-it-locally)
- [Install only the part you need](#install-only-the-part-you-need)
- [Integration and release status](#integration-and-release-status)
- [Support](SUPPORT.md) · [Contributing](CONTRIBUTING.md) · [Project checklist](docs/CHECKLIST.csv)

## Try it locally

[Open the live gallery](https://brajesh31-dev.github.io/rainprint-press-ui/). For local source, run `python3 -m http.server 8000` from this checkout, then open `http://localhost:8000/`. All three tools are usable in the gallery and in isolated demos. No browser downloads, CDN or build step are required for the source gallery.

## Install only the part you need

| Instrument | Standalone demo | Package name |
| --- | --- | --- |
| Rain Plate | [Registration](registration/index.html) | `@brajesh31-dev/rainprint-press-ui-registration` |
| Paper Margins | [Bleed guide](bleed-guide/index.html) | `@brajesh31-dev/rainprint-press-ui-bleed-guide` |
| Edition Ledger | [Edition count](edition-count/index.html) | `@brajesh31-dev/rainprint-press-ui-edition-count` |

Run `npm pack ./registration`, `npm pack ./bleed-guide`, or `npm pack ./edition-count`, then install the resulting archive with `npm install --offline /absolute/path/to/archive.tgz` from your project. The umbrella `@brajesh31-dev/rainprint-press-ui` can be packed with `npm pack .`.

## Integration and release status

Import once and add the component tag. Use [events and state](docs/API.md) to integrate; see [motion architecture](docs/ARCHITECTURE.md), [accessibility](ACCESSIBILITY.md), and [verification](docs/VERIFICATION.md) for details. These are studio utilities, not a color-managed proof or equipment controller.

| Channel | Verified v1.0.0 option |
| --- | --- |
| GitHub Pages | [Live gallery](https://brajesh31-dev.github.io/rainprint-press-ui/) and three standalone routes. The [revision marker](https://brajesh31-dev.github.io/rainprint-press-ui/version.json) identifies the live commit. |
| GitHub Packages | The [umbrella and three independent packages](https://github.com/users/brajesh31-dev/packages?repo_name=rainprint-press-ui) are listed at `1.0.0`. |
| GitHub Release | [v1.0.0](https://github.com/brajesh31-dev/rainprint-press-ui/releases/tag/v1.0.0) contains four tarballs, a source ZIP and `SHA256SUMS`. |
| Public npm | Separate from GitHub Packages. This README does not claim a public npm publication. |

For a registry install, map `@brajesh31-dev:registry=https://npm.pkg.github.com` in the consuming app's `.npmrc`, and follow [GitHub's authentication instructions](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry). Keep tokens private. For example:

~~~sh
npm install @brajesh31-dev/rainprint-press-ui-registration@1.0.0
~~~

Install the umbrella at the same version if you need all three instruments. To use an archive instead, verify the release's SHA-256 for your tarball and pass its local path to `npm install --ignore-scripts`. The existing [release requirements](RELEASE.md) distinguish local packaging, deployed demos and registry publication.

[MIT license](LICENSE) · [Original art and code](NOTICE) · [Community conduct](CODE_OF_CONDUCT.md) · Brajesh Kumar.
