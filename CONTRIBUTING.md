# Contributing

Bug reports and ideas: [issues](https://github.com/mpandouris/plantsistant/issues). Better values for a plant type are welcome as a pull request; please include a source ([how the values work](docs/plant-values.md)).


## Development

`main` is the only long-lived branch. Work on a short branch off `main` and open a pull request into `main`; delete the branch once it is merged. Tests (HA 2025.8 and current HA) run when the PR is **ready for review** (drafts are skipped). hassfest and the Marketplace check also run on every push to `main` and once a day.

Tests run in Docker, the same way CI does (no local Python needed):

```bash
make test        # current stable HA: ruff, mypy, pytest
make test-min    # minimum supported HA (2025.8)
make card        # build the dashboard card (frontend/ -> www/plantsistant-card.js)
make             # all targets
```

Release: `make release-beta V=X.Y.Z-beta.N` (pre-release) or `make release V=X.Y.Z` (on `main`). The workflow stamps the version into `manifest.json` and attaches `plantsistant.zip`.

- README screenshots: `make card && make screenshots` (a demo page with made-up plants, `docs/screenshots/demo.html`).
