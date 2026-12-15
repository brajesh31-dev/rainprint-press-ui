# Rainprint Press UI

![Original rain and water linocut](docs/hero.svg)

Three working instruments for browser-based print studios: align two impressions, check the sheet around a trim area, and log accepted and spoiled prints.

- [Try it locally](#try-it-locally)
- [Install only the part you need](#install-only-the-part-you-need)
- [Integration and release status](#integration-and-release-status)

## Try it locally

Run `python3 -m http.server 8000` from this checkout, then open `http://localhost:8000/`. All three tools are usable in the gallery and in isolated demos. No browser downloads, CDN or build step are required for the source gallery.

## Install only the part you need

| Instrument | Standalone demo | Package name |
| --- | --- | --- |
| Rain Plate | [Registration](registration/index.html) | `@brajesh31-dev/rainprint-press-ui-registration` |
| Paper Margins | [Bleed guide](bleed-guide/index.html) | `@brajesh31-dev/rainprint-press-ui-bleed-guide` |
| Edition Ledger | [Edition count](edition-count/index.html) | `@brajesh31-dev/rainprint-press-ui-edition-count` |

Run `npm pack ./registration`, `npm pack ./bleed-guide`, or `npm pack ./edition-count`, then install the resulting archive with `npm install --offline /absolute/path/to/archive.tgz` from your project. The umbrella `@brajesh31-dev/rainprint-press-ui` can be packed with `npm pack .`.

## Integration and release status

Import once and add the component tag. Use [events and state](docs/API.md) to integrate; see [motion architecture](docs/ARCHITECTURE.md), [accessibility](ACCESSIBILITY.md), and [verification](docs/VERIFICATION.md) for details. These are studio utilities, not a color-managed proof or equipment controller.

This checkout contains a local candidate. Local tarballs do not mean GitHub Packages or public npm are published. See the [hosted release requirements](RELEASE.md).

[MIT license](LICENSE) · [Original art and code](NOTICE) · Brajesh Kumar.
