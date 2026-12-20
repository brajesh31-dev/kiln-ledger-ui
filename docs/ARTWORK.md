# Artwork, motion, and controls

The porcelain workbench is fictional. Kiln Ledger uses purpose-made, generated raster artwork for its props, work surfaces, specimen plates, and photographic backdrops. No stock media, reference-site imagery, recorded audio, or third-party audio is bundled. Browser-rendered measurements, labels and moving parts are separate from the raster artwork. The code license is in [LICENSE](../LICENSE).

| Instrument | Fixed reference | What changes |
|---|---|---|
| Relief Press | Clay and base plate | Die travels into contact and leaves a separate imprint |
| Gloss Arc | Turning stand and light source | Tile turns; its specular band moves within the tile silhouette |
| Surface Loupe | Registered ceramic image | Lens magnifies those same pixels instead of replacing them |
| Size Nest | Flat graph paper and a measured recess | Resize the separate specimen edge with a pointer or range; cancellation restores the prior width |
| Sample Balance | Fixed pivot and stand | Beam rotates about the photographed axle; weight comparison stays readable |
| Batch Stamp | Ink bed and blank proof | Stamp seats on each identifier, then the last proof can be undone |
| Archive Ticket | Brass outlet and receiving shelf | A separate print emerges and can be drawn from the slot or taken by keyboard |
| Workbench Queue | Fixed wood tray divisions | Individual specimen slip changes lane, with a reduced-motion equivalent |
| Pairing Board | Slot outlines in a fitted tray | Selected chip moves only to the matching outline |
| Edition Wheel | Brass case and index | Edition disc rotates continuously through wraparound |

The raster inventory is [scene-assets.json](../assets/scene-assets.json). Assets travel with component packages and remain relative to the JavaScript module, even when that module is imported from a CDN. The standalone interactions do not retrieve images from third-party services.

Physical controls vary in size and pacing. Continuous actions follow the pointer or slider promptly. Committed movement may use a short settle. With reduced motion enabled, the same commit, cancel, and selection states remain available without the animated transition. Read [Accessibility](ACCESSIBILITY.md) for input and screen reader behavior.
