# Project description

## Summary

This project is a new web interface for the Hanboost T1 laser engraver. The web pages are stored on the engraver. You open them in a browser on a phone or PC. You do not need an app, internet or more hardware.

The software is free and open source (GPL 3.0 or later). Use it only for test and research. Hanboost did not approve it.

## Problem

The goal was a browser interface made only for laser work. The original web page (ESP3D WebUI 2.1b68, Makerbase DLC32 build) is made for 3D printers.

## Goals

1. Do daily laser work from a phone: move, set position, engrave, manage files.
2. Make simple engraving files on the phone from pictures, text and shapes.
3. Safety first: the laser must go off, also if the page or Wi-Fi stops.
4. Keep the engraver recoverable: backup, roll back, recovery page.
5. Let other people translate and use the software.

## Scope

| Included | Not included |
| --- | --- |
| Main page, Create, Help | Changes to the controller firmware |
| Files on the SD card and in controller storage | Z axis and focus control |
| English, and more languages as data files | Full vector editor (Create is for simple designs) |
| Tests on a simulated engraver | Cloud services or accounts |

## Limits

- **Firmware:** it is not changed. The pages use only its web addresses and commands.
- **Storage:** the controller has about 840 KB for all pages and language files.
- **Connection:** use one browser tab. The page sends one request at a time.
- **Login:** there is none. All persons on the engraver Wi-Fi can control the machine.
- **Work area:** 55 x 55 mm.

## Machine

| Item | Value |
| --- | --- |
| Laser modules in Create | 1.6 W or 0.5 W (445 nm) |
| Controller | ESP32-WROOM-32U, MKS GRBL 1.1h, direct SD |
| Network | Wi-Fi access point, `http://192.168.4.1` |

Hanboost lists the **T1 as 500 mW** and the **T1 Pro as 1.6 W**. These documents use the name "T1". Check the power of your module.

## Status

- Version 0.10.0 is the current release, with four `.gz` files.
- It was installed on one T1 (2026-12-28). If you tilt the machine while the positioning light is on, it stops.

## Decisions

| Date | Decision | Reason |
| --- | --- | --- |
| 2026-12-20 | Make a new laser-only page. Do not upgrade the original page. | The original page is large and made for 3D printers |
| 2026-12-22 | Run laser actions as files on the SD card | Single laser commands stopped the Wi-Fi. A file always ends with laser off. |
| 2026-12-23 | Create and Help are separate pages. Create opens only when the machine is idle. | The main page stays small. The controller is free during a job. |
| 2026-12-27 | The head moves 0.05 mm while the light or manual laser is on | The tilt sensor operates only while the head moves |
| 2026-12-27 | Publish as free open source | |
| 2026-12-28 | Public manual laser mode is limited to 1% power | The safety review is not complete |
| 2026-12-28 | Tilt protection can be set off. The page sets it on again at each connection. | Safe by default, but not always on |

## Risks

| Risk | Protection | Remaining risk |
| --- | --- | --- |
| Eye injury or fire | Warnings, terms, laser lock, tests, timed files | Software does not replace goggles and supervision |
| Machine tilts during work | Tilt protection, small head movement | A straight lift is not detected. The engraver keeps the "off" setting. |
| STOP does not get to the machine | Timed laser files end with `M5` | A job continues. Set the power switch to off. |
| Another person is on the Wi-Fi | None in software | Keep the Wi-Fi password and QR codes private |
| New firmware stops page functions | One command table, tilt test | Test again after each firmware change |

## Known limitations

- The software was tested on one T1 only.
- Not confirmed on the machine: the 1% power limit, and removal of the temporary laser file after a power failure.
- No person checked the Latvian translation. No lawyer checked the terms of use.

## Planned

- Make "Send to engrave" easier to find.
- Add repository and manual links to Help.
