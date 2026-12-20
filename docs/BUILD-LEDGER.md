# Kiln Ledger UI — build ledger

Release target: **44 distinct interactive controls**, drawn once on 20 Dec 2026. A component counts only when its input changes a meaningful, inspectable state. Documentation, controls drawn inside another component, skins, and demo wrappers do not count.

All instruments are visual UI studies. They do not prescribe ceramic or kiln operating procedures. No third-party artwork or sounds are included.

## I. Bench and sample archive

| No. | Instrument | Behavior | State |
|---|---|---|---|
| 01 | Relief Press | Move a die into the sample and reveal a reversible imprint. | Implemented |
| 02 | Glaze Blend | Blend two reference colors while showing both anchors. | Implemented |
| 03 | Raking Stand | Move a lamp and reverse cast shadow direction. | Implemented |
| 04 | Sample Drawer | Open and close drawers with a single selected specimen. | Implemented |
| 05 | Contour Register | Scrub a reference trace and progressively reveal a second profile. | Implemented |
| 06 | Thickness Caliper | Set independent jaw positions; show their constrained gap. | Implemented |
| 07 | Tile Grid | Toggle individual tiles and derive occupied area. | Implemented |
| 08 | Stamp Face | Choose a face, imprint it, and undo from an ordered history. | Implemented |
| 09 | Texture Comb | Paint repeat strokes on a bounded field, with clear/reset. | Implemented |
| 10 | Specimen Labels | Edit specimen fields and update a printed label live. | Implemented |
| 11 | Pinboard Order | Reorder swatches using buttons or keyboard and announce the position. | Implemented |

## II. Color and surface inspection

| No. | Instrument | Behavior | State |
|---|---|---|---|
| 12 | Split Swatch | Reveal either treatment through a directional split. | Implemented |
| 13 | Surface Loupe | Inspect a bounded surface section under a movable lens. | Implemented |
| 14 | Speckle Sieve | Select a size band and show which flecks pass through. | Implemented |
| 15 | Umbra Card | Change shade and inspect contrast values against a static reference. | Implemented |
| 16 | Stripe Register | Offset two marks and snap them into apparent alignment. | Implemented |
| 17 | Patina Ledger | Arrange dated variation cards chronologically by a sortable key. | Implemented |
| 18 | Three-Way Palette | Balance three pigments on a triangular control with keyboard equivalence. | Implemented |
| 19 | Gloss Arc | Rotate a tile under a stationary highlight and inspect angle. | Implemented |
| 20 | Crackle Map | Select neighboring cells and show physically connected groups. | Implemented |
| 21 | Surface Gauge | Assign a surface rating with a radial meter and documented keyboard increments. | Implemented |
| 22 | Light Booth | Switch a fixed material between three display illuminants in the same booth. | Implemented |

## III. Process visualizers

| No. | Instrument | Behavior | State |
|---|---|---|---|
| 23 | Studio Cycle | Play, pause, restart and scrub an entirely fictional sequence. | Implemented |
| 24 | Phase Bookmarks | Mark and independently remove annotations on a progress strip. | Implemented |
| 25 | Layer Mask | Edit independent non-destructive layer visibility. | Implemented |
| 26 | Test Strip | Set ordered interval boundaries and derive a segmented strip. | Implemented |
| 27 | Sample Balance | Select one of several comparison masses and align the balance. | Implemented |
| 28 | Workbench Queue | Move specimens between studio status columns using accessible actions. | Implemented |
| 29 | Correction Slip | Edit a note with explicit apply/discard and local undo. | Implemented |
| 30 | Edge Profile | Compare rounded, chamfered and square cross-sections with one consistent cutaway. | Implemented |
| 31 | Batch Stamp | Preview a bounded run and stamp each identifier on a reversible ink proof. | Implemented |
| 32 | Pairing Board | Match sample chips to outlines and surface unmatched items. | Implemented |
| 33 | Tactile Stop | Move through notches with different disabled/valid detents. | Implemented |

## IV. Final record and display

| No. | Instrument | Behavior | State |
|---|---|---|---|
| 34 | Contact Sheet | Navigate a dense collection with roving tabindex and visible selection. | Implemented |
| 35 | Note Flag | Attach, edit and remove a marker at a normalized coordinate. | Implemented |
| 36 | Finish Card | Bind a visual state to a typed or chosen finish label and reset it. | Implemented |
| 37 | Studio Index | Filter specimen cards by independent chips with an empty state. | Implemented |
| 38 | Date Wheel | Step through dates with wraparound, including month boundaries. | Implemented |
| 39 | Size Nest | Preview inside-fit calculations between two independent masks. | Implemented |
| 40 | Void Counter | Add / subtract visible defect marks in an inspection area. | Implemented |
| 41 | Clasp Frame | Snap sequential latches open and closed, guarding invalid order. | Implemented |
| 42 | Revision Pair | Swap the primary/secondary file and preserve each selection. | Implemented |
| 43 | Archive Ticket | Validate fields, present a ticket from the drawer, and preserve plain-text copy. | Implemented |
| 44 | Edition Wheel | Cycle a circular edition strip with visual and announced wraparound. | Implemented |

## Release gates

- Each control has a standalone demo, source, documented public API, keyboard and touch behavior, and reduced-motion handling where it uses motion.
- Desktop and narrow phone galleries contain all 44 controls in one column. Verify change, reset/cancel, text or event output, and no overflow.
- Match 44 versioned component packages and one umbrella package across verified GitHub release, distribution, and npm staging. No owner approval or public npm publishing by the assistant.
