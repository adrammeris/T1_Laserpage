# Architecture

Versions: main page 0.10.0, Create 0.3.2.

## Context

```mermaid
flowchart LR
  U[Phone or PC browser] <-->|Wi-Fi, HTTP and WebSocket| E[Engraver: ESP32 web server + GRBL]
  E --> M[Motors, laser, tilt sensor]
  E <--> SD[(SD card: jobs, drafts, settings, log)]
  E <--> FL[(Controller storage: pages, language files)]
```

The system has no separate server, no cloud service and no installed program.

## Parts

| Part | Runs in | Function |
| --- | --- | --- |
| Main page | Browser | Control, Engrave, Files, Settings, manual laser, console, quick start |
| Create | Browser | Design and G-code output |
| Help | Browser | Instructions, commands, recovery, terms |
| Shared block (`common.js`) | Copied into the three pages | Terms of use, safety rules, languages |
| Language file | Data in controller storage | Translation only, no code |
| Prototype (`sim.js`, `shell.*`) | Browser on a PC, built by `build.py` | Simulates firmware, SD card and storage |

Each page is **one HTML file** with plain JavaScript and no framework. The file is compressed with gzip. The engraver uses `index.html.gz` as the main page.

## Communication

| Channel | Function |
| --- | --- |
| `GET /command?plain=` | All commands |
| WebSocket (address from `[ESP800]`, subprotocol `arduino`) | Replies and status |
| `/upload`, `/SD/…` | SD card |
| `/files` | Controller storage |

Request queue rules:

- The page sends one request at a time, in order. A maximum of 20 requests can wait.
- Only one status request can wait.
- Pause, resume, STOP and override bytes do not use the queue.
- The page closes the WebSocket when you leave it. One tab is one session.

## Laser action

```mermaid
sequenceDiagram
  participant P as Page
  participant S as SD card
  participant G as Controller
  P->>S: write t1-run.nc (ends with M5)
  P->>G: [ESP220]/t1-run.nc
  G->>G: runs the file
  G-->>P: status reports
  P->>S: delete t1-run.nc
```

This is the most important design rule. The controller runs the file and sets the laser off at the end. This also occurs if the page or Wi-Fi stops. The positioning light and manual blocks use this method. An engraving job runs the selected file from the SD card.

## Main page states

| State | Page behaviour |
| --- | --- |
| Connecting, Disconnected | Tries again each 2 s. STOP does not get to the machine. |
| Idle | Actions are permitted. Create and Help can open. |
| Run, Hold, Jog, Home | No SD card reading. Create and Help are locked. |
| Alarm | Home the machine again. Help can open. |

The machine is "homed" only after homing ends with `ok`. STOP, alarm, lost connection or restart clear this state. "Not homed" gives a warning but does not block.

## Safety design

| Layer | Function |
| --- | --- |
| Terms gate | Only STOP operates before acceptance |
| Laser lock | Opens after the move, STOP and light tests |
| Power limits | Positioning light maximum 5%. Manual block maximum 10 s and 1%. |
| Timed files | Laser actions end with `M5` on the controller |
| Work area check | The page checks each move and framing path (controller soft limits are off) |
| Tilt protection | The page sets `$42=1` at each new connection. A 0.05 mm movement replaces a wait. |
| STOP | Sends `0x18` immediately, then `M5` after 0.15 s and 1 s. Waiting requests are removed. |
| Temporary file removal | `t1-run.nc` is hidden and removed at the next connection |
| Confirmations | Shown inside the page. STOP stays available. |

**Limits of this design:**

- The console does not check the work area or power.
- A saved ready job runs on devices that did not do the tests.
- Other software does not obey these rules.

## Data storage

| Data | Location |
| --- | --- |
| Engraving files, ready jobs, drafts | SD card |
| Settings, presets, protected list, page backup, job log | SD card |
| Accepted terms, language, favorites, working settings | Browser (`localStorage`, keys `t1.` and `t1create.`) |
| Drafts that wait for the SD card | Browser (IndexedDB `t1-create`) |
| Manual mode state | Memory only. A reload clears it. |
| Wi-Fi name and password for QR codes | Browser only |

## Languages

English is written in the pages. It is the default and the binding text. A language file connects each English text to a translation. The page uses a translation only if its `{0}` markers and tags agree with the English text. If a warning changes, the page does not show the old translation. A language file cannot add code, links or HTML.
