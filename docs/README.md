# Project documentation: T1 laser web pages

Versions: **main page 0.10.0, Create 0.3.2, Help, Latvian language file 3**.
Date: 2026-12-30.

These web pages operate a Hanboost T1 laser engraver from a browser. The software is for test and research only. It is provided "as is". Hanboost did not make or approve it. Licence: GPL 3.0 or later.

**A laser can blind, burn and start a fire. Read the safety rules in the manual before use.**

## Manuals

| Document | Use it to |
| --- | --- |
| [Quick start](T1-laser-quick-start.pdf) | Use the engraver the first time |
| [User manual](T1-laser-user-manual.pdf) | Find details about use |

## Technical documents

| File | Content | Use it to |
| --- | --- | --- |
| [01-project-description.md](01-project-description.md) | Purpose, scope, limits, decisions, risks | Learn about the project |
| [02-user-stories.md](02-user-stories.md) | User needs and test status | Plan or test a change |
| [03-architecture.md](03-architecture.md) | Parts, data flow, safety design | Change how a function works |
| [04-solution-description.md](04-solution-description.md) | Code, build, test, release | Change the code |
| [05-references.md](05-references.md) | Public sources, commands, codes, addresses, files | Find a command or a source |
| [06-dependencies.md](06-dependencies.md) | Items that the project needs | Update tools or firmware |

The code and releases are at [github.com/adrammeris/T1_Laserpage](https://github.com/adrammeris/T1_Laserpage).

## Update procedure

Do these steps for each release:

1. Change the version line at the top of this file.
2. Update the documents that the change affects. If a function or command changes, update 02 and 05.
3. Update the two manuals and their PDF files.
4. Add a changelog entry.
5. Attach the two manual PDF files to the GitHub release.
