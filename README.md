# T1 laser: web pages for the Hanboost T1

Laser-only web pages for phones and PCs, replacing the stock web page of the Hanboost T1 engraver. They run from the engraver itself: no app, no internet, no extra hardware.

**For testing and research only, not for real work.** This software is provided "as is", without any warranty.

**Beta.** Unofficial. Not made, checked or approved by Hanboost. "Hanboost" is named only to say which machine this is for.

## Safety first

This software controls a laser that can blind, burn and start a fire. **You use it at your own risk.** Its safety functions can fail.

- **Aim only at the material that you want to engrave or cut.** Never at yourself, other people, animals or anything else.
- **Keep mirrors, shiny metal, glass and glossy surfaces away from the beam.** They can throw it into eyes or onto things that burn.
- **The beam goes through glass, clear plastic and thin material.** It can burn or injure what is behind or under it.
- Everybody in the room needs goggles made for this laser (445 nm). Sunglasses do not protect.
- Never leave the machine alone while it works. Keep children and animals away, a fire extinguisher near and a hand near the power switch.
- Lifting the machine does not turn the laser off. Tilt protection reacts only to the tilt angle, and only while the head moves.
- **STOP and PAUSE work only while your device is on the engraver Wi-Fi.** If the page does not react, use the power switch.
- The web interface has no login. Anyone on the engraver Wi-Fi can control the machine.
- Do not accept the terms and then give the machine to somebody else. Switch it off first. The next person must read and accept the terms on their own device.
- Remove fumes. Never engrave PVC or vinyl.

**Responsibility:** only the person who uses the machine is responsible, the one who holds it, switches it on, gives it a command or accepts the terms. As far as the law allows, nobody else is: not the author, the developers, the contributors or the translators.

## What it does

- **Main page:** move and position, engrave files from the SD card with preview and framing, job presets, ready jobs with QR codes, files, settings.
- **Create:** make a G-code file from pictures, text and shapes.
- **Help:** manual, command list, recovery and terms of use.
- **Languages:** English, and Latvian as an extra file.
- **Manual high-power mode** is off and hidden after every start, needs a full warning and a light test, and fires at most 10 seconds per block. **Its power is locked at 1% until the software and safety review is complete.** A release with full power will follow only after that review. Laser tests must pass before the laser can be used at all.

## Tested on

One Hanboost T1 (ESP32, MKS GRBL 1.1h, access point mode, work area 55 x 55 mm). The owner installed version 0.9.0 and confirmed on the machine: tilting stops the machine, the tilt test, switching languages, a ready job started by QR code, "Send to engrave" from Create, a real engraving and the recovery page. Version 0.10.0 changes the manual laser power and texts; it was installed on the same machine, and tilting stops it. The 1% power limit of the manual laser is not confirmed on the machine. Other hardware or firmware versions are untested.

## Not reviewed

- **Latvian translation:** made by an AI model (Claude), not reviewed by a person. The English text applies.
- **Terms of use:** not checked by a lawyer.

## Install

Read [INSTALL.md](INSTALL.md) first, and **back up your original page before you change anything**. Ready-made files are in [`release/0.10.0/`](release/0.10.0/).

## Documents

- [Quick start](docs/T1-laser-quick-start.pdf) (PDF)
- [User manual](docs/T1-laser-user-manual.pdf) (PDF)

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
