# T1 laser pages: texts to translate

1248 texts of the main page, Create and Help, with the present translation and the meaning of each text in its place. 144 of them are safety texts.

This file can be given as it is to a person or to a language model. Change only the **Translation** column and the five lines below.

```
code: lv
name: Latviešu
version: 3
translator: Claude, not yet reviewed
for: main 0.10.0, Create 0.3.2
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

## Texts

### Main page, messages used on several screens

| ID | English | Translation | Context |
|---|---|---|---|
| T0001 | `hard limit` | `aparatūras robeža` | Alarm reason: the head pressed a limit switch. |
| T0002 | `soft limit` | `programmas robeža` | Alarm reason: the move would leave the work area. |
| T0003 | `reset while moving` | `atiestate kustības laikā` | Alarm reason: the machine was reset during a move. |
| T0004 | `probe fail` | `taustes kļūda` | Alarm reason. The probe is not used on this machine. |
| T0005 | `homing failed` | `sākuma meklēšana neizdevās` | Alarm reason: the search for the zero position did not finish. |
| T0006 | `homing switch not found` | `sākuma slēdzis nav atrasts` |  |
| T0007 | `area width` | `laukuma platums` |  |
| T0008 | `area depth` | `laukuma dziļums` |  |
| T0009 | `step X` | `solis X` |  |
| T0010 | `step Y` | `solis Y` |  |
| T0011 | `jog speed` | `pārvietošanas ātrums` |  |
| T0012 | `lowest jog speed` | `mazākais pārvietošanas ātrums` |  |
| T0013 | `highest jog speed` | `lielākais pārvietošanas ātrums` |  |
| T0014 | `positioning light power` | `pozicionēšanas gaismas jauda` |  |
| T0015 | `light time` | `gaismas laiks` |  |
| T0016 | `align speed` | `ierāmēšanas ātrums` |  |
| T0017 | `align passes` | `ierāmēšanas reizes` |  |
| T0022 | `Connecting` | `Savienojas` | Also in: Create. |
| T0094 | `Full terms` | `Pilni noteikumi` | Box heading or content. |
| T0095 | `Type "{0}" to continue` | `Lai turpinātu, ierakstiet "{0}"` | Example: `Type "confirm" to continue`. |
| T0096 | `Cancel` | `Atcelt` | Button. |
| T0128 | `Full set power for the whole block, even if the head does not move. It can start a fire.` | `Visu bloka laiku lāzers strādā ar pilnu iestatīto jaudu, arī tad, ja galva nekustas. Tas var izraisīt ugunsgrēku.` |  |
| T0151 | `Connected` | `Savienots` |  |
| T0152 | `The connection was lost or the engraver restarted.` | `Savienojums zuda vai gravētājs tika restartēts.` |  |
| T0153 | `Disconnected` | `Nav savienojuma` |  |
| T0154 | `code {0}` | `kods {0}` |  |
| T0155 | `the machine said {0}` | `iekārta atbildēja {0}` |  |
| T0156 | `The engraver restarted.` | `Gravētājs tika restartēts.` |  |
| T0157 | `Tilt protection was switched off.` | `Sasvēršanas aizsardzība tika izslēgta.` |  |
| T0158 | `The machine was tilted.` | `Iekārta tika sasvērta.` |  |
| T0159 | `Stopped: the machine was tilted. Set it down, wait until the page is connected and press Home.` | `Apturēts: iekārta tika sasvērta. Nolieciet to, pagaidiet, līdz lapa ir savienota, un nospiediet Sākums.` | Notice. |
| T0160 | `the machine is moving` | `iekārta kustas` | Reason, used inside a message. |
| T0173 | `Restore default: {0}` | `Atjaunot noklusējumu: {0}` | Read aloud only. Example: `Restore default: Time`. |
| T0174 | `Restore default` | `Atjaunot noklusējumu` |  |
| T0175 | `Less: {0}` | `Mazāk: {0}` | Read aloud only. Example: `Less: Time`. Also in: Create (button). |
| T0176 | `More: {0}` | `Vairāk: {0}` | Read aloud only. Example: `More: Time`. Also in: Create (button). |
| T0200 | `Open manual laser` | `Atvērt manuālo lāzeru` | Button. |
| T0234 | `Box` | `Taisnstūris` | Framing type: rectangle around the job. Also in: Help, section Engrave: run a job. |
| T0235 | `Shape` | `Forma` | Two uses: framing type (outer shape of the job) and an object in Create. Also in: Help, section Engrave: run a job. |
| T0236 | `Center` | `Centrs` | Two uses: framing type (center lines) and text alignment. Also in: Create (button); Help, section Engrave: run a job. |
| T0237 | `Corners` | `Stūri` | Framing type: only the four corners. Also in: Create (slider label); Help, section Engrave: run a job. |
| T0238 | `Sweep` | `Līnija` | Framing type: the light goes back and forth along one line. Also in: Help, section Engrave: run a job. |
| T0291 | `Off` | `Izslēgts` | Box heading or content. Framing is off. |
| T0298 | `The link does not name a ready job.` | `Saitē nav norādīts gatavs darbs.` |  |
| T0328 | `Could not save the protected-files list to the SD card.` | `Aizsargāto failu sarakstu nevarēja saglabāt SD kartē.` |  |
| T0329 | `The protected-files list was missing. It was recreated with the default protected files.` | `Aizsargāto failu saraksta nebija. Tas izveidots no jauna ar noklusējuma aizsargātajiem failiem.` |  |
| T0330 | `The protected-files list was damaged. It was recreated with the default protected files.` | `Aizsargāto failu saraksts bija bojāts. Tas izveidots no jauna ar noklusējuma aizsargātajiem failiem.` |  |
| T0331 | `The protected-files list could not be read. Deleting is blocked until it can be read.` | `Aizsargāto failu sarakstu nevarēja nolasīt. Dzēšana ir bloķēta, līdz to var nolasīt.` |  |
| T0332 | `The SD card is not available.` | `SD karte nav pieejama.` |  |
| T0381 | `Switch off` | `Izslēgt` | Button. Button that switches tilt protection off. |
| T0444 | `no answer` | `nav atbildes` | Reason, used inside a message. |
| T0490 | `Presets could not be read from the SD card. Showing the copy in this browser.` | `Profilus nevarēja nolasīt no SD kartes. Tiek rādīta kopija no šī pārlūka.` |  |
| T0491 | `Saved in this browser only, the SD card could not be written.` | `Saglabāts tikai šajā pārlūkā, SD kartē nevarēja ierakstīt.` |  |
| T0502 | `The laser fires at 1% for 4 seconds where the head is now. Put scrap material under it.` | `Lāzers 4 sekundes darbojas ar 1% jaudu vietā, kur galva ir tagad. Palieciet zem tā nevajadzīgu materiālu.` |  |
| T0503 | `Answer if it went off by itself.` | `Atbildiet, vai tas izslēdzās pats.` |  |
| T0504 | `Light test running` | `Notiek gaismas pārbaude` | Button. |
| T0514 | `Light test` | `Gaismas pārbaude` |  |
| T0515 | `Manual mode` | `Manuālais režīms` | Also in: Help, section All restrictions. |
| T0516 | `Light test, 1%` | `Gaismas pārbaude, 1%` |  |
| T0517 | `Move test, no laser` | `Kustības pārbaude, bez lāzera` |  |
| T0518 | `Position check, no laser` | `Pozīcijas pārbaude, bez lāzera` |  |
| T0519 | `Test file` | `Pārbaudes fails` |  |
| T0537 | `Create` | `Izveide` | Name of the page for drawing a design, tab in the bottom bar. Must be short. Also in: Help, section Screen layout and top block. |
| T0538 | `Help` | `Palīdzība` | Name of a tab in the bottom bar. Must be short. Also in: Help, section Screen layout and top block. |
| T0540 | `The page was opened again.` | `Lapa tika atvērta no jauna.` |  |
| T0541 | `TILT OFF` | `SASV. IZSL.` | Small label in the top block: tilt protection is switched off. At most about 10 letters. Also in: Create; Help, section Screen layout and top block. |
| T0542 | `Home` | `Sākums` | Button. Moves the head to the switches in the front-left corner to find the zero position (CNC "homing"). Not a house or a start page. Also in: Create; Help, section Screen layout and top block. |
| T0543 | `OK` | `Labi` |  |
| T0552 | `<b>English text (binding)</b>` | `<b>Angļu teksts (saistošais)</b>` |  |
| T0576 | `shape` | `forma` | Framing type inside a sentence, small letter. Also in: Create. |
| T0578 | `corners` | `stūri` | Framing type inside a sentence, small letter. |
| T0579 | `sweep` | `līnija` | Framing type inside a sentence, small letter. |
| T0611 | `queue full` | `rinda ir pilna` | Error reason: the engraver has too many waiting commands. |
| T0612 | `machine` | `iekārta` | Used inside a message as the name of the thing that answered. |
| T0623 | `WARNING: The laser file {0} could not be removed from the SD card. Do not start it from another app or device: the laser would fire at once. Switch the engraver off and on, then open this page again. You are responsible for what happens.` | `WARNING: Lāzera failu {0} neizdevās izdzēst no SD kartes. Nepalaidiet to no citas lietotnes vai ierīces: lāzers uzreiz sāktu darboties. Izslēdziet un ieslēdziet gravētāju, tad atkal atveriet šo lapu. Par sekām atbildat jūs.` | **SAFETY.** Notice. |
| T0626 | `<b>Aim only at your material.</b> Never at yourself, other people, animals or anything else. Mirrors, shiny, glass and clear surfaces can send the beam into eyes.` | `<b>Vērsiet staru tikai uz savu materiālu.</b> Nekad uz sevi, citiem cilvēkiem, dzīvniekiem vai ko citu. Spoguļi, spīdīgas, stikla un caurspīdīgas virsmas var novirzīt staru acīs.` |  |
| T0627 | `You are responsible for everything that the laser and the machine do.` | `Jūs atbildat par visu, ko dara lāzers un iekārta.` |  |
| T0628 | `<b>I am responsible, nobody else.</b> By continuing, I take full responsibility for this action and for any injury or damage, also if another person uses the machine.` | `<b>Atbildu es un neviens cits.</b> Turpinot es uzņemos pilnu atbildību par šo darbību un par jebkuru traumu vai kaitējumu, arī tad, ja iekārtu lieto cits cilvēks.` |  |
| T0633 | `It is switched off after every start.` | `Pēc katras ieslēgšanas tas ir izslēgts.` |  |
| T0634 | `Manual mode is on.` | `Manuālais režīms ir ieslēgts.` |  |
| T0635 | `The button is now on Control. It switches off after {0} minutes without use.` | `Poga tagad ir sadaļā Vadība. Režīms izslēdzas pēc {0} minūtēm bez lietošanas.` | Small note. |
| T0636 | `Read the whole warning, tick every box and type <b>confirm</b>.` | `Izlasiet visu brīdinājumu, atzīmējiet katru lauciņu un ierakstiet <b>apstiprinu</b>.` | Also in: Help, section Manual high-power laser. |
| T0637 | `For handheld engraving or cutting at high power, at most {0} seconds per block. Hidden on Control until you enable it here.` | `Gravēšanai vai griešanai ar roku, ar lielu jaudu, ne ilgāk par {0} sekundēm blokā. Sadaļā Vadība tas nav redzams, kamēr to šeit neieslēdzat.` | Small note. |
| T0638 | `Enable manual high-power mode` | `Ieslēgt manuālo lieljaudas režīmu` | Button. |
| T0639 | `It switches off after STOP, a restart, a lost connection, a tilt, a reload (also after opening Create or Help) or {0} minutes without use. Then you start again from step 1.` | `Tas izslēdzas pēc STOP, restarta, zuduša savienojuma, sasvēršanas, pārlādes (arī pēc Izveides vai Palīdzības atvēršanas) vai {0} minūtēm bez lietošanas. Tad jāsāk no jauna ar 1. soli.` | Small note. |
| T0640 | `You switched it off.` | `Jūs to izslēdzāt.` |  |
| T0641 | `In this mode <b>you</b> aim the laser. The page cannot see where it points.` | `Šajā režīmā lāzeru vēršat <b>jūs</b>. Lapa neredz, uz ko tas ir pavērsts.` |  |
| T0642 | `No hands in the beam. Nothing that burns near it.` | `Neturiet rokas starā. Tā tuvumā nedrīkst būt nekā degoša.` |  |
| T0674 | `Power is locked at 1% until the software and safety review is complete.` | `Jauda ir bloķēta uz 1%, līdz būs pabeigta programmatūras un drošības pārbaude.` |  |
| T0675 | `For handheld use, at most {0} seconds per block. Hidden on Control until you enable it here.` | `Lietošanai ar roku, ne ilgāk par {0} sekundēm blokā. Sadaļā Vadība tas nav redzams, kamēr to šeit neieslēdzat.` | Small note. |

### Main page, Control: move

| ID | English | Translation | Context |
|---|---|---|---|
| T0018 | `Move would exceed the left edge by {0} mm.` | `Kustība pārsniegtu kreiso malu par {0} mm.` |  |
| T0019 | `Move would exceed the front edge by {0} mm.` | `Kustība pārsniegtu priekšējo malu par {0} mm.` |  |
| T0020 | `Move would exceed the right edge by {0} mm.` | `Kustība pārsniegtu labo malu par {0} mm.` |  |
| T0021 | `Move would exceed the back edge by {0} mm.` | `Kustība pārsniegtu aizmugurējo malu par {0} mm.` |  |
| T0177 | `Position not known. Status requests must be on (Settings, Connection).` | `Pozīcija nav zināma. Jābūt ieslēgtai stāvokļa nolasīšanai (Iestatījumi, Savienojums).` | Message. |
| T0178 | `Enter both X and Y.` | `Ievadiet gan X, gan Y.` | Message. |
| T0179 | `Control` | `Vadība` | Name of the first tab in the bottom bar: moving the head and the light. Must be short. |
| T0180 | `Move` | `Kustība` | Box heading or content. Heading: moving the head by hand controls. Also in: Help, section Control: move and light. |
| T0181 | `From home` | `No sākuma` | Small note. Choice: coordinates counted from the machine's zero position. |
| T0182 | `From your zero` | `No jūsu nulles` | Small note. Choice: coordinates counted from the point the user set. |
| T0183 | `Back, Y plus` | `Atpakaļ, Y plus` | Read aloud only. Arrow button: the head moves away from the user. Not "go back". |
| T0184 | `Left, X minus` | `Pa kreisi, X mīnus` | Read aloud only. |
| T0185 | `Right, X plus` | `Pa labi, X plus` | Read aloud only. |
| T0186 | `Front, Y minus` | `Uz priekšu, Y mīnus` | Read aloud only. Arrow button: the head moves toward the user. |
| T0187 | `Step X (mm)` | `Solis X (mm)` | Number field label. |
| T0188 | `Step Y (mm)` | `Solis Y (mm)` | Number field label. |
| T0189 | `Move speed` | `Kustības ātrums` | Slider label. Also in: Help, section All restrictions. |
| T0190 | `Go to position` | `Iet uz pozīciju` | Box heading or content. |
| T0191 | `Go` | `Iet` | Button. Button: move the head to the entered position. |
| T0192 | `Set your zero here` | `Iestatīt savu nulli šeit` | Button. Button: the present head position becomes the user's own zero point. |
| T0193 | `Laser` | `Lāzers` | Box heading or content. Heading of the box with the positioning light and manual laser. Also in: Create (text); Help, section All restrictions. |
| T0194 | `Positioning light` | `Pozicionēšanas gaisma` | Box heading or content. The laser at very low power, a visible dot to place the material. Also in: Help, section Control: move and light. |
| T0195 | `Power` | `Jauda` | Slider label. Laser power in percent. Also in: Create (slider label). |
| T0196 | `Time` | `Laiks` | Slider label. How long the positioning light stays on, in seconds. |
| T0197 | `Light on` | `Ieslēgt gaismu` | Button. Button that turns on the weak positioning light. |
| T0198 | `Laser off` | `Izslēgt lāzeru` | Button. Button that turns the laser off. Also in: Help, section G-code commands. |
| T0199 | `Manual high-power mode` | `Manuālais lieljaudas režīms` | Box heading or content. |
| T0201 | `Last job` | `Pēdējais darbs` | Box heading or content. Also in: Help, section Control: move and light. |
| T0202 | `Last job: {0}` | `Pēdējais darbs: {0}` | Box heading or content. Example: `Last job: coaster.nc`. |
| T0203 | `No job read yet. It shows after you open Engrave or Files.` | `Vēl nav nolasīts neviens darbs. Tas parādās pēc sadaļas Gravēt vai Faili atvēršanas.` | Box heading or content. |
| T0204 | `Open in Engrave` | `Atvērt sadaļā Gravēt` | Button. |
| T0653 | `5% at most.` | `Ne vairāk kā 5%.` | Small note. |
| T0654 | `It is on. You can switch it off in Settings, Laser safety.` | `Tas ir ieslēgts. Izslēgt to var sadaļā Iestatījumi, Lāzera drošība.` | Small note. |

### Main page, Running a file

| ID | English | Translation | Context |
|---|---|---|---|
| T0023 | `A file is already running.` | `Jau darbojas cits fails.` |  |
| T0024 | `Checking the head position. Try again in a few seconds.` | `Pārbauda galvas pozīciju. Mēģiniet vēlreiz pēc dažām sekundēm.` |  |
| T0025 | `Setting the tilt protection. Try again in a few seconds.` | `Iestata sasvēršanas aizsardzību. Mēģiniet vēlreiz pēc dažām sekundēm.` | **SAFETY.** |
| T0026 | `Not connected to the machine.` | `Nav savienojuma ar iekārtu.` |  |
| T0027 | `The machine is in alarm. Home it first.` | `Iekārta ir trauksmes (ALARM) stāvoklī. Vispirms nospiediet Sākums.` | **SAFETY.** |
| T0028 | `Status is not known yet. Check that status requests are on in Settings, Connection.` | `Stāvoklis vēl nav zināms. Pārbaudiet, vai sadaļā Iestatījumi, Savienojums ir ieslēgta stāvokļa nolasīšana.` |  |
| T0029 | `The machine is busy ({0}).` | `Iekārta ir aizņemta ({0}).` |  |
| T0030 | `manual laser is locked` | `manuālais lāzers ir bloķēts` | **SAFETY.** |
| T0031 | `stopped` | `apturēts` | **SAFETY.** Reason inside a message: "Light stopped: stopped." Also in: Create: locked or connecting. |
| T0032 | `could not write the file to the SD card` | `failu nevarēja ierakstīt SD kartē` |  |
| T0033 | `Preview is not loaded while a job is running.` | `Darba laikā priekšskatījumu neielādē.` |  |
| T0034 | `the machine was tilted` | `iekārta tika sasvērta` | **SAFETY.** |
| T0035 | `connection lost, the machine keeps running the file by itself` | `savienojums zudis, iekārta turpina izpildīt failu pati` |  |
| T0036 | `the machine did not start the file` | `iekārta nesāka izpildīt failu` |  |
| T0037 | `STOP was used.` | `Tika izmantots STOP.` | **SAFETY.** |
| T0039 | `The head moved {0} mm away from its place.` | `Galva pārvietojās {0} mm prom no savas vietas.` |  |
| T0040 | `The position could not be read.` | `Pozīciju nevarēja nolasīt.` |  |

### Main page, Laser tests

| ID | English | Translation | Context |
|---|---|---|---|
| T0038 | `The laser is locked. Run the three tests in Settings first: move, STOP, light.` | `Lāzers ir bloķēts. Vispirms sadaļā Iestatījumi veiciet trīs pārbaudes: kustība, STOP, gaisma.` | **SAFETY.** |
| T0044 | `The laser is unlocked.` | `Lāzers ir atbloķēts.` | **SAFETY.** Message. |
| T0045 | `The laser is locked. Move test {0}, STOP test {1}, light test not done.` | `Lāzers ir bloķēts. Kustības pārbaude: {0}, STOP pārbaude: {1}, gaismas pārbaude: nav veikta.` | **SAFETY.** Example: `The laser is locked. Move test passed, STOP test passed, light test not done.`. |
| T0046 | `passed` | `izturēta` | Result of a safety test. |
| T0047 | `not done` | `nav veikta` | Result of a safety test: not yet carried out. |
| T0048 | `Run the move test first.` | `Vispirms veiciet kustības pārbaudi.` | Message. |
| T0049 | `Press Home first, then run the STOP test.` | `Vispirms nospiediet Sākums, tad veiciet STOP pārbaudi.` | **SAFETY.** Message. |
| T0050 | `STOP test, no laser` | `STOP pārbaude, bez lāzera` | **SAFETY.** Question or warning window. |
| T0051 | `The head moves slowly to the right for about {0} seconds. Press the red STOP at the top while it moves.` | `Galva aptuveni {0} sekundes lēni kustas pa labi. Kamēr tā kustas, augšā nospiediet sarkano STOP.` | **SAFETY.** Question or warning window. Example: `The head moves slowly to the right for about 30 seconds. Press the red STOP at the top while it moves.`. |
| T0052 | `The connection then drops for about 20 seconds, which is normal.` | `Pēc tam savienojums pazūd uz aptuveni 20 sekundēm. Tas ir normāli.` | Small note. |
| T0053 | `Start test` | `Sākt pārbaudi` | Question or warning window. |
| T0054 | `Press STOP now, while the head is moving.` | `Nospiediet STOP tagad, kamēr galva kustas.` | **SAFETY.** Message. |
| T0055 | `The move ended without STOP. Press Home and run the test again.` | `Kustība beidzās bez STOP. Nospiediet Sākums un veiciet pārbaudi vēlreiz.` | **SAFETY.** Message. |
| T0056 | `STOP test failed: {0}` | `STOP pārbaude neizdevās: {0}` | **SAFETY.** Message. |
| T0057 | `STOP test` | `STOP pārbaude` | **SAFETY.** Question or warning window. |
| T0058 | `Did the head stop within about a second?` | `Vai galva apstājās aptuveni sekundes laikā?` | **SAFETY.** Question or warning window. |
| T0059 | `Yes, it stopped` | `Jā, apstājās` | **SAFETY.** Question or warning window. |
| T0060 | `No` | `Nē` | Question or warning window. |
| T0061 | `STOP test passed. Wait until the page is connected again, press Home, then run the light test.` | `STOP pārbaude izturēta. Pagaidiet, līdz lapa atkal ir savienota, nospiediet Sākums un veiciet gaismas pārbaudi.` | **SAFETY.** Message. |
| T0062 | `STOP did not work. The laser stays locked. Do not run the light test.` | `STOP nedarbojās. Lāzers paliek bloķēts. Neveiciet gaismas pārbaudi.` | **SAFETY.** Message. |
| T0080 | `The machine is not homed, so positions may be wrong. Run the move test anyway?` | `Iekārtas sākums nav noteikts, tāpēc pozīcijas var būt nepareizas. Vai tomēr veikt kustības pārbaudi?` | Pop-up question. |
| T0081 | `Running the move test...` | `Notiek kustības pārbaude...` | Message. |
| T0082 | `Move test finished. If the head moved 25 mm diagonally and back and the connection stayed up, the test passed. Run the STOP test next.` | `Kustības pārbaude pabeigta. Ja galva pa diagonāli pārvietojās par 25 mm un atgriezās un savienojums nepazuda, pārbaude ir izturēta. Tālāk veiciet STOP pārbaudi.` | **SAFETY.** Message. |
| T0083 | `Move test failed: {0}` | `Kustības pārbaude neizdevās: {0}` | Message. |
| T0084 | `Run the move test and the STOP test first.` | `Vispirms veiciet kustības pārbaudi un STOP pārbaudi.` | **SAFETY.** Message. |
| T0085 | `WARNING: Light test` | `WARNING: Gaismas pārbaude` | **SAFETY.** Question or warning window. |
| T0086 | `The laser turns on at 1% for 4 seconds, then off by itself.` | `Lāzers ieslēdzas ar 1% jaudu uz 4 sekundēm un pēc tam izslēdzas pats.` | **SAFETY.** Question or warning window. |
| T0087 | `Keep your hand near the power switch.` | `Turiet roku pie strāvas slēdža.` | **SAFETY.** Question or warning window. |
| T0088 | `Start light test` | `Sākt gaismas pārbaudi` | Question or warning window. |
| T0089 | `Light test running...` | `Notiek gaismas pārbaude...` | Message. |
| T0090 | `Light test failed: {0}` | `Gaismas pārbaude neizdevās: {0}` | Message. |
| T0091 | `Light test finished` | `Gaismas pārbaude pabeigta` | Question or warning window. |
| T0092 | `Did the laser turn on for about 4 seconds, turn off by itself, and did the connection stay up?` | `Vai lāzers ieslēdzās aptuveni uz 4 sekundēm, izslēdzās pats un savienojums nepazuda?` | **SAFETY.** Question or warning window. |
| T0093 | `The laser stays locked.` | `Lāzers paliek bloķēts.` | **SAFETY.** Message. |
| T0139 | `The laser was locked.` | `Lāzers tika bloķēts.` | **SAFETY.** |
| T0624 | `You are responsible for what happens.` | `Par sekām atbildat jūs.` | **SAFETY.** Pop-up question. Also in: Help, section Safety rules. |
| T0625 | `Wear laser goggles. Put scrap material under the laser.` | `Uzlieciet lāzera aizsargbrilles. Palieciet zem lāzera nevajadzīgu materiālu.` | **SAFETY.** Question or warning window. |

### Main page, Control: positioning light

| ID | English | Translation | Context |
|---|---|---|---|
| T0041 | `Starting the light for {0} s...` | `Ieslēdz gaismu uz {0} s...` | Message. Example: `Starting the light for 4 s...`. |
| T0042 | `Light finished. It turned off by itself.` | `Gaisma beigusies. Tā izslēdzās pati.` |  |
| T0043 | `Light stopped: {0}.` | `Gaisma apturēta: {0}.` | **SAFETY.** Example: `Light stopped: the machine was tilted.`. |

### Main page, Tilt protection

| ID | English | Translation | Context |
|---|---|---|---|
| T0063 | `Protection is on.` | `Aizsardzība ir ieslēgta.` |  |
| T0064 | `Protection is off.` | `Aizsardzība ir izslēgta.` |  |
| T0065 | `Last passed: {0}.` | `Pēdējoreiz izturēta: {0}.` | Example: `Last passed: 2026-12-27 01:42.`. |
| T0066 | `Not tested yet.` | `Vēl nav pārbaudīta.` |  |
| T0067 | `Switch tilt protection on first.` | `Vispirms ieslēdziet sasvēršanas aizsardzību.` | **SAFETY.** Message. |
| T0068 | `Status requests must be on.` | `Jābūt ieslēgtai stāvokļa nolasīšanai.` |  |
| T0069 | `Tilt test` | `Sasvēršanas pārbaude` | **SAFETY.** Question or warning window. Also in: Help, section Tilt protection. |
| T0070 | `The laser stays <b>off</b>. The head trembles very slightly for 30 seconds.` | `Lāzers paliek <b>izslēgts</b>. Galva 30 sekundes ļoti nedaudz trīc.` | **SAFETY.** Question or warning window. |
| T0071 | `During that time, tilt the machine clearly to one side, more than 15 degrees, and hold it. Lifting it straight up does not count.` | `Šajā laikā skaidri sasveriet iekārtu uz vienu pusi, vairāk nekā par 15 grādiem, un turiet to tā. Taisna pacelšana uz augšu neskaitās.` | **SAFETY.** Question or warning window. |
| T0072 | `It must stop. The connection then drops for about 20 seconds, which is normal.` | `Iekārtai jāapstājas. Pēc tam savienojums pazūd uz aptuveni 20 sekundēm. Tas ir normāli.` | **SAFETY.** Small note. |
| T0073 | `Tilt the machine now.` | `Tagad sasveriet iekārtu.` | **SAFETY.** Message. |
| T0074 | `Stopped with STOP. The tilt sensor was not tested.` | `Apturēts ar STOP. Sasvēršanas sensors netika pārbaudīts.` | **SAFETY.** Message. |
| T0075 | `The machine stopped or the connection dropped. Did it happen just when you tilted the machine?` | `Iekārta apstājās vai savienojums pazuda. Vai tas notika tieši tad, kad sasvērāt iekārtu?` | **SAFETY.** Question or warning window. |
| T0076 | `Yes` | `Jā` | Question or warning window. |
| T0077 | `Tilt test passed. Set the machine down, wait until the page is connected and press Home.` | `Sasvēršanas pārbaude izturēta. Nolieciet iekārtu, pagaidiet, līdz lapa ir savienota, un nospiediet Sākums.` | **SAFETY.** Message. |
| T0078 | `The sensor did not react. Do not rely on tilt protection.` | `Sensors nereaģēja. Nepaļaujieties uz sasvēršanas aizsardzību.` | **SAFETY.** Message. |
| T0079 | `Tilt test failed: {0}. Do not rely on tilt protection.` | `Sasvēršanas pārbaude neizdevās: {0}. Nepaļaujieties uz sasvēršanas aizsardzību.` | **SAFETY.** Message. |
| T0113 | `Tilt protection is OFF.` | `Sasvēršanas aizsardzība ir IZSLĒGTA.` | **SAFETY.** |
| T0114 | `The tilt protection setting has not been read, so it is treated as OFF.` | `Sasvēršanas aizsardzības iestatījums nav nolasīts, tāpēc tas tiek uzskatīts par IZSLĒGTU.` | **SAFETY.** |
| T0115 | `Tilt protection was off. The page has switched it on again.` | `Sasvēršanas aizsardzība bija izslēgta. Lapa to atkal ieslēdza.` | **SAFETY.** Notice. |
| T0116 | `Tilt protection is off and could not be switched on. Try again in Settings.` | `Sasvēršanas aizsardzība ir izslēgta, un to nevarēja ieslēgt. Mēģiniet vēlreiz sadaļā Iestatījumi.` | **SAFETY.** Notice. |
| T0117 | `WARNING: Tilt protection is off` | `WARNING: Sasvēršanas aizsardzība ir izslēgta` | **SAFETY.** Question or warning window. |
| T0118 | `The laser keeps firing if the machine is tilted or falls over. The beam can then hit eyes, skin or start a fire.` | `Lāzers turpina darboties, ja iekārtu sasver vai tā apgāžas. Stars tad var trāpīt acīs vai ādā vai izraisīt ugunsgrēku.` | **SAFETY.** Question or warning window. |
| T0119 | `You can switch it on in Settings, Machine.` | `To var ieslēgt sadaļā Iestatījumi, Iekārta.` | Small note. |
| T0120 | `The machine stands firmly and nobody will move it. I stay next to it.` | `Iekārta stāv stabili, un neviens to nekustinās. Es palieku tai blakus.` | Question or warning window. |
| T0121 | `Continue` | `Turpināt` | Question or warning window. Button: go on despite the warning. |
| T0374 | `Tilt protection could not be switched on. Wait until the machine is idle and try again.` | `Sasvēršanas aizsardzību nevarēja ieslēgt. Pagaidiet, līdz iekārta ir brīva, un mēģiniet vēlreiz.` | **SAFETY.** Notice. |
| T0375 | `Tilt protection was not changed. {0}` | `Sasvēršanas aizsardzība netika mainīta. {0}` | **SAFETY.** Notice. |
| T0376 | `WARNING: Switch tilt protection off?` | `WARNING: Vai izslēgt sasvēršanas aizsardzību?` | **SAFETY.** Question or warning window. |
| T0377 | `The laser keeps firing if the machine is tilted or falls over.` | `Lāzers turpina darboties, ja iekārtu sasver vai tā apgāžas.` | **SAFETY.** Question or warning window. |
| T0378 | `The beam can then hit eyes or skin, or start a fire.` | `Stars tad var trāpīt acīs vai ādā vai izraisīt ugunsgrēku.` | **SAFETY.** Question or warning window. |
| T0379 | `The page switches the protection on again after a restart, a reload or a new connection. A job started from another app before that runs without it.` | `Pēc restarta, pārlādes vai jauna savienojuma lapa aizsardzību atkal ieslēdz. Darbs, ko pirms tam sāk no citas lietotnes, darbojas bez tās.` | Small note. |
| T0380 | `I have read the warning. The machine stands firmly and I stay next to it.` | `Esmu izlasījis brīdinājumu. Iekārta stāv stabili, un es palieku tai blakus.` | **SAFETY.** Question or warning window. |
| T0382 | `Tilt protection was not switched off.` | `Sasvēršanas aizsardzība netika izslēgta.` | **SAFETY.** Notice. |
| T0655 | `Manual mode switches off and has to be enabled again.` | `Manuālais režīms izslēdzas, un tas jāieslēdz no jauna.` | Question or warning window. |

### Main page, Terms of use

| ID | English | Translation | Context |
|---|---|---|---|
| T0097 | `Terms of use` | `Lietošanas noteikumi` | **SAFETY.** Question or warning window. Also in: Help, section title. |
| T0098 | `Agree and continue` | `Piekrist un turpināt` | Question or warning window. |
| T0544 | `Safety rules` | `Drošības noteikumi` | Question or warning window. Also in: Help, section title. |
| T0545 | `This software is free, open source and provided "as is", without any warranty. It may contain errors.` | `Šī programmatūra ir bezmaksas, ar atvērtu pirmkodu un tiek nodrošināta "tāda, kāda tā ir", bez jebkādas garantijas. Tajā var būt kļūdas.` | **SAFETY.** |
| T0546 | `It is unofficial. It is not made, checked or approved by Hanboost.` | `Tā ir neoficiāla. Hanboost to nav veidojis, pārbaudījis vai apstiprinājis.` | **SAFETY.** |
| T0547 | `It controls a laser that can cause fire, eye injury, burns and other damage. Its safety functions can fail. They do not replace laser goggles, constant supervision and the power switch.` | `Tā vada lāzeru, kas var izraisīt ugunsgrēku, acu traumas, apdegumus un citu kaitējumu. Tās drošības funkcijas var nenostrādāt. Tās neaizstāj lāzera aizsargbrilles, pastāvīgu uzraudzību un strāvas slēdzi.` | **SAFETY.** |
| T0548 | `If you do not agree, do not use this software.` | `Ja nepiekrītat, nelietojiet šo programmatūru.` | **SAFETY.** |
| T0549 | `The software is licensed under the GNU General Public License, version 3 or later. Anyone who distributes a changed version must publish its source code under the same license.` | `Programmatūra ir licencēta saskaņā ar GNU vispārējo publisko licenci (GPL), 3. vai jaunāku versiju. Ikvienam, kas izplata mainītu versiju, tās pirmkods jāpublicē ar to pašu licenci.` | **SAFETY.** |
| T0550 | `If a translation differs from the English text, the English text applies.` | `Ja tulkojums atšķiras no angļu teksta, ir spēkā angļu teksts.` | **SAFETY.** |
| T0551 | `English text (binding)` | `Angļu teksts (saistošais)` |  |
| T0630 | `WARNING: Read this first` | `WARNING: Vispirms izlasiet šo` | **SAFETY.** Question or warning window. |
| T0631 | `I have read and understood the safety rules and the terms, and I agree.` | `Es izlasīju un sapratu drošības noteikumus un lietošanas noteikumus, un es tiem piekrītu.` | **SAFETY.** Question or warning window. |
| T0632 | `I am responsible for everything that happens with the machine, also if another person gets access to it.` | `Es atbildu par visu, kas notiek ar iekārtu, arī tad, ja tai piekļūst cits cilvēks.` | **SAFETY.** Question or warning window. |
| T0661 | `<b>The laser can blind, burn and start a fire.</b> Even the weak positioning light can harm eyes.` | `<b>Lāzers var padarīt aklu, apdedzināt un izraisīt ugunsgrēku.</b> Pat vājā pozicionēšanas gaisma var kaitēt acīm.` | **SAFETY.** |
| T0662 | `<b>Aim only at the material that you want to engrave or cut.</b> Never at yourself, other people, animals or anything else.` | `<b>Vērsiet staru tikai uz materiālu, ko vēlaties gravēt vai griezt.</b> Nekad uz sevi, citiem cilvēkiem, dzīvniekiem vai ko citu.` | **SAFETY.** |
| T0663 | `<b>Keep mirrors, shiny metal, glass and glossy surfaces away from the beam.</b> They can throw it back or sideways, into eyes or onto things that burn.` | `<b>Netuviniet staram spoguļus, spīdīgu metālu, stiklu un glancētas virsmas.</b> Tie var atstarot staru atpakaļ vai sānis, acīs vai uz degošām lietām.` | **SAFETY.** |
| T0664 | `<b>The beam goes through glass, clear plastic and thin material.</b> It can burn or injure what is behind or under it.` | `<b>Stars iziet cauri stiklam, caurspīdīgai plastmasai un plānam materiālam.</b> Tas var apdedzināt vai savainot to, kas ir aiz tā vai zem tā.` | **SAFETY.** |
| T0665 | `<b>Everybody in the room needs goggles made for this laser (445 nm).</b> Sunglasses do not protect.` | `<b>Visiem, kas ir telpā, vajadzīgas šim lāzeram (445 nm) paredzētas aizsargbrilles.</b> Saulesbrilles neaizsargā.` | **SAFETY.** |
| T0666 | `<b>Never leave the machine alone while it works.</b> Keep children and animals away, a fire extinguisher near and a hand near the power switch.` | `<b>Nekad neatstājiet strādājošu iekārtu vienu.</b> Nelaidiet klāt bērnus un dzīvniekus, turiet tuvumā ugunsdzēšamo aparātu un roku pie strāvas slēdža.` | **SAFETY.** |
| T0667 | `<b>Lifting the machine does not turn the laser off.</b> Do not lift it, turn it over or look under it while the laser is on.` | `<b>Paceļot iekārtu, lāzers neizslēdzas.</b> Kamēr lāzers darbojas, neceliet iekārtu, neapgrieziet to un neskatieties zem tās.` | **SAFETY.** |
| T0668 | `<b>STOP works only on the engraver Wi-Fi.</b> If the page does not react, switch the power off.` | `<b>STOP darbojas tikai gravētāja Wi-Fi tīklā.</b> Ja lapa nereaģē, izslēdziet strāvu.` | **SAFETY.** |
| T0669 | `<b>Do not hand it over.</b> Do not switch the machine on, accept these terms and then give the machine or this device to somebody else. Switch the machine off first. The next person must read and accept the terms on their own device.` | `<b>Nenododiet to citam.</b> Nedrīkst ieslēgt iekārtu, pieņemt šos noteikumus un pēc tam atdot iekārtu vai šo ierīci kādam citam. Vispirms izslēdziet iekārtu. Nākamajam lietotājam noteikumi jāizlasa un jāpieņem savā ierīcē.` | **SAFETY.** |
| T0670 | `The person who uses the machine is responsible: the one who holds it, switches it on, gives it a command or accepts these terms. This covers every action and any injury, damage or loss, to yourself, other people, animals and property.` | `Atbild tas, kas lieto iekārtu: kas to tur rokās, ieslēdz, dod tai komandu vai pieņem šos noteikumus. Tas attiecas uz katru darbību un uz jebkuru traumu, kaitējumu vai zaudējumu sev, citiem cilvēkiem, dzīvniekiem un īpašumam.` | **SAFETY.** |
| T0671 | `Whoever accepts these terms is responsible for everything that happens until the machine is switched off, also if another person got access to it, used it wrongly or caused damage.` | `Tas, kas pieņem šos noteikumus, atbild par visu, kas notiek līdz iekārtas izslēgšanai, arī tad, ja iekārtai piekļuva cits cilvēks, lietoja to nepareizi vai nodarīja kaitējumu.` | **SAFETY.** |
| T0672 | `As far as the law allows, nobody else is responsible or liable: not the author, the developers, the contributors or the translators.` | `Ciktāl to atļauj likums, neviens cits par to neatbild: ne autors, ne izstrādātāji, ne līdzautori, ne tulkotāji.` | **SAFETY.** |
| T0673 | `The safety rules are about using the machine. They do not limit your rights to the software under that license.` | `Drošības noteikumi attiecas uz iekārtas lietošanu. Tie neierobežo jūsu tiesības uz programmatūru saskaņā ar šo licenci.` | **SAFETY.** |

### Main page, Settings: language

| ID | English | Translation | Context |
|---|---|---|---|
| T0099 | `{0} warnings are only in English.` | `{0} brīdinājumi ir tikai angļu valodā.` |  |
| T0100 | `All warnings are translated.` | `Visi brīdinājumi ir iztulkoti.` |  |
| T0101 | `Translation: {0}, version {1}.` | `Tulkojums: {0}, versija {1}.` |  |
| T0102 | `No language file is stored yet. Add one below.` | `Vēl nav saglabāts neviens valodas fails. Pievienojiet to zemāk.` |  |
| T0103 | `The file was not added. {0}` | `Fails netika pievienots. {0}` | Message. |
| T0104 | `Add this language?` | `Pievienot šo valodu?` | Question or warning window. |
| T0105 | `Translations made by others can contain mistakes, also in warnings. EN next to a warning shows the English original.` | `Citu cilvēku veidotos tulkojumos var būt kļūdas, arī brīdinājumos. Poga EN blakus brīdinājumam parāda angļu oriģinālu.` | **SAFETY.** Question or warning window. |
| T0106 | `Add` | `Pievienot` | Question or warning window. |
| T0107 | `Saving...` | `Saglabā...` | Message. |
| T0108 | `The file was not added: {0}.` | `Fails netika pievienots: {0}.` | Message. |
| T0109 | `error` | `kļūda` | Message. Reason inside a message. |
| T0110 | `The language was not changed. {0}` | `Valoda netika nomainīta. {0}` | Message. |
| T0111 | `the language file could not be read` | `valodas failu nevarēja nolasīt` | Reason, used inside a message. |
| T0112 | `The language was not changed: {0}.` | `Valoda netika nomainīta: {0}.` | Message. |

### Main page, Manual laser

| ID | English | Translation | Context |
|---|---|---|---|
| T0122 | `Acknowledged` | `Apstiprināts` | The same button after pressing. |
| T0123 | `Acknowledge` | `Apstiprināt` | Button. Button the user presses during a laser block to show they are still there. Without it the laser turns off. |
| T0124 | `Status requests must be on (Settings, Console and connection).` | `Jābūt ieslēgtai stāvokļa nolasīšanai (Iestatījumi, Konsole un savienojums).` | Message. |
| T0125 | `The engraver does not answer. Wait or reload the page.` | `Gravētājs neatbild. Pagaidiet vai pārlādējiet lapu.` |  |
| T0126 | `It was not used for {0} minutes.` | `Tas netika lietots {0} minūtes.` |  |
| T0127 | `The engraver stopped answering.` | `Gravētājs pārstāja atbildēt.` | **SAFETY.** |
| T0129 | `Next: a light test. The laser fires at 1% for 4 seconds where the head is now.` | `Tālāk: gaismas pārbaude. Lāzers 4 sekundes darbojas ar 1% jaudu vietā, kur galva ir tagad.` | **SAFETY.** Question or warning window. |
| T0130 | `<b>{0}</b> The laser keeps firing if the machine is tilted or falls over.` | `<b>{0}</b> Lāzers turpina darboties, ja iekārtu sasver vai tā apgāžas.` | **SAFETY.** Question or warning window. Example: `<b>Tilt protection is OFF.</b> The laser keeps firing if the machine is tilted or falls over.`. |
| T0131 | `confirm` | `apstiprinu` | Question or warning window. The word the user has to type in a safety window. Choose one simple word without special letters if possible. |
| T0132 | `Tilt protection was switched off. Start again.` | `Sasvēršanas aizsardzība tika izslēgta. Sāciet no jauna.` | **SAFETY.** |
| T0133 | `Light test running: 1% for 4 seconds.` | `Notiek gaismas pārbaude: 1% jauda, 4 sekundes.` | Message. |
| T0134 | `interrupted` | `pārtraukts` | Message. Job result: ended before the end of the file. |
| T0135 | `Did the laser come on for about 4 seconds and go off <b>by itself</b>?` | `Vai lāzers ieslēdzās aptuveni uz 4 sekundēm un izslēdzās <b>pats</b>?` | **SAFETY.** Question or warning window. |
| T0136 | `If the laser is still on, switch the power off now. The answer "No" locks the laser completely until the three tests in Settings pass again.` | `Ja lāzers vēl ir ieslēgts, tūlīt izslēdziet strāvu. Atbilde "Nē" pilnībā bloķē lāzeru, līdz atkal ir izturētas trīs pārbaudes sadaļā Iestatījumi.` | **SAFETY.** Small note. |
| T0137 | `Yes, it went off` | `Jā, izslēdzās` | Question or warning window. |
| T0138 | `The laser is locked. Check the machine, then run the three tests in Settings.` | `Lāzers ir bloķēts. Pārbaudiet iekārtu, tad veiciet trīs pārbaudes sadaļā Iestatījumi.` | **SAFETY.** Message. |
| T0140 | `DANGER: Start the manual laser?` | `DANGER: Vai ieslēgt manuālo lāzeru?` | **SAFETY.** Question or warning window. |
| T0141 | `The laser fires at <b>{0}%</b> power in blocks of {1} s. It stops after a block unless you press Acknowledge during it.` | `Lāzers strādā ar <b>{0}%</b> jaudu blokos pa {1} s. Pēc bloka tas izslēdzas, ja bloka laikā nenospiežat Apstiprināt.` | **SAFETY.** Question or warning window. Example: `The laser fires at <b>1%</b> power in blocks of 4 s. It stops after a block unless you press Acknowledge during it.`. |
| T0142 | `Start laser` | `Ieslēgt lāzeru` | **SAFETY.** Question or warning window. |
| T0143 | `Time ran out. Laser is off.` | `Laiks beidzās. Lāzers ir izslēgts.` | **SAFETY.** |
| T0144 | `Stopped. Laser is off.` | `Apturēts. Lāzers ir izslēgts.` | **SAFETY.** |
| T0145 | `Stopped: {0}.` | `Apturēts: {0}.` | **SAFETY.** Message. Example: `Stopped: the machine was tilted.`. |
| T0146 | `The position is not known. Status requests must be on.` | `Pozīcija nav zināma. Jābūt ieslēgtai stāvokļa nolasīšanai.` | Message. |
| T0147 | `Move the head at least 5 mm away from home first, then run the test.` | `Vispirms pārvietojiet galvu vismaz 5 mm no sākuma, tad veiciet pārbaudi.` | Message. |
| T0148 | `Test running, laser off...` | `Notiek pārbaude, lāzers izslēgts...` | **SAFETY.** Message. |
| T0149 | `Test failed: {0}.` | `Pārbaude neizdevās: {0}.` | Message. |
| T0150 | `Test passed. The head stayed in place.` | `Pārbaude izturēta. Galva palika savā vietā.` | Message. |
| T0496 | `Manual laser` | `Manuālais lāzers` | **SAFETY.** |
| T0497 | `until the laser turns off` | `līdz lāzers izslēdzas` | **SAFETY.** Small note. |
| T0498 | `Press once during each block to run another {0} s. The head stays where it is.` | `Nospiediet vienreiz katra bloka laikā, lai turpinātu vēl {0} s. Galva paliek savā vietā.` | Small note. Example: `Press once during each block to run another 4 s. The head stays where it is.`. |
| T0499 | `Power <b>{0}%</b>` | `Jauda <b>{0}%</b>` | Example: `Power <b>1%</b>`. |
| T0500 | `Block <b>{0} s</b>` | `Bloks <b>{0} s</b>` | Length of one laser period in manual mode. Example: `Block <b>4 s</b>`. |
| T0501 | `← Back to Control` | `← Atpakaļ uz Vadība` | Button. |
| T0505 | `Goggles on. Never leave the laser alone. Full power for the whole block can start a fire.` | `Uzlieciet aizsargbrilles. Nekad neatstājiet lāzeru bez uzraudzības. Pilna jauda visu bloka laiku var izraisīt ugunsgrēku.` | **SAFETY.** Box heading or content. |
| T0506 | `Block time` | `Bloka laiks` | Slider label. Length of one laser period in manual mode. Not "to block". |
| T0507 | `Start manual laser` | `Sākt manuālo lāzeru` | **SAFETY.** Button. |
| T0508 | `Asks before it starts. Runs one block, then stops unless you press Acknowledge. The head stays where it is.` | `Pirms sākuma jautā. Izpilda vienu bloku un apstājas, ja nenospiežat Apstiprināt. Galva paliek savā vietā.` | **SAFETY.** Small note. |
| T0509 | `Check without the laser` | `Pārbaude bez lāzera` | **SAFETY.** Box heading or content. |
| T0510 | `Runs a 2 second block with the laser off and checks that the head did not move.` | `Izpilda 2 sekunžu bloku ar izslēgtu lāzeru un pārbauda, vai galva nepakustējās.` | **SAFETY.** Small note. |
| T0511 | `Test: head stays in place` | `Pārbaude: galva paliek vietā` | Button. |
| T0643 | `DANGER: Enable manual high-power mode` | `DANGER: Manuālā lieljaudas režīma ieslēgšana` | **SAFETY.** Question or warning window. |
| T0644 | `I have read and understood the whole warning.` | `Es izlasīju un sapratu visu brīdinājumu.` | **SAFETY.** Question or warning window. |
| T0645 | `Goggles are on. No people, animals, mirrors, shiny or clear surfaces are near the beam.` | `Aizsargbrilles ir uzliktas. Stara tuvumā nav cilvēku, dzīvnieku, spoguļu, spīdīgu vai caurspīdīgu virsmu.` | **SAFETY.** Question or warning window. |
| T0646 | `I am responsible for everything that happens, also if another person uses the machine.` | `Es atbildu par visu, kas notiek, arī tad, ja iekārtu lieto cits cilvēks.` | **SAFETY.** Question or warning window. |
| T0647 | `I accept working without tilt protection.` | `Es piekrītu strādāt bez sasvēršanas aizsardzības.` | **SAFETY.** Question or warning window. |
| T0648 | `Light test failed: {0}. Manual mode stays off.{1}` | `Gaismas pārbaude neizdevās: {0}. Manuālais režīms paliek izslēgts.{1}` | Message. |
| T0649 | `Interrupted. Manual mode stays off.` | `Pārtraukts. Manuālais režīms paliek izslēgts.` | Message. |
| T0650 | `Tilt protection was switched off. Manual mode stays off.` | `Sasvēršanas aizsardzība tika izslēgta. Manuālais režīms paliek izslēgts.` | **SAFETY.** Message. |
| T0651 | `Manual mode is off.` | `Manuālais režīms ir izslēgts.` |  |
| T0652 | `Goggles on, nobody near the beam, hand near the power switch?` | `Vai aizsargbrilles ir uzliktas, stara tuvumā neviena nav un roka ir pie strāvas slēdža?` | **SAFETY.** Question or warning window. |
| T0657 | `To use it again, enable it from the start in Settings, Laser safety.` | `Lai to atkal lietotu, ieslēdziet to no sākuma sadaļā Iestatījumi, Lāzera drošība.` | **SAFETY.** Small note. |
| T0658 | `Go to Settings` | `Atvērt iestatījumus` | Button. |
| T0659 | `At most {0} seconds per block, at any power.` | `Ne ilgāk par {0} sekundēm blokā, ar jebkuru jaudu.` | Small note. |
| T0660 | `Switch off manual mode` | `Izslēgt manuālo režīmu` | Button. |
| T0676 | `At most {0} seconds per block.` | `Ne ilgāk par {0} sekundēm blokā.` | Small note. |

### Main page, SD card

| ID | English | Translation | Context |
|---|---|---|---|
| T0161 | `read failed` | `nolasīšana neizdevās` | Reason, used inside a message. |
| T0162 | `upload failed` | `augšupielāde neizdevās` | Reason, used inside a message. |
| T0163 | `file not found after upload` | `pēc augšupielādes fails nav atrasts` | Reason, used inside a message. |
| T0164 | `Working on the SD card...` | `Strādā ar SD karti...` |  |
| T0165 | `The SD card has not been read yet. Restore reads the saved settings, Save writes the current ones.` | `SD karte vēl nav nolasīta. Atjaunot nolasa saglabātos iestatījumus, Saglabāt ieraksta pašreizējos.` |  |
| T0166 | `The settings file is on the SD card but could not be read. Settings stay in this browser.` | `Iestatījumu fails ir SD kartē, bet to nevarēja nolasīt. Iestatījumi paliek šajā pārlūkā.` |  |
| T0167 | `No saved settings on the SD card yet. Press Save.` | `SD kartē vēl nav saglabātu iestatījumu. Nospiediet Saglabāt.` |  |
| T0168 | `Unsaved changes: {0}.` | `Nesaglabātas izmaiņas: {0}.` |  |
| T0169 | `No unsaved changes.` | `Nav nesaglabātu izmaiņu.` |  |
| T0170 | `{0} bytes` | `{0} baiti` |  |
| T0171 | `Could not save ({0}).` | `Nevarēja saglabāt ({0}).` |  |
| T0172 | `Restored the saved settings.` | `Saglabātie iestatījumi ir atjaunoti.` |  |
| T0445 | `not enough space: the file needs {0}, free is {1}` | `nepietiek vietas: failam vajag {0}, brīvi ir {1}` | Reason, used inside a message. |
| T0446 | `the upload failed` | `augšupielāde neizdevās` | Reason, used inside a message. |
| T0447 | `the file is not there after the upload` | `pēc augšupielādes faila tur nav` | Reason, used inside a message. |
| T0492 | `Preset {0} saved.` | `Profils {0} saglabāts.` | Example: `Preset Wood saved.`. |

### Main page, Engrave

| ID | English | Translation | Context |
|---|---|---|---|
| T0205 | `The file is too large to preview. You can still run it.` | `Fails ir pārāk liels priekšskatījumam. To tomēr var izpildīt.` |  |
| T0206 | `Could not read the file for preview. You can still run it, but align is not available.` | `Failu nevarēja nolasīt priekšskatījumam. To tomēr var izpildīt, bet ierāmēšana nav pieejama.` |  |
| T0207 | `No shape known for this file, so align is not available.` | `Šī faila forma nav zināma, tāpēc ierāmēšana nav pieejama.` |  |
| T0208 | `Align rejected: {0}` | `Ierāmēšana atteikta: {0}` |  |
| T0209 | `Aligning...` | `Notiek ierāmēšana...` | The outline of the job is being traced with the weak light. |
| T0210 | `Aligned. Check the position, then start the job.` | `Ierāmēšana pabeigta. Pārbaudiet novietojumu, tad sāciet darbu.` |  |
| T0211 | `Align stopped.` | `Ierāmēšana apturēta.` |  |
| T0212 | `Align failed: {0}` | `Ierāmēšana neizdevās: {0}` | Example: `Align failed: the machine was tilted`. |
| T0213 | `WARNING: The machine is not homed` | `WARNING: Iekārtas sākums nav noteikts` | **SAFETY.** Question or warning window. |
| T0214 | `The position may be wrong. The job can start in the wrong place or run into the end of its travel.` | `Pozīcija var būt nepareiza. Darbs var sākties nepareizā vietā vai galva var atsisties gājiena galā.` | Question or warning window. |
| T0215 | `Better: cancel and press Home first.` | `Labāk: atceliet un vispirms nospiediet Sākums.` | Small note. |
| T0216 | `Continue anyway` | `Tomēr turpināt` | Question or warning window. |
| T0217 | `Choose a file first.` | `Vispirms izvēlieties failu.` |  |
| T0218 | `WARNING: Outside the working area` | `WARNING: Ārpus darba laukuma` | **SAFETY.** Question or warning window. |
| T0219 | `The head can run into the end of its travel.` | `Galva var atsisties gājiena galā.` | Question or warning window. |
| T0220 | `Framing is on, but no shape is known for this file. Switch framing off to start without it.` | `Ierāmēšana ir ieslēgta, bet šī faila forma nav zināma. Lai sāktu bez tās, izslēdziet ierāmēšanu.` |  |
| T0221 | `WARNING: Start engraving?` | `WARNING: Vai sākt gravēšanu?` | **SAFETY.** Question or warning window. |
| T0222 | `The laser starts at once. Goggles on, material in place, nothing that burns nearby. Stay next to the machine.` | `Lāzers sāk darboties uzreiz. Aizsargbrilles uzliktas, materiāls vietā, tuvumā nekā degoša. Palieciet blakus iekārtai.` | **SAFETY.** Question or warning window. |
| T0223 | `Framing is off.` | `Ierāmēšana ir izslēgta.` | Question or warning window. |
| T0224 | `Speed {0}%, power {1}%.` | `Ātrums {0}%, jauda {1}%.` | Question or warning window. |
| T0225 | `Start engraving` | `Sākt gravēšanu` | Question or warning window. |
| T0226 | `Stopped before the job started.` | `Apturēts pirms darba sākuma.` |  |
| T0227 | `Job finished in {0}.` | `Darbs pabeigts, laiks {0}.` |  |
| T0228 | `Job ended: {0} after {1}.` | `Darbs beidzās: {0}, pēc {1}.` | Example: `Job ended: stopped after 0:15.`. |
| T0229 | `unknown` | `nav zināma` | Used in the "Last job" line: highest power is not known. |
| T0230 | `finished` | `pabeigts` | Job result in the "Last job" line. |
| T0231 | `Log created. Earlier history was reset.` | `Žurnāls izveidots. Agrākā vēsture ir dzēsta.` |  |
| T0232 | `Paused.` | `Pauze.` |  |
| T0233 | `of about {0}` | `no aptuveni {0}` |  |
| T0239 | `Progress` | `Norise` | Box heading or content. Heading of the box with the time and line count of the running job. |
| T0240 | `This job was started before this page opened, or from another device.` | `Šis darbs tika sākts pirms šīs lapas atvēršanas vai no citas ierīces.` | Small note. |
| T0241 | `Adjust while running` | `Pielāgošana darba laikā` | Box heading or content. Heading: speed and power sliders during a job. |
| T0242 | `Speed` | `Ātrums` | Box heading or content. Engraving speed. Also in: Create (slider label). |
| T0243 | `Both back to 100%` | `Abus atpakaļ uz 100%` | Button. |
| T0244 | `Job {0} x {1} mm from X {2}, Y {3}.` | `Darbs {0} x {1} mm no X {2}, Y {3}.` | Example: `Job 48.0 x 48.0 mm from X 3.5, Y 3.5.`. |
| T0245 | `No cutting moves found.` | `Nav atrasta neviena gravēšanas kustība.` | The file contains no moves with the laser on. |
| T0246 | `Highest power in the file {0}%.` | `Lielākā jauda failā {0}%.` | Example: `Highest power in the file 40%.`. |
| T0247 | `Homed.` | `Sākums noteikts.` | The machine knows its zero position. |
| T0248 | `Not homed.` | `Sākums nav noteikts.` | The machine does not know its position yet. |
| T0249 | `The file uses inches (G20), shapes may be wrong.` | `Failā izmantotas collas (G20), formas var būt nepareizas.` |  |
| T0250 | `The preview shows the first 30,000 moves.` | `Priekšskatījumā redzamas pirmās 30 000 kustību.` |  |
| T0251 | `Engrave` | `Gravēt` | Name of a tab in the bottom bar and its screen: choose and start a job. Must be short. |
| T0252 | `Ready jobs` | `Gatavie darbi` | Box heading or content. Also in: Help, section Files the pages use. |
| T0253 | `QR codes` | `QR kodi` | Box heading or content. |
| T0254 | `Open` | `Atvērt` | Box heading or content. Button: open the chosen thing. |
| T0255 | `Choose a file` | `Izvēlieties failu` |  |
| T0256 | `File` | `Fails` | Box heading or content. |
| T0257 | `File on the SD card` | `Fails SD kartē` | Box heading or content. |
| T0258 | `No last job` | `Nav pēdējā darba` | Button. |
| T0259 | `★ Favorite` | `★ Izlasē` | Button. |
| T0260 | `☆ Add favorite` | `☆ Pievienot izlasei` | Button. |
| T0261 | `Show preview` | `Rādīt priekšskatījumu` | Box heading or content. |
| T0262 | `Reading the file...` | `Nolasa failu...` | Small note. |
| T0263 | `Sweep along` | `Līnija pa asi` | Choice of the direction for the framing type "Sweep": along X or Y. |
| T0264 | `At {0} (mm, blank = center)` | `Pie {0} (mm, tukšs = centrs)` |  |
| T0265 | `Framing speed` | `Ierāmēšanas ātrums` | Slider label. |
| T0266 | `Passes` | `Reizes` | Slider label. How many times the outline is traced. |
| T0267 | `Trace now` | `Apvilkt tagad` | Button. Button: trace the outline of the job with the weak light, without starting the job. |
| T0268 | `Uses the positioning light power, {0}%.` | `Izmanto pozicionēšanas gaismas jaudu, {0}%.` | Small note. Example: `Uses the positioning light power, 1%.`. |
| T0269 | `Preset` | `Profils` | Box heading or content. A saved set with a name: speed, power and framing. |
| T0270 | `Use preset` | `Izmantot profilu` | Box heading or content. |
| T0271 | `None` | `Nav` | Box heading or content. No preset chosen. |
| T0272 | `Percent of the values in the file.` | `Procenti no failā norādītajām vērtībām.` | Small note. |
| T0273 | `Framing` | `Ierāmēšana` | Box heading or content. Before the job, the weak laser traces the outline on the material so you see where the job will be. Also in: Help, section Engrave: run a job. |
| T0274 | `Trace the outline before the job` | `Pirms darba apvilkt kontūru` | Box heading or content. |
| T0275 | `Save` | `Saglabāt` | Button. |
| T0276 | `Save as new` | `Saglabāt kā jaunu` | Button. |
| T0277 | `Delete` | `Dzēst` | Button. Also in: Create (button). |
| T0278 | `Start job` | `Sākt darbu` | Button. |
| T0279 | `Trace again` | `Apvilkt vēlreiz` | Button. |
| T0280 | `Save as ready job` | `Saglabāt kā gatavu darbu` | Button. |
| T0462 | `The page update failed: {0}. Do not close or reload this page. Try again, or press Roll back.` | `Lapas atjaunināšana neizdevās: {0}. Neaizveriet un nepārlādējiet šo lapu. Mēģiniet vēlreiz vai nospiediet Atjaunot iepriekšējo.` | Message. |
| T0464 | `the file is damaged` | `fails ir bojāts` | Reason, used inside a message. |
| T0465 | `this file is not a complete web page` | `šis fails nav pilna tīmekļa lapa` | Reason, used inside a message. |
| T0466 | `Install this page: {0}?` | `Instalēt šo lapu: {0}?` | Pop-up question. |
| T0467 | `Installed now: {0}` | `Tagad instalēts: {0}` | Pop-up question. |
| T0468 | `Warning: this is not a version of the laser page.` | `WARNING: šī nav lāzera lapas versija.` | Pop-up question. |
| T0469 | `cancelled` | `atcelts` | Reason, used inside a message. |
| T0470 | `The backup failed: {0}.` | `Rezerves kopija neizdevās: {0}.` | Pop-up question. |
| T0471 | `Install anyway, without a way to roll back?` | `Vai tomēr instalēt, bez iespējas atjaunot iepriekšējo?` | Pop-up question. |
| T0472 | `cancelled, nothing was changed` | `atcelts, nekas netika mainīts` | Reason, used inside a message. |
| T0622 | `{0} (could not be saved to the log)` | `{0} (neizdevās saglabāt žurnālā)` |  |

### Main page, Ready jobs

| ID | English | Translation | Context |
|---|---|---|---|
| T0281 | `Enter a name.` | `Ievadiet nosaukumu.` | Message. |
| T0282 | `This file uses inches. Ready jobs work only with files in millimeters.` | `Šajā failā izmantotas collas. Gatavie darbi strādā tikai ar failiem milimetros.` | Message. |
| T0283 | `{0} is protected. Choose another name.` | `{0} ir aizsargāts. Izvēlieties citu nosaukumu.` | Message. |
| T0284 | `Replace {0}?` | `Aizstāt {0}?` | Pop-up question. A file with this name exists. Overwrite it? |
| T0285 | `Could not save: {0}.` | `Nevarēja saglabāt: {0}.` | Message. |
| T0286 | `← Back to Engrave` | `← Atpakaļ uz Gravēt` | Button. |
| T0287 | `Name` | `Nosaukums` | Box heading or content. |
| T0288 | `From file` | `No faila` | Box heading or content. |
| T0289 | `Speed and power` | `Ātrums un jauda` | Box heading or content. |
| T0290 | `{0}, {1} passes` | `{0}, reizes: {1}` | Box heading or content. |
| T0292 | `Home before the job` | `Pirms darba noteikt sākumu` | Box heading or content. |
| T0293 | `Pause after framing` | `Pauze pēc ierāmēšanas` | Box heading or content. |
| T0294 | `Save ready job` | `Saglabāt gatavo darbu` | Button. |
| T0295 | `The original file is not changed.` | `Sākotnējais fails netiek mainīts.` | Small note. |

### Main page, Quick start

| ID | English | Translation | Context |
|---|---|---|---|
| T0296 | `The link does not name a G-code file.` | `Saitē nav norādīts G-koda fails.` |  |
| T0297 | `The machine is busy. Choose the file again when it is idle.` | `Iekārta ir aizņemta. Izvēlieties failu vēlreiz, kad tā ir brīva.` |  |
| T0299 | `This is not a ready job.` | `Šis nav gatavs darbs.` | Message. |
| T0300 | `Homing...` | `Meklē sākumu...` | Message. |
| T0301 | `Stopped.` | `Apturēts.` | Reason, used inside a message. Also in: Create (reason, used inside a message). |
| T0302 | `The connection was lost while homing. The job was not started.` | `Meklējot sākumu, zuda savienojums. Darbs netika sākts.` | Reason, used inside a message. |
| T0303 | `Homing took too long. The job was not started.` | `Sākuma meklēšana ilga pārāk ilgi. Darbs netika sākts.` | Reason, used inside a message. |
| T0304 | `Could not start.` | `Nevarēja sākt.` |  |
| T0305 | `Quick start` | `Ātrais starts` |  |
| T0306 | `Ready job` | `Gatavs darbs` | Box heading or content. A copy of a file with speed, power and framing built in, started with one button. |
| T0307 | `No job` | `Nav darba` | Box heading or content. |
| T0308 | `The job could not be read from the SD card. Check the name and the connection, then open it again.` | `Darbu nevarēja nolasīt no SD kartes. Pārbaudiet nosaukumu un savienojumu, tad atveriet to vēlreiz.` | Small note. |
| T0309 | `Goggles on and material in place? STOP works only while this device is on the engraver Wi-Fi. Without it, use the power switch.` | `Vai aizsargbrilles ir uzliktas un materiāls ir vietā? STOP darbojas tikai tad, kad šī ierīce ir gravētāja Wi-Fi tīklā. Citādi izmantojiet strāvas slēdzi.` | Small note. |
| T0310 | `Open the full page` | `Atvērt pilno lapu` | Button. |

### Main page, QR codes

| ID | English | Translation | Context |
|---|---|---|---|
| T0311 | `Copied` | `Nokopēts` |  |
| T0312 | `Select the text and copy it` | `Iezīmējiet tekstu un nokopējiet to` |  |
| T0313 | `Copy text` | `Kopēt tekstu` | Button. |
| T0314 | `Text in this code` | `Teksts šajā kodā` | Box heading or content. |
| T0315 | `QR code: {0}` | `QR kods: {0}` | Box heading or content. |
| T0316 | `The text is too long for a code.` | `Teksts ir pārāk garš kodam.` | Small note. |
| T0317 | `1. Join the engraver Wi-Fi` | `1. Pievienoties gravētāja Wi-Fi` |  |
| T0318 | `2. Open {0}` | `2. Atvērt {0}` |  |
| T0319 | `← Back` | `← Atpakaļ` | Button. |
| T0320 | `Join the engraver Wi-Fi` | `Pievienoties gravētāja Wi-Fi` |  |
| T0321 | `Enter the engraver Wi-Fi name and password below to make this code.` | `Lai izveidotu šo kodu, zemāk ievadiet gravētāja Wi-Fi nosaukumu un paroli.` |  |
| T0322 | `Open this job` | `Atvērt šo darbu` |  |
| T0323 | `Engraver Wi-Fi` | `Gravētāja Wi-Fi` | Box heading or content. |
| T0324 | `Password` | `Parole` | Box heading or content. |
| T0325 | `Kept only in this browser. Anyone with code 1 or its text can join the engraver Wi-Fi.` | `Glabājas tikai šajā pārlūkā. Ikviens, kam ir 1. kods vai tā teksts, var pievienoties gravētāja Wi-Fi.` | Small note. |
| T0326 | `Print` | `Drukāt` | Button. |
| T0327 | `Save as image` | `Saglabāt kā attēlu` | Button. |

### Main page, Files

| ID | English | Translation | Context |
|---|---|---|---|
| T0333 | `The machine is moving. Wait until it stops, then press Refresh.` | `Iekārta kustas. Pagaidiet, līdz tā apstājas, tad nospiediet Atsvaidzināt.` |  |
| T0334 | `Could not read the SD card. Check that a card is inserted.` | `SD karti nevarēja nolasīt. Pārbaudiet, vai karte ir ievietota.` |  |
| T0335 | `The protected-files list is not ready yet.` | `Aizsargāto failu saraksts vēl nav gatavs.` | Pop-up message. |
| T0336 | `Protected: {0}. Unprotect first.` | `Aizsargāts: {0}. Vispirms noņemiet aizsardzību.` | Pop-up message. |
| T0337 | `Delete {0} from the SD card?` | `Dzēst {0} no SD kartes?` |  |
| T0338 | `Delete {0} files from the SD card?` | `Dzēst no SD kartes failus (skaits: {0})?` |  |
| T0339 | `... and {0} more` | `... un vēl {0}` |  |
| T0340 | `Deleting...` | `Dzēš...` |  |
| T0341 | `Deleted {0} item(s).` | `Izdzēsti vienumi: {0}.` | Example: `Deleted 1 item(s).`. |
| T0342 | `Could not read the file. This firmware may not serve SD files over the web page.` | `Failu nevarēja nolasīt. Šī programmaparatūra, iespējams, nerāda SD failus tīmekļa lapā.` |  |
| T0343 | `Not uploaded: {0}.` | `Nav augšupielādēti: {0}.` |  |
| T0344 | `{0} (protected, unprotect it first)` | `{0} (aizsargāts, vispirms noņemiet aizsardzību)` |  |
| T0345 | `Replace {0} on the SD card?` | `Aizstāt {0} SD kartē?` | Pop-up question. |
| T0346 | `{0} (not replaced)` | `{0} (nav aizstāts)` |  |
| T0347 | `Uploading {0} ({1} of {2})...` | `Augšupielādē {0} ({1} no {2})...` |  |
| T0348 | `Upload of {0} failed.` | `{0} augšupielāde neizdevās.` |  |
| T0349 | `Files` | `Faili` | Read aloud only. Name of a tab in the bottom bar. Must be short. |
| T0350 | `← Back to Files` | `← Atpakaļ uz Faili` | Button. |
| T0351 | `Reading...` | `Nolasa...` | Small note. |
| T0352 | `Only the first 200,000 characters are shown. Download the file to see all of it.` | `Redzamas tikai pirmās 200 000 rakstzīmes. Lai redzētu visu, lejupielādējiet failu.` | Small note. |
| T0353 | `G-code` | `G-kods` | Button. |
| T0354 | `All files` | `Visi faili` | Button. |
| T0355 | `Refresh` | `Atsvaidzināt` | Button. |
| T0356 | `← Up one folder` | `← Vienu mapi augstāk` |  |
| T0357 | `Select {0}` | `Atlasīt {0}` | Read aloud only. Example: `Select all`. |
| T0358 | `Protected` | `Aizsargāts` |  |
| T0359 | `Ready` | `Gatavs` | Label on such a file in the file list. |
| T0360 | `Folder` | `Mape` |  |
| T0361 | `Reading the card...` | `Nolasa karti...` |  |
| T0362 | `No list.` | `Nav saraksta.` |  |
| T0363 | `Select all` | `Atlasīt visus` | Button. |
| T0364 | `Deselect` | `Noņemt atlasi` | Button. |
| T0365 | `Delete {0}` | `Dzēst {0}` | Button. Example: `Delete 0`. |
| T0366 | `Delete always skips protected files.` | `Dzēšana vienmēr izlaiž aizsargātos failus.` | Small note. |
| T0367 | `Open quick start` | `Atvērt ātro startu` |  |
| T0368 | `Send to engrave` | `Sūtīt uz gravēšanu` | Also in: Create (button). |
| T0369 | `View` | `Skatīt` | Button: show the file as a drawing. |
| T0370 | `Download` | `Lejupielādēt` | From the engraver to the phone or PC. |
| T0371 | `Unprotect` | `Noņemt aizsardzību` | Button: the file can be deleted again. |
| T0372 | `Protect` | `Aizsargāt` | Mark a file so it cannot be deleted by mistake. |
| T0373 | `Upload files` | `Augšupielādēt failus` |  |

### Main page, Settings

| ID | English | Translation | Context |
|---|---|---|---|
| T0383 | `Command` | `Komanda` |  |
| T0384 | `Pause` | `Pauze` | Button. Also in: Help, section Controller commands. |
| T0385 | `Clear` | `Notīrīt` | Button. Empties the console. |
| T0386 | `Close` | `Aizvērt` | Button. |
| T0387 | `Full screen` | `Pilnekrāns` | Button. |
| T0388 | `Send` | `Sūtīt` | Button. |
| T0389 | `Settings` | `Iestatījumi` | Name of a tab in the bottom bar. Must be short. |
| T0390 | `as stock page` | `kā rūpnīcas lapā` | Command table: the same command as the original page uses, not tested here. |
| T0391 | `not tested` | `nav pārbaudīta` | Command table: this command was not tested on the machine. Also in: Help, section Controller commands. |
| T0392 | `Language` | `Valoda` | Box heading or content. |
| T0393 | `Language of all pages` | `Visu lapu valoda` | Box heading or content. |
| T0394 | `Add a language file` | `Pievienot valodas failu` | Box heading or content. |
| T0395 | `Console and connection` | `Konsole un savienojums` | Box heading or content. Also in: Help, section Settings and console. |
| T0396 | `Reading options` | `Nolasīšanas iespējas` | Box heading or content. |
| T0397 | `Read the machine status` | `Nolasīt iekārtas stāvokli` | Box heading or content. |
| T0398 | `Every second` | `Katru sekundi` | Box heading or content. |
| T0399 | `Every 3 seconds` | `Ik pēc 3 sekundēm` | Box heading or content. |
| T0400 | `Off (for testing)` | `Izslēgts (testēšanai)` | Box heading or content. Choice in the list "Read the machine status". |
| T0401 | `Show status readings in the console` | `Rādīt stāvokļa nolasījumus konsolē` | Box heading or content. |
| T0402 | `Read the SD card on connect (after a reload)` | `Savienojoties nolasīt SD karti (pēc pārlādes)` | Box heading or content. |
| T0403 | `Command table` | `Komandu tabula` | Button. |
| T0404 | `Machine` | `Iekārta` | Box heading or content. Also in: Help, section Settings and console. |
| T0405 | `Area width X (mm)` | `Laukuma platums X (mm)` | Number field label. |
| T0406 | `Area depth Y (mm)` | `Laukuma dziļums Y (mm)` | Number field label. |
| T0407 | `Slowest move (mm/min)` | `Lēnākā kustība (mm/min)` | Number field label. |
| T0408 | `Fastest move (mm/min)` | `Ātrākā kustība (mm/min)` | Number field label. |
| T0409 | `Tilt protection` | `Sasvēršanas aizsardzība` | Box heading or content. Sensor function: turns the laser off when the machine is tilted. Also in: Help, section title. |
| T0410 | `On` | `Ieslēgta` | Box heading or content. Tilt protection is on. |
| T0411 | `Off, the laser can fire when tilted` | `Izslēgta, sasvērts lāzers var darboties` | Box heading or content. |
| T0412 | `Not read yet` | `Vēl nav nolasīts` | Box heading or content. |
| T0413 | `Off is only for now: the page switches it on again after a restart or reload.` | `Izslēgta tikai uz laiku: pēc restarta vai pārlādes lapa to atkal ieslēdz.` | Small note. |
| T0414 | `Laser safety` | `Lāzera drošība` | Box heading or content. Also in: Help, section Settings and console. |
| T0415 | `Laser tests` | `Lāzera pārbaudes` | Box heading or content. |
| T0416 | `1. Move` | `1. Kustība` | Button. |
| T0417 | `2. STOP` | `2. STOP` | Button. |
| T0418 | `3. Light` | `3. Gaisma` | Button. |
| T0419 | `Lock the laser` | `Bloķēt lāzeru` | Button. |
| T0420 | `Tilt test, no laser` | `Sasvēršanas pārbaude, bez lāzera` | Box heading or content. |
| T0421 | `Run tilt test` | `Veikt sasvēršanas pārbaudi` | Button. |
| T0422 | `Save and backup` | `Saglabāšana un rezerves kopija` | Box heading or content. Also in: Help, section Settings and console. |
| T0423 | `Settings on the SD card` | `Iestatījumi SD kartē` | Box heading or content. |
| T0424 | `Restore` | `Atjaunot` | Button. |
| T0425 | `Backup file on this device` | `Rezerves kopijas fails šajā ierīcē` | Box heading or content. |
| T0426 | `Settings, presets and favorites in one file.` | `Iestatījumi, profili un izlase vienā failā.` | Small note. |
| T0427 | `Save file` | `Saglabāt failu` | Button. |
| T0428 | `Load file` | `Ielādēt failu` | Box heading or content. |
| T0429 | `Web page and storage` | `Tīmekļa lapa un atmiņa` | Box heading or content. Also in: Help, section Settings and console. |
| T0430 | `Page {0}<br>Firmware {1}` | `Lapa {0}<br>Programmaparatūra {1}` | Small note. Version line in Settings. Example: `Page 0.8.0 (languages, terms of use)<br>Firmware 1.1h.2022010501`. |
| T0431 | `not read yet` | `vēl nav nolasīts` | Small note. |
| T0432 | `Back up page` | `Kopēt lapu rezervei` | Button. |
| T0433 | `Roll back` | `Atjaunot iepriekšējo` | Button. Install the previous version of the web page again. |
| T0434 | `Install new page` | `Instalēt jaunu lapu` | Box heading or content. |
| T0435 | `Files in the controller storage` | `Faili kontrollera atmiņā` | Button. |
| T0436 | `Accepted: {0}.` | `Pieņemti: {0}.` | Small note. Example: `Accepted: 2026-12-27 00:00:00.`. |
| T0437 | `not yet` | `vēl nav` | Small note. |
| T0438 | `The laser is locked.` | `Lāzers ir bloķēts.` | Message. |
| T0439 | `Connected to {0}` | `Savienots ar {0}` | Example: `Connected to 192.168.4.1`. |
| T0440 | `the engraver` | `gravētāju` |  |
| T0441 | `Not connected` | `Nav savienots` | Also in: Create; Help, section Troubleshooting. |
| T0442 | `Live` | `Tiešsaistē` | Small label: connected, values are current. |
| T0443 | `Offline` | `Bezsaistē` | The page has no connection to the engraver. |
| T0616 | `tested` | `pārbaudīta` | Command table: this command was tested on the machine. |
| T0656 | `Commands sent here skip the area check, the laser lock and all confirmations. You are responsible for what they do.` | `Šeit nosūtītās komandas apiet laukuma pārbaudi, lāzera bloķēšanu un visus apstiprinājumus. Par to darbību atbildat jūs.` | Small note. |

### Main page, Settings: web page and storage

| ID | English | Translation | Context |
|---|---|---|---|
| T0448 | `stock ESP3D page` | `rūpnīcas ESP3D lapa` | The web page the engraver was sold with. |
| T0449 | `unknown page` | `nezināma lapa` |  |
| T0450 | `the installed page could not be read` | `instalēto lapu nevarēja nolasīt` | Reason, used inside a message. |
| T0451 | `there is no page backup on the SD card yet` | `SD kartē vēl nav lapas rezerves kopijas` | Reason, used inside a message. |
| T0452 | `the backup could not be read` | `rezerves kopiju nevarēja nolasīt` | Reason, used inside a message. |
| T0453 | `the backup is damaged` | `rezerves kopija ir bojāta` | Reason, used inside a message. |
| T0454 | `Reading the installed page...` | `Nolasa instalēto lapu...` | Message. |
| T0455 | `Writing the backup to the SD card...` | `Raksta rezerves kopiju SD kartē...` | Message. |
| T0456 | `Checking the backup...` | `Pārbauda rezerves kopiju...` | Message. |
| T0457 | `the backup does not match the installed page` | `rezerves kopija neatbilst instalētajai lapai` | Reason, used inside a message. |
| T0458 | `Installing the page. Do not close this page or switch the machine off...` | `Instalē lapu. Neaizveriet šo lapu un neizslēdziet iekārtu...` | Message. |
| T0459 | `Checking the installed page...` | `Pārbauda instalēto lapu...` | Message. |
| T0460 | `the installed page does not match the file` | `instalētā lapa neatbilst failam` | Reason, used inside a message. |
| T0461 | `Installed: {0}. Reloading...` | `Instalēts: {0}. Pārlādē...` | Message. Example: `Installed: 0.8.9 (languages, terms of use). Reloading...`. |
| T0463 | `Backed up to the SD card: {0}.` | `Rezerves kopija saglabāta SD kartē: {0}.` | Message. |
| T0473 | `Reading the backup...` | `Nolasa rezerves kopiju...` | Message. |
| T0474 | `Roll back to this page: {0}?` | `Atjaunot šo lapu: {0}?` | Pop-up question. |
| T0475 | `Flash files` | `Faili kontrollerī` | Files in the controller's own memory, not on the SD card. |
| T0476 | `← Back to Settings` | `← Atpakaļ uz Iestatījumi` |  |
| T0477 | `The controller's own storage, where this web page lives. Files here are not on the SD card.` | `Kontrollera paša atmiņa, kurā glabājas šī tīmekļa lapa. Šie faili nav SD kartē.` |  |
| T0478 | `Upload` | `Augšupielādēt` | From the phone or PC to the engraver. |
| T0479 | `Used {0} of {1}` | `Aizņemts {0} no {1}` | Example: `Used 131.84 KB of 840.00 KB`. |
| T0480 | `folder` | `mape` |  |
| T0481 | `Failed: {0}.` | `Neizdevās: {0}.` |  |
| T0482 | `Replace {0} in the flash storage?` | `Aizstāt {0} kontrollera atmiņā?` | Pop-up question. |
| T0483 | `Uploaded {0}.` | `Augšupielādēts {0}.` | Message. |
| T0484 | `WARNING: this is the web page you are using. It will be gone after a reload, until a new one is uploaded.` | `WARNING: šī ir tīmekļa lapa, ko tagad lietojat. Pēc pārlādes tās vairs nebūs, līdz augšupielādēsiet jaunu.` | **SAFETY.** Pop-up question. |
| T0485 | `Deleted {0}.` | `Izdzēsts {0}.` | Message. Example: `Deleted 1 item(s).`. |
| T0486 | `This is not a settings backup file.` | `Šis nav iestatījumu rezerves kopijas fails.` |  |
| T0487 | `Load the settings backup from {0}? It replaces the settings, presets and favorites in this browser.` | `Ielādēt iestatījumu rezerves kopiju no {0}? Tā aizstāj iestatījumus, profilus un izlasi šajā pārlūkā.` | Pop-up question. |
| T0488 | `unknown date` | `nezināms datums` | Pop-up question. |
| T0489 | `Presets are in this browser only, the SD card could not be written.` | `Profili ir tikai šajā pārlūkā, SD kartē nevarēja ierakstīt.` |  |

### Main page, Presets

| ID | English | Translation | Context |
|---|---|---|---|
| T0493 | `Preset name` | `Profila nosaukums` | Pop-up input. |
| T0494 | `Replace the preset {0}?` | `Aizstāt profilu {0}?` | Pop-up question. |
| T0495 | `Delete the preset {0}?` | `Dzēst profilu {0}?` | Pop-up question. |

### Main page, Console

| ID | English | Translation | Context |
|---|---|---|---|
| T0512 | `Console` | `Konsole` | Box heading or content. |
| T0513 | `> sent by you or the page, < from the machine, # notes from the page.` | `> sūtāt jūs vai lapa, < atbild iekārta, # lapas piezīmes.` | Small note. |

### Main page, Top block and bottom bar

| ID | English | Translation | Context |
|---|---|---|---|
| T0520 | `Tilted` | `Sasvērts` | **SAFETY.** State in the top block: the sensor stopped the machine. |
| T0521 | `Laser still on? Cut the power` | `Lāzers vēl deg? Izslēdziet strāvu` | **SAFETY.** |
| T0522 | `STOP sent` | `STOP nosūtīts` | **SAFETY.** |
| T0523 | `Still on? Cut the power. Back in 20 s` | `Vēl deg? Izslēdziet strāvu. Gaidiet 20 s` |  |
| T0524 | `STOP does not work, use power switch` | `STOP nestrādā, lietojiet strāvas slēdzi` | **SAFETY.** |
| T0525 | `Looking for the engraver` | `Meklē gravētāju` |  |
| T0526 | `Press Home` | `Nospiediet Sākums` |  |
| T0527 | `Paused` | `Pauze` | State: the job waits, the laser is off. |
| T0528 | `Running` | `Darbojas` | State: a job is running. |
| T0529 | `Laser on` | `Lāzers ieslēgts` | **SAFETY.** |
| T0530 | `Homing` | `Meklē sākumu` | State in the top block: the machine is looking for its zero position. |
| T0531 | `Wait until it finishes` | `Pagaidiet, līdz pabeidz` |  |
| T0532 | `Status is off` | `Stāvokli nenolasa` | The page does not read the machine status, because the user switched reading off. |
| T0533 | `Cancel job` | `Atcelt darbu` | Button next to PAUSE. Ends the job. Must be short. Also in: Create. |
| T0534 | `RESUME` | `TURPINĀT` | Button in the top block, capital letters. Continues a paused job. Must be short. Also in: Create. |
| T0535 | `PAUSE` | `PAUZE` | Button in the top block, capital letters. Turns the laser off and keeps the job. Also in: Create. |
| T0536 | `STOP` | `STOP` | **SAFETY.** Emergency stop button. Always stays STOP, in every language. Also in: Create; Help, section Screen layout and top block. |
| T0539 | `The {0} page is not on the engraver yet. Upload {1}.gz in Settings, Files in the controller storage.` | `Lapas {0} vēl nav gravētājā. Augšupielādējiet {1}.gz: Iestatījumi, Faili kontrollera atmiņā.` | Pop-up message. |
| T0577 | `center` | `centrs` | Framing type inside a sentence, small letter. Also in: Create. |

### Main page and Create, parts of joined messages

| ID | English | Translation | Context |
|---|---|---|---|
| T0553 | `alarm` | `trauksme (ALARM)` | **SAFETY.** |
| T0554 | `alarm: {0}` | `trauksme (ALARM): {0}` | **SAFETY.** |
| T0555 | `Translated {0} of {1} texts.` | `Iztulkoti {0} no {1} tekstiem.` |  |
| T0556 | `Light test failed: {0}. Manual mode stays locked.` | `Gaismas pārbaude neizdevās: {0}. Manuālais režīms paliek bloķēts.` | Example: `Light test failed: stopped. Manual mode stays locked.`. |
| T0557 | `The test could not read the position.` | `Pārbaude nevarēja nolasīt pozīciju.` |  |
| T0558 | `Test failed.` | `Pārbaude neizdevās.` |  |
| T0559 | `SD card not available. Settings stay in this browser.` | `SD karte nav pieejama. Iestatījumi paliek šajā pārlūkā.` |  |
| T0560 | `Not saved yet.` | `Vēl nav saglabāts.` |  |
| T0561 | `Saved to the SD card at {0} ({1}).` | `Saglabāts SD kartē plkst. {0} ({1}).` |  |
| T0562 | `Created the settings file on the SD card at {0} ({1}).` | `Iestatījumu fails izveidots SD kartē plkst. {0} ({1}).` |  |
| T0563 | `The shape is {0} x {1} mm, the working area is {2} x {3} mm.` | `Forma ir {0} x {1} mm, darba laukums ir {2} x {3} mm.` |  |
| T0564 | `About line {0} of {1}` | `Aptuveni {0}. rinda no {1}` | Example: `About line 1 of 61`. |
| T0565 | `About line {0} of {1}. Paused.` | `Aptuveni {0}. rinda no {1}. Pauze.` | Example: `About line 21 of 61. Paused.`. |
| T0566 | `Area {0} x {1} mm.` | `Laukums {0} x {1} mm.` | Example: `Area 55 x 55 mm.`. |
| T0567 | `About {0}.` | `Aptuveni {0}.` | Example: `About 0:48.`. |
| T0568 | `Homes, traces the {0}, waits {1} s, then engraves.` | `Nosaka sākumu, ierāmē ({0}), gaida {1} s, tad gravē.` | Example: `Homes, traces the box, waits 10 s, then engraves.`. |
| T0569 | `Homes, traces the {0}, then engraves.` | `Nosaka sākumu, ierāmē ({0}), tad gravē.` | Example: `Homes, traces the box, waits 10 s, then engraves.`. |
| T0570 | `Homes, engraves without framing.` | `Nosaka sākumu, gravē bez ierāmēšanas.` |  |
| T0571 | `Does not home.` | `Sākumu nenosaka.` |  |
| T0572 | `It traces the {0}, waits {1} s, then engraves.` | `Ierāmē ({0}), gaida {1} s, tad gravē.` |  |
| T0573 | `It traces the {0}, then engraves.` | `Ierāmē ({0}), tad gravē.` |  |
| T0574 | `It engraves without framing.` | `Gravē bez ierāmēšanas.` |  |
| T0575 | `box` | `taisnstūris` | Framing type inside a sentence, small letter. |
| T0580 | `Homing failed. The job was not started.` | `Sākuma meklēšana neizdevās. Darbs netika sākts.` |  |
| T0581 | `Homing failed: {0}. The job was not started.` | `Sākuma meklēšana neizdevās: {0}. Darbs netika sākts.` |  |
| T0582 | `By starting, I take full responsibility for this action and for any injury or damage it causes.` | `Sākot darbu, es uzņemos pilnu atbildību par šo darbību un par jebkuru tās radītu traumu vai kaitējumu.` | **SAFETY.** |
| T0583 | `Uploaded {0} of {1} file(s).` | `Augšupielādēti {0} no {1} failiem.` |  |
| T0584 | `SD card {0}` | `SD karte {0}` | Example: `SD card /`. |
| T0585 | `SD card {0}, {1} of {2} used` | `SD karte {0}, aizņemts {1} no {2}` | Example: `SD card /, 3.83 MB of 29.71 GB used`. |
| T0586 | `No files here.` | `Šeit nav failu.` |  |
| T0587 | `No G-code files here.` | `Šeit nav G-koda failu.` |  |
| T0588 | `The installed page is backed up to the SD card first.` | `Instalētā lapa vispirms tiek kopēta SD kartē.` |  |
| T0589 | `Delete {0} from the flash storage?` | `Dzēst {0} no kontrollera atmiņas?` |  |
| T0590 | `Backup loaded.` | `Rezerves kopija ielādēta.` |  |
| T0591 | `Press Save above to write the settings to the SD card.` | `Lai ierakstītu iestatījumus SD kartē, augstāk nospiediet Saglabāt.` |  |
| T0592 | `Read the safety warning and tick the box.` | `Izlasiet drošības brīdinājumu un atzīmējiet lauciņu.` | **SAFETY.** |
| T0593 | `Read the safety warning and tick the box, then type <b>confirm</b>.` | `Izlasiet drošības brīdinājumu, atzīmējiet lauciņu un ierakstiet <b>apstiprinu</b>.` | **SAFETY.** |
| T0594 | `Resume ({0})` | `Turpināt ({0})` |  |
| T0595 | `Position unknown, homed` | `Pozīcija nav zināma, sākums ir` |  |
| T0596 | `Position unknown, not homed` | `Pozīcija nav zināma, nav sākuma` |  |
| T0597 | `Status is off, homed` | `Stāvokli nenolasa, sākums ir` |  |
| T0598 | `Status is off, not homed` | `Stāvokli nenolasa, nav sākuma` |  |
| T0599 | `X {0} Y {1}, homed` | `X {0} Y {1}, sākums ir` | Example: `X 0.0 Y 0.0, homed`. |
| T0600 | `X {0} Y {1}, not homed` | `X {0} Y {1}, nav sākuma` | Example: `X 0.0 Y 0.0, not homed`. |
| T0601 | `Idle` | `Brīvs` | Machine state: nothing runs, ready for work. |
| T0602 | `{0}. Area {1} x {2} mm.` | `{0}. Laukums {1} x {2} mm.` | Example: `Hi 10.4 x 7.3 mm. Area 55 x 55 mm.`. |
| T0603 | `{0} draft is kept in this browser and waits for the SD card.` | `{0} melnraksts glabājas šajā pārlūkā un gaida SD karti.` |  |
| T0604 | `{0} drafts are kept in this browser and wait for the SD card.` | `Šajā pārlūkā glabājas melnraksti ({0}) un gaida SD karti.` |  |
| T0605 | `left by {0} mm and front by {1} mm` | `kreiso malu par {0} mm un priekšējo par {1} mm` |  |
| T0606 | `left by {0} mm and back by {1} mm` | `kreiso malu par {0} mm un aizmugurējo par {1} mm` |  |
| T0607 | `left by {0} mm and right by {1} mm` | `kreiso malu par {0} mm un labo par {1} mm` |  |
| T0608 | `right by {0} mm and front by {1} mm` | `labo malu par {0} mm un priekšējo par {1} mm` |  |
| T0609 | `right by {0} mm and back by {1} mm` | `labo malu par {0} mm un aizmugurējo par {1} mm` |  |
| T0610 | `front by {0} mm and back by {1} mm` | `priekšējo malu par {0} mm un aizmugurējo par {1} mm` |  |
| T0613 | `{0} of about {1}` | `{0} no aptuveni {1}` | Example: `0:00 of about 0:48`. |
| T0614 | `{0} filled, {1} outline` | `{0} aizpildīti, {1} kontūras` | Example: `1 filled, 2 outline`. |
| T0615 | `{0}, locked until the machine is idle` | `{0}, bloķēts, kamēr iekārta nav brīva` | Example: `Help, locked until the machine is idle`. |
| T0617 | `Job {0} x {1} mm from X {2}, Y {3}` | `Darbs {0} x {1} mm no X {2}, Y {3}` | Example: `Job 48.0 x 48.0 mm from X 3.5, Y 3.5.`. |
| T0618 | `this job` | `šis darbs` |  |
| T0619 | `Will be saved as <b>{0}</b>.` | `Tiks saglabāts kā <b>{0}</b>.` | Example: `Will be saved as <b>Hi.nc</b>.`. |
| T0620 | `Work area with the job shape and the laser position` | `Darba laukums ar darba formu un lāzera pozīciju` | **SAFETY.** |
| T0621 | `Last job: {0} \| {1} \| ended {2} \| {3} \| {4} \| max power {5}` | `Pēdējais darbs: {0} \| {1} \| beidzās {2} \| {3} \| {4} \| lielākā jauda {5}` | Example: `Last job: 2026-12-27 01:37:35 \| coaster.nc \| ended 01:37:40 \| 0:05 \| finished \| max power unknown`. |
| T0629 | `<b>I am responsible, nobody else.</b> By starting, I take full responsibility for this action and for any injury or damage, also if another person uses the machine.` | `<b>Atbildu es un neviens cits.</b> Sākot darbu, es uzņemos pilnu atbildību par šo darbību un par jebkuru traumu vai kaitējumu, arī tad, ja iekārtu lieto cits cilvēks.` | **SAFETY.** |

### Create

| ID | English | Translation | Context |
|---|---|---|---|
| T0677 | `The engraver is not answering.` | `Gravētājs neatbild.` | Reason, used inside a message. |
| T0678 | `The engraver answered with error {0}.` | `Gravētājs atbildēja ar kļūdu {0}.` | Reason, used inside a message. |
| T0679 | `No connection to the engraver.` | `Nav savienojuma ar gravētāju.` | Reason, used inside a message. |
| T0680 | `The engraver did not answer in time.` | `Gravētājs laikā neatbildēja.` | Reason, used inside a message. |
| T0681 | `STOP sent. The engraver restarts, this takes about 20 seconds.` | `STOP nosūtīts. Gravētājs restartējas, tas ilgst aptuveni 20 sekundes.` | Short message. |
| T0682 | `The SD card list could not be read.` | `SD kartes sarakstu nevarēja nolasīt.` | Reason, used inside a message. |
| T0683 | `No SD card found.` | `SD karte nav atrasta.` | Reason, used inside a message. |
| T0684 | `The SD card is busy. Try again in a moment.` | `SD karte ir aizņemta. Pēc brīža mēģiniet vēlreiz.` | Reason, used inside a message. |
| T0687 | `The browser could not store the draft.` | `Pārlūks nevarēja saglabāt melnrakstu.` | Reason, used inside a message. |
| T0688 | `This browser cannot keep drafts. Use Download to this device.` | `Šis pārlūks nevar glabāt melnrakstus. Izmantojiet Lejupielādēt šajā ierīcē.` | Reason, used inside a message. |
| T0689 | `This is not a readable draft file.` | `Šis nav nolasāms melnraksta fails.` | Reason, used inside a message. |
| T0690 | `This is not a draft made with Create.` | `Šis nav Izveidē veidots melnraksts.` | Reason, used inside a message. |
| T0691 | `This draft was made with a newer version of Create.` | `Šis melnraksts veidots ar jaunāku Izveides versiju.` | Reason, used inside a message. |
| T0692 | `Text` | `Teksts` | Text. Object in Create. |
| T0693 | `Rectangle` | `Taisnstūris` |  |
| T0694 | `Ellipse` | `Elipse` |  |
| T0695 | `Line` | `Līnija` | Shape in Create. |
| T0696 | `Polygon` | `Daudzstūris` |  |
| T0697 | `Star` | `Zvaigzne` |  |
| T0702 | `This picture could not be opened.` | `Šo attēlu nevarēja atvērt.` | Reason, used inside a message. |
| T0703 | `A path leaves the work area. Nothing was made.` | `Kāda līnija iziet ārpus darba laukuma. Nekas netika izveidots.` | Reason, used inside a message. |
| T0704 | `There is nothing to engrave. Check brightness, threshold or the text.` | `Nav ko gravēt. Pārbaudiet spilgtumu, slieksni vai tekstu.` | Reason, used inside a message. |
| T0705 | `This file is too large (over 40 MB).` | `Šis fails ir pārāk liels (virs 40 MB).` | Reason, used inside a message. |
| T0706 | `This picture could not be opened. Use SVG, JPG or PNG.` | `Šo attēlu nevarēja atvērt. Izmantojiet SVG, JPG vai PNG.` | Reason, used inside a message. |
| T0707 | `Picture` | `Attēls` |  |
| T0708 | `This SVG is too large (over 3 MB).` | `Šis SVG ir pārāk liels (virs 3 MB).` | Reason, used inside a message. |
| T0709 | `This SVG file is not readable.` | `Šo SVG failu nevar nolasīt.` | Reason, used inside a message. |
| T0710 | `This SVG has no size.` | `Šim SVG nav norādīts izmērs.` | Reason, used inside a message. |
| T0711 | `The machine started working. The picture was added.` | `Iekārta sāka strādāt. Attēls tika pievienots.` | Short message. |
| T0712 | `Work area with your design` | `Darba laukums ar jūsu zīmējumu` |  |
| T0716 | `Another draft is being copied. It will follow by itself.` | `Tiek kopēts cits melnraksts. Šis sekos pats.` | Reason, used inside a message. |
| T0717 | `{0} The draft is kept in this browser.` | `{0} Melnraksts glabājas šajā pārlūkā.` | Reason, used inside a message. |
| T0718 | `Download started. Check that the file arrived before you leave.` | `Lejupielāde sākta. Pirms aizejat, pārbaudiet, vai fails ir saņemts.` | Short message. |
| T0719 | `This file is too large to be a draft.` | `Šis fails ir pārāk liels, lai būtu melnraksts.` | Reason, used inside a message. |
| T0720 | `Paste a picture here` | `Ielīmējiet attēlu šeit` | Text. |
| T0721 | `Long-press and Paste, or Ctrl+V` | `Turiet pirkstu un izvēlieties Ielīmēt vai nospiediet Ctrl+V` | Text. |
| T0722 | `Pasted picture` | `Ielīmēts attēls` | Text. |
| T0723 | `That was text, not a picture. Use + Text for text.` | `Tas bija teksts, nevis attēls. Tekstam izmantojiet + Teksts.` | Short message. |
| T0724 | `Line spacing (filled parts)` | `Līniju atstatums (aizpildītām daļām)` | Slider label. |
| T0725 | `The same for the whole file.` | `Vienāds visam failam.` | Notice. |
| T0726 | `Duplicate` | `Dublēt` | Button. |
| T0727 | `Width (mm)` | `Platums (mm)` | Field label. |
| T0728 | `Height (mm)` | `Augstums (mm)` | Field label. |
| T0729 | `From left X (mm)` | `No kreisās malas X (mm)` | Field label. |
| T0730 | `From front Y (mm)` | `No priekšas Y (mm)` | Field label. |
| T0731 | `Keep proportions` | `Saglabāt proporcijas` | Checkbox. |
| T0732 | `Fit to area` | `Ietilpināt laukumā` | Button. Button: make the object as large as the work area allows. |
| T0733 | `Rotate 90°` | `Pagriezt par 90°` | Button. |
| T0734 | `Font` | `Fonts` | Text. |
| T0735 | `Copying the draft to the SD card…` | `Kopē melnrakstu SD kartē…` | Text. |
| T0736 | `Copy now` | `Kopēt tagad` | Button. Button: copy the draft from the browser to the SD card. |
| T0737 | `Or paste a picture here` | `Vai ielīmējiet attēlu šeit` | Text. |
| T0738 | `SVG, JPG or PNG.` | `SVG, JPG vai PNG.` | Notice. |
| T0739 | `Add a picture, text or a shape with the buttons above.` | `Ar augšējām pogām pievienojiet attēlu, tekstu vai formu.` | Notice. |
| T0740 | `{0} (not on this device)` | `{0} (nav šajā ierīcē)` | Text. |
| T0741 | `Bold` | `Trekns` | Button. Button for text. Must be short, up to about 8 letters. |
| T0742 | `Italic` | `Slīps` | Button. Button for text. Must be short, up to about 8 letters. |
| T0743 | `Letter height` | `Burtu augstums` | Slider label. |
| T0744 | `Left` | `Pa kreisi` | Text alignment. |
| T0745 | `Right` | `Pa labi` | Text alignment. |
| T0746 | `Center in area` | `Centrēt laukumā` | Button. |
| T0747 | `Corner radius` | `Stūra rādiuss` | Slider label. |
| T0748 | `Filled` | `Aizpildīts` | Option. The area is engraved line by line. |
| T0749 | `Outline` | `Kontūra` | Option. The laser only follows the edges. |
| T0750 | `A line can only be an outline.` | `Līnija var būt tikai kontūra.` | Short message. |
| T0751 | `Add or pick an object first.` | `Vispirms pievienojiet vai izvēlieties objektu.` | Notice. |
| T0752 | `Filled: engraved line by line. Outline: the laser follows the edges.` | `Aizpildīts: gravē rindu pa rindai. Kontūra: lāzers seko malām.` | Notice. |
| T0753 | `Grayscale` | `Pelēktoņi` | Option. |
| T0754 | `Black and white` | `Melnbalts` | Option. |
| T0755 | `Threshold` | `Slieksnis` | Slider label. Level that separates black from white in a picture. |
| T0756 | `Use the drawing's own lines` | `Izmantot zīmējuma paša līnijas` | Checkbox. |
| T0757 | `Brightness` | `Spilgtums` | Slider label. |
| T0758 | `Contrast` | `Kontrasts` | Slider label. |
| T0759 | `Trace threshold` | `Kontūras slieksnis` | Slider label. Slider: which brightness counts as dark when a picture is turned into outlines. |
| T0760 | `Smoothing` | `Izlīdzināšana` | Slider label. Slider: how much the traced outline is smoothed. |
| T0761 | `Ignore specks under` | `Neņemt vērā punktus, mazākus par` | Slider label. Slider: small dots under this size are left out. |
| T0762 | `Invert` | `Invertēt` | Checkbox. Checkbox: swap black and white in the picture. |
| T0763 | `For the whole file` | `Visam failam` | Text. |
| T0764 | `Laser module` | `Lāzera modulis` | Text. |
| T0765 | `Create remembers the values you used last. Test on scrap first.` | `Izveide atceras pēdējās lietotās vērtības. Vispirms izmēģiniet uz nevajadzīga materiāla.` | Notice. |
| T0766 | `Open draft` | `Atvērt melnrakstu` | Button. |
| T0767 | `Save draft` | `Saglabāt melnrakstu` | Button. |
| T0768 | `There is nothing to save yet.` | `Vēl nav ko saglabāt.` | Short message. |
| T0769 | `Open from this device` | `Atvērt no šīs ierīces` | Button. |
| T0770 | `Download to this device` | `Lejupielādēt šajā ierīcē` | Button. |
| T0771 | `A draft keeps the objects and settings, so you can edit them later.` | `Melnraksts saglabā objektus un iestatījumus, lai tos vēlāk varētu labot.` | Notice. |
| T0772 | `Edit` | `Labot` | Create tab: change the picked object. |
| T0773 | `Output` | `Izvade` | Create tab: how an object is engraved (filled or outline). |
| T0774 | `Draft` | `Melnraksts` | Create tab and a project file that can be edited later. |
| T0775 | `{0} crosses the {1}.` | `{0} šķērso {1}.` | An object is partly outside the work area. {0} is the object, {1} is the edge with the distance, for example "left by 3.2 mm". |
| T0776 | `Work area {0} x {1} mm. Add a picture, text or a shape.` | `Darba laukums {0} x {1} mm. Pievienojiet attēlu, tekstu vai formu.` | Example: `Work area 55 x 55 mm. Add a picture, text or a shape.`. |
| T0777 | `{0} {1} x {2} mm` | `{0} {1} x {2} mm` |  |
| T0778 | `Design` | `Zīmējums` | Word in front of the size line: the whole drawing. |
| T0779 | `Dark parts are burned.` | `Tumšās daļas tiek iededzinātas.` |  |
| T0780 | `Undo` | `Atsaukt` | Button. |
| T0781 | `Undo delete` | `Atsaukt dzēšanu` | Button. |
| T0782 | `Object deleted` | `Objekts izdzēsts` | Text. |
| T0783 | `+ Image` | `+ Attēls` | Button. |
| T0784 | `+ Text` | `+ Teksts` | Button. |
| T0785 | `+ Shape` | `+ Forma` | Button. |
| T0786 | `Work area with the finished design` | `Darba laukums ar gatavo zīmējumu` |  |
| T0788 | `Check and save` | `Pārbaudīt un saglabāt` | Card. |
| T0789 | `File name` | `Faila nosaukums` | Text. |
| T0790 | `Will be saved as` | `Tiks saglabāts kā` | Card. |
| T0791 | `The SD card already has {0}.nc, so this one will be saved as` | `SD kartē jau ir {0}.nc, tāpēc šis tiks saglabāts kā` | Card. |
| T0792 | `. Nothing is overwritten.` | `. Nekas netiek pārrakstīts.` | Card. End of the sentence "Will be saved as name.nc. Nothing is overwritten." |
| T0793 | `Saving to the SD card, {0} %. Keep this page open.` | `Saglabā SD kartē, {0} %. Turiet šo lapu atvērtu.` | Card. Example: `Saving to the SD card, 0 %. Keep this page open.`. |
| T0794 | `Preparing the file…` | `Sagatavo failu…` | Card. |
| T0795 | `Size` | `Izmērs` | Text. |
| T0796 | `Content` | `Saturs` | Text. Table line: how many filled and outline parts are in the file. |
| T0797 | `{0} filled` | `{0} aizpildīti` | Text. Number of objects engraved as filled. Example: `1 filled`. |
| T0798 | `{0} outline` | `{0} kontūras` | Text. Number of objects engraved as outline. Example: `1 filled, 2 outline`. |
| T0799 | `Estimated time` | `Aptuvenais laiks` | Text. |
| T0800 | `about {0}` | `aptuveni {0}` | Text. Example: `about 1:24`. |
| T0801 | `File size` | `Faila lielums` | Text. |
| T0802 | `Laser mode ($32) is off on this machine. Raster lines may burn between the dots. Check the setting first.` | `Šai iekārtai ir izslēgts lāzera režīms ($32). Aizpildījuma rindas var degt arī starp punktiem. Vispirms pārbaudiet šo iestatījumu.` | Notice. |
| T0803 | `This is a large file and the upload can take minutes. A wider line spacing makes it smaller.` | `Fails ir liels, un augšupielāde var ilgt minūtes. Lielāks līniju atstatums to samazina.` | Notice. |
| T0804 | `Opened without an engraver: only the download works.` | `Atvērts bez gravētāja: darbojas tikai lejupielāde.` | Notice. |
| T0805 | `The card is checked again just before saving. If it can't be read, nothing is saved and you get a message. Saving does not start the laser.` | `Tieši pirms saglabāšanas karti pārbauda vēlreiz. Ja to nevar nolasīt, nekas netiek saglabāts un jūs saņemat ziņojumu. Saglabāšana neieslēdz lāzeru.` | Notice. |
| T0806 | `After saving` | `Pēc saglabāšanas` | Card. |
| T0807 | `{0} is on the SD card.` | `{0} ir SD kartē.` | Card. Example: `Hi.nc is on the SD card.`. |
| T0808 | `Save project file to SD card` | `Saglabāt projekta failu SD kartē` | Button. |
| T0809 | `Project saved as {0}` | `Projekts saglabāts kā {0}` | Card. |
| T0810 | `The project file (.t1p) keeps the objects and settings, so you can edit them later. A new project file gets a number too if the name is taken.` | `Projekta fails (.t1p) saglabā objektus un iestatījumus, lai tos vēlāk varētu labot. Ja nosaukums ir aizņemts, arī jaunam projekta failam pievieno numuru.` | Notice. |
| T0811 | `No engraver connected. You can open a draft from this device.` | `Gravētājs nav savienots. Melnrakstu var atvērt no šīs ierīces.` | Reason, used inside a message. |
| T0812 | `Opened a copy of {0}.` | `Atvērta {0} kopija.` | Short message. |
| T0813 | `Opened {0}.` | `Atvērts {0}.` | Short message. Example: `Opened without an engraver: only the download works.`. |
| T0814 | `← Back to design` | `← Atpakaļ uz zīmējumu` | Button. |
| T0815 | `Reading the SD card…` | `Nolasa SD karti…` | Card. |
| T0816 | `There are no drafts on the SD card yet.` | `SD kartē vēl nav melnrakstu.` | Card. |
| T0817 | `Edit original` | `Labot oriģinālu` | Button. |
| T0818 | `Open a copy` | `Atvērt kopiju` | Button. |
| T0819 | `Edit original: Save overwrites {0}. Open a copy: Save makes a new file with a number.` | `Labot oriģinālu: saglabājot tiek pārrakstīts {0}. Atvērt kopiju: saglabājot tiek izveidots jauns fails ar numuru.` | Card. |
| T0820 | `Opening replaces what is on the page now.` | `Atvēršana aizstāj to, kas tagad ir lapā.` | Notice. |
| T0821 | `Draft name` | `Melnraksta nosaukums` | Text. |
| T0822 | `If the name is taken, a number is added. After this, Save draft updates the same file.` | `Ja nosaukums ir aizņemts, pievieno numuru. Pēc tam Saglabāt melnrakstu atjaunina to pašu failu.` | Notice. |
| T0823 | `Leave Create?` | `Aizvērt Izveidi?` | Card. |
| T0824 | `Your design has changes that are not saved. Create starts empty next time.` | `Zīmējumā ir nesaglabātas izmaiņas. Nākamreiz Izveide sākas tukša.` | Text. |
| T0825 | `Save draft and leave` | `Saglabāt melnrakstu un aiziet` | Button. |
| T0826 | `Leave without saving` | `Aiziet bez saglabāšanas` | Button. |
| T0827 | `Stay in Create` | `Palikt Izveidē` | Button. |
| T0828 | `While the machine works, the draft is kept in this browser and copied to the SD card when Create is open and the machine is idle.` | `Kamēr iekārta strādā, melnraksts glabājas šajā pārlūkā un tiek kopēts SD kartē, kad Izveide ir atvērta un iekārta ir brīva.` | Notice. |
| T0829 | `Create opens when the engraver answers and is idle.` | `Izveide atveras, kad gravētājs atbild un ir brīvs.` |  |
| T0830 | `No connection to the engraver, so STOP on this page does not work. Use the power switch if needed. Create opens again by itself.` | `Nav savienojuma ar gravētāju, tāpēc STOP šajā lapā nedarbojas. Ja vajag, izmantojiet strāvas slēdzi. Izveide atkal atvērsies pati.` |  |
| T0831 | `Stopped` | `Apturēts` | Short message: the machine or the laser was stopped. |
| T0832 | `The engraver restarts after STOP. It is back in about 20 seconds.` | `Pēc STOP gravētājs restartējas. Tas atkal būs pieejams pēc aptuveni 20 sekundēm.` |  |
| T0833 | `No answer` | `Nav atbildes` |  |
| T0834 | `The engraver does not answer right now. Create opens again by itself.` | `Gravētājs pašlaik neatbild. Izveide atkal atvērsies pati.` |  |
| T0835 | `Create is locked` | `Izveide ir bloķēta` | Also in: Help, section Troubleshooting. |
| T0836 | `The machine is working. Create opens again by itself when the machine is idle, with your design as you left it.` | `Iekārta strādā. Kad tā būs brīva, Izveide atkal atvērsies pati, un zīmējums būs tāds, kādu to atstājāt.` |  |
| T0837 | `The machine is not idle. Create opens again by itself, with your design as you left it.` | `Iekārta nav brīva. Izveide atkal atvērsies pati, un zīmējums būs tāds, kādu to atstājāt.` |  |
| T0838 | `The laser is switched on. Create opens again when it is off, with your design as you left it.` | `Lāzers ir ieslēgts. Kad tas būs izslēgts, Izveide atkal atvērsies, un zīmējums būs tāds, kādu to atstājāt.` |  |
| T0839 | `The machine reports an alarm. Home it or check it on the main page.` | `Iekārta ziņo par trauksmi (ALARM). Nospiediet Sākums vai pārbaudiet to galvenajā lapā.` | Text. |
| T0840 | `Running job` | `Notiek darbs` | Card. |
| T0841 | `Pause and cancel with the buttons at the top.` | `Pauzei un atcelšanai izmantojiet pogas augšā.` | Notice. |
| T0842 | `Save your design` | `Saglabājiet zīmējumu` | Card. |
| T0843 | `Draft saved` | `Melnraksts saglabāts` | Card. |
| T0844 | `While the machine works, the draft is kept in this browser. Create copies it to the SD card when the machine is idle.` | `Kamēr iekārta strādā, melnraksts glabājas šajā pārlūkā. Kad iekārta būs brīva, Izveide to nokopēs SD kartē.` | Notice. |
| T0845 | `← Design` | `← Zīmējums` | Button: back to the drawing. |
| T0846 | `← Main page` | `← Galvenā lapa` | Also in: Help, top and bottom. |
| T0847 | `Saved` | `Saglabāts` |  |
| T0848 | `Save to SD card` | `Saglabāt SD kartē` |  |
| T0849 | `Review and save` | `Pārskatīt un saglabāt` |  |
| T0850 | `TRY-OUT` | `IZMĒĢINĀJUMS` | State in Create when it is opened without an engraver. At most about 12 letters. |
| T0851 | `CONNECTING` | `SAVIENOJAS` | State. Capital letters, short. |
| T0852 | `OFFLINE` | `BEZSAISTĒ` | State: no connection. Capital letters, short. |
| T0853 | `RESTARTING` | `RESTARTĒJAS` | State after STOP: the engraver restarts. Capital letters, short. |
| T0854 | `NO ANSWER` | `NEATBILD` | State: connected, but the engraver does not reply. Capital letters, short. |
| T0855 | `RUNNING` | `DARBOJAS` | State: a job is running. Capital letters, short. |
| T0856 | `PAUSED` | `PAUZE` | State: a job is paused, the laser is off. Capital letters, short. |
| T0857 | `HOMING` | `MEKLĒ SĀKUMU` | State: searching for the zero position. Capital letters, short. |
| T0858 | `IDLE` | `BRĪVS` | State: free, ready for work. Capital letters, short. |
| T0859 | `No engraver connected` | `Nav savienojuma ar gravētāju` |  |
| T0860 | `There is no main page here. This works on the engraver.` | `Šeit nav galvenās lapas. Tas darbojas gravētājā.` | Short message. |
| T0861 | `Run` | `Darbojas` | Machine state: a file is running. |
| T0862 | `Hold` | `Pauze` | Machine state: paused. |
| T0863 | `Jog` | `Kustas` | Machine state: the head is being moved by hand controls. |
| T0864 | `Alarm` | `Trauksme (ALARM)` | Machine state after an error, for example after the head hit a limit. |

### Create: review and save

| ID | English | Translation | Context |
|---|---|---|---|
| T0685 | `The machine is not idle, so nothing was saved.` | `Iekārta nav brīva, tāpēc nekas netika saglabāts.` | Reason, used inside a message. |
| T0686 | `The SD card did not confirm the file. Check the free space and try again.` | `SD karte failu neapstiprināja. Pārbaudiet brīvo vietu un mēģiniet vēlreiz.` | Reason, used inside a message. |
| T0713 | `Not connected to an engraver. Use Download to this device.` | `Nav savienojuma ar gravētāju. Izmantojiet Lejupielādēt šajā ierīcē.` | Reason, used inside a message. |
| T0714 | `Draft kept in this browser. It goes to the SD card when the machine is idle.` | `Melnraksts glabājas šajā pārlūkā. Kad iekārta būs brīva, tas nonāks SD kartē.` | Short message. |
| T0715 | `Draft saved as {0}.` | `Melnraksts saglabāts kā {0}.` | Short message. Example: `Draft saved as Happy_2027.t1p.`. |
| T0787 | `Saved as {0}.` | `Saglabāts kā {0}.` | Short message. Example: `Saved as Hi.nc.`. |

### Create: objects

| ID | English | Translation | Context |
|---|---|---|---|
| T0698 | `left by {0} mm` | `kreiso malu par {0} mm` | Part of "Text crosses the left by 3 mm": which edge and how far outside. Must fit the ending of that sentence. |
| T0699 | `right by {0} mm` | `labo malu par {0} mm` | See "left by {0} mm". |
| T0700 | `front by {0} mm` | `priekšējo malu par {0} mm` | See "left by {0} mm". Front is the edge near the user. |
| T0701 | `back by {0} mm` | `aizmugurējo malu par {0} mm` | See "left by {0} mm". Back is the edge far from the user. |

### Help, top and bottom

| ID | English | Translation | Context |
|---|---|---|---|
| T0865 | `Close all` | `Aizvērt visu` |  |
| T0866 | `Open all` | `Atvērt visu` |  |
| T1213 | `HELP` | `PALĪDZĪBA` |  |
| T1214 | `Search help` | `Meklēt palīdzībā` | Read aloud only. |
| T1215 | `This page has no STOP. To stop the machine, go to the main page or switch the power off.` | `Šajā lapā nav STOP. Lai apturētu iekārtu, atveriet galveno lapu vai izslēdziet strāvu.` |  |
| T1216 | `↑ Contents` | `↑ Saturs` |  |
| T1248 | `Help for main page 0.10.0 and Create 0.3.2, updated 2026-12-28. Tested on one T1 with version 0.9.0: tilt stop, tilt test, languages, a ready job by QR code, Send to engrave, a real engraving and the recovery page. Not yet confirmed on the machine: the 1% power lock of the manual laser, and removing the laser file after a power cut.` | `Palīdzība galvenajai lapai 0.10.0 un Izveidei 0.3.2, atjaunināta 2026-12-28. Ar versiju 0.9.0 vienā T1 pārbaudīts: apstāšanās sasverot, sasvēršanas pārbaude, valodas, gatavs darbs ar QR kodu, Sūtīt uz gravēšanu, īsta gravēšana un atkopšanas lapa. Iekārtā vēl nav apstiprināts: manuālā lāzera jaudas bloķēšana uz 1% un lāzera faila dzēšana pēc strāvas pārtraukuma.` |  |

### Help, group heading

| ID | English | Translation | Context |
|---|---|---|---|
| T0867 | `Start here` | `Sāciet šeit` |  |
| T0868 | `Screens and functions` | `Ekrāni un funkcijas` |  |
| T0869 | `Limits and problems` | `Ierobežojumi un problēmas` |  |
| T0870 | `Native commands` | `Iekārtas komandas` |  |
| T0871 | `Agreement` | `Vienošanās` |  |

### Help, section title

| ID | English | Translation | Context |
|---|---|---|---|
| T0872 | `Contents` | `Saturs` |  |
| T0873 | `Connect and first use` | `Savienošana un pirmā lietošana` |  |
| T0874 | `Screen layout and top block` | `Ekrāna izkārtojums un augšējais bloks` |  |
| T0875 | `Control: move and light` | `Vadība: kustība un gaisma` |  |
| T0876 | `Manual high-power laser` | `Manuālais lieljaudas lāzers` |  |
| T0877 | `Laser lock and three tests` | `Lāzera bloķēšana un trīs pārbaudes` |  |
| T0878 | `Engrave: run a job` | `Gravēt: darba izpilde` |  |
| T0879 | `Ready jobs, quick start, QR codes` | `Gatavie darbi, ātrais starts, QR kodi` |  |
| T0880 | `Files: SD card` | `Faili: SD karte` |  |
| T0881 | `Create: make a .nc file` | `Izveide: .nc faila veidošana` |  |
| T0882 | `Settings and console` | `Iestatījumi un konsole` |  |
| T0883 | `All restrictions` | `Visi ierobežojumi` |  |
| T0884 | `Troubleshooting` | `Problēmu novēršana` |  |
| T0885 | `Languages` | `Valodas` |  |
| T0886 | `G-code commands` | `G-koda komandas` |  |
| T0887 | `Controller commands` | `Kontrollera komandas` |  |
| T0888 | `HTTP links: GET and POST` | `HTTP saites: GET un POST` |  |
| T0889 | `curl commands` | `curl komandas` |  |
| T0890 | `Files the pages use` | `Faili, ko lieto lapas` |  |
| T0891 | `Recovery` | `Atkopšana` |  |

### Help, section Safety rules

| ID | English | Translation | Context |
|---|---|---|---|
| T0892 | `STOP and PAUSE work only while your device is on the engraver Wi-Fi. If the page shows <b>Not connected</b>, use the power switch.` | `STOP un PAUZE darbojas tikai tad, kad jūsu ierīce ir gravētāja Wi-Fi tīklā. Ja lapā redzams <b>Nav savienots</b>, izmantojiet strāvas slēdzi.` | **SAFETY.** |
| T0893 | `STOP turns the laser off at once. The engraver then restarts its connection and is back in about 20 seconds. This is normal. A temporary laser file is removed after reconnecting.` | `STOP uzreiz izslēdz lāzeru. Pēc tam gravētājs restartē savienojumu un atkal ir pieejams pēc aptuveni 20 sekundēm. Tas ir normāli. Pagaidu lāzera fails pēc savienojuma atjaunošanas tiek dzēsts.` | **SAFETY.** |
| T0894 | `PAUSE turns the laser off. RESUME continues the job.` | `PAUZE izslēdz lāzeru. TURPINĀT turpina darbu.` | **SAFETY.** |
| T0895 | `Keep <a>tilt protection</a> on. Without it the laser keeps firing when the machine is tilted or falls over.` | `Turiet <a>sasvēršanas aizsardzību</a> ieslēgtu. Bez tās lāzers turpina darboties, ja iekārtu sasver vai tā apgāžas.` | **SAFETY.** |
| T0896 | `The laser fires only through files on the SD card, which the machine runs itself. The page's files always end with laser off.` | `Lāzers darbojas tikai ar SD kartes failiem, ko iekārta izpilda pati. Lapas faili vienmēr beidzas ar lāzera izslēgšanu.` | **SAFETY.** |
| T0897 | `Do not fire the laser by typing commands in the console or a browser address. This has dropped the Wi-Fi and once left the laser on until the power was cut.` | `Neieslēdziet lāzeru, rakstot komandas konsolē vai pārlūka adresē. Tā ir pazudis Wi-Fi, un reiz lāzers palika ieslēgts, līdz tika atslēgta strāva.` | **SAFETY.** |
| T0898 | `Remove fumes with ventilation. Keep a fire extinguisher near. Never engrave PVC or vinyl.` | `Nodrošiniet dūmu ventilāciju. Turiet tuvumā ugunsdzēšamo aparātu. Nekad negravējiet PVC vai vinilu.` | **SAFETY.** |
| T0899 | `Anyone on the engraver Wi-Fi can control the machine. The web interface has no login.` | `Ikviens gravētāja Wi-Fi tīklā var vadīt iekārtu. Tīmekļa lapai nav pieteikšanās.` | **SAFETY.** |
| T1217 | `Read all of this before you switch the machine on.` | `Izlasiet to visu, pirms ieslēdzat iekārtu.` | **SAFETY.** |
| T1218 | `Responsibility` | `Atbildība` |  |
| T1219 | `Only the person who uses the machine is responsible: the one who holds it, switches it on, gives it a command or accepts the terms. Not the author of this software and not anybody else. See the <a>terms of use</a>.` | `Atbild tikai tas, kas lieto iekārtu: kas to tur rokās, ieslēdz, dod tai komandu vai pieņem noteikumus. Neatbild ne šīs programmatūras autors, ne kāds cits. Skatiet <a>lietošanas noteikumus</a>.` | **SAFETY.** |
| T1220 | `Before somebody else uses the machine` | `Pirms iekārtu lieto kāds cits` | **SAFETY.** |
| T1221 | `Stop the job and switch the machine off.` | `Apturiet darbu un izslēdziet iekārtu.` | **SAFETY.** |
| T1222 | `Hand it over only when it is off.` | `Nododiet to tikai izslēgtu.` | **SAFETY.** |
| T1223 | `The next person opens the page on their own device, reads the safety rules and accepts the terms.` | `Nākamais lietotājs atver lapu savā ierīcē, izlasa drošības noteikumus un pieņem lietošanas noteikumus.` | **SAFETY.** |
| T1224 | `If you accepted the terms and another person gets access to the machine in the same session, you are responsible for what they do.` | `Ja jūs pieņēmāt noteikumus un tajā pašā sesijā iekārtai piekļūst cits cilvēks, par viņa rīcību atbildat jūs.` | **SAFETY.** |
| T1225 | `How the page protects you` | `Kā lapa jūs aizsargā` |  |
| T1226 | `That file (<code>t1-run.nc</code>) is not shown in the file lists. If the page warns that it could not be removed, do not start it from another app: the laser would fire at once.` | `Šis fails (<code>t1-run.nc</code>) failu sarakstos netiek rādīts. Ja lapa brīdina, ka to neizdevās izdzēst, nepalaidiet to no citas lietotnes: lāzers uzreiz sāktu darboties.` | **SAFETY.** |
| T1241 | `<a>Manual high-power mode</a> is off and hidden after every start. It opens only after a full warning and a light test. In the public release its power is locked at 1%.` | `<a>Manuālais lieljaudas režīms</a> pēc katras ieslēgšanas ir izslēgts un paslēpts. Tas atveras tikai pēc pilna brīdinājuma un gaismas pārbaudes. Publiskajā versijā tā jauda ir bloķēta uz 1%.` | **SAFETY.** |

### Help, section Connect and first use

| ID | English | Translation | Context |
|---|---|---|---|
| T0900 | `Switch the engraver on.` | `Ieslēdziet gravētāju.` |  |
| T0901 | `Join the engraver Wi-Fi with your phone or PC.` | `Ar tālruni vai datoru pievienojieties gravētāja Wi-Fi.` |  |
| T0902 | `Open <code>http://192.168.4.1</code>` | `Atveriet <code>http://192.168.4.1</code>` |  |
| T0903 | `Wait for <b>Idle</b> in the top block.` | `Pagaidiet, līdz augšējā blokā redzams <b>Brīvs</b>.` |  |
| T0904 | `Press <b>Home</b>. The position then shows X 0, Y 0 at the front-left corner.` | `Nospiediet <b>Sākums</b>. Pozīcija tad ir X 0, Y 0 priekšējā kreisajā stūrī.` |  |
| T0905 | `On first use, pass the three <a>laser tests</a>.` | `Pirmajā reizē izturiet trīs <a>lāzera pārbaudes</a>.` |  |
| T0906 | `Focus the laser by hand on the machine. The page has no Z control.` | `Lāzeru fokusējiet ar roku pie iekārtas. Lapa nevada Z asi.` |  |
| T0907 | `Use one browser and one tab. Extra tabs can open parallel sessions to the controller.` | `Lietojiet vienu pārlūku un vienu cilni. Papildu cilnes var atvērt paralēlas sesijas ar kontrolleri.` |  |
| T0908 | `A PC may leave the engraver Wi-Fi by itself because it has no internet. Windows has done this on this setup.` | `Dators var pats pamest gravētāja Wi-Fi, jo tajā nav interneta. Šajā iekārtā Windows tā ir darījis.` |  |

### Help, section Screen layout and top block

| ID | English | Translation | Context |
|---|---|---|---|
| T0909 | `The top block is the same on every main page screen.` | `Augšējais bloks ir vienāds visos galvenās lapas ekrānos.` |  |
| T0910 | `State` | `Stāvoklis` | State of the machine. |
| T0911 | `Idle, Run, Hold, Alarm and so on.` | `Brīvs, Darbojas, Pauze, Alarm un citi.` |  |
| T0912 | `Position` | `Pozīcija` | Position of the laser head. |
| T0913 | `Head position, or a warning such as not homed.` | `Galvas pozīcija vai brīdinājums, piemēram, nav noteikts sākums.` |  |
| T0914 | `<a>Tilt protection</a> is switched off.` | `<a>Sasvēršanas aizsardzība</a> ir izslēgta.` |  |
| T0915 | `Homes X and Y.` | `Atrod X un Y sākumu.` |  |
| T0916 | `Emergency stop. During a job it shows Cancel job with PAUSE or RESUME.` | `Avārijas apturēšana. Darba laikā redzams Atcelt darbu un PAUZE vai TURPINĀT.` |  |
| T0917 | `Bottom bar: <b>Control, Engrave, Files, Create, Settings, Help</b>.` | `Apakšējā josla: <b>Vadība, Gravēt, Faili, Izveide, Iestatījumi, Palīdzība</b>.` |  |
| T0918 | `Page` | `Lapa` |  |
| T0919 | `When it opens` | `Kad tā atveras` |  |
| T0920 | `Only connected and Idle, with no job and no laser on. Also locked during uploads, SD saves, page installs and with status reading off.` | `Tikai ar savienojumu un stāvoklī Brīvs, bez darba un ieslēgta lāzera. Bloķēta arī augšupielādes, SD saglabāšanas un lapas instalēšanas laikā un ar izslēgtu stāvokļa nolasīšanu.` |  |
| T0921 | `Only Idle or Alarm. Locked while anything runs.` | `Tikai stāvoklī Brīvs vai Alarm. Bloķēta, kamēr kaut kas darbojas.` |  |

### Help, section Control: move and light

| ID | English | Translation | Context |
|---|---|---|---|
| T0922 | `<b>From home</b> is the machine position. <b>From your zero</b> counts from the point you set.` | `<b>No sākuma</b> ir iekārtas pozīcija. <b>No jūsu nulles</b> skaita no jūsu iestatītā punkta.` |  |
| T0923 | `Arrows move one step per tap. Set the step for X and Y separately. There is no continuous movement.` | `Bultiņas ar katru pieskārienu pārvieto par vienu soli. X un Y soli iestata atsevišķi. Nepārtrauktas kustības nav.` |  |
| T0924 | `<b>Move speed</b> sets how fast the arrows and Go move the head.` | `<b>Kustības ātrums</b> nosaka, cik ātri bultiņas un Iet pārvieto galvu.` |  |
| T0925 | `<b>Go to position</b>: enter X and Y, press Go.` | `<b>Iet uz pozīciju</b>: ievadiet X un Y, nospiediet Iet.` |  |
| T0926 | `<b>Set your zero here</b> makes the current place your zero.` | `<b>Iestatīt savu nulli šeit</b> padara pašreizējo vietu par jūsu nulli.` |  |
| T0927 | `Every move is checked against the working area (default 55 x 55 mm). A move outside is refused, with the edge and the distance named. Not homed gives a warning only.` | `Katru kustību pārbauda pret darba laukumu (noklusējums 55 x 55 mm). Kustību ārpus tā atsaka, nosaucot malu un attālumu. Ja sākums nav noteikts, ir tikai brīdinājums.` |  |
| T0928 | `A weak dot to place your material. Default 1% for 4 seconds, never above 5%.` | `Vājš punkts materiāla novietošanai. Noklusējums 1% uz 4 sekundēm, nekad vairāk par 5%.` |  |
| T0929 | `The head trembles by 0.05 mm while the light is on. This is on purpose: the <a>tilt sensor</a> reacts only while the head moves.` | `Kamēr gaisma ir ieslēgta, galva trīc par 0,05 mm. Tas ir ar nolūku: <a>sasvēršanas sensors</a> reaģē tikai tad, kad galva kustas.` |  |
| T0930 | `<b>Laser off</b> switches the laser off.` | `<b>Izslēgt lāzeru</b> izslēdz lāzeru.` |  |
| T0931 | `Needs the laser to be unlocked.` | `Lāzeram jābūt atbloķētam.` |  |
| T0932 | `Shows the last line of the job log. <b>Open in Engrave</b> loads that file.` | `Rāda darbu žurnāla pēdējo rindu. <b>Atvērt sadaļā Gravēt</b> ielādē šo failu.` |  |

### Help, section Manual high-power laser

| ID | English | Translation | Context |
|---|---|---|---|
| T0933 | `Press <b>Start light test</b>. The laser fires at 1% for 4 seconds where the head is, so put scrap material under it.` | `Nospiediet <b>Sākt gaismas pārbaudi</b>. Lāzers 4 sekundes darbojas ar 1% jaudu galvas atrašanās vietā, tāpēc palieciet zem tā nevajadzīgu materiālu.` |  |
| T0934 | `Answer if the laser came on and went off by itself. <b>No</b> locks the laser completely until the three tests pass again.` | `Atbildiet, vai lāzers ieslēdzās un izslēdzās pats. <b>Nē</b> pilnībā bloķē lāzeru, līdz atkal ir izturētas trīs pārbaudes.` |  |
| T0935 | `Use` | `Lietošana` |  |
| T0936 | `Press <b>Start manual laser</b> and confirm.` | `Nospiediet <b>Sākt manuālo lāzeru</b> un apstipriniet.` |  |
| T0937 | `Press <b>Acknowledge</b> during the block to get another block. If you do not, the laser stops at the end.` | `Lai saņemtu vēl vienu bloku, bloka laikā nospiediet <b>Apstiprināt</b>. Ja to nedarāt, bloka beigās lāzers izslēdzas.` |  |
| T0938 | `The head stays where it is.` | `Galva paliek savā vietā.` |  |
| T0939 | `A test without the laser is available.` | `Pieejama pārbaude bez lāzera.` |  |
| T1227 | `In this mode you aim the laser yourself, at high power. Aim only at your material, never at yourself, other people, animals or anything else. Mirrors, shiny, glass and clear surfaces can send the beam into eyes.` | `Šajā režīmā lieljaudas lāzeru vēršat jūs pats. Vērsiet to tikai uz savu materiālu, nekad uz sevi, citiem cilvēkiem, dzīvniekiem vai ko citu. Spoguļi, spīdīgas, stikla un caurspīdīgas virsmas var novirzīt staru acīs.` |  |
| T1228 | `The mode is <b>off and hidden after every start</b>, so it cannot be used by accident.` | `Režīms <b>pēc katras ieslēgšanas ir izslēgts un paslēpts</b>, tāpēc to nevar lietot nejauši.` |  |
| T1229 | `Enable it` | `Ieslēgšana` |  |
| T1230 | `Open Settings, Laser safety, and press <b>Enable manual high-power mode</b>. The three <a>laser tests</a> must have passed before.` | `Atveriet Iestatījumi, Lāzera drošība un nospiediet <b>Ieslēgt manuālo lieljaudas režīmu</b>. Pirms tam jābūt izturētām trim <a>lāzera pārbaudēm</a>.` |  |
| T1231 | `The button <b>Open manual laser</b> now shows on Control.` | `Sadaļā Vadība tagad redzama poga <b>Atvērt manuālo lāzeru</b>.` |  |
| T1232 | `It switches off after` | `Tas izslēdzas pēc` |  |
| T1233 | `STOP or Cancel job, a restart or power-off, a lost connection, a tilt, a page reload (also after opening Create or Help)` | `STOP vai Atcelt darbu, restarta vai strāvas izslēgšanas, zuduša savienojuma, sasvēršanas, lapas pārlādes (arī pēc Izveides vai Palīdzības atvēršanas)` |  |
| T1234 | `10 minutes without use, switching tilt protection off, or <b>Switch off</b>` | `10 minūtēm bez lietošanas, sasvēršanas aizsardzības izslēgšanas vai <b>Izslēgt</b>` |  |
| T1235 | `Then you start again from the first step.` | `Tad jāsāk no pirmā soļa.` |  |
| T1242 | `<b>In the public release the power is locked at 1%</b> until the software and safety review is complete. A release with full power will follow only after that review.` | `<b>Publiskajā versijā jauda ir bloķēta uz 1%</b>, līdz būs pabeigta programmatūras un drošības pārbaude. Versija ar pilnu jaudu iznāks tikai pēc šīs pārbaudes.` |  |
| T1243 | `For handheld use. The laser stays on for the whole block, at most <b>10 seconds</b>.` | `Lietošanai ar roku. Lāzers ir ieslēgts visu bloku, ne ilgāk par <b>10 sekundēm</b>.` |  |
| T1244 | `Set <b>Block time</b> (1 to 10 seconds). There is no power setting while the power is locked.` | `Iestatiet <b>Bloka laiks</b> (no 1 līdz 10 sekundēm). Kamēr jauda ir bloķēta, jaudas iestatījuma nav.` |  |
| T1245 | `The 10 second limit cannot be changed.` | `10 sekunžu robežu nevar mainīt.` |  |
| T1246 | `The time goes back to 10 seconds after a reload.` | `Pēc pārlādes laiks atkal ir 10 sekundes.` |  |

### Help, section Tilt protection

| ID | English | Translation | Context |
|---|---|---|---|
| T0940 | `Stops the machine and turns the laser off when it is tilted. Switch it in Settings, under Machine.` | `Sasverot aptur iekārtu un izslēdz lāzeru. To pārslēdz sadaļā Iestatījumi, Iekārta.` |  |
| T0941 | `It reacts to the <b>angle</b> (setting $49, normally 15 degrees). Lifting the machine straight up does not trigger it.` | `Tā reaģē uz <b>leņķi</b> (iestatījums $49, parasti 15 grādi). Iekārtas pacelšana taisni uz augšu to neiedarbina.` |  |
| T0942 | `It reacts only <b>while the head moves</b>. The positioning light, manual laser and framing therefore move the head very slightly all the time. A file with the laser on during a wait (<code>G4</code>) is not protected during that wait.` | `Tā reaģē tikai tad, <b>kad galva kustas</b>. Tāpēc pozicionēšanas gaisma, manuālais lāzers un ierāmēšana visu laiku ļoti nedaudz kustina galvu. Ja failā lāzers ir ieslēgts gaidīšanas laikā (<code>G4</code>), šajā laikā aizsardzības nav.` |  |
| T0943 | `After it triggers, the connection drops for about 20 seconds. Set the machine down and press Home.` | `Pēc iedarbošanās savienojums pazūd uz aptuveni 20 sekundēm. Nolieciet iekārtu un nospiediet Sākums.` |  |
| T0944 | `In Settings, under Laser safety, press <b>Run tilt test</b>. The laser stays off, the head trembles for 30 seconds, and the machine must stop when you tilt it. Run it after a firmware change or when in doubt.` | `Sadaļā Iestatījumi, Lāzera drošība nospiediet <b>Veikt sasvēršanas pārbaudi</b>. Lāzers paliek izslēgts, galva 30 sekundes trīc, un, iekārtu sasverot, tai jāapstājas. Veiciet to pēc programmaparatūras maiņas vai šaubu gadījumā.` |  |
| T0945 | `On and off` | `Ieslēgšana un izslēgšana` |  |
| T0946 | `<b>Switching it off</b> needs a tick on the safety warning and the word <b>confirm</b>. It works only while the machine is idle.` | `<b>Lai to izslēgtu</b>, jāatzīmē drošības brīdinājums un jāieraksta vārds <b>apstiprinu</b>. Tas iespējams tikai tad, kad iekārta ir brīva.` |  |
| T0947 | `<b>Off is only for now.</b> The page switches it on again after a restart, a reload or a new connection, once the machine is idle, and tells you.` | `<b>Izslēgta tikai uz laiku.</b> Pēc restarta, pārlādes vai jauna savienojuma, tiklīdz iekārta ir brīva, lapa to atkal ieslēdz un par to paziņo.` |  |
| T0948 | `While it is off, the top block shows TILT OFF, and each engraving or ready job first asks for a tick on a warning.` | `Kamēr tā ir izslēgta, augšējā blokā redzams SASV. IZSL., un pirms katra gravēšanas vai gatavā darba jāatzīmē brīdinājums.` |  |
| T0949 | `If the setting could not be read, the page treats it as off.` | `Ja iestatījumu nevarēja nolasīt, lapa to uzskata par izslēgtu.` |  |
| T0950 | `The engraver itself remembers "off" even without power. Until this page is opened, a job started from another app runs without the protection.` | `Pats gravētājs atceras "izslēgts" arī bez strāvas. Līdz šīs lapas atvēršanai no citas lietotnes sākts darbs notiek bez aizsardzības.` |  |

### Help, section Laser lock and three tests

| ID | English | Translation | Context |
|---|---|---|---|
| T0951 | `The laser stays locked until three tests pass, in this order. Find them in Settings, under Laser safety.` | `Lāzers ir bloķēts, līdz izturētas trīs pārbaudes šādā secībā. Tās ir sadaļā Iestatījumi, Lāzera drošība.` |  |
| T0952 | `<b>Move</b>: the head moves to 25 / 25 and back. No laser.` | `<b>Kustība</b>: galva aiziet uz 25 / 25 un atpakaļ. Bez lāzera.` |  |
| T0953 | `<b>STOP</b>: a slow move that you stop. No laser. If STOP fails, the laser locks.` | `<b>STOP</b>: lēna kustība, ko jūs apturat. Bez lāzera. Ja STOP nedarbojas, lāzers tiek bloķēts.` |  |
| T0954 | `<b>Light</b>: 1% for 4 seconds. You confirm what you saw.` | `<b>Gaisma</b>: 1% uz 4 sekundēm. Jūs apstiprināt, ko redzējāt.` |  |
| T0955 | `<b>Lock the laser</b> locks it again. A saved ready job runs on other devices without these tests.` | `<b>Bloķēt lāzeru</b> to atkal bloķē. Saglabāts gatavs darbs citās ierīcēs darbojas bez šīm pārbaudēm.` |  |

### Help, section Engrave: run a job

| ID | English | Translation | Context |
|---|---|---|---|
| T0956 | `Pick a file` | `Faila izvēle` |  |
| T0957 | `Choose from the SD card list, <b>Last job</b>, or a favorite (★). Favorites are kept in this browser and in the backup file only.` | `Izvēlieties no SD kartes saraksta, <b>Pēdējais darbs</b> vai izlases (★). Izlase glabājas tikai šajā pārlūkā un rezerves kopijas failā.` |  |
| T0958 | `Preview and checks` | `Priekšskatījums un pārbaudes` |  |
| T0959 | `10 mm grid, job shape, box around it and head position. Can be hidden.` | `10 mm režģis, darba forma, rāmis ap to un galvas pozīcija. To var paslēpt.` |  |
| T0960 | `Shows job size, area size, estimated time and highest power in the file.` | `Rāda darba izmēru, laukuma izmēru, aptuveno laiku un lielāko jaudu failā.` |  |
| T0961 | `Files over 2 MB have no preview and no framing.` | `Failiem virs 2 MB nav priekšskatījuma un ierāmēšanas.` |  |
| T0962 | `The job is checked against the area. If it does not fit, change its place or size.` | `Darbu pārbauda pret laukumu. Ja tas neietilpst, mainiet vietu vai izmēru.` |  |
| T0963 | `Speed, power and presets` | `Ātrums, jauda un profili` |  |
| T0964 | `Speed and power are percent of the values in the file, from 10 to 200%.` | `Ātrums un jauda ir procenti no faila vērtībām, no 10 līdz 200%.` |  |
| T0965 | `A preset keeps speed, power and framing. Use, Save, Save as new, Delete.` | `Profils saglabā ātrumu, jaudu un ierāmēšanu. Izmantot, Saglabāt, Saglabāt kā jaunu, Dzēst.` |  |
| T0966 | `Traces the job position at positioning power before you engrave. Options show only when framing is ticked.` | `Pirms gravēšanas ar pozicionēšanas jaudu apvelk darba vietu. Iespējas redzamas tikai tad, ja ierāmēšana ir atzīmēta.` |  |
| T0967 | `Rectangle around the job.` | `Taisnstūris ap darbu.` |  |
| T0968 | `Outer shape of the paths.` | `Zīmējuma ārējā forma.` |  |
| T0969 | `Center lines.` | `Centra līnijas.` |  |
| T0970 | `Around the corners.` | `Apkārt pa stūriem.` |  |
| T0971 | `Back and forth along one axis, to line up the object.` | `Turp un atpakaļ pa vienu asi, lai izlīdzinātu priekšmetu.` |  |
| T0972 | `Set framing speed and passes. <b>Trace now</b> traces without starting. A trace that leaves the area is refused as a whole.` | `Iestatiet ierāmēšanas ātrumu un reizes. <b>Apvilkt tagad</b> apvelk, nesākot darbu. Ja kontūra iziet ārpus laukuma, to atsaka pilnībā.` |  |
| T0973 | `Start` | `Sākšana` |  |
| T0974 | `Press <b>Start engraving</b>: framing (if on), confirmation, overrides reset to 100%, your speed and power set, file runs.` | `Nospiediet <b>Sākt gravēšanu</b>: ierāmēšana (ja ieslēgta), apstiprinājums, korekcijas atpakaļ uz 100%, iestata jūsu ātrumu un jaudu, izpilda failu.` |  |
| T0975 | `While running` | `Darba laikā` |  |
| T0976 | `PAUSE and Cancel job. When paused: RESUME and Cancel job.` | `PAUZE un Atcelt darbu. Pauzē: TURPINĀT un Atcelt darbu.` |  |
| T0977 | `Progress, time and an approximate line number.` | `Norise, laiks un aptuvens rindas numurs.` |  |
| T0978 | `Speed and power can be changed. <b>Both back to 100%</b> resets them.` | `Ātrumu un jaudu var mainīt. <b>Abus atpakaļ uz 100%</b> tos atiestata.` |  |
| T0979 | `Framing is locked. When paused, you may move inside the area.` | `Ierāmēšana ir bloķēta. Pauzē drīkst pārvietoties laukuma robežās.` |  |
| T0980 | `A job started from another device is named as such.` | `Ja darbs sākts no citas ierīces, tas ir norādīts.` |  |
| T0981 | `Each finished job adds one line to <code>joblog.txt</code>.` | `Katrs pabeigts darbs pievieno vienu rindu failam <code>joblog.txt</code>.` |  |

### Help, section Ready jobs, quick start, QR codes

| ID | English | Translation | Context |
|---|---|---|---|
| T0982 | `A ready job is a copy of a file with speed, power and framing already built in. The original is not changed.` | `Gatavs darbs ir faila kopija, kurā jau iekļauts ātrums, jauda un ierāmēšana. Oriģināls netiek mainīts.` |  |
| T0983 | `On Engrave, set speed, power and framing.` | `Sadaļā Gravēt iestatiet ātrumu, jaudu un ierāmēšanu.` |  |
| T0984 | `Press <b>Save as ready job</b>. The laser must be unlocked.` | `Nospiediet <b>Saglabāt kā gatavu darbu</b>. Lāzeram jābūt atbloķētam.` |  |
| T0985 | `Choose Home before the job and the pause after framing. It is saved as <code>name_ready.nc</code>.` | `Izvēlieties, vai pirms darba noteikt sākumu, un pauzi pēc ierāmēšanas. To saglabā kā <code>name_ready.nc</code>.` |  |
| T0986 | `<b>Quick start</b> opens from Engrave, Files, or this link:` | `<b>Ātrais starts</b> atveras no Gravēt, Faili vai ar šo saiti:` |  |
| T0987 | `The link never starts the laser. Only the Start button does.` | `Saite nekad neieslēdz lāzeru. To dara tikai poga Sākt gravēšanu.` |  |
| T0988 | `<b>QR codes</b>: one joins the Wi-Fi, one opens the job. Each has text to copy, print and image. You type the Wi-Fi password once; it stays in that browser.` | `<b>QR kodi</b>: viens pievieno Wi-Fi, otrs atver darbu. Katram ir kopējams teksts, druka un attēls. Wi-Fi paroli ieraksta vienreiz; tā paliek šajā pārlūkā.` |  |
| T0989 | `Anyone with the Wi-Fi QR code or its text can join the engraver.` | `Ikviens, kam ir Wi-Fi QR kods vai tā teksts, var pievienoties gravētājam.` |  |

### Help, section Files: SD card

| ID | English | Translation | Context |
|---|---|---|---|
| T0990 | `<b>G-code</b> or <b>All files</b>, Refresh, folders.` | `<b>G-kods</b> vai <b>Visi faili</b>, Atsvaidzināt, mapes.` |  |
| T0991 | `Upload any file type. Replacing an existing name asks first.` | `Var augšupielādēt jebkura veida failu. Pirms esoša faila aizstāšanas jautā.` |  |
| T0992 | `Per file: Send to engrave, View, Download, Protect, Delete.` | `Katram failam: Sūtīt uz gravēšanu, Skatīt, Lejupielādēt, Aizsargāt, Dzēst.` |  |
| T0993 | `Select all, Deselect, delete many. Protected files are skipped.` | `Atlasīt visus, Noņemt atlasi, dzēst vairākus. Aizsargātos failus izlaiž.` |  |
| T0994 | `New files are not protected by default.` | `Jauni faili sākumā nav aizsargāti.` |  |
| T0995 | `Tap a Ready file to open quick start or QR codes.` | `Pieskarieties failam ar atzīmi Gatavs, lai atvērtu ātro startu vai QR kodus.` |  |
| T0996 | `Draft files (<code>.t1p</code>) show only under All files.` | `Melnrakstu faili (<code>.t1p</code>) redzami tikai skatā Visi faili.` |  |
| T0997 | `The engraver runs G-code files with the <code>.nc</code> extension.` | `Gravētājs izpilda G-koda failus ar paplašinājumu <code>.nc</code>.` |  |

### Help, section Create: make a .nc file

| ID | English | Translation | Context |
|---|---|---|---|
| T0998 | `For drafts from pictures, text and basic shapes. It is not a full vector editor. Home and STOP are at the top (Cancel job and PAUSE during a job). <b>Main page</b> and <b>Review and save</b> are at the bottom.` | `Melnrakstiem no attēliem, teksta un vienkāršām formām. Tas nav pilns vektoru redaktors. Sākums un STOP ir augšā (darba laikā Atcelt darbu un PAUZE). <b>Galvenā lapa</b> un <b>Pārskatīt un saglabāt</b> ir apakšā.` |  |
| T0999 | `Screen` | `Ekrāns` |  |
| T1000 | `The preview stays at the top. Drag an object to move it, drag its corners to resize it. The line under it shows the size, or in red which edge is crossed.` | `Priekšskatījums paliek augšā. Velciet objektu, lai to pārvietotu, un velciet stūrus, lai mainītu izmēru. Rinda zem tā rāda izmēru vai sarkanā krāsā malu, kas ir šķērsota.` |  |
| T1001 | `<b>+ Image</b>, <b>+ Text</b>, <b>+ Shape</b> add objects. Tap an object button to pick it. On a small screen these share one row that scrolls sideways.` | `<b>+ Attēls</b>, <b>+ Teksts</b>, <b>+ Forma</b> pievieno objektus. Pieskarieties objekta pogai, lai to izvēlētos. Mazā ekrānā tās ir vienā rindā, ko ritina uz sāniem.` |  |
| T1002 | `Four tabs: <b>Edit</b>, <b>Output</b>, <b>Laser</b>, <b>Draft</b>. Scroll inside a tab to see all of it.` | `Četras cilnes: <b>Labot</b>, <b>Izvade</b>, <b>Lāzers</b>, <b>Melnraksts</b>. Lai redzētu visu, ritiniet cilnes saturu.` |  |
| T1003 | `<b>Undo</b> brings back deleted objects (the last 10). It does not undo other changes.` | `<b>Atsaukt</b> atgriež izdzēstos objektus (pēdējos 10). Citas izmaiņas tas neatsauc.` |  |
| T1004 | `Edit: the picked object` | `Labot: izvēlētais objekts` |  |
| T1005 | `<b>Text</b>: wording, font from your device, bold, italic, letter height, left, center or right, place, duplicate, delete.` | `<b>Teksts</b>: saturs, fonts no jūsu ierīces, treknraksts, slīpraksts, burtu augstums, pa kreisi, centrā vai pa labi, vieta, dublēt, dzēst.` |  |
| T1006 | `<b>Picture</b>: width, height, place, keep proportions, Fit to area, Center, Rotate 90°, duplicate, delete.` | `<b>Attēls</b>: platums, augstums, vieta, saglabāt proporcijas, Ietilpināt laukumā, Centrs, Pagriezt par 90°, dublēt, dzēst.` |  |
| T1007 | `<b>Shape</b>: rectangle, ellipse, line, polygon or star, corner radius or number of corners, then size and place as for a picture.` | `<b>Forma</b>: taisnstūris, elipse, līnija, daudzstūris vai zvaigzne, stūra rādiuss vai stūru skaits, tad izmērs un vieta kā attēlam.` |  |
| T1008 | `To paste a picture, use the paste box. It shows when nothing or a picture is picked. SVG, JPG or PNG, up to 40 MB, SVG up to 3 MB.` | `Lai ielīmētu attēlu, izmantojiet ielīmēšanas lauku. Tas redzams, kad nekas nav izvēlēts vai ir izvēlēts attēls. SVG, JPG vai PNG, līdz 40 MB, SVG līdz 3 MB.` |  |
| T1009 | `Output: how the picked object is engraved` | `Izvade: kā izvēlēto objektu gravē` |  |
| T1010 | `<b>Filled</b> is engraved line by line. <b>Outline</b> makes the laser follow the edges. A line shape can only be an outline.` | `<b>Aizpildīts</b> tiek gravēts rindu pa rindai. <b>Kontūra</b> liek lāzeram sekot malām. Līnija var būt tikai kontūra.` |  |
| T1011 | `Pictures, Filled: grayscale or black and white (with threshold), brightness, contrast, invert.` | `Attēli, Aizpildīts: pelēktoņi vai melnbalts (ar slieksni), spilgtums, kontrasts, invertēt.` |  |
| T1012 | `Pictures, Outline: trace threshold, smoothing, ignore small specks, brightness, contrast, invert. SVG files can use the drawing's own lines.` | `Attēli, Kontūra: kontūras slieksnis, izlīdzināšana, sīku punktu izlaišana, spilgtums, kontrasts, invertēt. SVG failiem var izmantot zīmējuma paša līnijas.` |  |
| T1013 | `Laser: the whole file` | `Lāzers: viss fails` |  |
| T1014 | `Laser module (1.6 W or 0.5 W), speed, power and line spacing (0.05 to 0.5 mm, for filled parts).` | `Lāzera modulis (1,6 W vai 0,5 W), ātrums, jauda un līniju atstatums (0,05 līdz 0,5 mm, aizpildītām daļām).` |  |
| T1015 | `Last values are remembered for each module. Test on scrap first.` | `Katram modulim tiek atcerētas pēdējās vērtības. Vispirms izmēģiniet uz nevajadzīga materiāla.` |  |
| T1016 | `One speed and power per file. For different settings, save separate files.` | `Vienā failā ir viens ātrums un viena jauda. Atšķirīgiem iestatījumiem saglabājiet atsevišķus failus.` |  |
| T1017 | `Save the engraving file` | `Gravēšanas faila saglabāšana` |  |
| T1018 | `<b>Review and save</b> is off while an object is outside the area.` | `<b>Pārskatīt un saglabāt</b> nav pieejams, kamēr kāds objekts ir ārpus laukuma.` |  |
| T1019 | `Then press <b>Save to SD card</b> at the bottom, or Download to this device. <b>Design</b> goes back. An existing name gets a number; nothing is overwritten.` | `Tad apakšā nospiediet <b>Saglabāt SD kartē</b> vai Lejupielādēt šajā ierīcē. <b>Zīmējums</b> ved atpakaļ. Aizņemtam nosaukumam pievieno numuru; nekas netiek pārrakstīts.` |  |
| T1020 | `A file over 3 MB can take minutes to upload. A wider line spacing makes it smaller.` | `Failu virs 3 MB var augšupielādēt vairākas minūtes. Lielāks līniju atstatums to samazina.` |  |
| T1021 | `Saving does not start the laser. <b>Send to engrave</b> only opens the file.` | `Saglabāšana neieslēdz lāzeru. <b>Sūtīt uz gravēšanu</b> tikai atver failu.` |  |
| T1022 | `Draft tab (.t1p files)` | `Cilne Melnraksts (.t1p faili)` |  |
| T1023 | `<b>Save draft</b> keeps the objects for later editing. A draft is not an engraving file.` | `<b>Saglabāt melnrakstu</b> saglabā objektus vēlākai labošanai. Melnraksts nav gravēšanas fails.` |  |
| T1024 | `<b>Open draft</b> reads the SD card: <b>Edit original</b> overwrites it on the next save, <b>Open a copy</b> keeps it. <b>Open from this device</b> and <b>Download to this device</b> use your phone or PC.` | `<b>Atvērt melnrakstu</b> nolasa SD karti: <b>Labot oriģinālu</b> to nākamajā saglabāšanā pārraksta, <b>Atvērt kopiju</b> to saglabā. <b>Atvērt no šīs ierīces</b> un <b>Lejupielādēt šajā ierīcē</b> izmanto jūsu tālruni vai datoru.` |  |
| T1025 | `While the machine works, a draft is kept in this browser and copied to the SD card when Create is open and the machine is idle.` | `Kamēr iekārta strādā, melnraksts glabājas šajā pārlūkā un tiek kopēts SD kartē, kad Izveide ir atvērta un iekārta ir brīva.` |  |
| T1026 | `Leaving with unsaved changes asks first. Create starts empty next time.` | `Ja ir nesaglabātas izmaiņas, pirms aiziešanas tiek jautāts. Nākamreiz Izveide sākas tukša.` |  |

### Help, section Settings and console

| ID | English | Translation | Context |
|---|---|---|---|
| T1027 | `Lines sent and received with time stamps. Pause, Clear, full screen.` | `Nosūtītās un saņemtās rindas ar laiku. Pauze, Notīrīt, Pilnekrāns.` |  |
| T1028 | `Command field with Send.` | `Komandas lauks ar pogu Sūtīt.` |  |
| T1029 | `Status reading: every second, every 3 seconds, or off.` | `Stāvokļa nolasīšana: katru sekundi, ik pēc 3 sekundēm vai izslēgta.` |  |
| T1030 | `Show status readings; read the SD card on connect.` | `Rādīt stāvokļa nolasījumus; savienojoties nolasīt SD karti.` |  |
| T1031 | `Command table.` | `Komandu tabula.` |  |
| T1032 | `Console commands skip the working area check and the power confirmation.` | `Konsoles komandas apiet darba laukuma pārbaudi un jaudas apstiprinājumu.` |  |
| T1033 | `Area width and depth, slowest and fastest move.` | `Laukuma platums un dziļums, lēnākā un ātrākā kustība.` |  |
| T1034 | `<a>Tilt protection</a>. Switching it off is only for now.` | `<a>Sasvēršanas aizsardzība</a>. Izslēgta tikai uz laiku.` |  |
| T1035 | `Changes apply at once but stay in this browser until you press <b>Save</b> (SD card). <b>Restore</b> reads them back.` | `Izmaiņas darbojas uzreiz, bet paliek šajā pārlūkā, līdz nospiežat <b>Saglabāt</b> (SD karte). <b>Atjaunot</b> tās nolasa atpakaļ.` |  |
| T1036 | `Changed values are marked and can be set back to default.` | `Mainītās vērtības ir iezīmētas, un tām var atjaunot noklusējumu.` |  |
| T1037 | `Backup file: settings, presets, favorites and framing choice.` | `Rezerves kopijas fails: iestatījumi, profili, izlase un ierāmēšanas izvēle.` |  |
| T1038 | `Page and firmware version.` | `Lapas un programmaparatūras versija.` |  |
| T1039 | `<b>Back up page</b>, <b>Install new page</b>, <b>Roll back</b>. These are for the main page.` | `<b>Kopēt lapu rezervei</b>, <b>Instalēt jaunu lapu</b>, <b>Atjaunot iepriekšējo</b>. Tie attiecas uz galveno lapu.` |  |
| T1040 | `Files in the controller storage: list, upload, delete. Use it to update <code>create.html.gz</code> and <code>help.html.gz</code>.` | `Faili kontrollera atmiņā: saraksts, augšupielāde, dzēšana. Izmantojiet to, lai atjauninātu <code>create.html.gz</code> un <code>help.html.gz</code>.` |  |
| T1041 | `Deleting <code>index.html.gz</code> removes the main page. See <a>Recovery</a>.` | `Izdzēšot <code>index.html.gz</code>, pazūd galvenā lapa. Skatiet <a>Atkopšana</a>.` |  |
| T1236 | `The three tests, Lock the laser, the tilt test, and <b>Enable manual high-power mode</b>.` | `Trīs pārbaudes, lāzera bloķēšana, sasvēršanas pārbaude un <b>Ieslēgt manuālo lieljaudas režīmu</b>.` |  |

### Help, section All restrictions

| ID | English | Translation | Context |
|---|---|---|---|
| T1042 | `Item` | `Kas` | Table heading: what is limited. |
| T1043 | `Limit` | `Ierobežojums` |  |
| T1044 | `Working area` | `Darba laukums` |  |
| T1045 | `55 x 55 mm from front-left home` | `55 x 55 mm no priekšējā kreisā sākuma stūra` |  |
| T1046 | `up to 1000 mm/min` | `līdz 1000 mm/min` |  |
| T1047 | `Power scale` | `Jaudas skala` |  |
| T1048 | `S0 to S1000 (1% = S10)` | `S0 līdz S1000 (1% = S10)` |  |
| T1049 | `5% at most` | `ne vairāk par 5%` |  |
| T1050 | `Manual block` | `Manuālais bloks` |  |
| T1051 | `Job overrides` | `Darba korekcijas` |  |
| T1052 | `10 to 200%` | `10 līdz 200%` |  |
| T1053 | `Preview and framing` | `Priekšskatījums un ierāmēšana` |  |
| T1054 | `files up to 2 MB` | `faili līdz 2 MB` |  |
| T1055 | `Create pictures` | `Izveides attēli` |  |
| T1056 | `40 MB at most, SVG 3 MB` | `ne vairāk par 40 MB, SVG 3 MB` |  |
| T1057 | `Z axis` | `Z ass` |  |
| T1058 | `not controlled, focus by hand` | `netiek vadīta, fokusē ar roku` |  |
| T1059 | `Soft limits` | `Programmas robežas` |  |
| T1060 | `off in the controller ($20=0). The page checks its own moves, not console commands.` | `kontrollerī izslēgtas ($20=0). Lapa pārbauda savas kustības, bet ne konsoles komandas.` |  |
| T1061 | `locked until three tests pass` | `bloķēts, līdz izturētas trīs pārbaudes` |  |
| T1062 | `only when Idle` | `tikai stāvoklī Brīvs` |  |
| T1063 | `only Idle or Alarm` | `tikai stāvoklī Brīvs vai Alarm` |  |
| T1064 | `Commands` | `Komandas` |  |
| T1065 | `one at a time, 8 s timeout, 20 waiting at most` | `pa vienai, 8 s noildze, rindā ne vairāk par 20` |  |
| T1066 | `Known gaps` | `Zināmie trūkumi` |  |
| T1067 | `The line number during a job and on pause is approximate.` | `Rindas numurs darba laikā un pauzē ir aptuvens.` |  |
| T1068 | `STOP works only while your device is on the engraver Wi-Fi.` | `STOP darbojas tikai tad, kad jūsu ierīce ir gravētāja Wi-Fi tīklā.` |  |
| T1069 | `No message about which device started a run.` | `Nav ziņojuma par to, kura ierīce sāka darbu.` |  |
| T1070 | `A job is not logged if the page is closed.` | `Ja lapa ir aizvērta, darbs netiek ierakstīts žurnālā.` |  |
| T1071 | `Favorites are not saved on the SD card.` | `Izlase netiek saglabāta SD kartē.` |  |
| T1237 | `off and hidden after every start and after 10 minutes without use` | `izslēgts un paslēpts pēc katras ieslēgšanas un pēc 10 minūtēm bez lietošanas` |  |
| T1247 | `10 s at most, power locked at 1% in the public release` | `ne ilgāk par 10 s, publiskajā versijā jauda bloķēta uz 1%` |  |

### Help, section Troubleshooting

| ID | English | Translation | Context |
|---|---|---|---|
| T1072 | `Problem` | `Problēma` |  |
| T1073 | `What to do` | `Ko darīt` |  |
| T1074 | `Wait until Idle. After an alarm, home on the main page. Turn status reading on.` | `Pagaidiet stāvokli Brīvs. Pēc trauksmes galvenajā lapā nospiediet Sākums. Ieslēdziet stāvokļa nolasīšanu.` |  |
| T1075 | `Check you are on the engraver Wi-Fi. Turn off automatic switching to other networks. Reload.` | `Pārbaudiet, vai esat gravētāja Wi-Fi tīklā. Izslēdziet automātisko pāreju uz citiem tīkliem. Pārlādējiet lapu.` |  |
| T1076 | `Lost after STOP` | `Pēc STOP nav savienojuma` |  |
| T1077 | `Wait about 20 seconds.` | `Pagaidiet aptuveni 20 sekundes.` |  |
| T1078 | `Laser will not stop` | `Lāzers neizslēdzas` |  |
| T1079 | `Switch the power off.` | `Izslēdziet strāvu.` |  |
| T1080 | `Strange behaviour after an update` | `Dīvaina darbība pēc atjaunināšanas` |  |
| T1081 | `Clear the browser cache and reload.` | `Notīriet pārlūka kešatmiņu un pārlādējiet lapu.` |  |
| T1082 | `Move refused` | `Kustība atteikta` |  |
| T1083 | `Home, check the area size in Settings.` | `Nospiediet Sākums, pārbaudiet laukuma izmēru sadaļā Iestatījumi.` |  |
| T1084 | `Laser buttons locked` | `Lāzera pogas ir bloķētas` |  |
| T1085 | `Pass the three tests.` | `Izturiet trīs pārbaudes.` |  |
| T1086 | `Tilt protection came back on` | `Sasvēršanas aizsardzība atkal ieslēdzās` |  |
| T1087 | `Normal after a restart, a reload or a new connection.` | `Normāli pēc restarta, pārlādes vai jauna savienojuma.` |  |
| T1088 | `See <a>Recovery</a>.` | `Skatiet <a>Atkopšana</a>.` |  |
| T1089 | `Laser does not fire with M3` | `Lāzers nedarbojas ar M3` |  |
| T1090 | `In laser mode, M3 alone does not fire. It needs an active G1 move. G0 never fires.` | `Lāzera režīmā M3 viens pats lāzeru neieslēdz. Vajadzīga aktīva G1 kustība. G0 lāzeru neieslēdz nekad.` |  |
| T1091 | `Alarm codes` | `Trauksmju (ALARM) kodi` |  |
| T1092 | `Standard GRBL 1.1 meanings, not tested on this machine.` | `Standarta GRBL 1.1 nozīmes, šajā iekārtā nav pārbaudītas.` |  |
| T1093 | `Limit switch hit` | `Nospiests gala slēdzis` |  |
| T1094 | `Move target outside travel` | `Kustības mērķis ir ārpus gājiena` |  |
| T1095 | `Reset while moving, position may be lost` | `Atiestate kustības laikā, pozīcija var būt zudusi` |  |
| T1096 | `Probe failed` | `Tauste neizdevās` |  |
| T1097 | `Homing reset` | `Sākuma meklēšana atiestatīta` |  |
| T1098 | `Door opened while homing` | `Sākuma meklēšanas laikā atvērtas durvis` |  |
| T1099 | `Homing could not leave the switch` | `Sākuma meklēšana neatbrīvoja slēdzi` |  |
| T1100 | `Homing could not find the switch` | `Sākuma meklēšana neatrada slēdzi` |  |
| T1101 | `After an alarm, press Home again.` | `Pēc trauksmes vēlreiz nospiediet Sākums.` |  |
| T1238 | `Manual laser button is gone` | `Manuālā lāzera poga ir pazudusi` |  |
| T1239 | `Normal after STOP, a restart, a reload or 10 minutes without use. Enable it again in Settings, Laser safety.` | `Normāli pēc STOP, restarta, pārlādes vai 10 minūtēm bez lietošanas. Ieslēdziet to atkal sadaļā Iestatījumi, Lāzera drošība.` |  |

### Help, section Languages

| ID | English | Translation | Context |
|---|---|---|---|
| T1102 | `Choose the language in Settings, at the top. It counts for the main page, Create and Help in this browser. The page reloads, so do it while the machine is idle.` | `Valodu izvēlieties sadaļā Iestatījumi, pašā augšā. Tā šajā pārlūkā attiecas uz galveno lapu, Izveidi un Palīdzību. Lapa tiek pārlādēta, tāpēc dariet to, kad iekārta ir brīva.` |  |
| T1103 | `English is built in. Every other language is one file in the controller storage, for example <code>lang-lv.json.gz</code>.` | `Angļu valoda ir iebūvēta. Katra cita valoda ir viens fails kontrollera atmiņā, piemēram, <code>lang-lv.json.gz</code>.` |  |
| T1104 | `<b>Add a language file</b> checks the file, stores it and switches to it.` | `<b>Pievienot valodas failu</b> pārbauda failu, saglabā to un pārslēdz valodu.` |  |
| T1105 | `A text without a translation stays in English. The button STOP is always in English.` | `Teksts bez tulkojuma paliek angļu valodā. Poga STOP vienmēr ir angļu valodā.` |  |
| T1106 | `<b>EN</b> next to a warning shows the English original.` | `<b>EN</b> blakus brīdinājumam parāda angļu oriģinālu.` |  |
| T1107 | `Make a translation` | `Kā izveidot tulkojumu` |  |
| T1108 | `Copy an existing language file, change <code>code</code>, <code>name</code> and <code>translator</code>, and translate the text on the right side of each line. Keep the left side, <code>{0}</code> and the tags as they are. No page code has to be changed.` | `Nokopējiet esošu valodas failu, nomainiet <code>code</code>, <code>name</code> un <code>translator</code> un iztulkojiet tekstu katras rindas labajā pusē. Kreiso pusi, <code>{0}</code> un tagus nemainiet. Lapas kods nav jāmaina.` | Example: `Copy an existing language file, change <code>code</code>, <code>name</code> and <code>translator</code>, and translate the text on the right side of each line. Keep the left side, <code>{0}</code> and the tags as they are. No page code has to be changed.`. |

### Help, section G-code commands

| ID | English | Translation | Context |
|---|---|---|---|
| T1109 | `M3 and M4 control the laser. Use them in files, not typed by hand.` | `M3 un M4 vada lāzeru. Lietojiet tos failos, nerakstiet ar roku.` |  |
| T1110 | `Code` | `Kods` |  |
| T1111 | `Meaning` | `Nozīme` |  |
| T1112 | `Fast move, laser does not fire` | `Ātra kustība, lāzers nedarbojas` |  |
| T1113 | `Move at feed F (mm/min), laser fires here` | `Kustība ar ātrumu F (mm/min), lāzers darbojas` |  |
| T1114 | `Arcs, clockwise and counter-clockwise` | `Loki, pulksteņrādītāja virzienā un pretēji` |  |
| T1115 | `Wait 4 seconds` | `Gaidīt 4 sekundes` |  |
| T1116 | `Inches, millimetres` | `Collas, milimetri` |  |
| T1117 | `Absolute, relative positions` | `Absolūtas, relatīvas pozīcijas` |  |
| T1118 | `Count the current place as zero` | `Skaitīt pašreizējo vietu kā nulli` |  |
| T1119 | `Remove that zero` | `Noņemt šo nulli` |  |
| T1120 | `Feed in units per minute` | `Ātrums vienībās minūtē` |  |
| T1121 | `Save the current place as work zero` | `Saglabāt pašreizējo vietu kā darba nulli` |  |
| T1122 | `Laser on, constant power (10%)` | `Lāzers ieslēgts, nemainīga jauda (10%)` |  |
| T1123 | `Laser on, power follows speed` | `Lāzers ieslēgts, jauda seko ātrumam` |  |
| T1124 | `G2, G3, G20 and G10 are standard GRBL. The rest are used by this page or listed by Hanboost.` | `G2, G3, G20 un G10 ir standarta GRBL. Pārējos lieto šī lapa vai norāda Hanboost.` |  |
| T1125 | `Light test file (example)` | `Gaismas pārbaudes fails (piemērs)` |  |
| T1126 | `This is the Hanboost app's light test: 1% for 4 seconds. Always end a file with M5.` | `Šī ir Hanboost lietotnes gaismas pārbaude: 1% uz 4 sekundēm. Failu vienmēr beidziet ar M5.` |  |
| T1127 | `During <code>G4</code> the tilt sensor does nothing. The page's own light and manual files therefore use very small moves (<code>G1 X0.05 F40</code>, <code>G1 X0</code>, repeated) instead of <code>G4</code>. They also have <code>G92 X0 Y0</code> after G94. The firmware sends the head to zero when a file ends, so this keeps it in place. <code>G92.1</code> follows after the run.` | `<code>G4</code> laikā sasvēršanas sensors neko nedara. Tāpēc lapas gaismas un manuālie faili <code>G4</code> vietā izmanto ļoti mazas kustības (<code>G1 X0.05 F40</code>, <code>G1 X0</code>, atkārtoti). Tajos pēc G94 ir arī <code>G92 X0 Y0</code>. Faila beigās programmaparatūra sūta galvu uz nulli, tāpēc šādi tā paliek vietā. Pēc izpildes seko <code>G92.1</code>.` |  |

### Help, section Controller commands

| ID | English | Translation | Context |
|---|---|---|---|
| T1128 | `Information and movement` | `Informācija un kustība` |  |
| T1129 | `Status and position` | `Stāvoklis un pozīcija` |  |
| T1130 | `All settings` | `Visi iestatījumi` |  |
| T1131 | `Firmware info` | `Programmaparatūras informācija` |  |
| T1132 | `Move by a distance` | `Pārvietot par attālumu` |  |
| T1133 | `Move to a position` | `Pārvietot uz pozīciju` |  |
| T1134 | `Tilt protection on / off. The engraver stores it, but the page switches it on again` | `Sasvēršanas aizsardzība ieslēgta / izslēgta. Gravētājs to saglabā, bet lapa to atkal ieslēdz` |  |
| T1135 | `Unlock an alarm` | `Atbloķēt trauksmi` |  |
| T1136 | `Offsets, modes, startup lines` | `Nobīdes, režīmi, sākuma rindas` |  |
| T1137 | `Realtime characters` | `Reāllaika rakstzīmes` |  |
| T1138 | `Resume` | `Turpināt` |  |
| T1139 | `Reset, stops everything` | `Atiestate, aptur visu` |  |
| T1140 | `Speed: reset, +10, -10, +1, -1` | `Ātrums: atiestate, +10, -10, +1, -1` |  |
| T1141 | `Power: reset, +10, -10, +1, -1` | `Jauda: atiestate, +10, -10, +1, -1` |  |
| T1142 | `ESP commands` | `ESP komandas` |  |
| T1143 | `Only [ESP800] and [ESP220] are used by this page. The others come from the stock page; their meaning is not tested.` | `Šī lapa lieto tikai [ESP800] un [ESP220]. Pārējās ir no rūpnīcas lapas; to nozīme nav pārbaudīta.` |  |
| T1144 | `Firmware and connection info` | `Programmaparatūras un savienojuma informācija` |  |
| T1145 | `<b>Runs</b> a file from the SD card. The laser may fire.` | `<b>Izpilda</b> failu no SD kartes. Lāzers var ieslēgties.` |  |
| T1146 | `SD card status` | `SD kartes stāvoklis` |  |
| T1147 | `List settings` | `Iestatījumu saraksts` |  |
| T1148 | `Change a setting` | `Mainīt iestatījumu` |  |
| T1149 | `Wi-Fi network list` | `Wi-Fi tīklu saraksts` |  |
| T1150 | `System status` | `Sistēmas stāvoklis` |  |
| T1151 | `Seen in the stock page, purpose not confirmed` | `Redzēta rūpnīcas lapā, mērķis nav apstiprināts` |  |
| T1152 | `Restart the controller` | `Restartēt kontrolleri` |  |
| T1153 | `Main $ settings` | `Galvenie $ iestatījumi` |  |
| T1154 | `Setting` | `Iestatījums` |  |
| T1155 | `This machine` | `Šī iekārta` |  |
| T1156 | `$10 status report mask` | `$10 stāvokļa ziņojuma maska` |  |
| T1157 | `$20 soft limits` | `$20 programmas robežas` |  |
| T1158 | `0 (off)` | `0 (izslēgts)` |  |
| T1159 | `$21 hard limits` | `$21 aparatūras robežas` |  |
| T1160 | `1 (on)` | `1 (ieslēgts)` |  |
| T1161 | `$22 homing` | `$22 sākuma meklēšana` |  |
| T1162 | `$23 homing direction` | `$23 sākuma meklēšanas virziens` |  |
| T1163 | `$30 / $31 power max / min` | `$30 / $31 jauda maks. / min.` |  |
| T1164 | `$32 laser mode` | `$32 lāzera režīms` |  |
| T1165 | `$42 tilt protection` | `$42 sasvēršanas aizsardzība` |  |
| T1166 | `1 on, 0 off` | `1 ieslēgta, 0 izslēgta` |  |
| T1167 | `$110 / $111 max speed` | `$110 / $111 lielākais ātrums` |  |
| T1168 | `$130 / $131 / $132 travel` | `$130 / $131 / $132 gājiens` |  |
| T1169 | `Write down the output of <code>$$</code> before you change any setting.` | `Pirms mainīt kādu iestatījumu, pierakstiet <code>$$</code> izvadi.` |  |

### Help, section HTTP links: GET and POST

| ID | English | Translation | Context |
|---|---|---|---|
| T1170 | `Base address: <code>http://192.168.4.1</code>. Uploads use <b>POST</b>. No PUT request is known for this firmware. Deleting is a GET link, so opening it deletes at once.` | `Pamatadrese: <code>http://192.168.4.1</code>. Augšupielādei izmanto <b>POST</b>. Šai programmaparatūrai nav zināms neviens PUT pieprasījums. Dzēšana ir GET saite, tāpēc tās atvēršana dzēš uzreiz.` |  |
| T1171 | `Encode special characters: <code>$</code> = %24, space = %20, <code>#</code> = %23, <code>?</code> = %3F, <code>!</code> = %21, reset = %18. Replies arrive on the websocket (address from [ESP800], subprotocol <code>arduino</code>).` | `Kodējiet īpašās rakstzīmes: <code>$</code> = %24, atstarpe = %20, <code>#</code> = %23, <code>?</code> = %3F, <code>!</code> = %21, atiestate = %18. Atbildes pienāk websocket savienojumā (adrese no [ESP800], apakšprotokols <code>arduino</code>).` |  |
| T1172 | `The stock page uses <code>/command?commandText=</code> and <code>/command_silent?commandText=</code>.` | `Rūpnīcas lapa izmanto <code>/command?commandText=</code> un <code>/command_silent?commandText=</code>.` |  |
| T1173 | `SD card: /upload` | `SD karte: /upload` |  |
| T1174 | `Controller storage: /files` | `Kontrollera atmiņa: /files` |  |
| T1175 | `<code>/upload</code> is the SD card. <code>/files</code> is the controller storage with the web pages. Do not mix them up. Createdir and deletedir are not used by this page.` | `<code>/upload</code> ir SD karte. <code>/files</code> ir kontrollera atmiņa ar tīmekļa lapām. Nesajauciet tās. Createdir un deletedir šī lapa nelieto.` |  |
| T1176 | `Pages` | `Lapas` |  |
| T1177 | `The stock page also uses <code>/login</code>. This setup has no login.` | `Rūpnīcas lapa izmanto arī <code>/login</code>. Šeit pieteikšanās nav.` |  |

### Help, section curl commands

| ID | English | Translation | Context |
|---|---|---|---|
| T1178 | `For a PC on the engraver Wi-Fi. In Windows PowerShell type <code>curl.exe</code> instead of <code>curl</code>.` | `Datoram gravētāja Wi-Fi tīklā. Windows PowerShell rakstiet <code>curl.exe</code>, nevis <code>curl</code>.` |  |
| T1179 | `Delete a file from controller storage` | `Dzēst failu no kontrollera atmiņas` |  |
| T1180 | `List controller storage` | `Kontrollera atmiņas saraksts` |  |
| T1181 | `Upload to controller storage` | `Augšupielādēt kontrollera atmiņā` |  |
| T1182 | `Replace SIZE with the file size in bytes. Keep this field order.` | `SIZE vietā rakstiet faila lielumu baitos. Saglabājiet šo lauku secību.` |  |
| T1183 | `SD card: list, delete, upload, download` | `SD karte: saraksts, dzēšana, augšupielāde, lejupielāde` |  |
| T1184 | `Send a command` | `Nosūtīt komandu` |  |
| T1185 | `Laser off:` | `Izslēgt lāzeru:` |  |
| T1186 | `Emergency stop (then send laser off):` | `Avārijas apturēšana (pēc tam nosūtiet lāzera izslēgšanu):` |  |
| T1187 | `The delete command is the recorded recovery method. The upload commands follow the page's request format and are not tested with curl.` | `Dzēšanas komanda ir pierakstītais atkopšanas veids. Augšupielādes komandas atbilst lapas pieprasījumu formātam un ar curl nav pārbaudītas.` |  |

### Help, section Files the pages use

| ID | English | Translation | Context |
|---|---|---|---|
| T1188 | `Controller storage` | `Kontrollera atmiņa` |  |
| T1189 | `Main page` | `Galvenā lapa` |  |
| T1190 | `Create page` | `Izveides lapa` |  |
| T1191 | `This page` | `Šī lapa` |  |
| T1192 | `One language, for example lv` | `Viena valoda, piemēram, lv` |  |
| T1193 | `SD card` | `SD karte` |  |
| T1194 | `Saved settings` | `Saglabātie iestatījumi` |  |
| T1195 | `Presets` | `Profili` |  |
| T1196 | `Protected file list, hidden` | `Aizsargāto failu saraksts, paslēpts` |  |
| T1197 | `Main page backup` | `Galvenās lapas rezerves kopija` |  |
| T1198 | `One line per job` | `Viena rinda katram darbam` |  |
| T1199 | `Temporary laser file, deleted after use` | `Pagaidu lāzera fails, pēc lietošanas dzēsts` |  |
| T1200 | `Create project files` | `Izveides projektu faili` |  |

### Help, section Recovery

| ID | English | Translation | Context |
|---|---|---|---|
| T1201 | `Main page broken` | `Galvenā lapa ir bojāta` |  |
| T1202 | `If Settings still opens, press <b>Roll back</b>.` | `Ja Iestatījumi vēl atveras, nospiediet <b>Atjaunot iepriekšējo</b>.` |  |
| T1203 | `If not, join the engraver Wi-Fi on a PC and delete the page with the <a>curl delete command</a>.` | `Ja ne, ar datoru pievienojieties gravētāja Wi-Fi un izdzēsiet lapu ar <a>curl dzēšanas komandu</a>.` |  |
| T1204 | `Reload <code>http://192.168.4.1</code>. The controller should offer an upload screen.` | `Pārlādējiet <code>http://192.168.4.1</code>. Kontrollerim jāparāda augšupielādes ekrāns.` |  |
| T1205 | `Upload a working <code>index.html.gz</code>.` | `Augšupielādējiet strādājošu <code>index.html.gz</code>.` |  |
| T1206 | `Keep a copy of a working <code>index.html.gz</code> on your PC. The SD card backup cannot be restored from a page that does not open.` | `Glabājiet strādājoša <code>index.html.gz</code> kopiju datorā. SD kartes rezerves kopiju nevar atjaunot no lapas, kas neatveras.` |  |
| T1207 | `Other ways in` | `Citi piekļuves veidi` |  |
| T1208 | `The engraver also works over USB with LightBurn. Hanboost developer files: <code>github.com/Hanboost/T1-Developer-Resources</code>` | `Gravētājs darbojas arī caur USB ar LightBurn. Hanboost izstrādātāju faili: <code>github.com/Hanboost/T1-Developer-Resources</code>` |  |
| T1209 | `Avoid reflashing the controller firmware unless you must.` | `Bez vajadzības nepārrakstiet kontrollera programmaparatūru.` |  |

### Help, section Terms of use

| ID | English | Translation | Context |
|---|---|---|---|
| T1210 | `When you are asked` | `Kad jums jautā` |  |
| T1211 | `Once in each browser, before the first use, and again if this text changes. Settings shows the date.` | `Vienreiz katrā pārlūkā pirms pirmās lietošanas un atkal, ja šis teksts mainās. Datums redzams sadaļā Iestatījumi.` |  |
| T1212 | `Every confirmation of a dangerous action repeats that you are responsible for it.` | `Katrs bīstamas darbības apstiprinājums atkārto, ka par to esat atbildīgs jūs.` |  |
| T1240 | `The person who uses the machine now must accept them, on their own device. Do not accept them for somebody else.` | `Tie jāpieņem tam, kas iekārtu lieto tagad, savā ierīcē. Nepieņemiet tos kāda cita vietā.` |  |
