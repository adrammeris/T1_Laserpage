# Changelog

## 0.10.0 (2026-12-28): main page 0.10.0, Create 0.3.2, Help, Latvian version 3

Installed on one Hanboost T1: tilting stops it. The 1% power limit is not confirmed on the machine. For testing and research only, not for real work.

- Manual high-power mode: power is locked at 1% until the software and safety review is complete. Every block is written at 1%, whatever value the browser holds. The power slider is gone, the warnings stay.
- A release with full power will follow only after that review. Help says so too.
- Help: list of what was tested on the machine brought up to date.
- Create 0.3.2: only the shared language data changed.

## 0.9.0 (2026-12-28): main page 0.9.0, Create 0.3.1, Help, Latvian version 2

Tested on one Hanboost T1. For testing and research only, not for real work.

- Manual high-power mode is hidden on Control until it is enabled in Settings. Enabling needs the full warning, three checkboxes, the word "confirm" and a light test. It is never stored: a reload, restart, STOP, lost connection, tilt or 10 minutes without use switches it off.
- A manual block is at most 10 seconds at any power. The two settings for this limit are gone. Acknowledge still runs another block.
- The temporary laser file is hidden in all file lists. It is also removed after a power cut or reload, and the page warns if it cannot be removed.
- New safety rules: what not to aim at, mirrors and shiny surfaces, clear and thin material, lifting, handing the machine over. Shown on first use, before manual mode and in Help, with a short form at every laser start.
- New terms of use. Everybody has to accept them again.

## 0.8.0 (2026-12-27): main page 0.8.0, Create 0.3.0, Help, Latvian

First public version.

- Terms of use before first use; dangerous actions ask for confirmation.
- Languages: English built in, other languages as a data file. Latvian version 1.
- Tilt protection now works with the positioning light, manual laser and corner framing (the head trembles by 0.05 mm). Tilt test in Settings.
- Manual high-power mode locked after every start.
- New Create layout for phones, with undo.

Ready jobs saved by an earlier version with "Corners" framing hold the light on without moving, so tilt protection does not act during that framing. Save them again.
