# Plantsistant

> **Work in progress: not ready for use yet.** Only beta builds exist until 0.1.

Plant care for Home Assistant. Pick your plant from 87 plant types, link any sensors you have (or none), and get watering reminders that say how much to give, sent to whatever to-do list or phone you use.

- What it will do: [SPEC.md](SPEC.md)
- How it gets built: [PLAN.md](PLAN.md)

## Trying a beta (HA Marketplace)

1. **Marketplace → Add from a GitHub link** → `https://github.com/mpandouris/plantsistant`, type **Integration**.
2. On the Plantsistant page: ⋮ → **Include pre-releases**, then **Install**.
3. Restart Home Assistant (a full restart), then **Settings → Devices & services → Add integration → Plantsistant**.
4. Refresh the browser, then add the **Plantsistant** card to a dashboard (Edit dashboard → Add card → search "Plantsistant") and use **+ Add plant**. Plants can also be added from the Plantsistant entry in Settings.

New betas then show up at the top of **Settings** (⋮ → **Refresh information** on the Marketplace page checks right away). ⋮ → **Install another version** rolls back.

Home Assistant before 2026.11 has no Marketplace; there the same steps go through HACS (custom repository, beta versions shown).

## Development

Work on a branch off `dev` and open a pull request into `dev`. CI (tests on HA 2025.8 and current HA, hassfest, the Marketplace repo check) runs when the PR is **ready for review**. Drafts are skipped. Releases go `dev` → `main` by PR.

Tests run in Docker, the same way CI does (no local Python needed):

```bash
make test        # current stable HA: ruff, mypy, pytest
make test-min    # minimum supported HA (2025.8)
make card        # build the dashboard card (frontend/ -> www/plantsistant-card.js)
make             # all targets
```

Release: push a tag. `v0.1.0-beta.1` → pre-release, `v0.1.0` → release. The workflow stamps the version into `manifest.json` and attaches `plantsistant.zip`.

## Licence

[MIT](https://github.com/mpandouris/plantsistant/blob/main/LICENSE): you may use, copy, change and share Plantsistant, including in your own projects, as long as you keep the copyright notice. It comes as is, without warranty.
