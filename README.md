# Plantsistant

> **Work in progress: not ready for use yet.** Only beta builds exist until 0.1.

Plant care for Home Assistant. Link any sensors, start from presets, and get watering reminders that say how much to give, sent to whatever to-do list or phone you use.

- What it will do: [SPEC.md](SPEC.md)
- How it gets built: [PLAN.md](PLAN.md)

## Trying a beta (HACS)

1. HACS → ⋮ → **Custom repositories** → add `https://github.com/mpandouris/plantsistant`, type **Integration**.
2. Open Plantsistant in HACS → ⋮ → **Redownload** → turn on **Show beta versions** → pick the newest beta.
3. Restart Home Assistant, then **Settings → Devices & services → Add integration → Plantsistant**.
4. On the Plantsistant entry, use **+ Add plant**.

New betas then show up under **Settings → Updates**.

## Development

Work on a branch off `dev` and open a pull request into `dev`. CI (tests on HA 2025.8 and current HA, hassfest, HACS checks) runs when the PR is **ready for review**. Drafts are skipped. Releases go `dev` → `main` by PR.

Tests run in Docker, the same way CI does (no local Python needed):

```bash
scripts/test.sh          # current stable HA: ruff, mypy, pytest
scripts/test.sh min      # minimum supported HA (2025.8)
```

Release: push a tag. `v0.1.0-beta.1` → pre-release, `v0.1.0` → release. The workflow stamps the version into `manifest.json` and attaches `plantsistant.zip`.

## Licence

MIT
