# User stories

Versions: main page 0.10.0, Create 0.3.2.

**Status:**

- **M:** tried on the machine, in this or an earlier version. Not all details in "Acceptance" are tested.
- **B:** built. Tested only in the simulator, or no machine result.
- **P:** planned.

**Roles:** *operator* (operates the engraver), *repeat user* (runs a prepared job), *translator*, *maintainer*.

## Connect, move, stop

| ID | User need | Acceptance | Status |
| --- | --- | --- | --- |
| US-01 | Operator: open the interface in a browser, without an app | The page loads from the engraver and shows the state | M |
| US-02 | Operator: read and accept the safety terms before use | Only STOP operates before acceptance. New terms need new acceptance. | B |
| US-03 | Operator: home the machine to get correct positions | Home button is always visible. A warning shows if not homed. | M |
| US-04 | Operator: move in steps or to a position | A move outside the work area is refused. The edge and distance show. | M |
| US-05 | Operator: stop all actions from each screen | Head and laser stop. The page connects again. | M |

## Laser and safety

| ID | User need | Acceptance | Status |
| --- | --- | --- | --- |
| US-10 | Operator: keep the laser locked until tests pass | Move, STOP and light tests, in this order | M |
| US-11 | Operator: a weak light to set the material position | Maximum 5% power. It goes off automatically. | M |
| US-12 | Operator: stop the laser if the machine tilts | The sensor operates during light and jobs. A tilt test is available. | M |
| US-13 | Operator: tilt protection comes on automatically | On after each new connection, when idle | B |
| US-14 | Operator: prevent an accidental start of the manual laser | Hidden until enabled with warning, checkboxes, "confirm" and light test. Off after STOP, reload or 10 minutes. | B |
| US-15 | Maintainer: limit public manual power to 1% | Each block uses 1%, also if the browser has a different value | B |

## Engrave

| ID | User need | Acceptance | Status |
| --- | --- | --- | --- |
| US-20 | Operator: select a file, favorite or last job | Preview, size, time and power show | M |
| US-21 | Operator: trace the job before engraving | Box, shape, center, corners, sweep. Refused outside the work area. | M |
| US-22 | Operator: pause, resume, cancel, change speed and power | Pause sets the laser off. Range 10 to 200%. | M |
| US-23 | Operator: use presets for materials | Speed, power and framing are saved and applied | B |
| US-24 | Operator: keep a job log | One line for each completed job on the SD card | B |
| US-25 | Repeat user: start a prepared job from a QR code | The code opens quick start. The link does not start the laser. | M |

## Create

| ID | User need | Acceptance | Status |
| --- | --- | --- | --- |
| US-30 | Operator: make a file from a picture, text or shapes | The `.nc` file is saved on the SD card. No file is overwritten. | M |
| US-31 | Operator: select filled or outline, adjust tracing | The preview shows the result | B |
| US-32 | Operator: save a draft and edit it later | A `.t1p` file is saved. You can edit it or open a copy. | B |
| US-33 | Operator: lock Create while the machine works | Opens only when idle. You can still save a draft. | B |
| US-34 | Operator: send a new file to Engrave | The file opens in Engrave. The laser does not start. | M |
| US-35 | Operator: find "Send to engrave" easily | The button is visible immediately after you save | P |

## Files, settings, maintenance

| ID | User need | Acceptance | Status |
| --- | --- | --- | --- |
| US-40 | Operator: upload, view, download and delete files | Bulk delete keeps protected files | B |
| US-41 | Operator: save and restore settings | Settings file on the SD card, and backup file | M |
| US-42 | Operator: update the page safely | Backup, check, upload, read back, roll back | M |
| US-43 | Operator: recover if the page does not open | Recovery page at `/?forcefallback=yes` | M |
| US-44 | Operator: use a console to find faults | Sent and received lines, command field | M |
| US-45 | Operator: read help on the machine | Help page shows functions, limits and terms | B |

## Languages and publication

| ID | User need | Acceptance | Status |
| --- | --- | --- | --- |
| US-50 | Operator: use the pages in my language | Language switch. STOP stays in English. "EN" shows the English warning. | M |
| US-51 | Translator: add a language without code changes | One data file. Missing texts show in English. | B |
| US-52 | Maintainer: make a release automatically | A workflow makes a draft with checked files | B |
| US-53 | Maintainer: attach manuals to each release | Current PDF files are in the release | P |
