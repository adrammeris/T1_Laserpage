# References, commands and codes

## Public sources

| Source | Used for |
| --- | --- |
| [Hanboost T1 Developer Resources](https://github.com/Hanboost/T1-Developer-Resources) | Specifications, G-code list, beta firmware, safety notes. The Wi-Fi protocol and file API are not published yet |
| [Hanboost user guide](https://www.hanboost.com/pages/user-guide), [T1 start page](https://www.hanboost.com/pages/t1-start) | Vendor instructions |
| [Grbl](https://github.com/gnea/grbl) | Motion control |
| [Grbl 1.1 commands](https://github.com/gnea/grbl/wiki/Grbl-v1.1-Commands) | `$` and realtime commands |
| [Grbl 1.1 jogging](https://github.com/gnea/grbl/wiki/Grbl-v1.1-Jogging) | `$J=` |
| [Grbl 1.1 laser mode](https://github.com/gnea/grbl/wiki/Grbl-v1.1-Laser-Mode) | `M3`, `M4`, `S` behaviour |
| [Grbl 1.1 configuration](https://github.com/gnea/grbl/wiki/Grbl-v1.1-Configuration) | `$` settings |
| [Grbl 1.1 interface](https://github.com/gnea/grbl/wiki/Grbl-v1.1-Interface) | Status reports, error and alarm codes |
| [Grbl_ESP32](https://github.com/bdring/Grbl_Esp32), [its command list](https://github.com/bdring/Grbl_Esp32/blob/main/doc/Commands.txt) | ESP32 port and `[ESP…]` commands |
| [MKS DLC32 firmware](https://github.com/makerbase-mks/MKS-DLC32-FIRMWARE) | Controller family; source of the stock `index.html.gz` |
| [ESP3D](https://github.com/luc-github/ESP3D), [ESP3D-WEBUI](https://github.com/luc-github/ESP3D-WEBUI) | Web server side and stock web page |

Public documents describe this firmware family. The source of the firmware on this machine is not published. Thus, confirm each behaviour with a test on the machine.

## Commands the pages use

| Command | Meaning |
| --- | --- |
| `?` | Status report |
| `$$` | Read settings |
| `$I` | Version information |
| `[ESP800]` | Firmware and connection information |
| `[ESP220]/<file>` | Run a file from the SD card |
| `$H` | Home |
| `$J=G91G21X{x}Y{y}F{f}` | Move by a distance |
| `$J=G90G21X{x}Y{y}F{f}` | Move to a position |
| `M5` | Laser off |
| `$42=1` / `$42=0` | Tilt protection on / off (stored permanently; vendor-specific) |
| `G92.1` | Remove the temporary zero |

## Realtime characters

| Byte | Meaning |
| --- | --- |
| `!` | Pause (feed hold) |
| `~` | Resume |
| `0x18` | Reset (STOP) |
| `0x85` | Jog cancel (defined, not confirmed on the machine) |
| `0x90` … `0x94` | Speed override: reset, +10, −10, +1, −1 |
| `0x99` … `0x9D` | Power override: reset, +10, −10, +1, −1 |

## G-code in generated files

| Code | Meaning |
| --- | --- |
| `G0` | Fast move, laser off |
| `G1` | Working move; needed for the laser to fire |
| `G4 P<s>` | Wait (do not use when the tilt sensor must protect the laser) |
| `G21` | Millimetres |
| `G90` / `G91` | Absolute / relative |
| `G92 X0 Y0` | Temporary zero, keeps the head in place |
| `G94` | Feed in mm per minute |
| `M3 S<n>` | Laser on at power n; `S` = percent × 10 |
| `M5` | Laser off |

## Machine settings read from the controller

| Setting | Value | Meaning |
| --- | --- | --- |
| `$10` | 0 | Status report content |
| `$20` / `$21` | 0 / 1 | Soft limits off / hard limits on |
| `$22` / `$23` | 1 / 3 | Homing on / direction mask |
| `$30` / `$31` | 1000 / 0 | Power scale |
| `$32` | 1 | Laser mode |
| `$42` | 1 | Tilt protection |
| `$49` | 15 by default | Tilt angle limit (not confirmed for all firmware versions) |
| `$110`, `$111` | 1000 | Maximum speed, mm/min |
| `$130`, `$131` / `$132` | 55 / 50 | Travel, mm |

## Alarm codes (as the page names them)

| Code | Text |
| --- | --- |
| 1 | hard limit |
| 2 | soft limit |
| 3 | reset while moving |
| 4, 5 | probe fail |
| 6, 7, 8 | homing failed |
| 9 | homing switch not found |

## Web addresses (base `http://192.168.4.1`)

| Address | Use |
| --- | --- |
| `/`, `/create.html`, `/help.html` | The pages |
| `/?job=<name>_ready.nc` | Quick start for a ready job (does not start the laser) |
| `/?engrave=<name>.nc` | Open a file in Engrave |
| `/?forcefallback=yes` | Recovery upload page |
| `/command?plain=<encoded>` | Send a command |
| `/upload?path=/` | List SD card |
| `/upload?path=/&action=delete&filename=<name>` | Delete on SD card |
| `POST /upload`, `POST /files` | Upload; fields `path`, `<path><name>S` (size), `myfile[]` |
| `/SD/<name>` | Download from SD card |
| `/files?action=list&filename=all&path=/` | List controller storage |
| `/files?path=/&action=delete&filename=<name>` | Delete in controller storage |

`/upload` is for the SD card. `/files` is for the controller storage. Do not confuse them.

```
curl -o index-original.html.gz http://192.168.4.1/index.html.gz
curl "http://192.168.4.1/files?path=/&action=delete&filename=index.html.gz"
```

The first command makes a backup of the page. The second command deletes the main page. Use it only if other recovery steps fail. In Windows PowerShell type `curl.exe`.

## Files

| Name | Place | Content |
| --- | --- | --- |
| `index.html.gz`, `create.html.gz`, `help.html.gz` | Controller | Pages |
| `lang-xx.json.gz` | Controller | Language |
| `*.nc` | SD | Engraving files |
| `*_ready.nc` | SD | Ready jobs; first line `; T1-READY {…}` |
| `*.t1p` | SD | Create drafts |
| `t1-run.nc` | SD | Temporary laser file |
| `t1-settings.json`, `t1-presets.json`, `t1-protected.txt` | SD | Settings, presets, protected list |
| `t1-page-backup.html.gz` | SD | Previous main page |
| `joblog.txt` | SD | Job log |

## Test results

- In laser mode, `M3 S…` does not start the laser. A `G1` move must be active.
- **Do not start the laser with typed commands.** Single laser commands stopped the Wi-Fi. One time, the laser stayed on until the power was set off.
- After STOP, the engraver closes the connection. It connects again after about 20 seconds.
- At the end of a file, the firmware moves the head to zero.
- A Windows internet check can disconnect the PC from the engraver Wi-Fi.
