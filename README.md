# Plantsistant

> **Work in progress: not ready for use yet.** Only beta builds exist until 0.1.

Plant care for Home Assistant. Pick your plant from 87 plant types based on published care guidance, link any sensors you have (or none), and get watering reminders that say how much to give, sent to whatever to-do list or phone you use.

- What it will do: [SPEC.md](SPEC.md)
- How it gets built: [PLAN.md](PLAN.md)

## Trying a beta (HA Marketplace)

1. **Marketplace → Add from a GitHub link** → `https://github.com/mpandouris/plantsistant`, type **Integration**.
2. On the Plantsistant page: ⋮ → **Include pre-releases**, then **Install**.
3. Restart Home Assistant (a full restart), then **Settings → Devices & services → Add integration → Plantsistant**.
4. Refresh the browser, then add the **Plantsistant** card to a dashboard (Edit dashboard → Add card → search "Plantsistant") and use **+ Add plant**. Plants can also be added from the Plantsistant entry in Settings.

New betas then show up at the top of **Settings** (⋮ → **Refresh information** on the Marketplace page checks right away). ⋮ → **Install another version** rolls back.

Home Assistant before 2026.11 has no Marketplace; there the same steps go through HACS (custom repository, beta versions shown).

## Your plants are backed up

Plantsistant backs up all your plants every night, before every update and before a restore. The ⟲ button on the Plantsistant card opens **Backups**: **Back up now**, save a backup to a file, load one, or **Restore…**. Restoring first shows what would happen to each plant (for example a sensor that no longer exists, or a room that was deleted) and lets you restore it without that sensor or skip it, one plant at a time or all at once. Nothing changes until you press Restore, and plants that aren't in the backup are left alone.

Updates never change your plants' settings. New plant type values only reach a plant when you press **Reload config** on it.

## How much water

Plantsistant first estimates the amount from the pot size. After you press **Watered** it asks how much you gave (one tap, or ignore it). With a soil moisture sensor it learns how far 100 ml raises that plant's soil and from then on suggests the amount that brings the soil to the middle of its range.

## Where the plant values come from

Each plant type starts from published care guidance. Most come from the University of Georgia Extension's table of over 200 indoor plants ("Growing Indoor Plants with Success", B 1318, Table 3, adopted from McConnell 1978). The rest come from other university extension services, botanical gardens and the RHS. Every plant type names its source in [`data/presets.json`](custom_components/plantsistant/data/presets.json).

Those sources describe care in words and codes, for example "medium light, 75–200 foot-candles", "65 °F nights, 75 °F days" or "let the surface dry before watering". Plantsistant turns them into numbers with one conversion table (`scales` in the same file):

- **Light:** foot-candles × 10.764 = lux. Light only warns when it's too bright; darkness at night is normal.
- **Temperature:** the source's night temperature minus about 3 °C is the lower limit, and its day temperature plus about 6 °C is the upper limit.
- **Humidity:** the lowest humidity the source asks for.
- **Soil moisture, watering interval and amount:** Plantsistant's own translation of the watering advice. No source gives percentages for soil sensors, and sensors differ from each other.

**These are starting points, not exact requirements.** Light, pot, soil, season and your particular sensor all change what a plant needs, and nothing here replaces looking at the plant. Adjust any value: it only changes that one plant, never the plant type or your other plants.

- **On the card:** the pencil on a plant → **Pot & watering** tab. Under **Watering (advanced)** you can change how often to water and set your own water amount. Under **Limits (advanced)** you can change the moisture, temperature, light and humidity ranges for the sensors the plant has.
- **In Settings:** Devices & services → Plantsistant → the plant → **Edit plant**.

Better values for a plant type are welcome as a pull request. Please include a source.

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
