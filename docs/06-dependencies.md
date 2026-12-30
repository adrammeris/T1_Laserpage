# Dependencies

## To use the pages

| Dependency | Details | If it changes or fails |
| --- | --- | --- |
| Hanboost T1 and its firmware | MKS GRBL 1.1h, ESP32 web server. Tested on one machine. | Commands or addresses can stop to operate |
| Firmware extensions | `[ESP220]`, `[ESP800]`, `$42`, `/upload`, `/files` | Laser actions, tilt control or files fail |
| SD card | Necessary for all laser actions, files and settings | You cannot use the laser |
| Engraver Wi-Fi | Access point mode | No control. Use the power switch. |
| Modern browser | JavaScript, WebSocket, `fetch`, `localStorage`, `IndexedDB` (Create), `CompressionStream` and `DecompressionStream` (page installation and compressed files; for example Safari 16.4 or newer) | Some functions fail in old browsers |

The pages do **not** load external libraries, fonts or web services. Create uses the fonts of your device.

## To develop and build

| Dependency | Version | Used by |
| --- | --- | --- |
| Python 3 | Standard library only | `build.py`, `release.py`, `i18n/*.py` |
| Node.js | Not fixed | `build.py` (runs `i18n/sync.js`), text tools |
| `acorn` | ^8.19.2 | `i18n/extract.js` |
| `acorn-walk` | ^8.3.5 | Listed in `i18n/package.json` |
| `jsdom` | ^31.3.0 | `i18n/extract.js` |
| Playwright for Python and Chromium | Not fixed | `tests/` |

## To release and publish

| Dependency | Function |
| --- | --- |
| GitHub repository `adrammeris/T1_Laserpage` | Source and releases |
| GitHub Actions (`ubuntu-latest`, `gh`, `git`, `python3`) | Draft release workflow |

## Licences

- The project licence is GPL 3.0 or later. It contains no files from Hanboost, ESP3D or Grbl.
- Hanboost did not approve the project.

## Effects of changes

- A change in `common.js` affects the three pages and the Latvian file.
- A text change affects the Latvian file and possibly the manuals.
- A function change affects Help, the two manuals and this documentation.
- After a firmware update, do the tilt test and the three laser tests. Check the command table.
