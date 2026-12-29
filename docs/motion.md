# Motion

Checked against the BoardUI source (version of 15 December 2026).

## Map

| # | Animation | BoardUI has it? | How | Component |
|---|---|---|---|---|
| 1 | Hero text reveal | No | CSS, see LCP rule | `Hero` |
| 2 | Light sweep | No | CSS `::after`, transform, once | Main hero CTA |
| 3 | Parallax | No | CSS scroll timeline inside `@supports`; still otherwise | Hero background |
| 4 | Card tilt, max 5deg | No | beUI `tilt-card` source (MIT, keep its notice). `max={10}`, because it counts edge to edge. No glare | `ProductCard` |
| 5 | Learn more hover | No | CSS: arrow moves, underline grows | `TextLink` |
| 6 | Line draw | Only in Checkbox | `stroke-dashoffset` + IntersectionObserver, once | `HowWeWork` |
| 7 | Dropdown | **Yes**, fade and scale | Keep as is | Header |
| 8 | Send > Sending > Sent | No, `Button` has no loading prop | CSS and form state | `SubmitButton` |
| 9 | Error shake | Error text yes, shake no | CSS, once per failed submit | Form fields |
| 10 | Success check | Reuse `check-draw` keyframe | Only after server success | Form success panel |
| 11 | Toast | **Yes** | Keep as is | `Toaster` |
| 12 | Checkbox check | **Yes** | Keep as is | `Checkbox` |
| 13 | Icon swap | No | CSS opacity, scale, rotate | Menu button |
| 14 | Skeleton | **Yes** | Only where data really loads | None in version 1 |
| 15 | Header narrows on scroll | No | CSS `max-width`, 300 ms | `Header` |
| 16 | Section reveal | No | Own small `Reveal`, see rule 4 | Home sections |

Number 14 has no use in version 1 because every page is static. Do not add a fake loading state.

## Timing

| Type | Time |
|---|---|
| Hover, icon, button state | 200 ms |
| Shake | 300 ms |
| Section or line reveal | 500 ms |
| Hero lines | 600 ms, 80 ms apart |
| Light sweep | 1200 ms, one time |

Easing: `var(--ease-brand)`. Do not change BoardUI's own timings.

## Rules

1. **LCP.** The headline is in the server HTML and visible from the first paint. Never start it at `opacity: 0` or hidden by a mask. Each line only moves up from about 12 px. Below `sm`, where lines wrap freely, the whole headline moves as one.
2. Animate `transform` and `opacity`. Allowed exceptions: `stroke-dashoffset` for 6 and 10, and `max-width` for 15.
3. Never animate `backdrop-filter`. BoardUI's small built-in `filter: blur` on menus stays.
4. Content must be readable without JavaScript. A reveal that never fires must not hide text. beUI's `scroll-reveal` sends hidden text from the server, so do not copy it. In `Reveal`, the server HTML is visible, and JavaScript hides only what is still below the screen.
5. Tilt only for `(hover: hover) and (pointer: fine)`. The card has no backdrop blur. Whatever shows on hover also shows on keyboard focus.
6. Reduced motion: no movement, final state at once. State changes still show as text.
7. Nothing loops forever.
8. Animation never delays a click, a form or navigation.
