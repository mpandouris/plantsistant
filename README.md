<p align="center">
  <img src="https://raw.githubusercontent.com/mpandouris/plantsistant/main/custom_components/plantsistant/brand/icon@2x.png" alt="" width="96" />
</p>

# Plantsistant

Plant care for Home Assistant. See how every plant is doing, get told when to water and how much, and never lose your setup.

![The Plantsistant cards: a summary of who needs you, and every plant by room](https://raw.githubusercontent.com/mpandouris/plantsistant/main/docs/images/hero.png)

- **87 plant types** with watering and limits filled in from published care guidance. You can change any value.
- **Any sensors, or none.** Soil moisture, temperature, light, humidity, CO₂, from any brand. Without sensors it reminds you on a schedule.
- **Reminders that say how much water to give**, on the card and, if you like, in a to-do list.
- **Backed up every night.** Updates never change your plants.

## Install

**1. Get it from the Marketplace** (Home Assistant 2026.11 or newer)

[![Open Plantsistant in the Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=mpandouris&repository=plantsistant&category=integration)

Click the button, then **Install**. Until version 0.1.0 is out, first choose ⋮ → **Include pre-releases**.

**2. Restart Home Assistant**

Settings → ⋮ (top right) → **Restart Home Assistant**.

**3. Add the integration**

[![Add Plantsistant to Home Assistant](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=plantsistant)

Or: Settings → Devices & services → **Add integration** → search **Plantsistant** → **Submit**.

![Searching for Plantsistant in Add integration](https://raw.githubusercontent.com/mpandouris/plantsistant/main/docs/images/add-integration.png)

**4. Add the cards to a dashboard**

Refresh your browser, then open a dashboard → ✏️ Edit → **+ Add card** → search **Plantsistant**. There are two cards:

- **Plantsistant**: your plants by room, with **+ Add plant**.
- **Plantsistant summary**: who needs you today, at a glance.

## Add a plant

Press **+ Add plant**, search for the plant type and pick its room. Then choose its sensors (or skip) and its pot size. That's it.

<img src="https://raw.githubusercontent.com/mpandouris/plantsistant/main/docs/images/add.png" alt="Adding a plant: search for the plant type, then name and room" width="520" />

## Watering

When a plant is thirsty, water it and tap **Watered**. Tap how much you gave (or ignore it): with a soil moisture sensor, Plantsistant learns the right amount for each plant.

<img src="https://raw.githubusercontent.com/mpandouris/plantsistant/main/docs/images/watered.png" alt="After tapping Watered: how much did you give?" width="400" />
<img src="https://raw.githubusercontent.com/mpandouris/plantsistant/main/docs/images/plant.png" alt="A plant's window: readings, watering and what it learned" width="400" />

Tap any plant to see its readings, when to water next and how to care for it.

**Reminders in a to-do list (optional):** Settings → Devices & services → Plantsistant → ⚙️ Configure → pick a list. A task appears when a plant needs water and closes itself once it's watered.

## Backups

Your plants are backed up every night, before every update and before a restore. The ⟲ button on the Plantsistant card opens **Backups**: back up now, save to a file, or restore.

Restoring always shows you first what will happen to each plant, for example a sensor that no longer exists. Restore it without that sensor or skip it, one plant at a time or all at once. Nothing changes until you press **Restore**.

<img src="https://raw.githubusercontent.com/mpandouris/plantsistant/main/docs/images/backups.png" alt="Restoring a backup: decide per plant" width="560" />

## Good to know

- **The plant values are starting points**, not exact requirements: pots, light, seasons and sensors differ. Change any value for one plant with the ✏️ pencil → **Pot & watering**. [Where the values come from](docs/plant-values.md).
- **Updates never change your plants.** When a plant type gets better values, its plants show **Reload config**; it's your choice to load them.
- **Home Assistant before 2026.11** has no Marketplace: add `https://github.com/mpandouris/plantsistant` as a custom repository in HACS (type Integration) instead.
- **Problems or ideas?** [Open an issue](https://github.com/mpandouris/plantsistant/issues). Want to help? See [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

[MIT](https://github.com/mpandouris/plantsistant/blob/main/LICENSE): you may use, copy, change and share Plantsistant, including in your own projects, as long as you keep the copyright notice. It comes as is, without warranty.
