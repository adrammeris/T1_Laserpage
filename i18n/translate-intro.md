# T1 laser pages: texts to translate

{{COUNT}} texts of the main page, Create and Help, with the present translation and the meaning of each text in its place. {{WARN}} of them are safety texts.

This file can be given as it is to a person or to a language model. Change only the **Translation** column and the five lines below.

```
{{META}}
```

For a new language, change `code` (`de`, `et`, `lt`...), `name` (the language's own name, shown in Settings) and `translator`, and replace every translation.

## What the product is

A web page, stored in a small laser engraver (Hanboost T1, 1.6 W laser, work area 55 x 55 mm) and opened on a phone over the engraver's own Wi-Fi. The user is a hobby user, not an engineer. The laser can blind and can start a fire, so a warning that is misunderstood is dangerous.

- **Main page:** moves the machine and runs jobs. Screens: Control, Engrave, Files, Settings.
- **Create:** makes a job file from pictures, text and shapes.
- **Help:** the manual, for both.

## Rules

1. Translate the meaning in its context, not word by word. Read the Context column first.
2. **Safety texts** are marked **SAFETY**. Translate them completely. Do not shorten, soften or add anything. Keep every "never", "only", "both" and "before".
3. These words stay in English, in capital letters, everywhere: `STOP`, `WARNING`, `DANGER`, `ALARM`. `STOP` is the name of the emergency button. The text after `WARNING:` or `DANGER:` is translated.
4. Marks in curly brackets, `{0}`, `{1}`, are values the page fills in: a number, a file name or another short text. Keep all of them. Their order in the sentence may change. Endings must fit any value.
5. Marks `<b>`, `</b>`, `<code>`, `</code>`, `<a>`, `</a>`, `<br>` stay, the same number of each. Do not translate inside `<code>`.
6. Keep file names, commands, G-code and codes unchanged: `index.html.gz`, `$42`, `M5`, `[ESP220]`. Keep Hanboost, T1, GRBL, Wi-Fi, SD, QR.
7. Buttons and tab names must be short, because the screen is a phone 360 pixels wide. Bottom bar names: up to about 10 letters. `PAUSE` and `RESUME`: up to about 9 letters.
8. Use the same word for the same thing everywhere, see the list below. A button name inside a sentence must be the same as on the button.
9. Address the user politely, in short, simple sentences. Buttons are commands or nouns.
10. The terms of use are a legal text. Keep the meaning exact. The English text is shown below the translation and is the binding one.
11. No backticks, no line breaks and no new HTML in a translation. Write `|` as `\\|`.

## Words with a fixed meaning

| English | Latvian | Meaning |
|---|---|---|
| engraver, machine | gravētājs, iekārta | The whole device |
| head | galva | The moving part that holds the laser |
| job | darbs | One file that is engraved |
| ready job | gatavs darbs | A job file with its settings inside, one press to start |
| home, homing | sākums, sākuma meklēšana | The zero position in the front-left corner and the search for it. Never "house" |
| framing | ierāmēšana | The weak laser traces the outline of the job, so the user sees where it will be |
| positioning light | pozicionēšanas gaisma | The laser at very low power, a visible dot |
| manual high-power mode | manuālais lieljaudas režīms | The laser is switched on by hand, without a job |
| block | bloks | One limited period of laser light in manual mode. Not "to block" |
| tilt protection | sasvēršanas aizsardzība | The sensor stops the laser when the machine is tilted |
| goggles | aizsargbrilles | Laser safety glasses |
| material | materiāls | What is engraved |
| controller storage, flash | kontrollera atmiņa | Memory in the engraver that holds the pages |
| draft | melnraksts | A drawing in Create that can be edited later |
| idle | brīvs | The machine does nothing and is ready |

## How to use the finished file

`python3 from_md.py TRANSLATE.md` checks the rows and writes `lang-xx.json.gz`. Add that file in the main page: Settings, Language, Add a language file. Nothing in the pages has to be changed. Rows with a mistake are listed and stay in English.
