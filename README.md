# Kiln Ledger UI

Kiln Ledger is an original set of accessible browser-native controls influenced by the porcelain workbench. The workbench is a visual study, not operating guidance. The gallery contains working instruments rather than still images.

**Development preview:** the full library target is 44 controls. See [the build ledger](docs/BUILD-LEDGER.md) for the interaction and release checklist. This repository has not published a version yet.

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

The controls expose meaningful state through custom-element attributes, properties and events. See the gallery and build ledger for their behavior. The full API and installation guide will land before the first versioned release.

## Local checks

```sh
node tools/previews.mjs --check
npm install --ignore-scripts
# Serve the project at port 8743 in another terminal first.
node tests/browser.mjs
```

## License

[MIT](LICENSE), Brajesh Kumar. The original instrument illustrations are built with SVG and CSS. No outside media is embedded.
