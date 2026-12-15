# Architecture

Three standalone ES modules register one tag each. The umbrella exports all three. Gallery CSS and tools do not enter the packages.

The plate layers original rain and waves in key ink and rust, over paper scars and beneath the moving platen. Native range editing changes the rust translation and preloads the platen. Press retracts slightly, makes contact and settles; its value commits on the action, not on animation completion. Cancel restores the previous value. The margin calculator uses a single scale for three nested sheets; the ledger shifts the marked tally without animating the inactive counter.

## From a proof to a committed registration

~~~mermaid
flowchart LR
  A[Native range input] --> B[Draft rust-plate offset]
  B --> C[Render preview without changing committed registration]
  B -->|Cancel| D[Restore committed offset]
  B -->|Press with a changed offset| E[Commit X and Y in millimetres]
  E --> F[Emit rain-register]
  E --> G[Render contact and settle or reduced-motion snap]
~~~

The plate animation is paced around the proof; it does not delay the event. Values clamp to ±8 mm. Setting the registration property directly clears a draft without emitting. For family-specific event fields, see [the API](API.md).

Paper Margins derives stock and safe bounds from width, height, bleed and safe inset. Incomplete or geometrically invalid inputs are not valid dimensions. Edition Ledger tracks accepted, spoiled and total counts in one instance; undo applies to that ledger and is not a shared print history. The components never write into each other's state.

The umbrella imports all three elements; each leaf registers one. The public gallery uses the same modules as isolated package consumers. Install and verify a published version independently from Pages. See [release checks](../RELEASE.md).
