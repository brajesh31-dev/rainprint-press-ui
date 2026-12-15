# Support

Use the [API](docs/API.md) to check committed values and the [verification guide](docs/VERIFICATION.md) to reproduce a test. Try the standalone route before the gallery, using fictional prints and dimensions only.

| Instrument | What to check first |
| --- | --- |
| Rain Plate | Compare the draft offset with the committed millimetre pair. Press emits only for a changed offset; Cancel restores the last accepted value. A layer moving on screen is not a committed proof. |
| Paper Margins | Record width, height, bleed and safe inset. An incomplete numeric field is not a valid sheet form, and an inset that crosses the available area is not a usable safe region. |
| Edition Ledger | Report accepted, spoiled and total, then reproduce the last action or undo in the same element. Counts are per instance, not persisted across reloads. |
| Install | Give the precise leaf or umbrella, version and source (GitHub Packages or a tagged archive). Keep access credentials out of bug reports. |

Use the [studio issue form](https://github.com/brajesh31-dev/rainprint-press-ui/issues/new/choose). Include browser, viewport, input method, reduced motion, exact version and the expected calculation or action. Report private vulnerabilities through [SECURITY.md](SECURITY.md).
