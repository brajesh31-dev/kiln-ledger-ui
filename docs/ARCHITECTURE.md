# Architecture

```text
catalog.json  →  tools/previews.mjs  →  gallery and standalone pages
             →  tools/registry.mjs  →  versioned source and registry items
             →  tools/pack.mjs      →  44 packages + one umbrella archive
```

Each instrument registers one `kiln-*` custom element and keeps its UI in its own shadow tree. The element module has no runtime dependencies. Native form controls handle the input path; an output and native selection state describe the effect. Documentation, manifests and tests are kept outside the Pages artifact. The release workflow requires an exact, green parent before creating a new GitHub version tag and asserting the integrity of each package.
