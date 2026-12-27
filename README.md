# Water Valve Card

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=matanmesika&repository=water-valve-card&category=plugin)
[![Release](https://img.shields.io/github/v/release/matanmesika/water-valve-card)](https://github.com/matanmesika/water-valve-card/releases/latest)

A Home Assistant dashboard card for a smart main water valve, such as the Tuya ME220FW through [Tuya Local](https://github.com/make-all/tuya-local). A pipe with the valve and the water flowing through it, today's and this month's water, the total and its cost, leak sensors, the valve's own settings and a safety automation, in English or Hebrew.

## Features

- **The valve:** a round actuator on a clear pipe. The ring fills with how far the valve is open (water blue when open, the warning colour when partly open, the error colour when closed). While water flows it moves to the right through the pipe, faster with more flow; when it stands still, so does the water.
- **Flow and this use:** the flow in L/min and the water used since the valve last opened.
- **Today, this month, total and cost:** today against the daily limit (with a small progress line), this month, a total that never resets, and this month's cost from your water price.
- **Leak sensors:** your own moisture sensors, picked by a label and/or by hand. Any wet sensor turns the card red and lists where.
- **Open and close** with a second tap to confirm.
- **Settings** in four short tabs (Limits, Sensors, Temperature, Valve), no scrolling: daily and single-use limits, closing at a limit, water price, flow smoothing (only for the flow sensor the card made itself), water temperature alarms, anti-rust, power-cut state, smart weather and the self-check.
- **Missing sensors are created for you:** the flow rate, the monthly and total meters, the water price and the monthly cost, only the ones you tick.
- **Safety automation from the editor, named `<name> - Notifications & Safety Shutoff`** (the card's name, else the valve entity's own name, e.g. *Water*): closes the valve on a leak, on a burst pipe (high flow for a few minutes), after water has run too long or above a daily amount; warns before that; passes on the valve's own alarms (one-use limit, daily limit, a failed self-check); checks for a silent leak at night (water used between 01:00 and 05:00 above 30 L, with a `<name> - Night Start Usage` helper it creates). It checks the valve really closed. The main valve's own state decides whether the water is off; a backup valve is used only when you pick one in `backup_valve`, and only when the main valve can not be reached or did not close. Leak sensors that report `wet`, `leak` or `detected` close the water just like `on`. The limits are in litres and are converted to the unit your sensors report (gallons, m³ ...). Leak sensors set as **alert only** (an AC drain, say) never close the water: they send an alert and turn off the air conditioner in the same area.
- **Who gets the alerts:** your own phone by default (the phone of whoever sets up the card); you can pick other phones, **All phones**, or **Home Assistant notifications**. Messages are titled `💧 <name>` (and `🔧 <name> - Maintenance` for the self-check).
- Every number and row opens its sensor; the icon opens the device page.
- Theme colours throughout (the dashboard's water / warning / error colours when they are defined), light and dark themes, Hebrew (right to left) and English.

## Requirements

A water valve entity (`valve.*`) whose device has the usual sensors (valve position, daily and per-use water, limits). The ME220FW through Tuya Local has all of them; other valves work with whatever they offer, and any role can be pointed at another entity under `helpers`.

## Installation

### HACS (recommended)

[![Open your Home Assistant instance and open a repository inside HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=matanmesika&repository=water-valve-card&category=plugin)

1. Click the button above, or in **HACS → ⋮ → Custom repositories** add `https://github.com/matanmesika/water-valve-card` with type **Dashboard**.
2. Find **Water Valve Card** and choose **Download**.
3. Reload the browser (on the phone app: close and reopen it).

### Manual

Copy `dist/water-valve-card.js` to `config/www/`, then add it under **Settings → Dashboards → ⋮ → Resources** as `/local/water-valve-card.js` (JavaScript module).

## Configuration

Add the card from the card picker and choose the valve. Everything else is optional and set in the visual editor. You can select your own **Water this month**, **Total water**, and **Water cost this month** sensors there; when left empty, the card uses its automatically found or created entities:

| Option | What it does |
| --- | --- |
| `entity` | The valve (`valve.*`). |
| `name` | The title; the valve's name by default. |
| `language` | `auto` (Home Assistant's language), `en` or `he`. |
| `leak_label` | Every leak sensor with this label: any entity with the label, and the water (moisture) binary sensors of a device with the label. |
| `leak_sensors` | Leak sensors listed by hand (added to the label's). |
| `safety` | The automation shown as the safety switch in Settings. |
| `helpers` | Another entity for a role, e.g. `flow`, `month`, `total`, `price`, `cost`. The editor provides sensor selectors for `month`, `total`, and `cost`. |
| `automation` | Where alerts go (`notify`, a list), the limits, `alert_only` leak sensors, the night check (`night_limit`, `night_start`, `night_end`) and an optional `backup_valve`, used when the card creates the safety automation. |

In the editor, **Sensors to create** with **Create missing sensors** adds the meters and the price, and **Safety automation** with **Create or update the automation** writes the automation. The card never adds a second safety automation next to one you already linked.

See [`examples/card.yaml`](examples/card.yaml).

## License

MIT
