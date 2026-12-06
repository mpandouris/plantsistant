# Contributing

Bug reports and ideas: [issues](https://github.com/mpandouris/plantsistant/issues). Better values for a plant type are welcome as a pull request; please include a source ([how the values work](docs/plant-values.md)).


## Development

Work on a branch off `dev` and open a pull request into `dev`. CI (tests on HA 2025.8 and current HA, hassfest, the Marketplace repo check) runs when the PR is **ready for review**. Drafts are skipped. Releases go `dev` → `main` by PR.

Tests run in Docker, the same way CI does (no local Python needed):

```bash
make test        # current stable HA: ruff, mypy, pytest
make test-min    # minimum supported HA (2025.8)
make card        # build the dashboard card (frontend/ -> www/plantsistant-card.js)
make             # all targets
```

Release: `make release-beta V=X.Y.Z-beta.N` (pre-release) or `make release V=X.Y.Z` (on `main`). The workflow stamps the version into `manifest.json` and attaches `plantsistant.zip`.

- README screenshots: `make card && make screenshots` (a demo page with made-up plants, `docs/screenshots/demo.html`).
