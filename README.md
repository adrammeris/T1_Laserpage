# T1 laser: web pages for the Hanboost T1

Laser-only web pages for phones and PCs, replacing the stock web page of the Hanboost T1 engraver. They run from the engraver itself: no app, no internet, no extra hardware.

**Beta.** Unofficial. Not made, checked or approved by Hanboost. "Hanboost" is named only to say which machine this is for.

## Safety first

This software controls a laser that can cause fire, eye injury and burns. **You use it at your own risk.** Its safety functions can fail.

- Wear goggles made for your laser.
- Never leave the machine working alone.
- Know where the power switch is, and keep a fire extinguisher near.
- **STOP and PAUSE work only while your device is on the engraver Wi-Fi.** If the page says "Not connected", use the power switch.
- Keep tilt protection on. It reacts to the tilt angle, and only while the head moves.
- The web interface has no login. Anyone on the engraver Wi-Fi can control the machine.
- Remove fumes. Never engrave PVC or vinyl.

## What it does

- **Main page:** move and position, engrave files from the SD card with preview and framing, job presets, ready jobs with QR codes, files, settings.
- **Create:** make a G-code file from pictures, text and shapes.
- **Help:** manual, command list, recovery and terms of use.
- **Languages:** English, and Latvian as an extra file.
- Manual high-power mode is locked after every start. A laser test must pass before the laser can be used.

## Tested on

One Hanboost T1 (ESP32, MKS GRBL 1.1h, access point mode, work area 55 x 55 mm). The owner installed this version and reports that it works. Not every function has been checked one by one on the machine; the end of the Help page lists what is not confirmed. Other hardware or firmware versions are untested.

## Not reviewed

- **Latvian translation:** made by an AI model (Claude), not reviewed by a person. The English text applies.
- **Terms of use:** not checked by a lawyer.

## Install

Read [INSTALL.md](INSTALL.md) first, and **back up your original page before you change anything**. Ready-made files are in [`release/0.8.0/`](release/0.8.0/).

## Develop

The pages are plain HTML and JavaScript. A simulated engraver runs them without a machine.

```
cd i18n && npm ci && cd ..      # needs Node.js
python3 build.py                # builds dist/
python3 -m http.server -d dist  # open http://localhost:8000
```

| Path | Content |
|---|---|
| `pages/` | Main, Create and Help pages |
| `common.js` | Terms of use and languages; the build copies it into the pages |
| `i18n/` | Texts and translation tools. `TRANSLATE.md` lists every text with its context |
| `sim.js`, `shell.*` | Simulated engraver and phone frame |
| `tests/` | Browser tests (`pip install playwright && playwright install chromium`, then `python3 tests/full.py`) |

To add a language, copy `i18n/TRANSLATE.md`, replace the translations and run `i18n/from_md.py` on it.

## Thanks

- [Hanboost](https://github.com/Hanboost/T1-Developer-Resources), for the T1 developer resources.
- [ESP3D](https://github.com/luc-github/ESP3D) by Luc Lebosse, the web server firmware these pages talk to.
- [Grbl](https://github.com/gnea/grbl) and its contributors, for the motion control these pages command.

These projects do not endorse this one. No files from them are included here.

## License

GNU General Public License, version 3 or later. See [LICENSE](LICENSE). No warranty.

Copyright (C) 2026 adrammeris and contributors.
