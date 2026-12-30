# T1 laser pages 0.10.0 (beta)

### **Beta.** Unofficial, not made or approved by Hanboost. Use at your own risk: this software controls a laser.

### **For testing and research only, not for real work.** This software is provided "as is", without any warranty.

Main page 0.10.0, Create 0.3.2, Help, Latvian (not reviewed).
Installed on one Hanboost T1: tilting stops it. The 1% power limit is not confirmed on the machine.

## New in 0.10.0
- **Manual mode power is locked at 1%** until the software and safety review is complete. A release with full power will follow only after that review.
- Every manual block is written at 1%, whatever value the browser holds. All warnings stay.
- Help is updated.

## Safety
- Aim only at the material that you want to engrave or cut. Never at yourself, other people, animals or anything else.
- Mirrors, shiny metal, glass and glossy surfaces can throw the beam into eyes. It also goes through clear and thin materials.
- The person who uses the machine is responsible for everything that happens. Do not accept the terms and then hand the machine over.

## Documents
- [Quick start (PDF)](https://github.com/adrammeris/T1_Laserpage/blob/main/docs/T1-laser-quick-start.pdf)
- [User manual (PDF)](https://github.com/adrammeris/T1_Laserpage/blob/main/docs/T1-laser-user-manual.pdf)

## Upload the .gz files, not unpacked HTML
- Upload the files exactly as downloaded, ending in `.gz`.
- Do not unpack or rename them. Do not upload `.html` files.
- If your browser unpacked a file, turn off automatic unpacking and download it again.

## First install
Machine idle. Join the engraver Wi-Fi, open http://192.168.4.1 (if not changed before)

1. Back up the original page first (PC): `curl -o index-original.html.gz http://192.168.4.1/index.html.gz`
2. In the original page: About > Update WEBUI.
3. Upload `create.html.gz` and `help.html.gz`.
4. Upload `index.html.gz` last.
5. Reload, accept the terms, press Home, pass the three laser tests.
6. Latvian (optional): Settings > add `lang-lv.json.gz`.

## Update from 0.8.0 or 0.9.0
1. Settings > Files in the controller storage: upload `create.html.gz` and `help.html.gz`.
2. Settings > Web page and storage > Install new page: `index.html.gz`.
3. Latvian: Settings > add `lang-lv.json.gz` again.

[Update, roll back and recovery](https://github.com/adrammeris/T1_Laserpage/blob/main/INSTALL.md)
