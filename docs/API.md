# Component API

| Tag | State and behavior | Composed, bubbling event |
| --- | --- | --- |
| `rain-registration` | Read/write `value` with integer x/y offsets in millimeters, clamped to ±8. Assigning clears draft state without an event. | `rain-register` provides x/y on changed press only. |
| `rain-bleed-guide` | Read `value` for width, height, bleed and safe in millimeters. An incomplete input yields NaN. The named `measure` returns dimensions or null for invalid geometry. | `rain-measure` includes valid inputs plus stockWidth, stockHeight, safeWidth and safeHeight. |
| `rain-edition-count` | Read `value` for accepted, spoiled and total. Maximum 9,999; counts live in the instance only. | `rain-edition` includes all counts and action: accepted, spoiled, or undo. |

Attach event handlers to the custom elements or a shared ancestor. Event details are fresh records and can be stored by the integrating application.
