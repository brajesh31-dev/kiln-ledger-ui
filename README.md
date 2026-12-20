# Kiln Ledger UI

Kiln Ledger is an original set of accessible browser-native controls influenced by the porcelain workbench. The workbench is a visual study, not operating guidance. The gallery contains working instruments rather than still images. Each instrument has its own purpose-made artwork and direct controls.

**44 components**. Try the [live gallery](https://brajesh31-dev.github.io/kiln-ledger-ui/) or open a working standalone example. These are visual design studies, not operating instructions.

## Try the gallery

Serve the root using Python, then open the printed local server address.

```sh
python3 -m http.server 8743
```

Open any instrument's full preview from its gallery card. For integration, import the component module and place its element in the page. Modules have no runtime dependencies.

```html
<script type="module" src="./relief-press/index.js"></script>
<kiln-relief-press depth="25"></kiln-relief-press>
```

Components expose their state through native inputs and composed component events. Check [source and distribution](registry.json) for the exact element, install, CDN, and full demo links. GitHub Packages and npmjs are independent registries; an npm version does not become public just because it was staged.

## Local checks

```sh
node tools/previews.mjs --check
node tools/registry.mjs --check
node tests/art-assets.mjs
npm ci --ignore-scripts
# Serve the project at port 8743 in another terminal first.
node tests/browser.mjs
```


## Component directory

| Instrument | Study | Tag |
|---|---|---|
| [Relief Press](relief-press/) | Relief | `<kiln-relief-press>` |
| [Glaze Blend](glaze-blend/) | Colour | `<kiln-glaze-blend>` |
| [Raking Stand](raking-stand/) | Surface | `<kiln-raking-stand>` |
| [Sample Drawer](sample-drawer/) | Archive | `<kiln-sample-drawer>` |
| [Contour Register](contour-register/) | Profile | `<kiln-contour-register>` |
| [Thickness Caliper](thickness-caliper/) | Measurement | `<kiln-thickness-caliper>` |
| [Tile Grid](tile-grid/) | Layout | `<kiln-tile-grid>` |
| [Stamp Face](stamp-face/) | Impression | `<kiln-stamp-face>` |
| [Texture Comb](texture-comb/) | Surface | `<kiln-texture-comb>` |
| [Specimen Labels](specimen-labels/) | Archive | `<kiln-specimen-labels>` |
| [Pinboard Order](pinboard-order/) | Archive | `<kiln-pinboard-order>` |
| [Split Swatch](split-swatch/) | Comparison | `<kiln-split-swatch>` |
| [Surface Loupe](surface-loupe/) | Inspection | `<kiln-surface-loupe>` |
| [Speckle Sieve](speckle-sieve/) | Inspection | `<kiln-speckle-sieve>` |
| [Umbra Card](umbra-card/) | Colour | `<kiln-umbra-card>` |
| [Stripe Register](stripe-register/) | Alignment | `<kiln-stripe-register>` |
| [Patina Ledger](patina-ledger/) | Archive | `<kiln-patina-ledger>` |
| [Three-Way Palette](three-way-palette/) | Colour | `<kiln-three-way-palette>` |
| [Gloss Arc](gloss-arc/) | Surface | `<kiln-gloss-arc>` |
| [Crackle Map](crackle-map/) | Inspection | `<kiln-crackle-map>` |
| [Surface Gauge](surface-gauge/) | Measurement | `<kiln-surface-gauge>` |
| [Light Booth](light-booth/) | Colour | `<kiln-light-booth>` |
| [Studio Cycle](studio-cycle/) | Sequence | `<kiln-studio-cycle>` |
| [Phase Bookmarks](phase-bookmarks/) | Annotation | `<kiln-phase-bookmarks>` |
| [Layer Mask](layer-mask/) | Surface | `<kiln-layer-mask>` |
| [Test Strip](test-strip/) | Measurement | `<kiln-test-strip>` |
| [Sample Balance](sample-balance/) | Comparison | `<kiln-sample-balance>` |
| [Workbench Queue](workbench-queue/) | Sequence | `<kiln-workbench-queue>` |
| [Correction Slip](correction-slip/) | Archive | `<kiln-correction-slip>` |
| [Edge Profile](edge-profile/) | Profile | `<kiln-edge-profile>` |
| [Batch Stamp](batch-stamp/) | Identification | `<kiln-batch-stamp>` |
| [Pairing Board](pairing-board/) | Sequence | `<kiln-pairing-board>` |
| [Tactile Stop](tactile-stop/) | Sequence | `<kiln-tactile-stop>` |
| [Contact Sheet](contact-sheet/) | Archive | `<kiln-contact-sheet>` |
| [Note Flag](note-flag/) | Annotation | `<kiln-note-flag>` |
| [Finish Card](finish-card/) | Identification | `<kiln-finish-card>` |
| [Studio Index](studio-index/) | Archive | `<kiln-studio-index>` |
| [Date Wheel](date-wheel/) | Identification | `<kiln-date-wheel>` |
| [Size Nest](size-nest/) | Measurement | `<kiln-size-nest>` |
| [Void Counter](void-counter/) | Inspection | `<kiln-void-counter>` |
| [Clasp Frame](clasp-frame/) | Sequence | `<kiln-clasp-frame>` |
| [Revision Pair](revision-pair/) | Comparison | `<kiln-revision-pair>` |
| [Archive Ticket](archive-ticket/) | Identification | `<kiln-archive-ticket>` |
| [Edition Wheel](edition-wheel/) | Identification | `<kiln-edition-wheel>` |

## Design notes

[Artwork](docs/ARTWORK.md) · [Architecture](docs/ARCHITECTURE.md) · [Choreography](docs/CHOREOGRAPHY.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Build ledger](docs/BUILD-LEDGER.md)

## License

[MIT](LICENSE), Brajesh Kumar. Scenes use purpose-made generated artwork and independent browser-rendered controls. No third-party audio or imagery is bundled.
