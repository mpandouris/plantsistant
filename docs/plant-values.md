# Where the plant values come from

Each plant type starts from published care guidance. Most come from the University of Georgia Extension's table of over 200 indoor plants ("Growing Indoor Plants with Success", B 1318, Table 3, adopted from McConnell 1978). The rest come from other university extension services, botanical gardens and the RHS. Every plant type names its source in [`data/presets.json`](../custom_components/plantsistant/data/presets.json).

Those sources describe care in words and codes, for example "medium light, 75–200 foot-candles", "65 °F nights, 75 °F days" or "let the surface dry before watering". Plantsistant turns them into numbers with one conversion table (`scales` in the same file):

- **Light:** foot-candles × 10.764 = lux. Light only warns when it's too bright; darkness at night is normal.
- **Temperature:** the source's night temperature minus about 3 °C is the lower limit, and its day temperature plus about 6 °C is the upper limit.
- **Humidity:** the lowest humidity the source asks for.
- **Soil moisture, watering interval and amount:** Plantsistant's own translation of the watering advice. No source gives percentages for soil sensors, and sensors differ from each other.

**These are starting points, not exact requirements.** Light, pot, soil, season and your particular sensor all change what a plant needs, and nothing here replaces looking at the plant. Adjust any value: it only changes that one plant, never the plant type or your other plants.

- **On the card:** the pencil on a plant → **Pot & watering** tab. Under **Watering (advanced)** you can change how often to water and set your own water amount. Under **Limits (advanced)** you can change the moisture, temperature, light and humidity ranges for the sensors the plant has.
- **In Settings:** Devices & services → Plantsistant → the plant → **Edit plant**.

Better values for a plant type are welcome as a pull request. Please include a source.

