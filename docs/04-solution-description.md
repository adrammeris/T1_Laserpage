# Code and solution description

Source: [github.com/adrammeris/T1_Laserpage](https://github.com/adrammeris/T1_Laserpage), `main` branch, commit `2e0daf4` (2026-12-30).

## Repository structure

| Path | Content |
| --- | --- |
| `pages/main.html` | Main page (about 1,700 lines) |
| `pages/create.html` | Create (about 725 lines) |
| `pages/help.html` | Help (about 760 lines) |
| `common.js` | Terms and language functions. The build copies them into the pages. |
| `i18n/` | Text extraction, Latvian texts, language file tools |
| `sim.js`, `shell.html`, `shell.js`, `seed/` | Simulated engraver, phone frame, sample SD files |
| `tests/` | Browser tests |
| `build.py` | Builds the prototype in `dist/` |
| `release.py` | Makes and checks release files |
| `.github/workflows/release.yml` | Makes a draft GitHub release |
| `release/<version>/` | Released `.gz` files, checksums, release text |
| `docs/` | Project documents and manual PDF files |

## Main page code

| Name in code | Function |
| --- | --- |
| `CMD` | Firmware command table, with a "tested" mark |
| `Store`, `LS` | Settings in browser memory and `localStorage` |
| `Safety` | Work area check |
| `Net`, `raw`, `send` | Request queue and command transmission |
| `Exec` | Runs a file and finds its end |
| `runClean`, `stopAll` | Temporary file removal, emergency stop |
| `Hold`, `tremble` | Holds the head position. Moves the head for the tilt sensor. |
| `MANMAX`, `MANPOWER`, `Man` | Manual mode limits and state |
| `tiltSet`, `tiltWatch`, `tiltAsk` | Tilt protection |
| `connect`, `parse` | Connection and status |
| `SD`, `Flash`, `Flags`, `Page` | SD card, controller storage, protected files, page installation |
| `parseG`, `alignBuild`, `eStart`, `scaleG` | Preview, framing, job start, ready jobs |
| `register`, `show` | Screens |

## Create modules

`Cfg`, `Net`, `Machine` (status and lock), `Files`, `Store`, `Doc` (the design), `Render`, `Trace` (outlines with marching squares), `Gcode`, `View`, `UI`, `Screens`.

G-code output:

- Filled objects are engraved line by line in alternate directions. There is a 1 mm run-in and 50 grey steps. The head jumps blank spaces larger than 5 mm.
- Outlines follow vector paths. The nearest path is first.
- The file starts with `G21 G90 G94 M5 M3 S0` and ends with `M5`, `G0X0Y0`. A path outside the work area stops the output.
- Each file has one speed and one power.

## Code rules

- Change pages in `pages/`. Do not change them only in the prototype frame.
- Change shared text in `common.js`, not in a page.
- Add each new browser `confirm`, `alert` or `prompt` to `ASYNC` in `shell.js`.
- Add each new firmware command to `CMD`.
- If the terms change, increase `TERMS.v`.
- Do not change released files. Use a new version number.

## Build and test the prototype

The prototype is the three pages with a simulated engraver. It runs on your PC. You need Python 3 and Node.js.

1. In the repository folder, run:

```
cd i18n && npm ci && cd ..
python3 build.py
python3 -m http.server -d dist
```

2. Open `http://localhost:8000` in a browser.
3. Test the functions.
4. After a code change, run `python3 build.py` again and reload the browser.

Test design changes on the prototype before you upload them to the engraver.

## Change texts

1. Run `node i18n/extract.js`.
2. Add the translation to `i18n/lv3.txt`.
3. Run `python3 i18n/make.py`.
4. Run `python3 build.py`.

A text without translation shows in English.

## Automatic tests

```
pip install playwright && playwright install chromium
python3 tests/full.py
```

Other test files: `create.py`, `lang.py`, `lock.py`, `safety.py`, `safety2.py`, `tilt.py`, `untranslated.js`.

The prototype cannot test head acceleration, real Wi-Fi, burn results or laser safety. Test these on the engraver.

## Release procedure

1. Change the pages and `PAGE_VERSION`. Run the tests.
2. Update `CHANGELOG.md`.
3. Run `python3 release.py make <version>`.
4. Write `release/<version>/README.md`. Change the folder name in `README.md` and `INSTALL.md`.
5. Run `python3 release.py check <version>`. Then test on the engraver.
6. Push to `main`. In GitHub, run Actions > Draft release.
7. Check the draft. Attach the manual PDF files manually. Publish.
8. Update the documentation.
