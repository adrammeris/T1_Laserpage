# T1 laser pages: texts to translate

1213 texts of the main page, Create and Help, with the present translation and the meaning of each text in its place. 123 of them are safety texts.

This file can be given as it is to a person or to a language model. Change only the **Translation** column and the five lines below.

```
code: lv
name: Latviešu
version: 1
translator: Claude, not yet reviewed
for: main 0.8.0, Create 0.3.0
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
| T0016 | `time-limit level` | `laika ierobežojuma jauda` |  |
| T0017 | `time limit` | `laika ierobežojums` |  |
| T0018 | `align speed` | `ierāmēšanas ātrums` |  |
| T0019 | `align passes` | `ierāmēšanas reizes` |  |
| T0024 | `Connecting` | `Savienojas` | Also in: Create. |
| T0097 | `By continuing, I take full responsibility for this action and for any injury or damage it causes.` | `Turpinot es uzņemos pilnu atbildību par šo darbību un par jebkuru tās radītu traumu vai kaitējumu.` |  |
| T0098 | `Full terms` | `Pilni noteikumi` | Box heading or content. |
| T0099 | `Type "{0}" to continue` | `Lai turpinātu, ierakstiet "{0}"` | Example: `Type "confirm" to continue`. |
| T0100 | `Cancel` | `Atcelt` | Button. |
| T0127 | `It is locked after every start.` | `Tas ir bloķēts pēc katras ieslēgšanas.` |  |
| T0136 | `Full set power for the whole block, even if the head does not move. It can start a fire.` | `Visu bloka laiku lāzers strādā ar pilnu iestatīto jaudu, arī tad, ja galva nekustas. Tas var izraisīt ugunsgrēku.` |  |
| T0137 | `Wear goggles made for this laser. Everyone in the room needs them.` | `Lietojiet šim lāzeram paredzētas aizsargbrilles. Tās vajadzīgas visiem, kas ir telpā.` |  |
| T0138 | `Nothing that burns or reflects near the beam. No hands in the beam.` | `Stara tuvumā nedrīkst būt nekā degoša vai atstarojoša. Nelieciet rokas starā.` |  |
| T0139 | `Stay next to the machine with a hand near the power switch. STOP works only on the engraver Wi-Fi.` | `Palieciet blakus iekārtai un turiet roku pie strāvas slēdža. STOP darbojas tikai gravētāja Wi-Fi tīklā.` |  |
| T0169 | `Connected` | `Savienots` |  |
| T0170 | `The connection was lost or the engraver restarted.` | `Savienojums zuda vai gravētājs tika restartēts.` |  |
| T0171 | `Disconnected` | `Nav savienojuma` |  |
| T0172 | `code {0}` | `kods {0}` |  |
| T0173 | `the machine said {0}` | `iekārta atbildēja {0}` |  |
| T0174 | `The engraver restarted.` | `Gravētājs tika restartēts.` |  |
| T0175 | `Tilt protection was switched off.` | `Sasvēršanas aizsardzība tika izslēgta.` |  |
| T0176 | `The machine was tilted.` | `Iekārta tika sasvērta.` |  |
| T0177 | `Stopped: the machine was tilted. Set it down, wait until the page is connected and press Home.` | `Apturēts: iekārta tika sasvērta. Nolieciet to, pagaidiet, līdz lapa ir savienota, un nospiediet Sākums.` | Notice. |
| T0178 | `the machine is moving` | `iekārta kustas` | Reason, used inside a message. |
| T0191 | `Restore default: {0}` | `Atjaunot noklusējumu: {0}` | Read aloud only. Example: `Restore default: Time`. |
| T0192 | `Restore default` | `Atjaunot noklusējumu` |  |
| T0193 | `Less: {0}` | `Mazāk: {0}` | Read aloud only. Example: `Less: Time`. Also in: Create (button). |
| T0194 | `More: {0}` | `Vairāk: {0}` | Read aloud only. Example: `More: Time`. Also in: Create (button). |
| T0253 | `Box` | `Taisnstūris` | Framing type: rectangle around the job. Also in: Help, section Engrave: run a job. |
| T0254 | `Shape` | `Forma` | Two uses: framing type (outer shape of the job) and an object in Create. Also in: Help, section Engrave: run a job. |
| T0255 | `Center` | `Centrs` | Two uses: framing type (center lines) and text alignment. Also in: Create (button); Help, section Engrave: run a job. |
| T0256 | `Corners` | `Stūri` | Framing type: only the four corners. Also in: Create (slider label); Help, section Engrave: run a job. |
| T0257 | `Sweep` | `Līnija` | Framing type: the light goes back and forth along one line. Also in: Help, section Engrave: run a job. |
| T0317 | `The link does not name a ready job.` | `Saitē nav norādīts gatavs darbs.` |  |
| T0347 | `Could not save the protected-files list to the SD card.` | `Aizsargāto failu sarakstu nevarēja saglabāt SD kartē.` |  |
| T0348 | `The protected-files list was missing. It was recreated with the default protected files.` | `Aizsargāto failu saraksta nebija. Tas izveidots no jauna ar noklusējuma aizsargātajiem failiem.` |  |
| T0349 | `The protected-files list was damaged. It was recreated with the default protected files.` | `Aizsargāto failu saraksts bija bojāts. Tas izveidots no jauna ar noklusējuma aizsargātajiem failiem.` |  |
| T0350 | `The protected-files list could not be read. Deleting is blocked until it can be read.` | `Aizsargāto failu sarakstu nevarēja nolasīt. Dzēšana ir bloķēta, līdz to var nolasīt.` |  |
| T0351 | `The SD card is not available.` | `SD karte nav pieejama.` |  |
| T0467 | `no answer` | `nav atbildes` | Reason, used inside a message. |
| T0513 | `Presets could not be read from the SD card. Showing the copy in this browser.` | `Profilus nevarēja nolasīt no SD kartes. Tiek rādīta kopija no šī pārlūka.` |  |
| T0514 | `Saved in this browser only, the SD card could not be written.` | `Saglabāts tikai šajā pārlūkā, SD kartē nevarēja ierakstīt.` |  |
| T0544 | `Light test` | `Gaismas pārbaude` |  |
| T0545 | `Manual mode` | `Manuālais režīms` | Also in: Help, section All restrictions. |
| T0546 | `Light test, 1%` | `Gaismas pārbaude, 1%` |  |
| T0547 | `Move test, no laser` | `Kustības pārbaude, bez lāzera` |  |
| T0548 | `Position check, no laser` | `Pozīcijas pārbaude, bez lāzera` |  |
| T0549 | `Test file` | `Pārbaudes fails` |  |
| T0567 | `Create` | `Izveide` | Name of the page for drawing a design, tab in the bottom bar. Must be short. Also in: Help, section Screen layout and top block. |
| T0568 | `Help` | `Palīdzība` | Name of a tab in the bottom bar. Must be short. Also in: Help, section Screen layout and top block. |
| T0570 | `The page was opened again.` | `Lapa tika atvērta no jauna.` |  |
| T0571 | `TILT OFF` | `SASV. IZSL.` | Small label in the top block: tilt protection is switched off. At most about 10 letters. Also in: Create; Help, section Screen layout and top block. |
| T0572 | `Home` | `Sākums` | Button. Moves the head to the switches in the front-left corner to find the zero position (CNC "homing"). Not a house or a start page. Also in: Create; Help, section Screen layout and top block. |
| T0573 | `OK` | `Labi` |  |
| T0583 | `<b>English text (binding)</b>` | `<b>Angļu teksts (saistošais)</b>` |  |
| T0607 | `shape` | `forma` | Framing type inside a sentence, small letter. Also in: Create. |
| T0609 | `corners` | `stūri` | Framing type inside a sentence, small letter. |
| T0610 | `sweep` | `līnija` | Framing type inside a sentence, small letter. |
| T0642 | `queue full` | `rinda ir pilna` | Error reason: the engraver has too many waiting commands. |
| T0643 | `machine` | `iekārta` | Used inside a message as the name of the thing that answered. |

### Main page, Control: move

| ID | English | Translation | Context |
|---|---|---|---|
| T0020 | `Move would exceed the left edge by {0} mm.` | `Kustība pārsniegtu kreiso malu par {0} mm.` |  |
| T0021 | `Move would exceed the front edge by {0} mm.` | `Kustība pārsniegtu priekšējo malu par {0} mm.` |  |
| T0022 | `Move would exceed the right edge by {0} mm.` | `Kustība pārsniegtu labo malu par {0} mm.` |  |
| T0023 | `Move would exceed the back edge by {0} mm.` | `Kustība pārsniegtu aizmugurējo malu par {0} mm.` |  |
| T0195 | `Position not known. Status requests must be on (Settings, Connection).` | `Pozīcija nav zināma. Jābūt ieslēgtai stāvokļa nolasīšanai (Iestatījumi, Savienojums).` | Message. |
| T0196 | `Enter both X and Y.` | `Ievadiet gan X, gan Y.` | Message. |
| T0197 | `Control` | `Vadība` | Name of the first tab in the bottom bar: moving the head and the light. Must be short. |
| T0198 | `Move` | `Kustība` | Box heading or content. Heading: moving the head by hand controls. Also in: Help, section Control: move and light. |
| T0199 | `From home` | `No sākuma` | Small note. Choice: coordinates counted from the machine's zero position. |
| T0200 | `From your zero` | `No jūsu nulles` | Small note. Choice: coordinates counted from the point the user set. |
| T0201 | `Back, Y plus` | `Atpakaļ, Y plus` | Read aloud only. Arrow button: the head moves away from the user. Not "go back". |
| T0202 | `Left, X minus` | `Pa kreisi, X mīnus` | Read aloud only. |
| T0203 | `Right, X plus` | `Pa labi, X plus` | Read aloud only. |
| T0204 | `Front, Y minus` | `Uz priekšu, Y mīnus` | Read aloud only. Arrow button: the head moves toward the user. |
| T0205 | `Step X (mm)` | `Solis X (mm)` | Number field label. |
| T0206 | `Step Y (mm)` | `Solis Y (mm)` | Number field label. |
| T0207 | `Move speed` | `Kustības ātrums` | Slider label. Also in: Help, section All restrictions. |
| T0208 | `Go to position` | `Iet uz pozīciju` | Box heading or content. |
| T0209 | `Go` | `Iet` | Button. Button: move the head to the entered position. |
| T0210 | `Set your zero here` | `Iestatīt savu nulli šeit` | Button. Button: the present head position becomes the user's own zero point. |
| T0211 | `Laser` | `Lāzers` | Box heading or content. Heading of the box with the positioning light and manual laser. Also in: Create (text); Help, section All restrictions. |
| T0212 | `Positioning light` | `Pozicionēšanas gaisma` | Box heading or content. The laser at very low power, a visible dot to place the material. Also in: Help, section Control: move and light. |
| T0213 | `Power` | `Jauda` | Slider label. Laser power in percent. Also in: Create (slider label). |
| T0214 | `Time` | `Laiks` | Slider label. How long the positioning light stays on, in seconds. |
| T0215 | `Light on` | `Ieslēgt gaismu` | Button. Button that turns on the weak positioning light. |
| T0216 | `Laser off` | `Izslēgt lāzeru` | Button. Button that turns the laser off. Also in: Help, section G-code commands. |
| T0217 | `5% at most. For more power, use manual mode.` | `Ne vairāk par 5%. Lielākai jaudai izmantojiet manuālo režīmu.` | Small note. |
| T0218 | `Manual high-power mode` | `Manuālais lieljaudas režīms` | Box heading or content. |
| T0219 | `Open manual laser` | `Atvērt manuālo lāzeru` | Button. |
| T0220 | `Last job` | `Pēdējais darbs` | Box heading or content. Also in: Help, section Control: move and light. |
| T0221 | `Last job: {0}` | `Pēdējais darbs: {0}` | Box heading or content. Example: `Last job: coaster.nc`. |
| T0222 | `No job read yet. It shows after you open Engrave or Files.` | `Vēl nav nolasīts neviens darbs. Tas parādās pēc sadaļas Gravēt vai Faili atvēršanas.` | Box heading or content. |
| T0223 | `Open in Engrave` | `Atvērt sadaļā Gravēt` | Button. |

### Main page, Running a file

| ID | English | Translation | Context |
|---|---|---|---|
| T0025 | `A file is already running.` | `Jau darbojas cits fails.` |  |
| T0026 | `Checking the head position. Try again in a few seconds.` | `Pārbauda galvas pozīciju. Mēģiniet vēlreiz pēc dažām sekundēm.` |  |
| T0027 | `Setting the tilt protection. Try again in a few seconds.` | `Iestata sasvēršanas aizsardzību. Mēģiniet vēlreiz pēc dažām sekundēm.` | **SAFETY.** |
| T0028 | `Not connected to the machine.` | `Nav savienojuma ar iekārtu.` |  |
| T0029 | `The machine is in alarm. Home it first.` | `Iekārta ir trauksmes (ALARM) stāvoklī. Vispirms nospiediet Sākums.` | **SAFETY.** |
| T0030 | `Status is not known yet. Check that status requests are on in Settings, Connection.` | `Stāvoklis vēl nav zināms. Pārbaudiet, vai sadaļā Iestatījumi, Savienojums ir ieslēgta stāvokļa nolasīšana.` |  |
| T0031 | `The machine is busy ({0}).` | `Iekārta ir aizņemta ({0}).` |  |
| T0032 | `manual laser is locked` | `manuālais lāzers ir bloķēts` | **SAFETY.** |
| T0033 | `stopped` | `apturēts` | **SAFETY.** Reason inside a message: "Light stopped: stopped." Also in: Create: locked or connecting. |
| T0034 | `could not write the file to the SD card` | `failu nevarēja ierakstīt SD kartē` |  |
| T0035 | `Preview is not loaded while a job is running.` | `Darba laikā priekšskatījumu neielādē.` |  |
| T0036 | `the machine was tilted` | `iekārta tika sasvērta` | **SAFETY.** |
| T0037 | `connection lost, the machine keeps running the file by itself` | `savienojums zudis, iekārta turpina izpildīt failu pati` |  |
| T0038 | `the machine did not start the file` | `iekārta nesāka izpildīt failu` |  |
| T0039 | `STOP was used.` | `Tika izmantots STOP.` | **SAFETY.** |
| T0041 | `The head moved {0} mm away from its place.` | `Galva pārvietojās {0} mm prom no savas vietas.` |  |
| T0042 | `The position could not be read.` | `Pozīciju nevarēja nolasīt.` |  |

### Main page, Laser tests

| ID | English | Translation | Context |
|---|---|---|---|
| T0040 | `The laser is locked. Run the three tests in Settings first: move, STOP, light.` | `Lāzers ir bloķēts. Vispirms sadaļā Iestatījumi veiciet trīs pārbaudes: kustība, STOP, gaisma.` | **SAFETY.** |
| T0046 | `The laser is unlocked.` | `Lāzers ir atbloķēts.` | **SAFETY.** Message. |
| T0047 | `The laser is locked. Move test {0}, STOP test {1}, light test not done.` | `Lāzers ir bloķēts. Kustības pārbaude: {0}, STOP pārbaude: {1}, gaismas pārbaude: nav veikta.` | **SAFETY.** Example: `The laser is locked. Move test passed, STOP test passed, light test not done.`. |
| T0048 | `passed` | `izturēta` | Result of a safety test. |
| T0049 | `not done` | `nav veikta` | Result of a safety test: not yet carried out. |
| T0050 | `Run the move test first.` | `Vispirms veiciet kustības pārbaudi.` | Message. |
| T0051 | `Press Home first, then run the STOP test.` | `Vispirms nospiediet Sākums, tad veiciet STOP pārbaudi.` | **SAFETY.** Message. |
| T0052 | `STOP test, no laser` | `STOP pārbaude, bez lāzera` | **SAFETY.** Question or warning window. |
| T0053 | `The head moves slowly to the right for about {0} seconds. Press the red STOP at the top while it moves.` | `Galva aptuveni {0} sekundes lēni kustas pa labi. Kamēr tā kustas, augšā nospiediet sarkano STOP.` | **SAFETY.** Question or warning window. Example: `The head moves slowly to the right for about 30 seconds. Press the red STOP at the top while it moves.`. |
| T0054 | `The connection then drops for about 20 seconds, which is normal.` | `Pēc tam savienojums pazūd uz aptuveni 20 sekundēm. Tas ir normāli.` | Small note. |
| T0055 | `Start test` | `Sākt pārbaudi` | Question or warning window. |
| T0056 | `Press STOP now, while the head is moving.` | `Nospiediet STOP tagad, kamēr galva kustas.` | **SAFETY.** Message. |
| T0057 | `The move ended without STOP. Press Home and run the test again.` | `Kustība beidzās bez STOP. Nospiediet Sākums un veiciet pārbaudi vēlreiz.` | **SAFETY.** Message. |
| T0058 | `STOP test failed: {0}` | `STOP pārbaude neizdevās: {0}` | **SAFETY.** Message. |
| T0059 | `STOP test` | `STOP pārbaude` | **SAFETY.** Question or warning window. |
| T0060 | `Did the head stop within about a second?` | `Vai galva apstājās aptuveni sekundes laikā?` | **SAFETY.** Question or warning window. |
| T0061 | `Yes, it stopped` | `Jā, apstājās` | **SAFETY.** Question or warning window. |
| T0062 | `No` | `Nē` | Question or warning window. |
| T0063 | `STOP test passed. Wait until the page is connected again, press Home, then run the light test.` | `STOP pārbaude izturēta. Pagaidiet, līdz lapa atkal ir savienota, nospiediet Sākums un veiciet gaismas pārbaudi.` | **SAFETY.** Message. |
| T0064 | `STOP did not work. The laser stays locked. Do not run the light test.` | `STOP nedarbojās. Lāzers paliek bloķēts. Neveiciet gaismas pārbaudi.` | **SAFETY.** Message. |
| T0082 | `The machine is not homed, so positions may be wrong. Run the move test anyway?` | `Iekārtas sākums nav noteikts, tāpēc pozīcijas var būt nepareizas. Vai tomēr veikt kustības pārbaudi?` | Pop-up question. |
| T0083 | `Running the move test...` | `Notiek kustības pārbaude...` | Message. |
| T0084 | `Move test finished. If the head moved 25 mm diagonally and back and the connection stayed up, the test passed. Run the STOP test next.` | `Kustības pārbaude pabeigta. Ja galva pa diagonāli pārvietojās par 25 mm un atgriezās un savienojums nepazuda, pārbaude ir izturēta. Tālāk veiciet STOP pārbaudi.` | **SAFETY.** Message. |
| T0085 | `Move test failed: {0}` | `Kustības pārbaude neizdevās: {0}` | Message. |
| T0086 | `Run the move test and the STOP test first.` | `Vispirms veiciet kustības pārbaudi un STOP pārbaudi.` | **SAFETY.** Message. |
| T0087 | `WARNING: Light test` | `WARNING: Gaismas pārbaude` | **SAFETY.** Question or warning window. |
| T0088 | `The laser turns on at 1% for 4 seconds, then off by itself.` | `Lāzers ieslēdzas ar 1% jaudu uz 4 sekundēm un pēc tam izslēdzas pats.` | **SAFETY.** Question or warning window. |
| T0089 | `Wear laser goggles and point the laser at a safe surface.` | `Uzlieciet lāzera aizsargbrilles un pavērsiet lāzeru pret drošu virsmu.` | **SAFETY.** Question or warning window. |
| T0090 | `Keep your hand near the power switch.` | `Turiet roku pie strāvas slēdža.` | **SAFETY.** Question or warning window. |
| T0091 | `Start light test` | `Sākt gaismas pārbaudi` | Question or warning window. |
| T0092 | `Light test running...` | `Notiek gaismas pārbaude...` | Message. |
| T0093 | `Light test failed: {0}` | `Gaismas pārbaude neizdevās: {0}` | Message. |
| T0094 | `Light test finished` | `Gaismas pārbaude pabeigta` | Question or warning window. |
| T0095 | `Did the laser turn on for about 4 seconds, turn off by itself, and did the connection stay up?` | `Vai lāzers ieslēdzās aptuveni uz 4 sekundēm, izslēdzās pats un savienojums nepazuda?` | **SAFETY.** Question or warning window. |
| T0096 | `The laser stays locked.` | `Lāzers paliek bloķēts.` | **SAFETY.** Message. |
| T0155 | `The laser was locked.` | `Lāzers tika bloķēts.` | **SAFETY.** |

### Main page, Control: positioning light

| ID | English | Translation | Context |
|---|---|---|---|
| T0043 | `Starting the light for {0} s...` | `Ieslēdz gaismu uz {0} s...` | Message. Example: `Starting the light for 4 s...`. |
| T0044 | `Light finished. It turned off by itself.` | `Gaisma beigusies. Tā izslēdzās pati.` |  |
| T0045 | `Light stopped: {0}.` | `Gaisma apturēta: {0}.` | **SAFETY.** Example: `Light stopped: the machine was tilted.`. |

### Main page, Tilt protection

| ID | English | Translation | Context |
|---|---|---|---|
| T0065 | `Protection is on.` | `Aizsardzība ir ieslēgta.` |  |
| T0066 | `Protection is off.` | `Aizsardzība ir izslēgta.` |  |
| T0067 | `Last passed: {0}.` | `Pēdējoreiz izturēta: {0}.` | Example: `Last passed: 2026-12-27 01:42.`. |
| T0068 | `Not tested yet.` | `Vēl nav pārbaudīta.` |  |
| T0069 | `Switch tilt protection on first.` | `Vispirms ieslēdziet sasvēršanas aizsardzību.` | **SAFETY.** Message. |
| T0070 | `Status requests must be on.` | `Jābūt ieslēgtai stāvokļa nolasīšanai.` |  |
| T0071 | `Tilt test` | `Sasvēršanas pārbaude` | **SAFETY.** Question or warning window. Also in: Help, section Tilt protection. |
| T0072 | `The laser stays <b>off</b>. The head trembles very slightly for 30 seconds.` | `Lāzers paliek <b>izslēgts</b>. Galva 30 sekundes ļoti nedaudz trīc.` | **SAFETY.** Question or warning window. |
| T0073 | `During that time, tilt the machine clearly to one side, more than 15 degrees, and hold it. Lifting it straight up does not count.` | `Šajā laikā skaidri sasveriet iekārtu uz vienu pusi, vairāk nekā par 15 grādiem, un turiet to tā. Taisna pacelšana uz augšu neskaitās.` | **SAFETY.** Question or warning window. |
| T0074 | `It must stop. The connection then drops for about 20 seconds, which is normal.` | `Iekārtai jāapstājas. Pēc tam savienojums pazūd uz aptuveni 20 sekundēm. Tas ir normāli.` | **SAFETY.** Small note. |
| T0075 | `Tilt the machine now.` | `Tagad sasveriet iekārtu.` | **SAFETY.** Message. |
| T0076 | `Stopped with STOP. The tilt sensor was not tested.` | `Apturēts ar STOP. Sasvēršanas sensors netika pārbaudīts.` | **SAFETY.** Message. |
| T0077 | `The machine stopped or the connection dropped. Did it happen just when you tilted the machine?` | `Iekārta apstājās vai savienojums pazuda. Vai tas notika tieši tad, kad sasvērāt iekārtu?` | **SAFETY.** Question or warning window. |
| T0078 | `Yes` | `Jā` | Question or warning window. |
| T0079 | `Tilt test passed. Set the machine down, wait until the page is connected and press Home.` | `Sasvēršanas pārbaude izturēta. Nolieciet iekārtu, pagaidiet, līdz lapa ir savienota, un nospiediet Sākums.` | **SAFETY.** Message. |
| T0080 | `The sensor did not react. Do not rely on tilt protection.` | `Sensors nereaģēja. Nepaļaujieties uz sasvēršanas aizsardzību.` | **SAFETY.** Message. |
| T0081 | `Tilt test failed: {0}. Do not rely on tilt protection.` | `Sasvēršanas pārbaude neizdevās: {0}. Nepaļaujieties uz sasvēršanas aizsardzību.` | **SAFETY.** Message. |
| T0118 | `Tilt protection is OFF.` | `Sasvēršanas aizsardzība ir IZSLĒGTA.` | **SAFETY.** |
| T0119 | `The tilt protection setting has not been read, so it is treated as OFF.` | `Sasvēršanas aizsardzības iestatījums nav nolasīts, tāpēc tas tiek uzskatīts par IZSLĒGTU.` | **SAFETY.** |
| T0120 | `Tilt protection was off. The page has switched it on again.` | `Sasvēršanas aizsardzība bija izslēgta. Lapa to atkal ieslēdza.` | **SAFETY.** Notice. |
| T0121 | `Tilt protection is off and could not be switched on. Try again in Settings.` | `Sasvēršanas aizsardzība ir izslēgta, un to nevarēja ieslēgt. Mēģiniet vēlreiz sadaļā Iestatījumi.` | **SAFETY.** Notice. |
| T0122 | `WARNING: Tilt protection is off` | `WARNING: Sasvēršanas aizsardzība ir izslēgta` | **SAFETY.** Question or warning window. |
| T0123 | `The laser keeps firing if the machine is tilted or falls over. The beam can then hit eyes, skin or start a fire.` | `Lāzers turpina darboties, ja iekārtu sasver vai tā apgāžas. Stars tad var trāpīt acīs vai ādā vai izraisīt ugunsgrēku.` | **SAFETY.** Question or warning window. |
| T0124 | `You can switch it on in Settings, Machine.` | `To var ieslēgt sadaļā Iestatījumi, Iekārta.` | Small note. |
| T0125 | `The machine stands firmly and nobody will move it. I stay next to it.` | `Iekārta stāv stabili, un neviens to nekustinās. Es palieku tai blakus.` | Question or warning window. |
| T0126 | `Continue` | `Turpināt` | Question or warning window. Button: go on despite the warning. |
| T0393 | `Tilt protection could not be switched on. Wait until the machine is idle and try again.` | `Sasvēršanas aizsardzību nevarēja ieslēgt. Pagaidiet, līdz iekārta ir brīva, un mēģiniet vēlreiz.` | **SAFETY.** Notice. |
| T0394 | `Tilt protection was not changed. {0}` | `Sasvēršanas aizsardzība netika mainīta. {0}` | **SAFETY.** Notice. |
| T0395 | `WARNING: Switch tilt protection off?` | `WARNING: Vai izslēgt sasvēršanas aizsardzību?` | **SAFETY.** Question or warning window. |
| T0396 | `The laser keeps firing if the machine is tilted or falls over.` | `Lāzers turpina darboties, ja iekārtu sasver vai tā apgāžas.` | **SAFETY.** Question or warning window. |
| T0397 | `The beam can then hit eyes or skin, or start a fire.` | `Stars tad var trāpīt acīs vai ādā vai izraisīt ugunsgrēku.` | **SAFETY.** Question or warning window. |
| T0398 | `Manual mode locks and has to be opened again.` | `Manuālais režīms tiek bloķēts un būs jāatver no jauna.` | Question or warning window. |
| T0399 | `The page switches the protection on again after a restart, a reload or a new connection. A job started from another app before that runs without it.` | `Pēc restarta, pārlādes vai jauna savienojuma lapa aizsardzību atkal ieslēdz. Darbs, ko pirms tam sāk no citas lietotnes, darbojas bez tās.` | Small note. |
| T0400 | `I have read the warning. The machine stands firmly and I stay next to it.` | `Esmu izlasījis brīdinājumu. Iekārta stāv stabili, un es palieku tai blakus.` | **SAFETY.** Question or warning window. |
| T0401 | `Switch off` | `Izslēgt` | Question or warning window. Button that switches tilt protection off. |
| T0402 | `Tilt protection was not switched off.` | `Sasvēršanas aizsardzība netika izslēgta.` | **SAFETY.** Notice. |

### Main page, Terms of use

| ID | English | Translation | Context |
|---|---|---|---|
| T0101 | `Terms of use` | `Lietošanas noteikumi` | **SAFETY.** Question or warning window. Also in: Help, section title. |
| T0102 | `I have read the terms, I agree, and I am responsible for how I use this machine.` | `Esmu izlasījis noteikumus, piekrītu tiem un esmu atbildīgs par to, kā lietoju šo iekārtu.` | **SAFETY.** Question or warning window. |
| T0103 | `Agree and continue` | `Piekrist un turpināt` | Question or warning window. |
| T0574 | `This software is free, open source and provided "as is", without any warranty. It may contain errors.` | `Šī programmatūra ir bezmaksas, ar atvērtu pirmkodu un tiek nodrošināta "tāda, kāda tā ir", bez jebkādas garantijas. Tajā var būt kļūdas.` | **SAFETY.** |
| T0575 | `It is unofficial. It is not made, checked or approved by Hanboost.` | `Tā ir neoficiāla. Hanboost to nav veidojis, pārbaudījis vai apstiprinājis.` | **SAFETY.** |
| T0576 | `It controls a laser that can cause fire, eye injury, burns and other damage. Its safety functions can fail. They do not replace laser goggles, constant supervision and the power switch.` | `Tā vada lāzeru, kas var izraisīt ugunsgrēku, acu traumas, apdegumus un citu kaitējumu. Tās drošības funkcijas var nenostrādāt. Tās neaizstāj lāzera aizsargbrilles, pastāvīgu uzraudzību un strāvas slēdzi.` | **SAFETY.** |
| T0577 | `You decide if and how you use it. You are fully responsible for your actions and for any injury, damage or loss, to yourself, other people and property.` | `Jūs izlemjat, vai un kā to lietot. Jūs esat pilnībā atbildīgs par savām darbībām un par jebkuru traumu, kaitējumu vai zaudējumu sev, citiem cilvēkiem un īpašumam.` | **SAFETY.** |
| T0578 | `As far as the law allows, the developers, contributors and translators are not liable for any injury, damage or loss caused by this software or its use.` | `Ciktāl to atļauj likums, izstrādātāji, līdzautori un tulkotāji neatbild par traumām, kaitējumu vai zaudējumiem, ko rada šī programmatūra vai tās lietošana.` | **SAFETY.** |
| T0579 | `If you do not agree, do not use this software.` | `Ja nepiekrītat, nelietojiet šo programmatūru.` | **SAFETY.** |
| T0580 | `The software is licensed under the GNU General Public License, version 3 or later. Anyone who distributes a changed version must publish its source code under the same license.` | `Programmatūra ir licencēta saskaņā ar GNU vispārējo publisko licenci (GPL), 3. vai jaunāku versiju. Ikvienam, kas izplata mainītu versiju, tās pirmkods jāpublicē ar to pašu licenci.` | **SAFETY.** |
| T0581 | `If a translation differs from the English text, the English text applies.` | `Ja tulkojums atšķiras no angļu teksta, ir spēkā angļu teksts.` | **SAFETY.** |
| T0582 | `English text (binding)` | `Angļu teksts (saistošais)` |  |

### Main page, Settings: language

| ID | English | Translation | Context |
|---|---|---|---|
| T0104 | `{0} warnings are only in English.` | `{0} brīdinājumi ir tikai angļu valodā.` |  |
| T0105 | `All warnings are translated.` | `Visi brīdinājumi ir iztulkoti.` |  |
| T0106 | `Translation: {0}, version {1}.` | `Tulkojums: {0}, versija {1}.` |  |
| T0107 | `No language file is stored yet. Add one below.` | `Vēl nav saglabāts neviens valodas fails. Pievienojiet to zemāk.` |  |
| T0108 | `The file was not added. {0}` | `Fails netika pievienots. {0}` | Message. |
| T0109 | `Add this language?` | `Pievienot šo valodu?` | Question or warning window. |
| T0110 | `Translations made by others can contain mistakes, also in warnings. EN next to a warning shows the English original.` | `Citu cilvēku veidotos tulkojumos var būt kļūdas, arī brīdinājumos. Poga EN blakus brīdinājumam parāda angļu oriģinālu.` | **SAFETY.** Question or warning window. |
| T0111 | `Add` | `Pievienot` | Question or warning window. |
| T0112 | `Saving...` | `Saglabā...` | Message. |
| T0113 | `The file was not added: {0}.` | `Fails netika pievienots: {0}.` | Message. |
| T0114 | `error` | `kļūda` | Message. Reason inside a message. |
| T0115 | `The language was not changed. {0}` | `Valoda netika nomainīta. {0}` | Message. |
| T0116 | `the language file could not be read` | `valodas failu nevarēja nolasīt` | Reason, used inside a message. |
| T0117 | `The language was not changed: {0}.` | `Valoda netika nomainīta: {0}.` | Message. |

### Main page, Manual laser

| ID | English | Translation | Context |
|---|---|---|---|
| T0128 | `Acknowledged` | `Apstiprināts` | The same button after pressing. |
| T0129 | `Acknowledge` | `Apstiprināt` | Button. Button the user presses during a laser block to show they are still there. Without it the laser turns off. |
| T0130 | `Status requests must be on (Settings, Console and connection).` | `Jābūt ieslēgtai stāvokļa nolasīšanai (Iestatījumi, Konsole un savienojums).` | Message. |
| T0131 | `The engraver does not answer. Wait or reload the page.` | `Gravētājs neatbild. Pagaidiet vai pārlādējiet lapu.` |  |
| T0132 | `It was not used for {0} minutes.` | `Tas netika lietots {0} minūtes.` |  |
| T0133 | `The engraver stopped answering.` | `Gravētājs pārstāja atbildēt.` | **SAFETY.** |
| T0134 | `Unlocked. It locks after {0} minutes without use.` | `Atbloķēts. Bloķējas, ja {0} minūtes netiek lietots.` | Example: `Unlocked. It locks after 10 minutes without use.`. |
| T0135 | `Locked. Opening it needs a safety check and a light test.` | `Bloķēts. Lai to atvērtu, vajadzīga drošības pārbaude un gaismas pārbaude.` |  |
| T0140 | `DANGER: Manual laser` | `DANGER: Manuālais lāzers` | **SAFETY.** Question or warning window. |
| T0141 | `Next: a light test. The laser fires at 1% for 4 seconds where the head is now.` | `Tālāk: gaismas pārbaude. Lāzers 4 sekundes darbojas ar 1% jaudu vietā, kur galva ir tagad.` | **SAFETY.** Question or warning window. |
| T0142 | `<b>{0}</b> The laser keeps firing if the machine is tilted or falls over.` | `<b>{0}</b> Lāzers turpina darboties, ja iekārtu sasver vai tā apgāžas.` | **SAFETY.** Question or warning window. Example: `<b>Tilt protection is OFF.</b> The laser keeps firing if the machine is tilted or falls over.`. |
| T0143 | `I have read the warning. Goggles are on and the area is clear.` | `Esmu izlasījis brīdinājumu. Aizsargbrilles ir uzliktas, un apkārtne ir brīva.` | **SAFETY.** Question or warning window. |
| T0144 | `I have read the warning. Goggles are on, the area is clear and I accept working without tilt protection.` | `Esmu izlasījis brīdinājumu. Aizsargbrilles ir uzliktas, apkārtne ir brīva, un es piekrītu strādāt bez sasvēršanas aizsardzības.` | **SAFETY.** Question or warning window. |
| T0145 | `confirm` | `apstiprinu` | Question or warning window. The word the user has to type in a safety window. Choose one simple word without special letters if possible. |
| T0146 | `Tilt protection was switched off. Start again.` | `Sasvēršanas aizsardzība tika izslēgta. Sāciet no jauna.` | **SAFETY.** |
| T0147 | `Light test running: 1% for 4 seconds.` | `Notiek gaismas pārbaude: 1% jauda, 4 sekundes.` | Message. |
| T0148 | `interrupted` | `pārtraukts` | Message. Job result: ended before the end of the file. |
| T0149 | `Did the laser come on for about 4 seconds and go off <b>by itself</b>?` | `Vai lāzers ieslēdzās aptuveni uz 4 sekundēm un izslēdzās <b>pats</b>?` | **SAFETY.** Question or warning window. |
| T0150 | `If the laser is still on, switch the power off now. The answer "No" locks the laser completely until the three tests in Settings pass again.` | `Ja lāzers vēl ir ieslēgts, tūlīt izslēdziet strāvu. Atbilde "Nē" pilnībā bloķē lāzeru, līdz atkal ir izturētas trīs pārbaudes sadaļā Iestatījumi.` | **SAFETY.** Small note. |
| T0151 | `Yes, it went off` | `Jā, izslēdzās` | Question or warning window. |
| T0152 | `Interrupted. Manual mode stays locked.` | `Pārtraukts. Manuālais režīms paliek bloķēts.` | Message. |
| T0153 | `The laser is locked. Check the machine, then run the three tests in Settings.` | `Lāzers ir bloķēts. Pārbaudiet iekārtu, tad veiciet trīs pārbaudes sadaļā Iestatījumi.` | **SAFETY.** Message. |
| T0154 | `Tilt protection was switched off. Manual mode stays locked.` | `Sasvēršanas aizsardzība tika izslēgta. Manuālais režīms paliek bloķēts.` | **SAFETY.** Message. |
| T0156 | `Manual mode is locked.` | `Manuālais režīms ir bloķēts.` |  |
| T0157 | `DANGER: Start the manual laser?` | `DANGER: Vai ieslēgt manuālo lāzeru?` | **SAFETY.** Question or warning window. |
| T0158 | `The laser fires at <b>{0}%</b> power in blocks of {1} s. It stops after a block unless you press Acknowledge during it.` | `Lāzers strādā ar <b>{0}%</b> jaudu blokos pa {1} s. Pēc bloka tas izslēdzas, ja bloka laikā nenospiežat Apstiprināt.` | **SAFETY.** Question or warning window. Example: `The laser fires at <b>1%</b> power in blocks of 4 s. It stops after a block unless you press Acknowledge during it.`. |
| T0159 | `Goggles on, area clear, hand near the power switch?` | `Vai aizsargbrilles ir uzliktas, apkārtne brīva un roka pie strāvas slēdža?` | **SAFETY.** Question or warning window. |
| T0160 | `Start laser` | `Ieslēgt lāzeru` | **SAFETY.** Question or warning window. |
| T0161 | `Time ran out. Laser is off.` | `Laiks beidzās. Lāzers ir izslēgts.` | **SAFETY.** |
| T0162 | `Stopped. Laser is off.` | `Apturēts. Lāzers ir izslēgts.` | **SAFETY.** |
| T0163 | `Stopped: {0}.` | `Apturēts: {0}.` | **SAFETY.** Message. Example: `Stopped: the machine was tilted.`. |
| T0164 | `The position is not known. Status requests must be on.` | `Pozīcija nav zināma. Jābūt ieslēgtai stāvokļa nolasīšanai.` | Message. |
| T0165 | `Move the head at least 5 mm away from home first, then run the test.` | `Vispirms pārvietojiet galvu vismaz 5 mm no sākuma, tad veiciet pārbaudi.` | Message. |
| T0166 | `Test running, laser off...` | `Notiek pārbaude, lāzers izslēgts...` | **SAFETY.** Message. |
| T0167 | `Test failed: {0}.` | `Pārbaude neizdevās: {0}.` | Message. |
| T0168 | `Test passed. The head stayed in place.` | `Pārbaude izturēta. Galva palika savā vietā.` | Message. |
| T0519 | `Manual laser` | `Manuālais lāzers` | **SAFETY.** |
| T0520 | `until the laser turns off` | `līdz lāzers izslēdzas` | **SAFETY.** Small note. |
| T0521 | `Press once during each block to run another {0} s. The head stays where it is.` | `Nospiediet vienreiz katra bloka laikā, lai turpinātu vēl {0} s. Galva paliek savā vietā.` | Small note. Example: `Press once during each block to run another 4 s. The head stays where it is.`. |
| T0522 | `Power <b>{0}%</b>` | `Jauda <b>{0}%</b>` | Example: `Power <b>1%</b>`. |
| T0523 | `Block <b>{0} s</b>` | `Bloks <b>{0} s</b>` | Length of one laser period in manual mode. Example: `Block <b>4 s</b>`. |
| T0524 | `← Back to Control` | `← Atpakaļ uz Vadība` | Button. |
| T0525 | `Locked` | `Bloķēts` | Box heading or content. |
| T0526 | `The laser fires at 1% for 4 seconds where the head is now. Put scrap material under it.` | `Lāzers 4 sekundes darbojas ar 1% jaudu vietā, kur galva ir tagad. Palieciet zem tā nevajadzīgu materiālu.` | **SAFETY.** Box heading or content. |
| T0527 | `Answer if it went off by itself.` | `Atbildiet, vai tas izslēdzās pats.` | Box heading or content. |
| T0528 | `Light test running` | `Notiek gaismas pārbaude` | Button. |
| T0529 | `Unlock manual laser` | `Atbloķēt manuālo lāzeru` | **SAFETY.** Button. |
| T0530 | `It locks again after STOP, a restart, a lost connection, a reload (also after opening Create or Help) or {0} minutes without use.` | `Tas atkal bloķējas pēc STOP, restarta, zuduša savienojuma, pārlādes (arī pēc Izveides vai Palīdzības atvēršanas) vai ja {0} minūtes netiek lietots.` | **SAFETY.** Small note. Example: `It locks again after STOP, a restart, a lost connection, a reload (also after opening Create or Help) or 10 minutes without use.`. |
| T0531 | `<b>{0}</b> The laser keeps firing if the machine is moved.` | `<b>{0}</b> Lāzers turpina darboties, ja iekārtu kustina.` | **SAFETY.** Box heading or content. Example: `<b>Tilt protection is OFF.</b> The laser keeps firing if the machine is moved.`. |
| T0532 | `Goggles on. Never leave the laser alone. Full power for the whole block can start a fire.` | `Uzlieciet aizsargbrilles. Nekad neatstājiet lāzeru bez uzraudzības. Pilna jauda visu bloka laiku var izraisīt ugunsgrēku.` | **SAFETY.** Box heading or content. |
| T0533 | `Block time` | `Bloka laiks` | Slider label. Length of one laser period in manual mode. Not "to block". |
| T0534 | `Above {0}% a block is {1} s at most. You can change this limit in Settings.` | `Virs {0}% bloks nav garāks par {1} s. Šo ierobežojumu var mainīt sadaļā Iestatījumi.` | Small note. Example: `Above 30% a block is 10 s at most. You can change this limit in Settings.`. |
| T0535 | `Start manual laser` | `Sākt manuālo lāzeru` | **SAFETY.** Button. |
| T0536 | `Asks before it starts. Runs one block, then stops unless you press Acknowledge. The head stays where it is.` | `Pirms sākuma jautā. Izpilda vienu bloku un apstājas, ja nenospiežat Apstiprināt. Galva paliek savā vietā.` | **SAFETY.** Small note. |
| T0537 | `Check without the laser` | `Pārbaude bez lāzera` | **SAFETY.** Box heading or content. |
| T0538 | `Runs a 2 second block with the laser off and checks that the head did not move.` | `Izpilda 2 sekunžu bloku ar izslēgtu lāzeru un pārbauda, vai galva nepakustējās.` | **SAFETY.** Small note. |
| T0539 | `Test: head stays in place` | `Pārbaude: galva paliek vietā` | Button. |
| T0540 | `Lock manual laser` | `Bloķēt manuālo lāzeru` | **SAFETY.** Button. |
| T0541 | `You locked it.` | `Jūs to bloķējāt.` |  |

### Main page, SD card

| ID | English | Translation | Context |
|---|---|---|---|
| T0179 | `read failed` | `nolasīšana neizdevās` | Reason, used inside a message. |
| T0180 | `upload failed` | `augšupielāde neizdevās` | Reason, used inside a message. |
| T0181 | `file not found after upload` | `pēc augšupielādes fails nav atrasts` | Reason, used inside a message. |
| T0182 | `Working on the SD card...` | `Strādā ar SD karti...` |  |
| T0183 | `The SD card has not been read yet. Restore reads the saved settings, Save writes the current ones.` | `SD karte vēl nav nolasīta. Atjaunot nolasa saglabātos iestatījumus, Saglabāt ieraksta pašreizējos.` |  |
| T0184 | `The settings file is on the SD card but could not be read. Settings stay in this browser.` | `Iestatījumu fails ir SD kartē, bet to nevarēja nolasīt. Iestatījumi paliek šajā pārlūkā.` |  |
| T0185 | `No saved settings on the SD card yet. Press Save.` | `SD kartē vēl nav saglabātu iestatījumu. Nospiediet Saglabāt.` |  |
| T0186 | `Unsaved changes: {0}.` | `Nesaglabātas izmaiņas: {0}.` |  |
| T0187 | `No unsaved changes.` | `Nav nesaglabātu izmaiņu.` |  |
| T0188 | `{0} bytes` | `{0} baiti` |  |
| T0189 | `Could not save ({0}).` | `Nevarēja saglabāt ({0}).` |  |
| T0190 | `Restored the saved settings.` | `Saglabātie iestatījumi ir atjaunoti.` |  |
| T0468 | `not enough space: the file needs {0}, free is {1}` | `nepietiek vietas: failam vajag {0}, brīvi ir {1}` | Reason, used inside a message. |
| T0469 | `the upload failed` | `augšupielāde neizdevās` | Reason, used inside a message. |
| T0470 | `the file is not there after the upload` | `pēc augšupielādes faila tur nav` | Reason, used inside a message. |
| T0515 | `Preset {0} saved.` | `Profils {0} saglabāts.` | Example: `Preset Wood saved.`. |

### Main page, Engrave

| ID | English | Translation | Context |
|---|---|---|---|
| T0224 | `The file is too large to preview. You can still run it.` | `Fails ir pārāk liels priekšskatījumam. To tomēr var izpildīt.` |  |
| T0225 | `Could not read the file for preview. You can still run it, but align is not available.` | `Failu nevarēja nolasīt priekšskatījumam. To tomēr var izpildīt, bet ierāmēšana nav pieejama.` |  |
| T0226 | `No shape known for this file, so align is not available.` | `Šī faila forma nav zināma, tāpēc ierāmēšana nav pieejama.` |  |
| T0227 | `Align rejected: {0}` | `Ierāmēšana atteikta: {0}` |  |
| T0228 | `Aligning...` | `Notiek ierāmēšana...` | The outline of the job is being traced with the weak light. |
| T0229 | `Aligned. Check the position, then start the job.` | `Ierāmēšana pabeigta. Pārbaudiet novietojumu, tad sāciet darbu.` |  |
| T0230 | `Align stopped.` | `Ierāmēšana apturēta.` |  |
| T0231 | `Align failed: {0}` | `Ierāmēšana neizdevās: {0}` | Example: `Align failed: the machine was tilted`. |
| T0232 | `WARNING: The machine is not homed` | `WARNING: Iekārtas sākums nav noteikts` | **SAFETY.** Question or warning window. |
| T0233 | `The position may be wrong. The job can start in the wrong place or run into the end of its travel.` | `Pozīcija var būt nepareiza. Darbs var sākties nepareizā vietā vai galva var atsisties gājiena galā.` | Question or warning window. |
| T0234 | `Better: cancel and press Home first.` | `Labāk: atceliet un vispirms nospiediet Sākums.` | Small note. |
| T0235 | `Continue anyway` | `Tomēr turpināt` | Question or warning window. |
| T0236 | `Choose a file first.` | `Vispirms izvēlieties failu.` |  |
| T0237 | `WARNING: Outside the working area` | `WARNING: Ārpus darba laukuma` | **SAFETY.** Question or warning window. |
| T0238 | `The head can run into the end of its travel.` | `Galva var atsisties gājiena galā.` | Question or warning window. |
| T0239 | `Framing is on, but no shape is known for this file. Switch framing off to start without it.` | `Ierāmēšana ir ieslēgta, bet šī faila forma nav zināma. Lai sāktu bez tās, izslēdziet ierāmēšanu.` |  |
| T0240 | `WARNING: Start engraving?` | `WARNING: Vai sākt gravēšanu?` | **SAFETY.** Question or warning window. |
| T0241 | `The laser starts at once. Goggles on, material in place, nothing that burns nearby. Stay next to the machine.` | `Lāzers sāk darboties uzreiz. Aizsargbrilles uzliktas, materiāls vietā, tuvumā nekā degoša. Palieciet blakus iekārtai.` | **SAFETY.** Question or warning window. |
| T0242 | `Framing is off.` | `Ierāmēšana ir izslēgta.` | Question or warning window. |
| T0243 | `Speed {0}%, power {1}%.` | `Ātrums {0}%, jauda {1}%.` | Question or warning window. |
| T0244 | `Start engraving` | `Sākt gravēšanu` | Question or warning window. |
| T0245 | `Stopped before the job started.` | `Apturēts pirms darba sākuma.` |  |
| T0246 | `Job finished in {0}.` | `Darbs pabeigts, laiks {0}.` |  |
| T0247 | `Job ended: {0} after {1}.` | `Darbs beidzās: {0}, pēc {1}.` | Example: `Job ended: stopped after 0:15.`. |
| T0248 | `unknown` | `nav zināma` | Used in the "Last job" line: highest power is not known. |
| T0249 | `finished` | `pabeigts` | Job result in the "Last job" line. |
| T0250 | `Log created. Earlier history was reset.` | `Žurnāls izveidots. Agrākā vēsture ir dzēsta.` |  |
| T0251 | `Paused.` | `Pauze.` |  |
| T0252 | `of about {0}` | `no aptuveni {0}` |  |
| T0258 | `Progress` | `Norise` | Box heading or content. Heading of the box with the time and line count of the running job. |
| T0259 | `This job was started before this page opened, or from another device.` | `Šis darbs tika sākts pirms šīs lapas atvēršanas vai no citas ierīces.` | Small note. |
| T0260 | `Adjust while running` | `Pielāgošana darba laikā` | Box heading or content. Heading: speed and power sliders during a job. |
| T0261 | `Speed` | `Ātrums` | Box heading or content. Engraving speed. Also in: Create (slider label). |
| T0262 | `Both back to 100%` | `Abus atpakaļ uz 100%` | Button. |
| T0263 | `Job {0} x {1} mm from X {2}, Y {3}.` | `Darbs {0} x {1} mm no X {2}, Y {3}.` | Example: `Job 48.0 x 48.0 mm from X 3.5, Y 3.5.`. |
| T0264 | `No cutting moves found.` | `Nav atrasta neviena gravēšanas kustība.` | The file contains no moves with the laser on. |
| T0265 | `Highest power in the file {0}%.` | `Lielākā jauda failā {0}%.` | Example: `Highest power in the file 40%.`. |
| T0266 | `Homed.` | `Sākums noteikts.` | The machine knows its zero position. |
| T0267 | `Not homed.` | `Sākums nav noteikts.` | The machine does not know its position yet. |
| T0268 | `The file uses inches (G20), shapes may be wrong.` | `Failā izmantotas collas (G20), formas var būt nepareizas.` |  |
| T0269 | `The preview shows the first 30,000 moves.` | `Priekšskatījumā redzamas pirmās 30 000 kustību.` |  |
| T0270 | `Engrave` | `Gravēt` | Name of a tab in the bottom bar and its screen: choose and start a job. Must be short. |
| T0271 | `Ready jobs` | `Gatavie darbi` | Box heading or content. Also in: Help, section Files the pages use. |
| T0272 | `QR codes` | `QR kodi` | Box heading or content. |
| T0273 | `Open` | `Atvērt` | Box heading or content. Button: open the chosen thing. |
| T0274 | `Choose a file` | `Izvēlieties failu` |  |
| T0275 | `File` | `Fails` | Box heading or content. |
| T0276 | `File on the SD card` | `Fails SD kartē` | Box heading or content. |
| T0277 | `No last job` | `Nav pēdējā darba` | Button. |
| T0278 | `★ Favorite` | `★ Izlasē` | Button. |
| T0279 | `☆ Add favorite` | `☆ Pievienot izlasei` | Button. |
| T0280 | `Show preview` | `Rādīt priekšskatījumu` | Box heading or content. |
| T0281 | `Reading the file...` | `Nolasa failu...` | Small note. |
| T0282 | `Sweep along` | `Līnija pa asi` | Choice of the direction for the framing type "Sweep": along X or Y. |
| T0283 | `At {0} (mm, blank = center)` | `Pie {0} (mm, tukšs = centrs)` |  |
| T0284 | `Framing speed` | `Ierāmēšanas ātrums` | Slider label. |
| T0285 | `Passes` | `Reizes` | Slider label. How many times the outline is traced. |
| T0286 | `Trace now` | `Apvilkt tagad` | Button. Button: trace the outline of the job with the weak light, without starting the job. |
| T0287 | `Uses the positioning light power, {0}%.` | `Izmanto pozicionēšanas gaismas jaudu, {0}%.` | Small note. Example: `Uses the positioning light power, 1%.`. |
| T0288 | `Preset` | `Profils` | Box heading or content. A saved set with a name: speed, power and framing. |
| T0289 | `Use preset` | `Izmantot profilu` | Box heading or content. |
| T0290 | `None` | `Nav` | Box heading or content. No preset chosen. |
| T0291 | `Percent of the values in the file.` | `Procenti no failā norādītajām vērtībām.` | Small note. |
| T0292 | `Framing` | `Ierāmēšana` | Box heading or content. Before the job, the weak laser traces the outline on the material so you see where the job will be. Also in: Help, section Engrave: run a job. |
| T0293 | `Trace the outline before the job` | `Pirms darba apvilkt kontūru` | Box heading or content. |
| T0294 | `Save` | `Saglabāt` | Button. |
| T0295 | `Save as new` | `Saglabāt kā jaunu` | Button. |
| T0296 | `Delete` | `Dzēst` | Button. Also in: Create (button). |
| T0297 | `Start job` | `Sākt darbu` | Button. |
| T0298 | `Trace again` | `Apvilkt vēlreiz` | Button. |
| T0299 | `Save as ready job` | `Saglabāt kā gatavu darbu` | Button. |
| T0485 | `The page update failed: {0}. Do not close or reload this page. Try again, or press Roll back.` | `Lapas atjaunināšana neizdevās: {0}. Neaizveriet un nepārlādējiet šo lapu. Mēģiniet vēlreiz vai nospiediet Atjaunot iepriekšējo.` | Message. |
| T0487 | `the file is damaged` | `fails ir bojāts` | Reason, used inside a message. |
| T0488 | `this file is not a complete web page` | `šis fails nav pilna tīmekļa lapa` | Reason, used inside a message. |
| T0489 | `Install this page: {0}?` | `Instalēt šo lapu: {0}?` | Pop-up question. |
| T0490 | `Installed now: {0}` | `Tagad instalēts: {0}` | Pop-up question. |
| T0491 | `Warning: this is not a version of the laser page.` | `WARNING: šī nav lāzera lapas versija.` | Pop-up question. |
| T0492 | `cancelled` | `atcelts` | Reason, used inside a message. |
| T0493 | `The backup failed: {0}.` | `Rezerves kopija neizdevās: {0}.` | Pop-up question. |
| T0494 | `Install anyway, without a way to roll back?` | `Vai tomēr instalēt, bez iespējas atjaunot iepriekšējo?` | Pop-up question. |
| T0495 | `cancelled, nothing was changed` | `atcelts, nekas netika mainīts` | Reason, used inside a message. |
| T0653 | `{0} (could not be saved to the log)` | `{0} (neizdevās saglabāt žurnālā)` |  |

### Main page, Ready jobs

| ID | English | Translation | Context |
|---|---|---|---|
| T0300 | `Enter a name.` | `Ievadiet nosaukumu.` | Message. |
| T0301 | `This file uses inches. Ready jobs work only with files in millimeters.` | `Šajā failā izmantotas collas. Gatavie darbi strādā tikai ar failiem milimetros.` | Message. |
| T0302 | `{0} is protected. Choose another name.` | `{0} ir aizsargāts. Izvēlieties citu nosaukumu.` | Message. |
| T0303 | `Replace {0}?` | `Aizstāt {0}?` | Pop-up question. A file with this name exists. Overwrite it? |
| T0304 | `Could not save: {0}.` | `Nevarēja saglabāt: {0}.` | Message. |
| T0305 | `← Back to Engrave` | `← Atpakaļ uz Gravēt` | Button. |
| T0306 | `Name` | `Nosaukums` | Box heading or content. |
| T0307 | `From file` | `No faila` | Box heading or content. |
| T0308 | `Speed and power` | `Ātrums un jauda` | Box heading or content. |
| T0309 | `{0}, {1} passes` | `{0}, reizes: {1}` | Box heading or content. |
| T0310 | `Off` | `Izslēgts` | Box heading or content. Framing is off. |
| T0311 | `Home before the job` | `Pirms darba noteikt sākumu` | Box heading or content. |
| T0312 | `Pause after framing` | `Pauze pēc ierāmēšanas` | Box heading or content. |
| T0313 | `Save ready job` | `Saglabāt gatavo darbu` | Button. |
| T0314 | `The original file is not changed.` | `Sākotnējais fails netiek mainīts.` | Small note. |

### Main page, Quick start

| ID | English | Translation | Context |
|---|---|---|---|
| T0315 | `The link does not name a G-code file.` | `Saitē nav norādīts G-koda fails.` |  |
| T0316 | `The machine is busy. Choose the file again when it is idle.` | `Iekārta ir aizņemta. Izvēlieties failu vēlreiz, kad tā ir brīva.` |  |
| T0318 | `This is not a ready job.` | `Šis nav gatavs darbs.` | Message. |
| T0319 | `Homing...` | `Meklē sākumu...` | Message. |
| T0320 | `Stopped.` | `Apturēts.` | Reason, used inside a message. Also in: Create (reason, used inside a message). |
| T0321 | `The connection was lost while homing. The job was not started.` | `Meklējot sākumu, zuda savienojums. Darbs netika sākts.` | Reason, used inside a message. |
| T0322 | `Homing took too long. The job was not started.` | `Sākuma meklēšana ilga pārāk ilgi. Darbs netika sākts.` | Reason, used inside a message. |
| T0323 | `Could not start.` | `Nevarēja sākt.` |  |
| T0324 | `Quick start` | `Ātrais starts` |  |
| T0325 | `Ready job` | `Gatavs darbs` | Box heading or content. A copy of a file with speed, power and framing built in, started with one button. |
| T0326 | `No job` | `Nav darba` | Box heading or content. |
| T0327 | `The job could not be read from the SD card. Check the name and the connection, then open it again.` | `Darbu nevarēja nolasīt no SD kartes. Pārbaudiet nosaukumu un savienojumu, tad atveriet to vēlreiz.` | Small note. |
| T0328 | `Goggles on and material in place? STOP works only while this device is on the engraver Wi-Fi. Without it, use the power switch.` | `Vai aizsargbrilles ir uzliktas un materiāls ir vietā? STOP darbojas tikai tad, kad šī ierīce ir gravētāja Wi-Fi tīklā. Citādi izmantojiet strāvas slēdzi.` | Small note. |
| T0329 | `Open the full page` | `Atvērt pilno lapu` | Button. |

### Main page, QR codes

| ID | English | Translation | Context |
|---|---|---|---|
| T0330 | `Copied` | `Nokopēts` |  |
| T0331 | `Select the text and copy it` | `Iezīmējiet tekstu un nokopējiet to` |  |
| T0332 | `Copy text` | `Kopēt tekstu` | Button. |
| T0333 | `Text in this code` | `Teksts šajā kodā` | Box heading or content. |
| T0334 | `QR code: {0}` | `QR kods: {0}` | Box heading or content. |
| T0335 | `The text is too long for a code.` | `Teksts ir pārāk garš kodam.` | Small note. |
| T0336 | `1. Join the engraver Wi-Fi` | `1. Pievienoties gravētāja Wi-Fi` |  |
| T0337 | `2. Open {0}` | `2. Atvērt {0}` |  |
| T0338 | `← Back` | `← Atpakaļ` | Button. |
| T0339 | `Join the engraver Wi-Fi` | `Pievienoties gravētāja Wi-Fi` |  |
| T0340 | `Enter the engraver Wi-Fi name and password below to make this code.` | `Lai izveidotu šo kodu, zemāk ievadiet gravētāja Wi-Fi nosaukumu un paroli.` |  |
| T0341 | `Open this job` | `Atvērt šo darbu` |  |
| T0342 | `Engraver Wi-Fi` | `Gravētāja Wi-Fi` | Box heading or content. |
| T0343 | `Password` | `Parole` | Box heading or content. |
| T0344 | `Kept only in this browser. Anyone with code 1 or its text can join the engraver Wi-Fi.` | `Glabājas tikai šajā pārlūkā. Ikviens, kam ir 1. kods vai tā teksts, var pievienoties gravētāja Wi-Fi.` | Small note. |
| T0345 | `Print` | `Drukāt` | Button. |
| T0346 | `Save as image` | `Saglabāt kā attēlu` | Button. |

### Main page, Files

| ID | English | Translation | Context |
|---|---|---|---|
| T0352 | `The machine is moving. Wait until it stops, then press Refresh.` | `Iekārta kustas. Pagaidiet, līdz tā apstājas, tad nospiediet Atsvaidzināt.` |  |
| T0353 | `Could not read the SD card. Check that a card is inserted.` | `SD karti nevarēja nolasīt. Pārbaudiet, vai karte ir ievietota.` |  |
| T0354 | `The protected-files list is not ready yet.` | `Aizsargāto failu saraksts vēl nav gatavs.` | Pop-up message. |
| T0355 | `Protected: {0}. Unprotect first.` | `Aizsargāts: {0}. Vispirms noņemiet aizsardzību.` | Pop-up message. |
| T0356 | `Delete {0} from the SD card?` | `Dzēst {0} no SD kartes?` |  |
| T0357 | `Delete {0} files from the SD card?` | `Dzēst no SD kartes failus (skaits: {0})?` |  |
| T0358 | `... and {0} more` | `... un vēl {0}` |  |
| T0359 | `Deleting...` | `Dzēš...` |  |
| T0360 | `Deleted {0} item(s).` | `Izdzēsti vienumi: {0}.` | Example: `Deleted 1 item(s).`. |
| T0361 | `Could not read the file. This firmware may not serve SD files over the web page.` | `Failu nevarēja nolasīt. Šī programmaparatūra, iespējams, nerāda SD failus tīmekļa lapā.` |  |
| T0362 | `Not uploaded: {0}.` | `Nav augšupielādēti: {0}.` |  |
| T0363 | `{0} (protected, unprotect it first)` | `{0} (aizsargāts, vispirms noņemiet aizsardzību)` |  |
| T0364 | `Replace {0} on the SD card?` | `Aizstāt {0} SD kartē?` | Pop-up question. |
| T0365 | `{0} (not replaced)` | `{0} (nav aizstāts)` |  |
| T0366 | `Uploading {0} ({1} of {2})...` | `Augšupielādē {0} ({1} no {2})...` |  |
| T0367 | `Upload of {0} failed.` | `{0} augšupielāde neizdevās.` |  |
| T0368 | `Files` | `Faili` | Read aloud only. Name of a tab in the bottom bar. Must be short. |
| T0369 | `← Back to Files` | `← Atpakaļ uz Faili` | Button. |
| T0370 | `Reading...` | `Nolasa...` | Small note. |
| T0371 | `Only the first 200,000 characters are shown. Download the file to see all of it.` | `Redzamas tikai pirmās 200 000 rakstzīmes. Lai redzētu visu, lejupielādējiet failu.` | Small note. |
| T0372 | `G-code` | `G-kods` | Button. |
| T0373 | `All files` | `Visi faili` | Button. |
| T0374 | `Refresh` | `Atsvaidzināt` | Button. |
| T0375 | `← Up one folder` | `← Vienu mapi augstāk` |  |
| T0376 | `Select {0}` | `Atlasīt {0}` | Read aloud only. Example: `Select all`. |
| T0377 | `Protected` | `Aizsargāts` |  |
| T0378 | `Ready` | `Gatavs` | Label on such a file in the file list. |
| T0379 | `Folder` | `Mape` |  |
| T0380 | `Reading the card...` | `Nolasa karti...` |  |
| T0381 | `No list.` | `Nav saraksta.` |  |
| T0382 | `Select all` | `Atlasīt visus` | Button. |
| T0383 | `Deselect` | `Noņemt atlasi` | Button. |
| T0384 | `Delete {0}` | `Dzēst {0}` | Button. Example: `Delete 0`. |
| T0385 | `Delete always skips protected files.` | `Dzēšana vienmēr izlaiž aizsargātos failus.` | Small note. |
| T0386 | `Open quick start` | `Atvērt ātro startu` |  |
| T0387 | `Send to engrave` | `Sūtīt uz gravēšanu` | Also in: Create (button). |
| T0388 | `View` | `Skatīt` | Button: show the file as a drawing. |
| T0389 | `Download` | `Lejupielādēt` | From the engraver to the phone or PC. |
| T0390 | `Unprotect` | `Noņemt aizsardzību` | Button: the file can be deleted again. |
| T0391 | `Protect` | `Aizsargāt` | Mark a file so it cannot be deleted by mistake. |
| T0392 | `Upload files` | `Augšupielādēt failus` |  |

### Main page, Settings

| ID | English | Translation | Context |
|---|---|---|---|
| T0403 | `Command` | `Komanda` |  |
| T0404 | `Pause` | `Pauze` | Button. Also in: Help, section Controller commands. |
| T0405 | `Clear` | `Notīrīt` | Button. Empties the console. |
| T0406 | `Close` | `Aizvērt` | Button. |
| T0407 | `Full screen` | `Pilnekrāns` | Button. |
| T0408 | `Send` | `Sūtīt` | Button. |
| T0409 | `Commands sent here skip the area check, the laser lock and all confirmations.` | `Šeit nosūtītās komandas apiet laukuma pārbaudi, lāzera bloķēšanu un visus apstiprinājumus.` | Small note. |
| T0410 | `Settings` | `Iestatījumi` | Name of a tab in the bottom bar. Must be short. |
| T0411 | `as stock page` | `kā rūpnīcas lapā` | Command table: the same command as the original page uses, not tested here. |
| T0412 | `not tested` | `nav pārbaudīta` | Command table: this command was not tested on the machine. Also in: Help, section Controller commands. |
| T0413 | `Language` | `Valoda` | Box heading or content. |
| T0414 | `Language of all pages` | `Visu lapu valoda` | Box heading or content. |
| T0415 | `Add a language file` | `Pievienot valodas failu` | Box heading or content. |
| T0416 | `Console and connection` | `Konsole un savienojums` | Box heading or content. Also in: Help, section Settings and console. |
| T0417 | `Reading options` | `Nolasīšanas iespējas` | Box heading or content. |
| T0418 | `Read the machine status` | `Nolasīt iekārtas stāvokli` | Box heading or content. |
| T0419 | `Every second` | `Katru sekundi` | Box heading or content. |
| T0420 | `Every 3 seconds` | `Ik pēc 3 sekundēm` | Box heading or content. |
| T0421 | `Off (for testing)` | `Izslēgts (testēšanai)` | Box heading or content. Choice in the list "Read the machine status". |
| T0422 | `Show status readings in the console` | `Rādīt stāvokļa nolasījumus konsolē` | Box heading or content. |
| T0423 | `Read the SD card on connect (after a reload)` | `Savienojoties nolasīt SD karti (pēc pārlādes)` | Box heading or content. |
| T0424 | `Command table` | `Komandu tabula` | Button. |
| T0425 | `Machine` | `Iekārta` | Box heading or content. Also in: Help, section Settings and console. |
| T0426 | `Area width X (mm)` | `Laukuma platums X (mm)` | Number field label. |
| T0427 | `Area depth Y (mm)` | `Laukuma dziļums Y (mm)` | Number field label. |
| T0428 | `Slowest move (mm/min)` | `Lēnākā kustība (mm/min)` | Number field label. |
| T0429 | `Fastest move (mm/min)` | `Ātrākā kustība (mm/min)` | Number field label. |
| T0430 | `Tilt protection` | `Sasvēršanas aizsardzība` | Box heading or content. Sensor function: turns the laser off when the machine is tilted. Also in: Help, section title. |
| T0431 | `On` | `Ieslēgta` | Box heading or content. Tilt protection is on. |
| T0432 | `Off, the laser can fire when tilted` | `Izslēgta, sasvērts lāzers var darboties` | Box heading or content. |
| T0433 | `Not read yet` | `Vēl nav nolasīts` | Box heading or content. |
| T0434 | `Off is only for now: the page switches it on again after a restart or reload.` | `Izslēgta tikai uz laiku: pēc restarta vai pārlādes lapa to atkal ieslēdz.` | Small note. |
| T0435 | `Laser safety` | `Lāzera drošība` | Box heading or content. Also in: Help, section Settings and console. |
| T0436 | `Limit block time above (%)` | `Ierobežot bloka laiku virs (%)` | Number field label. |
| T0437 | `Longest block (s)` | `Garākais bloks (s)` | Number field label. Longest laser period in manual mode, in seconds. |
| T0438 | `Laser tests` | `Lāzera pārbaudes` | Box heading or content. |
| T0439 | `1. Move` | `1. Kustība` | Button. |
| T0440 | `2. STOP` | `2. STOP` | Button. |
| T0441 | `3. Light` | `3. Gaisma` | Button. |
| T0442 | `Lock the laser` | `Bloķēt lāzeru` | Button. |
| T0443 | `Tilt test, no laser` | `Sasvēršanas pārbaude, bez lāzera` | Box heading or content. |
| T0444 | `Run tilt test` | `Veikt sasvēršanas pārbaudi` | Button. |
| T0445 | `Save and backup` | `Saglabāšana un rezerves kopija` | Box heading or content. Also in: Help, section Settings and console. |
| T0446 | `Settings on the SD card` | `Iestatījumi SD kartē` | Box heading or content. |
| T0447 | `Restore` | `Atjaunot` | Button. |
| T0448 | `Backup file on this device` | `Rezerves kopijas fails šajā ierīcē` | Box heading or content. |
| T0449 | `Settings, presets and favorites in one file.` | `Iestatījumi, profili un izlase vienā failā.` | Small note. |
| T0450 | `Save file` | `Saglabāt failu` | Button. |
| T0451 | `Load file` | `Ielādēt failu` | Box heading or content. |
| T0452 | `Web page and storage` | `Tīmekļa lapa un atmiņa` | Box heading or content. Also in: Help, section Settings and console. |
| T0453 | `Page {0}<br>Firmware {1}` | `Lapa {0}<br>Programmaparatūra {1}` | Small note. Version line in Settings. Example: `Page 0.8.0 (languages, terms of use)<br>Firmware 1.1h.2022010501`. |
| T0454 | `not read yet` | `vēl nav nolasīts` | Small note. |
| T0455 | `Back up page` | `Kopēt lapu rezervei` | Button. |
| T0456 | `Roll back` | `Atjaunot iepriekšējo` | Button. Install the previous version of the web page again. |
| T0457 | `Install new page` | `Instalēt jaunu lapu` | Box heading or content. |
| T0458 | `Files in the controller storage` | `Faili kontrollera atmiņā` | Button. |
| T0459 | `Accepted: {0}.` | `Pieņemti: {0}.` | Small note. Example: `Accepted: 2026-12-27 00:00:00.`. |
| T0460 | `not yet` | `vēl nav` | Small note. |
| T0461 | `The laser is locked.` | `Lāzers ir bloķēts.` | Message. |
| T0462 | `Connected to {0}` | `Savienots ar {0}` | Example: `Connected to 192.168.4.1`. |
| T0463 | `the engraver` | `gravētāju` |  |
| T0464 | `Not connected` | `Nav savienots` | Also in: Create; Help, section Troubleshooting. |
| T0465 | `Live` | `Tiešsaistē` | Small label: connected, values are current. |
| T0466 | `Offline` | `Bezsaistē` | The page has no connection to the engraver. |
| T0647 | `tested` | `pārbaudīta` | Command table: this command was tested on the machine. |

### Main page, Settings: web page and storage

| ID | English | Translation | Context |
|---|---|---|---|
| T0471 | `stock ESP3D page` | `rūpnīcas ESP3D lapa` | The web page the engraver was sold with. |
| T0472 | `unknown page` | `nezināma lapa` |  |
| T0473 | `the installed page could not be read` | `instalēto lapu nevarēja nolasīt` | Reason, used inside a message. |
| T0474 | `there is no page backup on the SD card yet` | `SD kartē vēl nav lapas rezerves kopijas` | Reason, used inside a message. |
| T0475 | `the backup could not be read` | `rezerves kopiju nevarēja nolasīt` | Reason, used inside a message. |
| T0476 | `the backup is damaged` | `rezerves kopija ir bojāta` | Reason, used inside a message. |
| T0477 | `Reading the installed page...` | `Nolasa instalēto lapu...` | Message. |
| T0478 | `Writing the backup to the SD card...` | `Raksta rezerves kopiju SD kartē...` | Message. |
| T0479 | `Checking the backup...` | `Pārbauda rezerves kopiju...` | Message. |
| T0480 | `the backup does not match the installed page` | `rezerves kopija neatbilst instalētajai lapai` | Reason, used inside a message. |
| T0481 | `Installing the page. Do not close this page or switch the machine off...` | `Instalē lapu. Neaizveriet šo lapu un neizslēdziet iekārtu...` | Message. |
| T0482 | `Checking the installed page...` | `Pārbauda instalēto lapu...` | Message. |
| T0483 | `the installed page does not match the file` | `instalētā lapa neatbilst failam` | Reason, used inside a message. |
| T0484 | `Installed: {0}. Reloading...` | `Instalēts: {0}. Pārlādē...` | Message. Example: `Installed: 0.8.9 (languages, terms of use). Reloading...`. |
| T0486 | `Backed up to the SD card: {0}.` | `Rezerves kopija saglabāta SD kartē: {0}.` | Message. |
| T0496 | `Reading the backup...` | `Nolasa rezerves kopiju...` | Message. |
| T0497 | `Roll back to this page: {0}?` | `Atjaunot šo lapu: {0}?` | Pop-up question. |
| T0498 | `Flash files` | `Faili kontrollerī` | Files in the controller's own memory, not on the SD card. |
| T0499 | `← Back to Settings` | `← Atpakaļ uz Iestatījumi` |  |
| T0500 | `The controller's own storage, where this web page lives. Files here are not on the SD card.` | `Kontrollera paša atmiņa, kurā glabājas šī tīmekļa lapa. Šie faili nav SD kartē.` |  |
| T0501 | `Upload` | `Augšupielādēt` | From the phone or PC to the engraver. |
| T0502 | `Used {0} of {1}` | `Aizņemts {0} no {1}` | Example: `Used 131.84 KB of 840.00 KB`. |
| T0503 | `folder` | `mape` |  |
| T0504 | `Failed: {0}.` | `Neizdevās: {0}.` |  |
| T0505 | `Replace {0} in the flash storage?` | `Aizstāt {0} kontrollera atmiņā?` | Pop-up question. |
| T0506 | `Uploaded {0}.` | `Augšupielādēts {0}.` | Message. |
| T0507 | `WARNING: this is the web page you are using. It will be gone after a reload, until a new one is uploaded.` | `WARNING: šī ir tīmekļa lapa, ko tagad lietojat. Pēc pārlādes tās vairs nebūs, līdz augšupielādēsiet jaunu.` | **SAFETY.** Pop-up question. |
| T0508 | `Deleted {0}.` | `Izdzēsts {0}.` | Message. Example: `Deleted 1 item(s).`. |
| T0509 | `This is not a settings backup file.` | `Šis nav iestatījumu rezerves kopijas fails.` |  |
| T0510 | `Load the settings backup from {0}? It replaces the settings, presets and favorites in this browser.` | `Ielādēt iestatījumu rezerves kopiju no {0}? Tā aizstāj iestatījumus, profilus un izlasi šajā pārlūkā.` | Pop-up question. |
| T0511 | `unknown date` | `nezināms datums` | Pop-up question. |
| T0512 | `Presets are in this browser only, the SD card could not be written.` | `Profili ir tikai šajā pārlūkā, SD kartē nevarēja ierakstīt.` |  |

### Main page, Presets

| ID | English | Translation | Context |
|---|---|---|---|
| T0516 | `Preset name` | `Profila nosaukums` | Pop-up input. |
| T0517 | `Replace the preset {0}?` | `Aizstāt profilu {0}?` | Pop-up question. |
| T0518 | `Delete the preset {0}?` | `Dzēst profilu {0}?` | Pop-up question. |

### Main page, Console

| ID | English | Translation | Context |
|---|---|---|---|
| T0542 | `Console` | `Konsole` | Box heading or content. |
| T0543 | `> sent by you or the page, < from the machine, # notes from the page.` | `> sūtāt jūs vai lapa, < atbild iekārta, # lapas piezīmes.` | Small note. |

### Main page, Top block and bottom bar

| ID | English | Translation | Context |
|---|---|---|---|
| T0550 | `Tilted` | `Sasvērts` | **SAFETY.** State in the top block: the sensor stopped the machine. |
| T0551 | `Laser still on? Cut the power` | `Lāzers vēl deg? Izslēdziet strāvu` | **SAFETY.** |
| T0552 | `STOP sent` | `STOP nosūtīts` | **SAFETY.** |
| T0553 | `Still on? Cut the power. Back in 20 s` | `Vēl deg? Izslēdziet strāvu. Gaidiet 20 s` |  |
| T0554 | `STOP does not work, use power switch` | `STOP nestrādā, lietojiet strāvas slēdzi` | **SAFETY.** |
| T0555 | `Looking for the engraver` | `Meklē gravētāju` |  |
| T0556 | `Press Home` | `Nospiediet Sākums` |  |
| T0557 | `Paused` | `Pauze` | State: the job waits, the laser is off. |
| T0558 | `Running` | `Darbojas` | State: a job is running. |
| T0559 | `Laser on` | `Lāzers ieslēgts` | **SAFETY.** |
| T0560 | `Homing` | `Meklē sākumu` | State in the top block: the machine is looking for its zero position. |
| T0561 | `Wait until it finishes` | `Pagaidiet, līdz pabeidz` |  |
| T0562 | `Status is off` | `Stāvokli nenolasa` | The page does not read the machine status, because the user switched reading off. |
| T0563 | `Cancel job` | `Atcelt darbu` | Button next to PAUSE. Ends the job. Must be short. Also in: Create. |
| T0564 | `RESUME` | `TURPINĀT` | Button in the top block, capital letters. Continues a paused job. Must be short. Also in: Create. |
| T0565 | `PAUSE` | `PAUZE` | Button in the top block, capital letters. Turns the laser off and keeps the job. Also in: Create. |
| T0566 | `STOP` | `STOP` | **SAFETY.** Emergency stop button. Always stays STOP, in every language. Also in: Create; Help, section Screen layout and top block. |
| T0569 | `The {0} page is not on the engraver yet. Upload {1}.gz in Settings, Files in the controller storage.` | `Lapas {0} vēl nav gravētājā. Augšupielādējiet {1}.gz: Iestatījumi, Faili kontrollera atmiņā.` | Pop-up message. |
| T0608 | `center` | `centrs` | Framing type inside a sentence, small letter. Also in: Create. |

### Main page and Create, parts of joined messages

| ID | English | Translation | Context |
|---|---|---|---|
| T0584 | `alarm` | `trauksme (ALARM)` | **SAFETY.** |
| T0585 | `alarm: {0}` | `trauksme (ALARM): {0}` | **SAFETY.** |
| T0586 | `Translated {0} of {1} texts.` | `Iztulkoti {0} no {1} tekstiem.` |  |
| T0587 | `Light test failed: {0}. Manual mode stays locked.` | `Gaismas pārbaude neizdevās: {0}. Manuālais režīms paliek bloķēts.` | Example: `Light test failed: stopped. Manual mode stays locked.`. |
| T0588 | `The test could not read the position.` | `Pārbaude nevarēja nolasīt pozīciju.` |  |
| T0589 | `Test failed.` | `Pārbaude neizdevās.` |  |
| T0590 | `SD card not available. Settings stay in this browser.` | `SD karte nav pieejama. Iestatījumi paliek šajā pārlūkā.` |  |
| T0591 | `Not saved yet.` | `Vēl nav saglabāts.` |  |
| T0592 | `Saved to the SD card at {0} ({1}).` | `Saglabāts SD kartē plkst. {0} ({1}).` |  |
| T0593 | `Created the settings file on the SD card at {0} ({1}).` | `Iestatījumu fails izveidots SD kartē plkst. {0} ({1}).` |  |
| T0594 | `The shape is {0} x {1} mm, the working area is {2} x {3} mm.` | `Forma ir {0} x {1} mm, darba laukums ir {2} x {3} mm.` |  |
| T0595 | `About line {0} of {1}` | `Aptuveni {0}. rinda no {1}` | Example: `About line 1 of 61`. |
| T0596 | `About line {0} of {1}. Paused.` | `Aptuveni {0}. rinda no {1}. Pauze.` | Example: `About line 21 of 61. Paused.`. |
| T0597 | `Area {0} x {1} mm.` | `Laukums {0} x {1} mm.` | Example: `Area 55 x 55 mm.`. |
| T0598 | `About {0}.` | `Aptuveni {0}.` | Example: `About 0:48.`. |
| T0599 | `Homes, traces the {0}, waits {1} s, then engraves.` | `Nosaka sākumu, ierāmē ({0}), gaida {1} s, tad gravē.` | Example: `Homes, traces the box, waits 10 s, then engraves.`. |
| T0600 | `Homes, traces the {0}, then engraves.` | `Nosaka sākumu, ierāmē ({0}), tad gravē.` | Example: `Homes, traces the box, waits 10 s, then engraves.`. |
| T0601 | `Homes, engraves without framing.` | `Nosaka sākumu, gravē bez ierāmēšanas.` |  |
| T0602 | `Does not home.` | `Sākumu nenosaka.` |  |
| T0603 | `It traces the {0}, waits {1} s, then engraves.` | `Ierāmē ({0}), gaida {1} s, tad gravē.` |  |
| T0604 | `It traces the {0}, then engraves.` | `Ierāmē ({0}), tad gravē.` |  |
| T0605 | `It engraves without framing.` | `Gravē bez ierāmēšanas.` |  |
| T0606 | `box` | `taisnstūris` | Framing type inside a sentence, small letter. |
| T0611 | `Homing failed. The job was not started.` | `Sākuma meklēšana neizdevās. Darbs netika sākts.` |  |
| T0612 | `Homing failed: {0}. The job was not started.` | `Sākuma meklēšana neizdevās: {0}. Darbs netika sākts.` |  |
| T0613 | `By starting, I take full responsibility for this action and for any injury or damage it causes.` | `Sākot darbu, es uzņemos pilnu atbildību par šo darbību un par jebkuru tās radītu traumu vai kaitējumu.` | **SAFETY.** |
| T0614 | `Uploaded {0} of {1} file(s).` | `Augšupielādēti {0} no {1} failiem.` |  |
| T0615 | `SD card {0}` | `SD karte {0}` | Example: `SD card /`. |
| T0616 | `SD card {0}, {1} of {2} used` | `SD karte {0}, aizņemts {1} no {2}` | Example: `SD card /, 3.83 MB of 29.71 GB used`. |
| T0617 | `No files here.` | `Šeit nav failu.` |  |
| T0618 | `No G-code files here.` | `Šeit nav G-koda failu.` |  |
| T0619 | `The installed page is backed up to the SD card first.` | `Instalētā lapa vispirms tiek kopēta SD kartē.` |  |
| T0620 | `Delete {0} from the flash storage?` | `Dzēst {0} no kontrollera atmiņas?` |  |
| T0621 | `Backup loaded.` | `Rezerves kopija ielādēta.` |  |
| T0622 | `Press Save above to write the settings to the SD card.` | `Lai ierakstītu iestatījumus SD kartē, augstāk nospiediet Saglabāt.` |  |
| T0623 | `Read the safety warning and tick the box.` | `Izlasiet drošības brīdinājumu un atzīmējiet lauciņu.` | **SAFETY.** |
| T0624 | `Read the safety warning and tick the box, then type <b>confirm</b>.` | `Izlasiet drošības brīdinājumu, atzīmējiet lauciņu un ierakstiet <b>apstiprinu</b>.` | **SAFETY.** |
| T0625 | `Resume ({0})` | `Turpināt ({0})` |  |
| T0626 | `Position unknown, homed` | `Pozīcija nav zināma, sākums ir` |  |
| T0627 | `Position unknown, not homed` | `Pozīcija nav zināma, nav sākuma` |  |
| T0628 | `Status is off, homed` | `Stāvokli nenolasa, sākums ir` |  |
| T0629 | `Status is off, not homed` | `Stāvokli nenolasa, nav sākuma` |  |
| T0630 | `X {0} Y {1}, homed` | `X {0} Y {1}, sākums ir` | Example: `X 0.0 Y 0.0, homed`. |
| T0631 | `X {0} Y {1}, not homed` | `X {0} Y {1}, nav sākuma` | Example: `X 0.0 Y 0.0, not homed`. |
| T0632 | `Idle` | `Brīvs` | Machine state: nothing runs, ready for work. |
| T0633 | `{0}. Area {1} x {2} mm.` | `{0}. Laukums {1} x {2} mm.` | Example: `Hi 10.4 x 7.3 mm. Area 55 x 55 mm.`. |
| T0634 | `{0} draft is kept in this browser and waits for the SD card.` | `{0} melnraksts glabājas šajā pārlūkā un gaida SD karti.` |  |
| T0635 | `{0} drafts are kept in this browser and wait for the SD card.` | `Šajā pārlūkā glabājas melnraksti ({0}) un gaida SD karti.` |  |
| T0636 | `left by {0} mm and front by {1} mm` | `kreiso malu par {0} mm un priekšējo par {1} mm` |  |
| T0637 | `left by {0} mm and back by {1} mm` | `kreiso malu par {0} mm un aizmugurējo par {1} mm` |  |
| T0638 | `left by {0} mm and right by {1} mm` | `kreiso malu par {0} mm un labo par {1} mm` |  |
| T0639 | `right by {0} mm and front by {1} mm` | `labo malu par {0} mm un priekšējo par {1} mm` |  |
| T0640 | `right by {0} mm and back by {1} mm` | `labo malu par {0} mm un aizmugurējo par {1} mm` |  |
| T0641 | `front by {0} mm and back by {1} mm` | `priekšējo malu par {0} mm un aizmugurējo par {1} mm` |  |
| T0644 | `{0} of about {1}` | `{0} no aptuveni {1}` | Example: `0:00 of about 0:48`. |
| T0645 | `{0} filled, {1} outline` | `{0} aizpildīti, {1} kontūras` | Example: `1 filled, 2 outline`. |
| T0646 | `{0}, locked until the machine is idle` | `{0}, bloķēts, kamēr iekārta nav brīva` | Example: `Help, locked until the machine is idle`. |
| T0648 | `Job {0} x {1} mm from X {2}, Y {3}` | `Darbs {0} x {1} mm no X {2}, Y {3}` | Example: `Job 48.0 x 48.0 mm from X 3.5, Y 3.5.`. |
| T0649 | `this job` | `šis darbs` |  |
| T0650 | `Will be saved as <b>{0}</b>.` | `Tiks saglabāts kā <b>{0}</b>.` | Example: `Will be saved as <b>Hi.nc</b>.`. |
| T0651 | `Work area with the job shape and the laser position` | `Darba laukums ar darba formu un lāzera pozīciju` | **SAFETY.** |
| T0652 | `Last job: {0} \| {1} \| ended {2} \| {3} \| {4} \| max power {5}` | `Pēdējais darbs: {0} \| {1} \| beidzās {2} \| {3} \| {4} \| lielākā jauda {5}` | Example: `Last job: 2026-12-27 01:37:35 \| coaster.nc \| ended 01:37:40 \| 0:05 \| finished \| max power unknown`. |

### Create

| ID | English | Translation | Context |
|---|---|---|---|
| T0654 | `The engraver is not answering.` | `Gravētājs neatbild.` | Reason, used inside a message. |
| T0655 | `The engraver answered with error {0}.` | `Gravētājs atbildēja ar kļūdu {0}.` | Reason, used inside a message. |
| T0656 | `No connection to the engraver.` | `Nav savienojuma ar gravētāju.` | Reason, used inside a message. |
| T0657 | `The engraver did not answer in time.` | `Gravētājs laikā neatbildēja.` | Reason, used inside a message. |
| T0658 | `STOP sent. The engraver restarts, this takes about 20 seconds.` | `STOP nosūtīts. Gravētājs restartējas, tas ilgst aptuveni 20 sekundes.` | Short message. |
| T0659 | `The SD card list could not be read.` | `SD kartes sarakstu nevarēja nolasīt.` | Reason, used inside a message. |
| T0660 | `No SD card found.` | `SD karte nav atrasta.` | Reason, used inside a message. |
| T0661 | `The SD card is busy. Try again in a moment.` | `SD karte ir aizņemta. Pēc brīža mēģiniet vēlreiz.` | Reason, used inside a message. |
| T0664 | `The browser could not store the draft.` | `Pārlūks nevarēja saglabāt melnrakstu.` | Reason, used inside a message. |
| T0665 | `This browser cannot keep drafts. Use Download to this device.` | `Šis pārlūks nevar glabāt melnrakstus. Izmantojiet Lejupielādēt šajā ierīcē.` | Reason, used inside a message. |
| T0666 | `This is not a readable draft file.` | `Šis nav nolasāms melnraksta fails.` | Reason, used inside a message. |
| T0667 | `This is not a draft made with Create.` | `Šis nav Izveidē veidots melnraksts.` | Reason, used inside a message. |
| T0668 | `This draft was made with a newer version of Create.` | `Šis melnraksts veidots ar jaunāku Izveides versiju.` | Reason, used inside a message. |
| T0669 | `Text` | `Teksts` | Text. Object in Create. |
| T0670 | `Rectangle` | `Taisnstūris` |  |
| T0671 | `Ellipse` | `Elipse` |  |
| T0672 | `Line` | `Līnija` | Shape in Create. |
| T0673 | `Polygon` | `Daudzstūris` |  |
| T0674 | `Star` | `Zvaigzne` |  |
| T0679 | `This picture could not be opened.` | `Šo attēlu nevarēja atvērt.` | Reason, used inside a message. |
| T0680 | `A path leaves the work area. Nothing was made.` | `Kāda līnija iziet ārpus darba laukuma. Nekas netika izveidots.` | Reason, used inside a message. |
| T0681 | `There is nothing to engrave. Check brightness, threshold or the text.` | `Nav ko gravēt. Pārbaudiet spilgtumu, slieksni vai tekstu.` | Reason, used inside a message. |
| T0682 | `This file is too large (over 40 MB).` | `Šis fails ir pārāk liels (virs 40 MB).` | Reason, used inside a message. |
| T0683 | `This picture could not be opened. Use SVG, JPG or PNG.` | `Šo attēlu nevarēja atvērt. Izmantojiet SVG, JPG vai PNG.` | Reason, used inside a message. |
| T0684 | `Picture` | `Attēls` |  |
| T0685 | `This SVG is too large (over 3 MB).` | `Šis SVG ir pārāk liels (virs 3 MB).` | Reason, used inside a message. |
| T0686 | `This SVG file is not readable.` | `Šo SVG failu nevar nolasīt.` | Reason, used inside a message. |
| T0687 | `This SVG has no size.` | `Šim SVG nav norādīts izmērs.` | Reason, used inside a message. |
| T0688 | `The machine started working. The picture was added.` | `Iekārta sāka strādāt. Attēls tika pievienots.` | Short message. |
| T0689 | `Work area with your design` | `Darba laukums ar jūsu zīmējumu` |  |
| T0693 | `Another draft is being copied. It will follow by itself.` | `Tiek kopēts cits melnraksts. Šis sekos pats.` | Reason, used inside a message. |
| T0694 | `{0} The draft is kept in this browser.` | `{0} Melnraksts glabājas šajā pārlūkā.` | Reason, used inside a message. |
| T0695 | `Download started. Check that the file arrived before you leave.` | `Lejupielāde sākta. Pirms aizejat, pārbaudiet, vai fails ir saņemts.` | Short message. |
| T0696 | `This file is too large to be a draft.` | `Šis fails ir pārāk liels, lai būtu melnraksts.` | Reason, used inside a message. |
| T0697 | `Paste a picture here` | `Ielīmējiet attēlu šeit` | Text. |
| T0698 | `Long-press and Paste, or Ctrl+V` | `Turiet pirkstu un izvēlieties Ielīmēt vai nospiediet Ctrl+V` | Text. |
| T0699 | `Pasted picture` | `Ielīmēts attēls` | Text. |
| T0700 | `That was text, not a picture. Use + Text for text.` | `Tas bija teksts, nevis attēls. Tekstam izmantojiet + Teksts.` | Short message. |
| T0701 | `Line spacing (filled parts)` | `Līniju atstatums (aizpildītām daļām)` | Slider label. |
| T0702 | `The same for the whole file.` | `Vienāds visam failam.` | Notice. |
| T0703 | `Duplicate` | `Dublēt` | Button. |
| T0704 | `Width (mm)` | `Platums (mm)` | Field label. |
| T0705 | `Height (mm)` | `Augstums (mm)` | Field label. |
| T0706 | `From left X (mm)` | `No kreisās malas X (mm)` | Field label. |
| T0707 | `From front Y (mm)` | `No priekšas Y (mm)` | Field label. |
| T0708 | `Keep proportions` | `Saglabāt proporcijas` | Checkbox. |
| T0709 | `Fit to area` | `Ietilpināt laukumā` | Button. Button: make the object as large as the work area allows. |
| T0710 | `Rotate 90°` | `Pagriezt par 90°` | Button. |
| T0711 | `Font` | `Fonts` | Text. |
| T0712 | `Copying the draft to the SD card…` | `Kopē melnrakstu SD kartē…` | Text. |
| T0713 | `Copy now` | `Kopēt tagad` | Button. Button: copy the draft from the browser to the SD card. |
| T0714 | `Or paste a picture here` | `Vai ielīmējiet attēlu šeit` | Text. |
| T0715 | `SVG, JPG or PNG.` | `SVG, JPG vai PNG.` | Notice. |
| T0716 | `Add a picture, text or a shape with the buttons above.` | `Ar augšējām pogām pievienojiet attēlu, tekstu vai formu.` | Notice. |
| T0717 | `{0} (not on this device)` | `{0} (nav šajā ierīcē)` | Text. |
| T0718 | `Bold` | `Trekns` | Button. Button for text. Must be short, up to about 8 letters. |
| T0719 | `Italic` | `Slīps` | Button. Button for text. Must be short, up to about 8 letters. |
| T0720 | `Letter height` | `Burtu augstums` | Slider label. |
| T0721 | `Left` | `Pa kreisi` | Text alignment. |
| T0722 | `Right` | `Pa labi` | Text alignment. |
| T0723 | `Center in area` | `Centrēt laukumā` | Button. |
| T0724 | `Corner radius` | `Stūra rādiuss` | Slider label. |
| T0725 | `Filled` | `Aizpildīts` | Option. The area is engraved line by line. |
| T0726 | `Outline` | `Kontūra` | Option. The laser only follows the edges. |
| T0727 | `A line can only be an outline.` | `Līnija var būt tikai kontūra.` | Short message. |
| T0728 | `Add or pick an object first.` | `Vispirms pievienojiet vai izvēlieties objektu.` | Notice. |
| T0729 | `Filled: engraved line by line. Outline: the laser follows the edges.` | `Aizpildīts: gravē rindu pa rindai. Kontūra: lāzers seko malām.` | Notice. |
| T0730 | `Grayscale` | `Pelēktoņi` | Option. |
| T0731 | `Black and white` | `Melnbalts` | Option. |
| T0732 | `Threshold` | `Slieksnis` | Slider label. Level that separates black from white in a picture. |
| T0733 | `Use the drawing's own lines` | `Izmantot zīmējuma paša līnijas` | Checkbox. |
| T0734 | `Brightness` | `Spilgtums` | Slider label. |
| T0735 | `Contrast` | `Kontrasts` | Slider label. |
| T0736 | `Trace threshold` | `Kontūras slieksnis` | Slider label. Slider: which brightness counts as dark when a picture is turned into outlines. |
| T0737 | `Smoothing` | `Izlīdzināšana` | Slider label. Slider: how much the traced outline is smoothed. |
| T0738 | `Ignore specks under` | `Neņemt vērā punktus, mazākus par` | Slider label. Slider: small dots under this size are left out. |
| T0739 | `Invert` | `Invertēt` | Checkbox. Checkbox: swap black and white in the picture. |
| T0740 | `For the whole file` | `Visam failam` | Text. |
| T0741 | `Laser module` | `Lāzera modulis` | Text. |
| T0742 | `Create remembers the values you used last. Test on scrap first.` | `Izveide atceras pēdējās lietotās vērtības. Vispirms izmēģiniet uz nevajadzīga materiāla.` | Notice. |
| T0743 | `Open draft` | `Atvērt melnrakstu` | Button. |
| T0744 | `Save draft` | `Saglabāt melnrakstu` | Button. |
| T0745 | `There is nothing to save yet.` | `Vēl nav ko saglabāt.` | Short message. |
| T0746 | `Open from this device` | `Atvērt no šīs ierīces` | Button. |
| T0747 | `Download to this device` | `Lejupielādēt šajā ierīcē` | Button. |
| T0748 | `A draft keeps the objects and settings, so you can edit them later.` | `Melnraksts saglabā objektus un iestatījumus, lai tos vēlāk varētu labot.` | Notice. |
| T0749 | `Edit` | `Labot` | Create tab: change the picked object. |
| T0750 | `Output` | `Izvade` | Create tab: how an object is engraved (filled or outline). |
| T0751 | `Draft` | `Melnraksts` | Create tab and a project file that can be edited later. |
| T0752 | `{0} crosses the {1}.` | `{0} šķērso {1}.` | An object is partly outside the work area. {0} is the object, {1} is the edge with the distance, for example "left by 3.2 mm". |
| T0753 | `Work area {0} x {1} mm. Add a picture, text or a shape.` | `Darba laukums {0} x {1} mm. Pievienojiet attēlu, tekstu vai formu.` | Example: `Work area 55 x 55 mm. Add a picture, text or a shape.`. |
| T0754 | `{0} {1} x {2} mm` | `{0} {1} x {2} mm` |  |
| T0755 | `Design` | `Zīmējums` | Word in front of the size line: the whole drawing. |
| T0756 | `Dark parts are burned.` | `Tumšās daļas tiek iededzinātas.` |  |
| T0757 | `Undo` | `Atsaukt` | Button. |
| T0758 | `Undo delete` | `Atsaukt dzēšanu` | Button. |
| T0759 | `Object deleted` | `Objekts izdzēsts` | Text. |
| T0760 | `+ Image` | `+ Attēls` | Button. |
| T0761 | `+ Text` | `+ Teksts` | Button. |
| T0762 | `+ Shape` | `+ Forma` | Button. |
| T0763 | `Work area with the finished design` | `Darba laukums ar gatavo zīmējumu` |  |
| T0765 | `Check and save` | `Pārbaudīt un saglabāt` | Card. |
| T0766 | `File name` | `Faila nosaukums` | Text. |
| T0767 | `Will be saved as` | `Tiks saglabāts kā` | Card. |
| T0768 | `The SD card already has {0}.nc, so this one will be saved as` | `SD kartē jau ir {0}.nc, tāpēc šis tiks saglabāts kā` | Card. |
| T0769 | `. Nothing is overwritten.` | `. Nekas netiek pārrakstīts.` | Card. End of the sentence "Will be saved as name.nc. Nothing is overwritten." |
| T0770 | `Saving to the SD card, {0} %. Keep this page open.` | `Saglabā SD kartē, {0} %. Turiet šo lapu atvērtu.` | Card. Example: `Saving to the SD card, 0 %. Keep this page open.`. |
| T0771 | `Preparing the file…` | `Sagatavo failu…` | Card. |
| T0772 | `Size` | `Izmērs` | Text. |
| T0773 | `Content` | `Saturs` | Text. Table line: how many filled and outline parts are in the file. |
| T0774 | `{0} filled` | `{0} aizpildīti` | Text. Number of objects engraved as filled. Example: `1 filled`. |
| T0775 | `{0} outline` | `{0} kontūras` | Text. Number of objects engraved as outline. Example: `1 filled, 2 outline`. |
| T0776 | `Estimated time` | `Aptuvenais laiks` | Text. |
| T0777 | `about {0}` | `aptuveni {0}` | Text. Example: `about 1:24`. |
| T0778 | `File size` | `Faila lielums` | Text. |
| T0779 | `Laser mode ($32) is off on this machine. Raster lines may burn between the dots. Check the setting first.` | `Šai iekārtai ir izslēgts lāzera režīms ($32). Aizpildījuma rindas var degt arī starp punktiem. Vispirms pārbaudiet šo iestatījumu.` | Notice. |
| T0780 | `This is a large file and the upload can take minutes. A wider line spacing makes it smaller.` | `Fails ir liels, un augšupielāde var ilgt minūtes. Lielāks līniju atstatums to samazina.` | Notice. |
| T0781 | `Opened without an engraver: only the download works.` | `Atvērts bez gravētāja: darbojas tikai lejupielāde.` | Notice. |
| T0782 | `The card is checked again just before saving. If it can't be read, nothing is saved and you get a message. Saving does not start the laser.` | `Tieši pirms saglabāšanas karti pārbauda vēlreiz. Ja to nevar nolasīt, nekas netiek saglabāts un jūs saņemat ziņojumu. Saglabāšana neieslēdz lāzeru.` | Notice. |
| T0783 | `After saving` | `Pēc saglabāšanas` | Card. |
| T0784 | `{0} is on the SD card.` | `{0} ir SD kartē.` | Card. Example: `Hi.nc is on the SD card.`. |
| T0785 | `Save project file to SD card` | `Saglabāt projekta failu SD kartē` | Button. |
| T0786 | `Project saved as {0}` | `Projekts saglabāts kā {0}` | Card. |
| T0787 | `The project file (.t1p) keeps the objects and settings, so you can edit them later. A new project file gets a number too if the name is taken.` | `Projekta fails (.t1p) saglabā objektus un iestatījumus, lai tos vēlāk varētu labot. Ja nosaukums ir aizņemts, arī jaunam projekta failam pievieno numuru.` | Notice. |
| T0788 | `No engraver connected. You can open a draft from this device.` | `Gravētājs nav savienots. Melnrakstu var atvērt no šīs ierīces.` | Reason, used inside a message. |
| T0789 | `Opened a copy of {0}.` | `Atvērta {0} kopija.` | Short message. |
| T0790 | `Opened {0}.` | `Atvērts {0}.` | Short message. Example: `Opened without an engraver: only the download works.`. |
| T0791 | `← Back to design` | `← Atpakaļ uz zīmējumu` | Button. |
| T0792 | `Reading the SD card…` | `Nolasa SD karti…` | Card. |
| T0793 | `There are no drafts on the SD card yet.` | `SD kartē vēl nav melnrakstu.` | Card. |
| T0794 | `Edit original` | `Labot oriģinālu` | Button. |
| T0795 | `Open a copy` | `Atvērt kopiju` | Button. |
| T0796 | `Edit original: Save overwrites {0}. Open a copy: Save makes a new file with a number.` | `Labot oriģinālu: saglabājot tiek pārrakstīts {0}. Atvērt kopiju: saglabājot tiek izveidots jauns fails ar numuru.` | Card. |
| T0797 | `Opening replaces what is on the page now.` | `Atvēršana aizstāj to, kas tagad ir lapā.` | Notice. |
| T0798 | `Draft name` | `Melnraksta nosaukums` | Text. |
| T0799 | `If the name is taken, a number is added. After this, Save draft updates the same file.` | `Ja nosaukums ir aizņemts, pievieno numuru. Pēc tam Saglabāt melnrakstu atjaunina to pašu failu.` | Notice. |
| T0800 | `Leave Create?` | `Aizvērt Izveidi?` | Card. |
| T0801 | `Your design has changes that are not saved. Create starts empty next time.` | `Zīmējumā ir nesaglabātas izmaiņas. Nākamreiz Izveide sākas tukša.` | Text. |
| T0802 | `Save draft and leave` | `Saglabāt melnrakstu un aiziet` | Button. |
| T0803 | `Leave without saving` | `Aiziet bez saglabāšanas` | Button. |
| T0804 | `Stay in Create` | `Palikt Izveidē` | Button. |
| T0805 | `While the machine works, the draft is kept in this browser and copied to the SD card when Create is open and the machine is idle.` | `Kamēr iekārta strādā, melnraksts glabājas šajā pārlūkā un tiek kopēts SD kartē, kad Izveide ir atvērta un iekārta ir brīva.` | Notice. |
| T0806 | `Create opens when the engraver answers and is idle.` | `Izveide atveras, kad gravētājs atbild un ir brīvs.` |  |
| T0807 | `No connection to the engraver, so STOP on this page does not work. Use the power switch if needed. Create opens again by itself.` | `Nav savienojuma ar gravētāju, tāpēc STOP šajā lapā nedarbojas. Ja vajag, izmantojiet strāvas slēdzi. Izveide atkal atvērsies pati.` |  |
| T0808 | `Stopped` | `Apturēts` | Short message: the machine or the laser was stopped. |
| T0809 | `The engraver restarts after STOP. It is back in about 20 seconds.` | `Pēc STOP gravētājs restartējas. Tas atkal būs pieejams pēc aptuveni 20 sekundēm.` |  |
| T0810 | `No answer` | `Nav atbildes` |  |
| T0811 | `The engraver does not answer right now. Create opens again by itself.` | `Gravētājs pašlaik neatbild. Izveide atkal atvērsies pati.` |  |
| T0812 | `Create is locked` | `Izveide ir bloķēta` | Also in: Help, section Troubleshooting. |
| T0813 | `The machine is working. Create opens again by itself when the machine is idle, with your design as you left it.` | `Iekārta strādā. Kad tā būs brīva, Izveide atkal atvērsies pati, un zīmējums būs tāds, kādu to atstājāt.` |  |
| T0814 | `The machine is not idle. Create opens again by itself, with your design as you left it.` | `Iekārta nav brīva. Izveide atkal atvērsies pati, un zīmējums būs tāds, kādu to atstājāt.` |  |
| T0815 | `The laser is switched on. Create opens again when it is off, with your design as you left it.` | `Lāzers ir ieslēgts. Kad tas būs izslēgts, Izveide atkal atvērsies, un zīmējums būs tāds, kādu to atstājāt.` |  |
| T0816 | `The machine reports an alarm. Home it or check it on the main page.` | `Iekārta ziņo par trauksmi (ALARM). Nospiediet Sākums vai pārbaudiet to galvenajā lapā.` | Text. |
| T0817 | `Running job` | `Notiek darbs` | Card. |
| T0818 | `Pause and cancel with the buttons at the top.` | `Pauzei un atcelšanai izmantojiet pogas augšā.` | Notice. |
| T0819 | `Save your design` | `Saglabājiet zīmējumu` | Card. |
| T0820 | `Draft saved` | `Melnraksts saglabāts` | Card. |
| T0821 | `While the machine works, the draft is kept in this browser. Create copies it to the SD card when the machine is idle.` | `Kamēr iekārta strādā, melnraksts glabājas šajā pārlūkā. Kad iekārta būs brīva, Izveide to nokopēs SD kartē.` | Notice. |
| T0822 | `← Design` | `← Zīmējums` | Button: back to the drawing. |
| T0823 | `← Main page` | `← Galvenā lapa` | Also in: Help, top and bottom. |
| T0824 | `Saved` | `Saglabāts` |  |
| T0825 | `Save to SD card` | `Saglabāt SD kartē` |  |
| T0826 | `Review and save` | `Pārskatīt un saglabāt` |  |
| T0827 | `TRY-OUT` | `IZMĒĢINĀJUMS` | State in Create when it is opened without an engraver. At most about 12 letters. |
| T0828 | `CONNECTING` | `SAVIENOJAS` | State. Capital letters, short. |
| T0829 | `OFFLINE` | `BEZSAISTĒ` | State: no connection. Capital letters, short. |
| T0830 | `RESTARTING` | `RESTARTĒJAS` | State after STOP: the engraver restarts. Capital letters, short. |
| T0831 | `NO ANSWER` | `NEATBILD` | State: connected, but the engraver does not reply. Capital letters, short. |
| T0832 | `RUNNING` | `DARBOJAS` | State: a job is running. Capital letters, short. |
| T0833 | `PAUSED` | `PAUZE` | State: a job is paused, the laser is off. Capital letters, short. |
| T0834 | `HOMING` | `MEKLĒ SĀKUMU` | State: searching for the zero position. Capital letters, short. |
| T0835 | `IDLE` | `BRĪVS` | State: free, ready for work. Capital letters, short. |
| T0836 | `No engraver connected` | `Nav savienojuma ar gravētāju` |  |
| T0837 | `There is no main page here. This works on the engraver.` | `Šeit nav galvenās lapas. Tas darbojas gravētājā.` | Short message. |
| T0838 | `Run` | `Darbojas` | Machine state: a file is running. |
| T0839 | `Hold` | `Pauze` | Machine state: paused. |
| T0840 | `Jog` | `Kustas` | Machine state: the head is being moved by hand controls. |
| T0841 | `Alarm` | `Trauksme (ALARM)` | Machine state after an error, for example after the head hit a limit. |

### Create: review and save

| ID | English | Translation | Context |
|---|---|---|---|
| T0662 | `The machine is not idle, so nothing was saved.` | `Iekārta nav brīva, tāpēc nekas netika saglabāts.` | Reason, used inside a message. |
| T0663 | `The SD card did not confirm the file. Check the free space and try again.` | `SD karte failu neapstiprināja. Pārbaudiet brīvo vietu un mēģiniet vēlreiz.` | Reason, used inside a message. |
| T0690 | `Not connected to an engraver. Use Download to this device.` | `Nav savienojuma ar gravētāju. Izmantojiet Lejupielādēt šajā ierīcē.` | Reason, used inside a message. |
| T0691 | `Draft kept in this browser. It goes to the SD card when the machine is idle.` | `Melnraksts glabājas šajā pārlūkā. Kad iekārta būs brīva, tas nonāks SD kartē.` | Short message. |
| T0692 | `Draft saved as {0}.` | `Melnraksts saglabāts kā {0}.` | Short message. Example: `Draft saved as Happy_2027.t1p.`. |
| T0764 | `Saved as {0}.` | `Saglabāts kā {0}.` | Short message. Example: `Saved as Hi.nc.`. |

### Create: objects

| ID | English | Translation | Context |
|---|---|---|---|
| T0675 | `left by {0} mm` | `kreiso malu par {0} mm` | Part of "Text crosses the left by 3 mm": which edge and how far outside. Must fit the ending of that sentence. |
| T0676 | `right by {0} mm` | `labo malu par {0} mm` | See "left by {0} mm". |
| T0677 | `front by {0} mm` | `priekšējo malu par {0} mm` | See "left by {0} mm". Front is the edge near the user. |
| T0678 | `back by {0} mm` | `aizmugurējo malu par {0} mm` | See "left by {0} mm". Back is the edge far from the user. |

### Help, top and bottom

| ID | English | Translation | Context |
|---|---|---|---|
| T0842 | `Close all` | `Aizvērt visu` |  |
| T0843 | `Open all` | `Atvērt visu` |  |
| T1209 | `HELP` | `PALĪDZĪBA` |  |
| T1210 | `Search help` | `Meklēt palīdzībā` | Read aloud only. |
| T1211 | `This page has no STOP. To stop the machine, go to the main page or switch the power off.` | `Šajā lapā nav STOP. Lai apturētu iekārtu, atveriet galveno lapu vai izslēdziet strāvu.` |  |
| T1212 | `Help for main page 0.8.0 and Create 0.3.0, updated 2026-12-27. Not yet confirmed on the machine: language files, the tilt test and the light and manual laser with small moves, Create 0.3.0, a ready job started from a phone by QR code, Send to engrave from Create, and a real engraving compared with Hanboost.` | `Palīdzība galvenajai lapai 0.8.0 un Izveidei 0.3.0, atjaunināta 2026-12-27. Iekārtā vēl nav apstiprināts: valodu faili, sasvēršanas pārbaude un gaisma un manuālais lāzers ar mazām kustībām, Izveide 0.3.0, no tālruņa ar QR kodu sākts gatavs darbs, Sūtīt uz gravēšanu no Izveides un īstas gravēšanas salīdzinājums ar Hanboost.` |  |
| T1213 | `↑ Contents` | `↑ Saturs` |  |

### Help, group heading

| ID | English | Translation | Context |
|---|---|---|---|
| T0844 | `Start here` | `Sāciet šeit` |  |
| T0845 | `Screens and functions` | `Ekrāni un funkcijas` |  |
| T0846 | `Limits and problems` | `Ierobežojumi un problēmas` |  |
| T0847 | `Native commands` | `Iekārtas komandas` |  |
| T0848 | `Agreement` | `Vienošanās` |  |

### Help, section title

| ID | English | Translation | Context |
|---|---|---|---|
| T0849 | `Contents` | `Saturs` |  |
| T0850 | `Safety rules` | `Drošības noteikumi` |  |
| T0851 | `Connect and first use` | `Savienošana un pirmā lietošana` |  |
| T0852 | `Screen layout and top block` | `Ekrāna izkārtojums un augšējais bloks` |  |
| T0853 | `Control: move and light` | `Vadība: kustība un gaisma` |  |
| T0854 | `Manual high-power laser` | `Manuālais lieljaudas lāzers` |  |
| T0855 | `Laser lock and three tests` | `Lāzera bloķēšana un trīs pārbaudes` |  |
| T0856 | `Engrave: run a job` | `Gravēt: darba izpilde` |  |
| T0857 | `Ready jobs, quick start, QR codes` | `Gatavie darbi, ātrais starts, QR kodi` |  |
| T0858 | `Files: SD card` | `Faili: SD karte` |  |
| T0859 | `Create: make a .nc file` | `Izveide: .nc faila veidošana` |  |
| T0860 | `Settings and console` | `Iestatījumi un konsole` |  |
| T0861 | `All restrictions` | `Visi ierobežojumi` |  |
| T0862 | `Troubleshooting` | `Problēmu novēršana` |  |
| T0863 | `Languages` | `Valodas` |  |
| T0864 | `G-code commands` | `G-koda komandas` |  |
| T0865 | `Controller commands` | `Kontrollera komandas` |  |
| T0866 | `HTTP links: GET and POST` | `HTTP saites: GET un POST` |  |
| T0867 | `curl commands` | `curl komandas` |  |
| T0868 | `Files the pages use` | `Faili, ko lieto lapas` |  |
| T0869 | `Recovery` | `Atkopšana` |  |

### Help, section Safety rules

| ID | English | Translation | Context |
|---|---|---|---|
| T0870 | `Wear goggles made for your laser. Never leave the machine working alone. Know where the power switch is.` | `Lietojiet savam lāzeram paredzētas aizsargbrilles. Nekad neatstājiet strādājošu iekārtu vienu. Ziniet, kur ir strāvas slēdzis.` | **SAFETY.** |
| T0871 | `STOP and PAUSE work only while your device is on the engraver Wi-Fi. If the page shows <b>Not connected</b>, use the power switch.` | `STOP un PAUZE darbojas tikai tad, kad jūsu ierīce ir gravētāja Wi-Fi tīklā. Ja lapā redzams <b>Nav savienots</b>, izmantojiet strāvas slēdzi.` | **SAFETY.** |
| T0872 | `STOP turns the laser off at once. The engraver then restarts its connection and is back in about 20 seconds. This is normal. A temporary laser file is removed after reconnecting.` | `STOP uzreiz izslēdz lāzeru. Pēc tam gravētājs restartē savienojumu un atkal ir pieejams pēc aptuveni 20 sekundēm. Tas ir normāli. Pagaidu lāzera fails pēc savienojuma atjaunošanas tiek dzēsts.` | **SAFETY.** |
| T0873 | `PAUSE turns the laser off. RESUME continues the job.` | `PAUZE izslēdz lāzeru. TURPINĀT turpina darbu.` | **SAFETY.** |
| T0874 | `Keep <a>tilt protection</a> on. Without it the laser keeps firing when the machine is tilted or falls over.` | `Turiet <a>sasvēršanas aizsardzību</a> ieslēgtu. Bez tās lāzers turpina darboties, ja iekārtu sasver vai tā apgāžas.` | **SAFETY.** |
| T0875 | `<a>Manual high-power mode</a> is locked after every start and opens only after a warning and a light test.` | `<a>Manuālais lieljaudas režīms</a> pēc katras ieslēgšanas ir bloķēts un atveras tikai pēc brīdinājuma un gaismas pārbaudes.` | **SAFETY.** |
| T0876 | `The laser fires only through files on the SD card, which the machine runs itself. The page's files always end with laser off.` | `Lāzers darbojas tikai ar SD kartes failiem, ko iekārta izpilda pati. Lapas faili vienmēr beidzas ar lāzera izslēgšanu.` | **SAFETY.** |
| T0877 | `Do not fire the laser by typing commands in the console or a browser address. This has dropped the Wi-Fi and once left the laser on until the power was cut.` | `Neieslēdziet lāzeru, rakstot komandas konsolē vai pārlūka adresē. Tā ir pazudis Wi-Fi, un reiz lāzers palika ieslēgts, līdz tika atslēgta strāva.` | **SAFETY.** |
| T0878 | `Remove fumes with ventilation. Keep a fire extinguisher near. Never engrave PVC or vinyl.` | `Nodrošiniet dūmu ventilāciju. Turiet tuvumā ugunsdzēšamo aparātu. Nekad negravējiet PVC vai vinilu.` | **SAFETY.** |
| T0879 | `Anyone on the engraver Wi-Fi can control the machine. The web interface has no login.` | `Ikviens gravētāja Wi-Fi tīklā var vadīt iekārtu. Tīmekļa lapai nav pieteikšanās.` | **SAFETY.** |

### Help, section Connect and first use

| ID | English | Translation | Context |
|---|---|---|---|
| T0880 | `Switch the engraver on.` | `Ieslēdziet gravētāju.` |  |
| T0881 | `Join the engraver Wi-Fi with your phone or PC.` | `Ar tālruni vai datoru pievienojieties gravētāja Wi-Fi.` |  |
| T0882 | `Open <code>http://192.168.4.1</code>` | `Atveriet <code>http://192.168.4.1</code>` |  |
| T0883 | `Wait for <b>Idle</b> in the top block.` | `Pagaidiet, līdz augšējā blokā redzams <b>Brīvs</b>.` |  |
| T0884 | `Press <b>Home</b>. The position then shows X 0, Y 0 at the front-left corner.` | `Nospiediet <b>Sākums</b>. Pozīcija tad ir X 0, Y 0 priekšējā kreisajā stūrī.` |  |
| T0885 | `On first use, pass the three <a>laser tests</a>.` | `Pirmajā reizē izturiet trīs <a>lāzera pārbaudes</a>.` |  |
| T0886 | `Focus the laser by hand on the machine. The page has no Z control.` | `Lāzeru fokusējiet ar roku pie iekārtas. Lapa nevada Z asi.` |  |
| T0887 | `Use one browser and one tab. Extra tabs can open parallel sessions to the controller.` | `Lietojiet vienu pārlūku un vienu cilni. Papildu cilnes var atvērt paralēlas sesijas ar kontrolleri.` |  |
| T0888 | `A PC may leave the engraver Wi-Fi by itself because it has no internet. Windows has done this on this setup.` | `Dators var pats pamest gravētāja Wi-Fi, jo tajā nav interneta. Šajā iekārtā Windows tā ir darījis.` |  |

### Help, section Screen layout and top block

| ID | English | Translation | Context |
|---|---|---|---|
| T0889 | `The top block is the same on every main page screen.` | `Augšējais bloks ir vienāds visos galvenās lapas ekrānos.` |  |
| T0890 | `State` | `Stāvoklis` | State of the machine. |
| T0891 | `Idle, Run, Hold, Alarm and so on.` | `Brīvs, Darbojas, Pauze, Alarm un citi.` |  |
| T0892 | `Position` | `Pozīcija` | Position of the laser head. |
| T0893 | `Head position, or a warning such as not homed.` | `Galvas pozīcija vai brīdinājums, piemēram, nav noteikts sākums.` |  |
| T0894 | `<a>Tilt protection</a> is switched off.` | `<a>Sasvēršanas aizsardzība</a> ir izslēgta.` |  |
| T0895 | `Homes X and Y.` | `Atrod X un Y sākumu.` |  |
| T0896 | `Emergency stop. During a job it shows Cancel job with PAUSE or RESUME.` | `Avārijas apturēšana. Darba laikā redzams Atcelt darbu un PAUZE vai TURPINĀT.` |  |
| T0897 | `Bottom bar: <b>Control, Engrave, Files, Create, Settings, Help</b>.` | `Apakšējā josla: <b>Vadība, Gravēt, Faili, Izveide, Iestatījumi, Palīdzība</b>.` |  |
| T0898 | `Page` | `Lapa` |  |
| T0899 | `When it opens` | `Kad tā atveras` |  |
| T0900 | `Only connected and Idle, with no job and no laser on. Also locked during uploads, SD saves, page installs and with status reading off.` | `Tikai ar savienojumu un stāvoklī Brīvs, bez darba un ieslēgta lāzera. Bloķēta arī augšupielādes, SD saglabāšanas un lapas instalēšanas laikā un ar izslēgtu stāvokļa nolasīšanu.` |  |
| T0901 | `Only Idle or Alarm. Locked while anything runs.` | `Tikai stāvoklī Brīvs vai Alarm. Bloķēta, kamēr kaut kas darbojas.` |  |

### Help, section Control: move and light

| ID | English | Translation | Context |
|---|---|---|---|
| T0902 | `<b>From home</b> is the machine position. <b>From your zero</b> counts from the point you set.` | `<b>No sākuma</b> ir iekārtas pozīcija. <b>No jūsu nulles</b> skaita no jūsu iestatītā punkta.` |  |
| T0903 | `Arrows move one step per tap. Set the step for X and Y separately. There is no continuous movement.` | `Bultiņas ar katru pieskārienu pārvieto par vienu soli. X un Y soli iestata atsevišķi. Nepārtrauktas kustības nav.` |  |
| T0904 | `<b>Move speed</b> sets how fast the arrows and Go move the head.` | `<b>Kustības ātrums</b> nosaka, cik ātri bultiņas un Iet pārvieto galvu.` |  |
| T0905 | `<b>Go to position</b>: enter X and Y, press Go.` | `<b>Iet uz pozīciju</b>: ievadiet X un Y, nospiediet Iet.` |  |
| T0906 | `<b>Set your zero here</b> makes the current place your zero.` | `<b>Iestatīt savu nulli šeit</b> padara pašreizējo vietu par jūsu nulli.` |  |
| T0907 | `Every move is checked against the working area (default 55 x 55 mm). A move outside is refused, with the edge and the distance named. Not homed gives a warning only.` | `Katru kustību pārbauda pret darba laukumu (noklusējums 55 x 55 mm). Kustību ārpus tā atsaka, nosaucot malu un attālumu. Ja sākums nav noteikts, ir tikai brīdinājums.` |  |
| T0908 | `A weak dot to place your material. Default 1% for 4 seconds, never above 5%.` | `Vājš punkts materiāla novietošanai. Noklusējums 1% uz 4 sekundēm, nekad vairāk par 5%.` |  |
| T0909 | `The head trembles by 0.05 mm while the light is on. This is on purpose: the <a>tilt sensor</a> reacts only while the head moves.` | `Kamēr gaisma ir ieslēgta, galva trīc par 0,05 mm. Tas ir ar nolūku: <a>sasvēršanas sensors</a> reaģē tikai tad, kad galva kustas.` |  |
| T0910 | `<b>Laser off</b> switches the laser off.` | `<b>Izslēgt lāzeru</b> izslēdz lāzeru.` |  |
| T0911 | `Needs the laser to be unlocked.` | `Lāzeram jābūt atbloķētam.` |  |
| T0912 | `Shows the last line of the job log. <b>Open in Engrave</b> loads that file.` | `Rāda darbu žurnāla pēdējo rindu. <b>Atvērt sadaļā Gravēt</b> ielādē šo failu.` |  |

### Help, section Manual high-power laser

| ID | English | Translation | Context |
|---|---|---|---|
| T0913 | `For handheld engraving or cutting. The laser stays at full set power for the whole block.` | `Gravēšanai vai griešanai, turot iekārtu rokā. Lāzers visu bloka laiku strādā ar pilnu iestatīto jaudu.` |  |
| T0914 | `This mode is <b>locked after every start</b>, so it cannot be used by accident.` | `Šis režīms ir <b>bloķēts pēc katras ieslēgšanas</b>, lai to nevarētu lietot nejauši.` |  |
| T0915 | `Unlock` | `Atbloķēšana` |  |
| T0916 | `On Control, press the red <b>Open manual laser</b> button, then <b>Unlock manual laser</b>. The three <a>laser tests</a> must have passed before.` | `Sadaļā Vadība nospiediet sarkano pogu <b>Atvērt manuālo lāzeru</b>, tad <b>Atbloķēt manuālo lāzeru</b>. Pirms tam jābūt izturētām trim <a>lāzera pārbaudēm</a>.` |  |
| T0917 | `Read the safety warning and tick the box. If tilt protection is off, also type <b>confirm</b>.` | `Izlasiet drošības brīdinājumu un atzīmējiet lauciņu. Ja sasvēršanas aizsardzība ir izslēgta, ierakstiet arī <b>apstiprinu</b>.` |  |
| T0918 | `Press <b>Start light test</b>. The laser fires at 1% for 4 seconds where the head is, so put scrap material under it.` | `Nospiediet <b>Sākt gaismas pārbaudi</b>. Lāzers 4 sekundes darbojas ar 1% jaudu galvas atrašanās vietā, tāpēc palieciet zem tā nevajadzīgu materiālu.` |  |
| T0919 | `Answer if the laser came on and went off by itself. <b>No</b> locks the laser completely until the three tests pass again.` | `Atbildiet, vai lāzers ieslēdzās un izslēdzās pats. <b>Nē</b> pilnībā bloķē lāzeru, līdz atkal ir izturētas trīs pārbaudes.` |  |
| T0920 | `It locks again after` | `Tas atkal bloķējas pēc` |  |
| T0921 | `STOP or Cancel job, a restart or power-off, a lost connection, a page reload (also after opening Create or Help)` | `STOP vai Atcelt darbu, restarta vai strāvas izslēgšanas, zuduša savienojuma, lapas pārlādes (arī pēc Izveides vai Palīdzības atvēršanas)` |  |
| T0922 | `10 minutes without use, switching tilt protection off, or <b>Lock manual laser</b>` | `10 minūtēm bez lietošanas, sasvēršanas aizsardzības izslēgšanas vai <b>Bloķēt manuālo lāzeru</b>` |  |
| T0923 | `Use` | `Lietošana` |  |
| T0924 | `Set <b>Power</b> and <b>Block time</b>.` | `Iestatiet <b>Jauda</b> un <b>Bloka laiks</b>.` |  |
| T0925 | `Press <b>Start manual laser</b> and confirm.` | `Nospiediet <b>Sākt manuālo lāzeru</b> un apstipriniet.` |  |
| T0926 | `Press <b>Acknowledge</b> during the block to get another block. If you do not, the laser stops at the end.` | `Lai saņemtu vēl vienu bloku, bloka laikā nospiediet <b>Apstiprināt</b>. Ja to nedarāt, bloka beigās lāzers izslēdzas.` |  |
| T0927 | `The head stays where it is.` | `Galva paliek savā vietā.` |  |
| T0928 | `Above 30% a block is at most 10 seconds. Both limits are editable in Settings.` | `Virs 30% bloks nav garāks par 10 sekundēm. Abus ierobežojumus var mainīt sadaļā Iestatījumi.` |  |
| T0929 | `Power and time go back to 1% and 10 seconds after a reload.` | `Pēc pārlādes jauda un laiks atgriežas uz 1% un 10 sekundēm.` |  |
| T0930 | `A test without the laser is available.` | `Pieejama pārbaude bez lāzera.` |  |

### Help, section Tilt protection

| ID | English | Translation | Context |
|---|---|---|---|
| T0931 | `Stops the machine and turns the laser off when it is tilted. Switch it in Settings, under Machine.` | `Sasverot aptur iekārtu un izslēdz lāzeru. To pārslēdz sadaļā Iestatījumi, Iekārta.` |  |
| T0932 | `It reacts to the <b>angle</b> (setting $49, normally 15 degrees). Lifting the machine straight up does not trigger it.` | `Tā reaģē uz <b>leņķi</b> (iestatījums $49, parasti 15 grādi). Iekārtas pacelšana taisni uz augšu to neiedarbina.` |  |
| T0933 | `It reacts only <b>while the head moves</b>. The positioning light, manual laser and framing therefore move the head very slightly all the time. A file with the laser on during a wait (<code>G4</code>) is not protected during that wait.` | `Tā reaģē tikai tad, <b>kad galva kustas</b>. Tāpēc pozicionēšanas gaisma, manuālais lāzers un ierāmēšana visu laiku ļoti nedaudz kustina galvu. Ja failā lāzers ir ieslēgts gaidīšanas laikā (<code>G4</code>), šajā laikā aizsardzības nav.` |  |
| T0934 | `After it triggers, the connection drops for about 20 seconds. Set the machine down and press Home.` | `Pēc iedarbošanās savienojums pazūd uz aptuveni 20 sekundēm. Nolieciet iekārtu un nospiediet Sākums.` |  |
| T0935 | `In Settings, under Laser safety, press <b>Run tilt test</b>. The laser stays off, the head trembles for 30 seconds, and the machine must stop when you tilt it. Run it after a firmware change or when in doubt.` | `Sadaļā Iestatījumi, Lāzera drošība nospiediet <b>Veikt sasvēršanas pārbaudi</b>. Lāzers paliek izslēgts, galva 30 sekundes trīc, un, iekārtu sasverot, tai jāapstājas. Veiciet to pēc programmaparatūras maiņas vai šaubu gadījumā.` |  |
| T0936 | `On and off` | `Ieslēgšana un izslēgšana` |  |
| T0937 | `<b>Switching it off</b> needs a tick on the safety warning and the word <b>confirm</b>. It works only while the machine is idle.` | `<b>Lai to izslēgtu</b>, jāatzīmē drošības brīdinājums un jāieraksta vārds <b>apstiprinu</b>. Tas iespējams tikai tad, kad iekārta ir brīva.` |  |
| T0938 | `<b>Off is only for now.</b> The page switches it on again after a restart, a reload or a new connection, once the machine is idle, and tells you.` | `<b>Izslēgta tikai uz laiku.</b> Pēc restarta, pārlādes vai jauna savienojuma, tiklīdz iekārta ir brīva, lapa to atkal ieslēdz un par to paziņo.` |  |
| T0939 | `While it is off, the top block shows TILT OFF, and each engraving or ready job first asks for a tick on a warning.` | `Kamēr tā ir izslēgta, augšējā blokā redzams SASV. IZSL., un pirms katra gravēšanas vai gatavā darba jāatzīmē brīdinājums.` |  |
| T0940 | `If the setting could not be read, the page treats it as off.` | `Ja iestatījumu nevarēja nolasīt, lapa to uzskata par izslēgtu.` |  |
| T0941 | `The engraver itself remembers "off" even without power. Until this page is opened, a job started from another app runs without the protection.` | `Pats gravētājs atceras "izslēgts" arī bez strāvas. Līdz šīs lapas atvēršanai no citas lietotnes sākts darbs notiek bez aizsardzības.` |  |

### Help, section Laser lock and three tests

| ID | English | Translation | Context |
|---|---|---|---|
| T0942 | `The laser stays locked until three tests pass, in this order. Find them in Settings, under Laser safety.` | `Lāzers ir bloķēts, līdz izturētas trīs pārbaudes šādā secībā. Tās ir sadaļā Iestatījumi, Lāzera drošība.` |  |
| T0943 | `<b>Move</b>: the head moves to 25 / 25 and back. No laser.` | `<b>Kustība</b>: galva aiziet uz 25 / 25 un atpakaļ. Bez lāzera.` |  |
| T0944 | `<b>STOP</b>: a slow move that you stop. No laser. If STOP fails, the laser locks.` | `<b>STOP</b>: lēna kustība, ko jūs apturat. Bez lāzera. Ja STOP nedarbojas, lāzers tiek bloķēts.` |  |
| T0945 | `<b>Light</b>: 1% for 4 seconds. You confirm what you saw.` | `<b>Gaisma</b>: 1% uz 4 sekundēm. Jūs apstiprināt, ko redzējāt.` |  |
| T0946 | `<b>Lock the laser</b> locks it again. A saved ready job runs on other devices without these tests.` | `<b>Bloķēt lāzeru</b> to atkal bloķē. Saglabāts gatavs darbs citās ierīcēs darbojas bez šīm pārbaudēm.` |  |

### Help, section Engrave: run a job

| ID | English | Translation | Context |
|---|---|---|---|
| T0947 | `Pick a file` | `Faila izvēle` |  |
| T0948 | `Choose from the SD card list, <b>Last job</b>, or a favorite (★). Favorites are kept in this browser and in the backup file only.` | `Izvēlieties no SD kartes saraksta, <b>Pēdējais darbs</b> vai izlases (★). Izlase glabājas tikai šajā pārlūkā un rezerves kopijas failā.` |  |
| T0949 | `Preview and checks` | `Priekšskatījums un pārbaudes` |  |
| T0950 | `10 mm grid, job shape, box around it and head position. Can be hidden.` | `10 mm režģis, darba forma, rāmis ap to un galvas pozīcija. To var paslēpt.` |  |
| T0951 | `Shows job size, area size, estimated time and highest power in the file.` | `Rāda darba izmēru, laukuma izmēru, aptuveno laiku un lielāko jaudu failā.` |  |
| T0952 | `Files over 2 MB have no preview and no framing.` | `Failiem virs 2 MB nav priekšskatījuma un ierāmēšanas.` |  |
| T0953 | `The job is checked against the area. If it does not fit, change its place or size.` | `Darbu pārbauda pret laukumu. Ja tas neietilpst, mainiet vietu vai izmēru.` |  |
| T0954 | `Speed, power and presets` | `Ātrums, jauda un profili` |  |
| T0955 | `Speed and power are percent of the values in the file, from 10 to 200%.` | `Ātrums un jauda ir procenti no faila vērtībām, no 10 līdz 200%.` |  |
| T0956 | `A preset keeps speed, power and framing. Use, Save, Save as new, Delete.` | `Profils saglabā ātrumu, jaudu un ierāmēšanu. Izmantot, Saglabāt, Saglabāt kā jaunu, Dzēst.` |  |
| T0957 | `Traces the job position at positioning power before you engrave. Options show only when framing is ticked.` | `Pirms gravēšanas ar pozicionēšanas jaudu apvelk darba vietu. Iespējas redzamas tikai tad, ja ierāmēšana ir atzīmēta.` |  |
| T0958 | `Rectangle around the job.` | `Taisnstūris ap darbu.` |  |
| T0959 | `Outer shape of the paths.` | `Zīmējuma ārējā forma.` |  |
| T0960 | `Center lines.` | `Centra līnijas.` |  |
| T0961 | `Around the corners.` | `Apkārt pa stūriem.` |  |
| T0962 | `Back and forth along one axis, to line up the object.` | `Turp un atpakaļ pa vienu asi, lai izlīdzinātu priekšmetu.` |  |
| T0963 | `Set framing speed and passes. <b>Trace now</b> traces without starting. A trace that leaves the area is refused as a whole.` | `Iestatiet ierāmēšanas ātrumu un reizes. <b>Apvilkt tagad</b> apvelk, nesākot darbu. Ja kontūra iziet ārpus laukuma, to atsaka pilnībā.` |  |
| T0964 | `Start` | `Sākšana` |  |
| T0965 | `Press <b>Start engraving</b>: framing (if on), confirmation, overrides reset to 100%, your speed and power set, file runs.` | `Nospiediet <b>Sākt gravēšanu</b>: ierāmēšana (ja ieslēgta), apstiprinājums, korekcijas atpakaļ uz 100%, iestata jūsu ātrumu un jaudu, izpilda failu.` |  |
| T0966 | `While running` | `Darba laikā` |  |
| T0967 | `PAUSE and Cancel job. When paused: RESUME and Cancel job.` | `PAUZE un Atcelt darbu. Pauzē: TURPINĀT un Atcelt darbu.` |  |
| T0968 | `Progress, time and an approximate line number.` | `Norise, laiks un aptuvens rindas numurs.` |  |
| T0969 | `Speed and power can be changed. <b>Both back to 100%</b> resets them.` | `Ātrumu un jaudu var mainīt. <b>Abus atpakaļ uz 100%</b> tos atiestata.` |  |
| T0970 | `Framing is locked. When paused, you may move inside the area.` | `Ierāmēšana ir bloķēta. Pauzē drīkst pārvietoties laukuma robežās.` |  |
| T0971 | `A job started from another device is named as such.` | `Ja darbs sākts no citas ierīces, tas ir norādīts.` |  |
| T0972 | `Each finished job adds one line to <code>joblog.txt</code>.` | `Katrs pabeigts darbs pievieno vienu rindu failam <code>joblog.txt</code>.` |  |

### Help, section Ready jobs, quick start, QR codes

| ID | English | Translation | Context |
|---|---|---|---|
| T0973 | `A ready job is a copy of a file with speed, power and framing already built in. The original is not changed.` | `Gatavs darbs ir faila kopija, kurā jau iekļauts ātrums, jauda un ierāmēšana. Oriģināls netiek mainīts.` |  |
| T0974 | `On Engrave, set speed, power and framing.` | `Sadaļā Gravēt iestatiet ātrumu, jaudu un ierāmēšanu.` |  |
| T0975 | `Press <b>Save as ready job</b>. The laser must be unlocked.` | `Nospiediet <b>Saglabāt kā gatavu darbu</b>. Lāzeram jābūt atbloķētam.` |  |
| T0976 | `Choose Home before the job and the pause after framing. It is saved as <code>name_ready.nc</code>.` | `Izvēlieties, vai pirms darba noteikt sākumu, un pauzi pēc ierāmēšanas. To saglabā kā <code>name_ready.nc</code>.` |  |
| T0977 | `<b>Quick start</b> opens from Engrave, Files, or this link:` | `<b>Ātrais starts</b> atveras no Gravēt, Faili vai ar šo saiti:` |  |
| T0978 | `The link never starts the laser. Only the Start button does.` | `Saite nekad neieslēdz lāzeru. To dara tikai poga Sākt gravēšanu.` |  |
| T0979 | `<b>QR codes</b>: one joins the Wi-Fi, one opens the job. Each has text to copy, print and image. You type the Wi-Fi password once; it stays in that browser.` | `<b>QR kodi</b>: viens pievieno Wi-Fi, otrs atver darbu. Katram ir kopējams teksts, druka un attēls. Wi-Fi paroli ieraksta vienreiz; tā paliek šajā pārlūkā.` |  |
| T0980 | `Anyone with the Wi-Fi QR code or its text can join the engraver.` | `Ikviens, kam ir Wi-Fi QR kods vai tā teksts, var pievienoties gravētājam.` |  |

### Help, section Files: SD card

| ID | English | Translation | Context |
|---|---|---|---|
| T0981 | `<b>G-code</b> or <b>All files</b>, Refresh, folders.` | `<b>G-kods</b> vai <b>Visi faili</b>, Atsvaidzināt, mapes.` |  |
| T0982 | `Upload any file type. Replacing an existing name asks first.` | `Var augšupielādēt jebkura veida failu. Pirms esoša faila aizstāšanas jautā.` |  |
| T0983 | `Per file: Send to engrave, View, Download, Protect, Delete.` | `Katram failam: Sūtīt uz gravēšanu, Skatīt, Lejupielādēt, Aizsargāt, Dzēst.` |  |
| T0984 | `Select all, Deselect, delete many. Protected files are skipped.` | `Atlasīt visus, Noņemt atlasi, dzēst vairākus. Aizsargātos failus izlaiž.` |  |
| T0985 | `New files are not protected by default.` | `Jauni faili sākumā nav aizsargāti.` |  |
| T0986 | `Tap a Ready file to open quick start or QR codes.` | `Pieskarieties failam ar atzīmi Gatavs, lai atvērtu ātro startu vai QR kodus.` |  |
| T0987 | `Draft files (<code>.t1p</code>) show only under All files.` | `Melnrakstu faili (<code>.t1p</code>) redzami tikai skatā Visi faili.` |  |
| T0988 | `The engraver runs G-code files with the <code>.nc</code> extension.` | `Gravētājs izpilda G-koda failus ar paplašinājumu <code>.nc</code>.` |  |

### Help, section Create: make a .nc file

| ID | English | Translation | Context |
|---|---|---|---|
| T0989 | `For drafts from pictures, text and basic shapes. It is not a full vector editor. Home and STOP are at the top (Cancel job and PAUSE during a job). <b>Main page</b> and <b>Review and save</b> are at the bottom.` | `Melnrakstiem no attēliem, teksta un vienkāršām formām. Tas nav pilns vektoru redaktors. Sākums un STOP ir augšā (darba laikā Atcelt darbu un PAUZE). <b>Galvenā lapa</b> un <b>Pārskatīt un saglabāt</b> ir apakšā.` |  |
| T0990 | `Screen` | `Ekrāns` |  |
| T0991 | `The preview stays at the top. Drag an object to move it, drag its corners to resize it. The line under it shows the size, or in red which edge is crossed.` | `Priekšskatījums paliek augšā. Velciet objektu, lai to pārvietotu, un velciet stūrus, lai mainītu izmēru. Rinda zem tā rāda izmēru vai sarkanā krāsā malu, kas ir šķērsota.` |  |
| T0992 | `<b>+ Image</b>, <b>+ Text</b>, <b>+ Shape</b> add objects. Tap an object button to pick it. On a small screen these share one row that scrolls sideways.` | `<b>+ Attēls</b>, <b>+ Teksts</b>, <b>+ Forma</b> pievieno objektus. Pieskarieties objekta pogai, lai to izvēlētos. Mazā ekrānā tās ir vienā rindā, ko ritina uz sāniem.` |  |
| T0993 | `Four tabs: <b>Edit</b>, <b>Output</b>, <b>Laser</b>, <b>Draft</b>. Scroll inside a tab to see all of it.` | `Četras cilnes: <b>Labot</b>, <b>Izvade</b>, <b>Lāzers</b>, <b>Melnraksts</b>. Lai redzētu visu, ritiniet cilnes saturu.` |  |
| T0994 | `<b>Undo</b> brings back deleted objects (the last 10). It does not undo other changes.` | `<b>Atsaukt</b> atgriež izdzēstos objektus (pēdējos 10). Citas izmaiņas tas neatsauc.` |  |
| T0995 | `Edit: the picked object` | `Labot: izvēlētais objekts` |  |
| T0996 | `<b>Text</b>: wording, font from your device, bold, italic, letter height, left, center or right, place, duplicate, delete.` | `<b>Teksts</b>: saturs, fonts no jūsu ierīces, treknraksts, slīpraksts, burtu augstums, pa kreisi, centrā vai pa labi, vieta, dublēt, dzēst.` |  |
| T0997 | `<b>Picture</b>: width, height, place, keep proportions, Fit to area, Center, Rotate 90°, duplicate, delete.` | `<b>Attēls</b>: platums, augstums, vieta, saglabāt proporcijas, Ietilpināt laukumā, Centrs, Pagriezt par 90°, dublēt, dzēst.` |  |
| T0998 | `<b>Shape</b>: rectangle, ellipse, line, polygon or star, corner radius or number of corners, then size and place as for a picture.` | `<b>Forma</b>: taisnstūris, elipse, līnija, daudzstūris vai zvaigzne, stūra rādiuss vai stūru skaits, tad izmērs un vieta kā attēlam.` |  |
| T0999 | `To paste a picture, use the paste box. It shows when nothing or a picture is picked. SVG, JPG or PNG, up to 40 MB, SVG up to 3 MB.` | `Lai ielīmētu attēlu, izmantojiet ielīmēšanas lauku. Tas redzams, kad nekas nav izvēlēts vai ir izvēlēts attēls. SVG, JPG vai PNG, līdz 40 MB, SVG līdz 3 MB.` |  |
| T1000 | `Output: how the picked object is engraved` | `Izvade: kā izvēlēto objektu gravē` |  |
| T1001 | `<b>Filled</b> is engraved line by line. <b>Outline</b> makes the laser follow the edges. A line shape can only be an outline.` | `<b>Aizpildīts</b> tiek gravēts rindu pa rindai. <b>Kontūra</b> liek lāzeram sekot malām. Līnija var būt tikai kontūra.` |  |
| T1002 | `Pictures, Filled: grayscale or black and white (with threshold), brightness, contrast, invert.` | `Attēli, Aizpildīts: pelēktoņi vai melnbalts (ar slieksni), spilgtums, kontrasts, invertēt.` |  |
| T1003 | `Pictures, Outline: trace threshold, smoothing, ignore small specks, brightness, contrast, invert. SVG files can use the drawing's own lines.` | `Attēli, Kontūra: kontūras slieksnis, izlīdzināšana, sīku punktu izlaišana, spilgtums, kontrasts, invertēt. SVG failiem var izmantot zīmējuma paša līnijas.` |  |
| T1004 | `Laser: the whole file` | `Lāzers: viss fails` |  |
| T1005 | `Laser module (1.6 W or 0.5 W), speed, power and line spacing (0.05 to 0.5 mm, for filled parts).` | `Lāzera modulis (1,6 W vai 0,5 W), ātrums, jauda un līniju atstatums (0,05 līdz 0,5 mm, aizpildītām daļām).` |  |
| T1006 | `Last values are remembered for each module. Test on scrap first.` | `Katram modulim tiek atcerētas pēdējās vērtības. Vispirms izmēģiniet uz nevajadzīga materiāla.` |  |
| T1007 | `One speed and power per file. For different settings, save separate files.` | `Vienā failā ir viens ātrums un viena jauda. Atšķirīgiem iestatījumiem saglabājiet atsevišķus failus.` |  |
| T1008 | `Save the engraving file` | `Gravēšanas faila saglabāšana` |  |
| T1009 | `<b>Review and save</b> is off while an object is outside the area.` | `<b>Pārskatīt un saglabāt</b> nav pieejams, kamēr kāds objekts ir ārpus laukuma.` |  |
| T1010 | `Then press <b>Save to SD card</b> at the bottom, or Download to this device. <b>Design</b> goes back. An existing name gets a number; nothing is overwritten.` | `Tad apakšā nospiediet <b>Saglabāt SD kartē</b> vai Lejupielādēt šajā ierīcē. <b>Zīmējums</b> ved atpakaļ. Aizņemtam nosaukumam pievieno numuru; nekas netiek pārrakstīts.` |  |
| T1011 | `A file over 3 MB can take minutes to upload. A wider line spacing makes it smaller.` | `Failu virs 3 MB var augšupielādēt vairākas minūtes. Lielāks līniju atstatums to samazina.` |  |
| T1012 | `Saving does not start the laser. <b>Send to engrave</b> only opens the file.` | `Saglabāšana neieslēdz lāzeru. <b>Sūtīt uz gravēšanu</b> tikai atver failu.` |  |
| T1013 | `Draft tab (.t1p files)` | `Cilne Melnraksts (.t1p faili)` |  |
| T1014 | `<b>Save draft</b> keeps the objects for later editing. A draft is not an engraving file.` | `<b>Saglabāt melnrakstu</b> saglabā objektus vēlākai labošanai. Melnraksts nav gravēšanas fails.` |  |
| T1015 | `<b>Open draft</b> reads the SD card: <b>Edit original</b> overwrites it on the next save, <b>Open a copy</b> keeps it. <b>Open from this device</b> and <b>Download to this device</b> use your phone or PC.` | `<b>Atvērt melnrakstu</b> nolasa SD karti: <b>Labot oriģinālu</b> to nākamajā saglabāšanā pārraksta, <b>Atvērt kopiju</b> to saglabā. <b>Atvērt no šīs ierīces</b> un <b>Lejupielādēt šajā ierīcē</b> izmanto jūsu tālruni vai datoru.` |  |
| T1016 | `While the machine works, a draft is kept in this browser and copied to the SD card when Create is open and the machine is idle.` | `Kamēr iekārta strādā, melnraksts glabājas šajā pārlūkā un tiek kopēts SD kartē, kad Izveide ir atvērta un iekārta ir brīva.` |  |
| T1017 | `Leaving with unsaved changes asks first. Create starts empty next time.` | `Ja ir nesaglabātas izmaiņas, pirms aiziešanas tiek jautāts. Nākamreiz Izveide sākas tukša.` |  |

### Help, section Settings and console

| ID | English | Translation | Context |
|---|---|---|---|
| T1018 | `Lines sent and received with time stamps. Pause, Clear, full screen.` | `Nosūtītās un saņemtās rindas ar laiku. Pauze, Notīrīt, Pilnekrāns.` |  |
| T1019 | `Command field with Send.` | `Komandas lauks ar pogu Sūtīt.` |  |
| T1020 | `Status reading: every second, every 3 seconds, or off.` | `Stāvokļa nolasīšana: katru sekundi, ik pēc 3 sekundēm vai izslēgta.` |  |
| T1021 | `Show status readings; read the SD card on connect.` | `Rādīt stāvokļa nolasījumus; savienojoties nolasīt SD karti.` |  |
| T1022 | `Command table.` | `Komandu tabula.` |  |
| T1023 | `Console commands skip the working area check and the power confirmation.` | `Konsoles komandas apiet darba laukuma pārbaudi un jaudas apstiprinājumu.` |  |
| T1024 | `Area width and depth, slowest and fastest move.` | `Laukuma platums un dziļums, lēnākā un ātrākā kustība.` |  |
| T1025 | `<a>Tilt protection</a>. Switching it off is only for now.` | `<a>Sasvēršanas aizsardzība</a>. Izslēgta tikai uz laiku.` |  |
| T1026 | `Power and time limits, the three tests, the tilt test, Lock the laser, and if manual mode is locked.` | `Jaudas un laika ierobežojumi, trīs pārbaudes, sasvēršanas pārbaude, Bloķēt lāzeru un ziņa, vai manuālais režīms ir bloķēts.` |  |
| T1027 | `Changes apply at once but stay in this browser until you press <b>Save</b> (SD card). <b>Restore</b> reads them back.` | `Izmaiņas darbojas uzreiz, bet paliek šajā pārlūkā, līdz nospiežat <b>Saglabāt</b> (SD karte). <b>Atjaunot</b> tās nolasa atpakaļ.` |  |
| T1028 | `Changed values are marked and can be set back to default.` | `Mainītās vērtības ir iezīmētas, un tām var atjaunot noklusējumu.` |  |
| T1029 | `Backup file: settings, presets, favorites and framing choice.` | `Rezerves kopijas fails: iestatījumi, profili, izlase un ierāmēšanas izvēle.` |  |
| T1030 | `Page and firmware version.` | `Lapas un programmaparatūras versija.` |  |
| T1031 | `<b>Back up page</b>, <b>Install new page</b>, <b>Roll back</b>. These are for the main page.` | `<b>Kopēt lapu rezervei</b>, <b>Instalēt jaunu lapu</b>, <b>Atjaunot iepriekšējo</b>. Tie attiecas uz galveno lapu.` |  |
| T1032 | `Files in the controller storage: list, upload, delete. Use it to update <code>create.html.gz</code> and <code>help.html.gz</code>.` | `Faili kontrollera atmiņā: saraksts, augšupielāde, dzēšana. Izmantojiet to, lai atjauninātu <code>create.html.gz</code> un <code>help.html.gz</code>.` |  |
| T1033 | `Deleting <code>index.html.gz</code> removes the main page. See <a>Recovery</a>.` | `Izdzēšot <code>index.html.gz</code>, pazūd galvenā lapa. Skatiet <a>Atkopšana</a>.` |  |

### Help, section All restrictions

| ID | English | Translation | Context |
|---|---|---|---|
| T1034 | `Item` | `Kas` | Table heading: what is limited. |
| T1035 | `Limit` | `Ierobežojums` |  |
| T1036 | `Working area` | `Darba laukums` |  |
| T1037 | `55 x 55 mm from front-left home` | `55 x 55 mm no priekšējā kreisā sākuma stūra` |  |
| T1038 | `up to 1000 mm/min` | `līdz 1000 mm/min` |  |
| T1039 | `Power scale` | `Jaudas skala` |  |
| T1040 | `S0 to S1000 (1% = S10)` | `S0 līdz S1000 (1% = S10)` |  |
| T1041 | `5% at most` | `ne vairāk par 5%` |  |
| T1042 | `Manual block` | `Manuālais bloks` |  |
| T1043 | `above 30%: 10 s at most (editable)` | `virs 30%: ne vairāk par 10 s (maināms)` |  |
| T1044 | `Job overrides` | `Darba korekcijas` |  |
| T1045 | `10 to 200%` | `10 līdz 200%` |  |
| T1046 | `Preview and framing` | `Priekšskatījums un ierāmēšana` |  |
| T1047 | `files up to 2 MB` | `faili līdz 2 MB` |  |
| T1048 | `Create pictures` | `Izveides attēli` |  |
| T1049 | `40 MB at most, SVG 3 MB` | `ne vairāk par 40 MB, SVG 3 MB` |  |
| T1050 | `Z axis` | `Z ass` |  |
| T1051 | `not controlled, focus by hand` | `netiek vadīta, fokusē ar roku` |  |
| T1052 | `Soft limits` | `Programmas robežas` |  |
| T1053 | `off in the controller ($20=0). The page checks its own moves, not console commands.` | `kontrollerī izslēgtas ($20=0). Lapa pārbauda savas kustības, bet ne konsoles komandas.` |  |
| T1054 | `locked until three tests pass` | `bloķēts, līdz izturētas trīs pārbaudes` |  |
| T1055 | `locked after every start and after 10 minutes without use` | `bloķēts pēc katras ieslēgšanas un pēc 10 minūtēm bez lietošanas` |  |
| T1056 | `only when Idle` | `tikai stāvoklī Brīvs` |  |
| T1057 | `only Idle or Alarm` | `tikai stāvoklī Brīvs vai Alarm` |  |
| T1058 | `Commands` | `Komandas` |  |
| T1059 | `one at a time, 8 s timeout, 20 waiting at most` | `pa vienai, 8 s noildze, rindā ne vairāk par 20` |  |
| T1060 | `Known gaps` | `Zināmie trūkumi` |  |
| T1061 | `The line number during a job and on pause is approximate.` | `Rindas numurs darba laikā un pauzē ir aptuvens.` |  |
| T1062 | `STOP works only while your device is on the engraver Wi-Fi.` | `STOP darbojas tikai tad, kad jūsu ierīce ir gravētāja Wi-Fi tīklā.` |  |
| T1063 | `No message about which device started a run.` | `Nav ziņojuma par to, kura ierīce sāka darbu.` |  |
| T1064 | `A job is not logged if the page is closed.` | `Ja lapa ir aizvērta, darbs netiek ierakstīts žurnālā.` |  |
| T1065 | `Favorites are not saved on the SD card.` | `Izlase netiek saglabāta SD kartē.` |  |

### Help, section Troubleshooting

| ID | English | Translation | Context |
|---|---|---|---|
| T1066 | `Problem` | `Problēma` |  |
| T1067 | `What to do` | `Ko darīt` |  |
| T1068 | `Wait until Idle. After an alarm, home on the main page. Turn status reading on.` | `Pagaidiet stāvokli Brīvs. Pēc trauksmes galvenajā lapā nospiediet Sākums. Ieslēdziet stāvokļa nolasīšanu.` |  |
| T1069 | `Check you are on the engraver Wi-Fi. Turn off automatic switching to other networks. Reload.` | `Pārbaudiet, vai esat gravētāja Wi-Fi tīklā. Izslēdziet automātisko pāreju uz citiem tīkliem. Pārlādējiet lapu.` |  |
| T1070 | `Lost after STOP` | `Pēc STOP nav savienojuma` |  |
| T1071 | `Wait about 20 seconds.` | `Pagaidiet aptuveni 20 sekundes.` |  |
| T1072 | `Laser will not stop` | `Lāzers neizslēdzas` |  |
| T1073 | `Switch the power off.` | `Izslēdziet strāvu.` |  |
| T1074 | `Strange behaviour after an update` | `Dīvaina darbība pēc atjaunināšanas` |  |
| T1075 | `Clear the browser cache and reload.` | `Notīriet pārlūka kešatmiņu un pārlādējiet lapu.` |  |
| T1076 | `Move refused` | `Kustība atteikta` |  |
| T1077 | `Home, check the area size in Settings.` | `Nospiediet Sākums, pārbaudiet laukuma izmēru sadaļā Iestatījumi.` |  |
| T1078 | `Laser buttons locked` | `Lāzera pogas ir bloķētas` |  |
| T1079 | `Pass the three tests.` | `Izturiet trīs pārbaudes.` |  |
| T1080 | `Manual laser is locked again` | `Manuālais lāzers atkal ir bloķēts` |  |
| T1081 | `Normal after STOP, a restart, a reload or 10 minutes without use. Unlock it with the light test.` | `Normāli pēc STOP, restarta, pārlādes vai 10 minūtēm bez lietošanas. Atbloķējiet to ar gaismas pārbaudi.` |  |
| T1082 | `Tilt protection came back on` | `Sasvēršanas aizsardzība atkal ieslēdzās` |  |
| T1083 | `Normal after a restart, a reload or a new connection.` | `Normāli pēc restarta, pārlādes vai jauna savienojuma.` |  |
| T1084 | `See <a>Recovery</a>.` | `Skatiet <a>Atkopšana</a>.` |  |
| T1085 | `Laser does not fire with M3` | `Lāzers nedarbojas ar M3` |  |
| T1086 | `In laser mode, M3 alone does not fire. It needs an active G1 move. G0 never fires.` | `Lāzera režīmā M3 viens pats lāzeru neieslēdz. Vajadzīga aktīva G1 kustība. G0 lāzeru neieslēdz nekad.` |  |
| T1087 | `Alarm codes` | `Trauksmju (ALARM) kodi` |  |
| T1088 | `Standard GRBL 1.1 meanings, not tested on this machine.` | `Standarta GRBL 1.1 nozīmes, šajā iekārtā nav pārbaudītas.` |  |
| T1089 | `Limit switch hit` | `Nospiests gala slēdzis` |  |
| T1090 | `Move target outside travel` | `Kustības mērķis ir ārpus gājiena` |  |
| T1091 | `Reset while moving, position may be lost` | `Atiestate kustības laikā, pozīcija var būt zudusi` |  |
| T1092 | `Probe failed` | `Tauste neizdevās` |  |
| T1093 | `Homing reset` | `Sākuma meklēšana atiestatīta` |  |
| T1094 | `Door opened while homing` | `Sākuma meklēšanas laikā atvērtas durvis` |  |
| T1095 | `Homing could not leave the switch` | `Sākuma meklēšana neatbrīvoja slēdzi` |  |
| T1096 | `Homing could not find the switch` | `Sākuma meklēšana neatrada slēdzi` |  |
| T1097 | `After an alarm, press Home again.` | `Pēc trauksmes vēlreiz nospiediet Sākums.` |  |

### Help, section Languages

| ID | English | Translation | Context |
|---|---|---|---|
| T1098 | `Choose the language in Settings, at the top. It counts for the main page, Create and Help in this browser. The page reloads, so do it while the machine is idle.` | `Valodu izvēlieties sadaļā Iestatījumi, pašā augšā. Tā šajā pārlūkā attiecas uz galveno lapu, Izveidi un Palīdzību. Lapa tiek pārlādēta, tāpēc dariet to, kad iekārta ir brīva.` |  |
| T1099 | `English is built in. Every other language is one file in the controller storage, for example <code>lang-lv.json.gz</code>.` | `Angļu valoda ir iebūvēta. Katra cita valoda ir viens fails kontrollera atmiņā, piemēram, <code>lang-lv.json.gz</code>.` |  |
| T1100 | `<b>Add a language file</b> checks the file, stores it and switches to it.` | `<b>Pievienot valodas failu</b> pārbauda failu, saglabā to un pārslēdz valodu.` |  |
| T1101 | `A text without a translation stays in English. The button STOP is always in English.` | `Teksts bez tulkojuma paliek angļu valodā. Poga STOP vienmēr ir angļu valodā.` |  |
| T1102 | `<b>EN</b> next to a warning shows the English original.` | `<b>EN</b> blakus brīdinājumam parāda angļu oriģinālu.` |  |
| T1103 | `Make a translation` | `Kā izveidot tulkojumu` |  |
| T1104 | `Copy an existing language file, change <code>code</code>, <code>name</code> and <code>translator</code>, and translate the text on the right side of each line. Keep the left side, <code>{0}</code> and the tags as they are. No page code has to be changed.` | `Nokopējiet esošu valodas failu, nomainiet <code>code</code>, <code>name</code> un <code>translator</code> un iztulkojiet tekstu katras rindas labajā pusē. Kreiso pusi, <code>{0}</code> un tagus nemainiet. Lapas kods nav jāmaina.` | Example: `Copy an existing language file, change <code>code</code>, <code>name</code> and <code>translator</code>, and translate the text on the right side of each line. Keep the left side, <code>{0}</code> and the tags as they are. No page code has to be changed.`. |

### Help, section G-code commands

| ID | English | Translation | Context |
|---|---|---|---|
| T1105 | `M3 and M4 control the laser. Use them in files, not typed by hand.` | `M3 un M4 vada lāzeru. Lietojiet tos failos, nerakstiet ar roku.` |  |
| T1106 | `Code` | `Kods` |  |
| T1107 | `Meaning` | `Nozīme` |  |
| T1108 | `Fast move, laser does not fire` | `Ātra kustība, lāzers nedarbojas` |  |
| T1109 | `Move at feed F (mm/min), laser fires here` | `Kustība ar ātrumu F (mm/min), lāzers darbojas` |  |
| T1110 | `Arcs, clockwise and counter-clockwise` | `Loki, pulksteņrādītāja virzienā un pretēji` |  |
| T1111 | `Wait 4 seconds` | `Gaidīt 4 sekundes` |  |
| T1112 | `Inches, millimetres` | `Collas, milimetri` |  |
| T1113 | `Absolute, relative positions` | `Absolūtas, relatīvas pozīcijas` |  |
| T1114 | `Count the current place as zero` | `Skaitīt pašreizējo vietu kā nulli` |  |
| T1115 | `Remove that zero` | `Noņemt šo nulli` |  |
| T1116 | `Feed in units per minute` | `Ātrums vienībās minūtē` |  |
| T1117 | `Save the current place as work zero` | `Saglabāt pašreizējo vietu kā darba nulli` |  |
| T1118 | `Laser on, constant power (10%)` | `Lāzers ieslēgts, nemainīga jauda (10%)` |  |
| T1119 | `Laser on, power follows speed` | `Lāzers ieslēgts, jauda seko ātrumam` |  |
| T1120 | `G2, G3, G20 and G10 are standard GRBL. The rest are used by this page or listed by Hanboost.` | `G2, G3, G20 un G10 ir standarta GRBL. Pārējos lieto šī lapa vai norāda Hanboost.` |  |
| T1121 | `Light test file (example)` | `Gaismas pārbaudes fails (piemērs)` |  |
| T1122 | `This is the Hanboost app's light test: 1% for 4 seconds. Always end a file with M5.` | `Šī ir Hanboost lietotnes gaismas pārbaude: 1% uz 4 sekundēm. Failu vienmēr beidziet ar M5.` |  |
| T1123 | `During <code>G4</code> the tilt sensor does nothing. The page's own light and manual files therefore use very small moves (<code>G1 X0.05 F40</code>, <code>G1 X0</code>, repeated) instead of <code>G4</code>. They also have <code>G92 X0 Y0</code> after G94. The firmware sends the head to zero when a file ends, so this keeps it in place. <code>G92.1</code> follows after the run.` | `<code>G4</code> laikā sasvēršanas sensors neko nedara. Tāpēc lapas gaismas un manuālie faili <code>G4</code> vietā izmanto ļoti mazas kustības (<code>G1 X0.05 F40</code>, <code>G1 X0</code>, atkārtoti). Tajos pēc G94 ir arī <code>G92 X0 Y0</code>. Faila beigās programmaparatūra sūta galvu uz nulli, tāpēc šādi tā paliek vietā. Pēc izpildes seko <code>G92.1</code>.` |  |

### Help, section Controller commands

| ID | English | Translation | Context |
|---|---|---|---|
| T1124 | `Information and movement` | `Informācija un kustība` |  |
| T1125 | `Status and position` | `Stāvoklis un pozīcija` |  |
| T1126 | `All settings` | `Visi iestatījumi` |  |
| T1127 | `Firmware info` | `Programmaparatūras informācija` |  |
| T1128 | `Move by a distance` | `Pārvietot par attālumu` |  |
| T1129 | `Move to a position` | `Pārvietot uz pozīciju` |  |
| T1130 | `Tilt protection on / off. The engraver stores it, but the page switches it on again` | `Sasvēršanas aizsardzība ieslēgta / izslēgta. Gravētājs to saglabā, bet lapa to atkal ieslēdz` |  |
| T1131 | `Unlock an alarm` | `Atbloķēt trauksmi` |  |
| T1132 | `Offsets, modes, startup lines` | `Nobīdes, režīmi, sākuma rindas` |  |
| T1133 | `Realtime characters` | `Reāllaika rakstzīmes` |  |
| T1134 | `Resume` | `Turpināt` |  |
| T1135 | `Reset, stops everything` | `Atiestate, aptur visu` |  |
| T1136 | `Speed: reset, +10, -10, +1, -1` | `Ātrums: atiestate, +10, -10, +1, -1` |  |
| T1137 | `Power: reset, +10, -10, +1, -1` | `Jauda: atiestate, +10, -10, +1, -1` |  |
| T1138 | `ESP commands` | `ESP komandas` |  |
| T1139 | `Only [ESP800] and [ESP220] are used by this page. The others come from the stock page; their meaning is not tested.` | `Šī lapa lieto tikai [ESP800] un [ESP220]. Pārējās ir no rūpnīcas lapas; to nozīme nav pārbaudīta.` |  |
| T1140 | `Firmware and connection info` | `Programmaparatūras un savienojuma informācija` |  |
| T1141 | `<b>Runs</b> a file from the SD card. The laser may fire.` | `<b>Izpilda</b> failu no SD kartes. Lāzers var ieslēgties.` |  |
| T1142 | `SD card status` | `SD kartes stāvoklis` |  |
| T1143 | `List settings` | `Iestatījumu saraksts` |  |
| T1144 | `Change a setting` | `Mainīt iestatījumu` |  |
| T1145 | `Wi-Fi network list` | `Wi-Fi tīklu saraksts` |  |
| T1146 | `System status` | `Sistēmas stāvoklis` |  |
| T1147 | `Seen in the stock page, purpose not confirmed` | `Redzēta rūpnīcas lapā, mērķis nav apstiprināts` |  |
| T1148 | `Restart the controller` | `Restartēt kontrolleri` |  |
| T1149 | `Main $ settings` | `Galvenie $ iestatījumi` |  |
| T1150 | `Setting` | `Iestatījums` |  |
| T1151 | `This machine` | `Šī iekārta` |  |
| T1152 | `$10 status report mask` | `$10 stāvokļa ziņojuma maska` |  |
| T1153 | `$20 soft limits` | `$20 programmas robežas` |  |
| T1154 | `0 (off)` | `0 (izslēgts)` |  |
| T1155 | `$21 hard limits` | `$21 aparatūras robežas` |  |
| T1156 | `1 (on)` | `1 (ieslēgts)` |  |
| T1157 | `$22 homing` | `$22 sākuma meklēšana` |  |
| T1158 | `$23 homing direction` | `$23 sākuma meklēšanas virziens` |  |
| T1159 | `$30 / $31 power max / min` | `$30 / $31 jauda maks. / min.` |  |
| T1160 | `$32 laser mode` | `$32 lāzera režīms` |  |
| T1161 | `$42 tilt protection` | `$42 sasvēršanas aizsardzība` |  |
| T1162 | `1 on, 0 off` | `1 ieslēgta, 0 izslēgta` |  |
| T1163 | `$110 / $111 max speed` | `$110 / $111 lielākais ātrums` |  |
| T1164 | `$130 / $131 / $132 travel` | `$130 / $131 / $132 gājiens` |  |
| T1165 | `Write down the output of <code>$$</code> before you change any setting.` | `Pirms mainīt kādu iestatījumu, pierakstiet <code>$$</code> izvadi.` |  |

### Help, section HTTP links: GET and POST

| ID | English | Translation | Context |
|---|---|---|---|
| T1166 | `Base address: <code>http://192.168.4.1</code>. Uploads use <b>POST</b>. No PUT request is known for this firmware. Deleting is a GET link, so opening it deletes at once.` | `Pamatadrese: <code>http://192.168.4.1</code>. Augšupielādei izmanto <b>POST</b>. Šai programmaparatūrai nav zināms neviens PUT pieprasījums. Dzēšana ir GET saite, tāpēc tās atvēršana dzēš uzreiz.` |  |
| T1167 | `Encode special characters: <code>$</code> = %24, space = %20, <code>#</code> = %23, <code>?</code> = %3F, <code>!</code> = %21, reset = %18. Replies arrive on the websocket (address from [ESP800], subprotocol <code>arduino</code>).` | `Kodējiet īpašās rakstzīmes: <code>$</code> = %24, atstarpe = %20, <code>#</code> = %23, <code>?</code> = %3F, <code>!</code> = %21, atiestate = %18. Atbildes pienāk websocket savienojumā (adrese no [ESP800], apakšprotokols <code>arduino</code>).` |  |
| T1168 | `The stock page uses <code>/command?commandText=</code> and <code>/command_silent?commandText=</code>.` | `Rūpnīcas lapa izmanto <code>/command?commandText=</code> un <code>/command_silent?commandText=</code>.` |  |
| T1169 | `SD card: /upload` | `SD karte: /upload` |  |
| T1170 | `Controller storage: /files` | `Kontrollera atmiņa: /files` |  |
| T1171 | `<code>/upload</code> is the SD card. <code>/files</code> is the controller storage with the web pages. Do not mix them up. Createdir and deletedir are not used by this page.` | `<code>/upload</code> ir SD karte. <code>/files</code> ir kontrollera atmiņa ar tīmekļa lapām. Nesajauciet tās. Createdir un deletedir šī lapa nelieto.` |  |
| T1172 | `Pages` | `Lapas` |  |
| T1173 | `The stock page also uses <code>/login</code>. This setup has no login.` | `Rūpnīcas lapa izmanto arī <code>/login</code>. Šeit pieteikšanās nav.` |  |

### Help, section curl commands

| ID | English | Translation | Context |
|---|---|---|---|
| T1174 | `For a PC on the engraver Wi-Fi. In Windows PowerShell type <code>curl.exe</code> instead of <code>curl</code>.` | `Datoram gravētāja Wi-Fi tīklā. Windows PowerShell rakstiet <code>curl.exe</code>, nevis <code>curl</code>.` |  |
| T1175 | `Delete a file from controller storage` | `Dzēst failu no kontrollera atmiņas` |  |
| T1176 | `List controller storage` | `Kontrollera atmiņas saraksts` |  |
| T1177 | `Upload to controller storage` | `Augšupielādēt kontrollera atmiņā` |  |
| T1178 | `Replace SIZE with the file size in bytes. Keep this field order.` | `SIZE vietā rakstiet faila lielumu baitos. Saglabājiet šo lauku secību.` |  |
| T1179 | `SD card: list, delete, upload, download` | `SD karte: saraksts, dzēšana, augšupielāde, lejupielāde` |  |
| T1180 | `Send a command` | `Nosūtīt komandu` |  |
| T1181 | `Laser off:` | `Izslēgt lāzeru:` |  |
| T1182 | `Emergency stop (then send laser off):` | `Avārijas apturēšana (pēc tam nosūtiet lāzera izslēgšanu):` |  |
| T1183 | `The delete command is the recorded recovery method. The upload commands follow the page's request format and are not tested with curl.` | `Dzēšanas komanda ir pierakstītais atkopšanas veids. Augšupielādes komandas atbilst lapas pieprasījumu formātam un ar curl nav pārbaudītas.` |  |

### Help, section Files the pages use

| ID | English | Translation | Context |
|---|---|---|---|
| T1184 | `Controller storage` | `Kontrollera atmiņa` |  |
| T1185 | `Main page` | `Galvenā lapa` |  |
| T1186 | `Create page` | `Izveides lapa` |  |
| T1187 | `This page` | `Šī lapa` |  |
| T1188 | `One language, for example lv` | `Viena valoda, piemēram, lv` |  |
| T1189 | `SD card` | `SD karte` |  |
| T1190 | `Saved settings` | `Saglabātie iestatījumi` |  |
| T1191 | `Presets` | `Profili` |  |
| T1192 | `Protected file list, hidden` | `Aizsargāto failu saraksts, paslēpts` |  |
| T1193 | `Main page backup` | `Galvenās lapas rezerves kopija` |  |
| T1194 | `One line per job` | `Viena rinda katram darbam` |  |
| T1195 | `Temporary laser file, deleted after use` | `Pagaidu lāzera fails, pēc lietošanas dzēsts` |  |
| T1196 | `Create project files` | `Izveides projektu faili` |  |

### Help, section Recovery

| ID | English | Translation | Context |
|---|---|---|---|
| T1197 | `Main page broken` | `Galvenā lapa ir bojāta` |  |
| T1198 | `If Settings still opens, press <b>Roll back</b>.` | `Ja Iestatījumi vēl atveras, nospiediet <b>Atjaunot iepriekšējo</b>.` |  |
| T1199 | `If not, join the engraver Wi-Fi on a PC and delete the page with the <a>curl delete command</a>.` | `Ja ne, ar datoru pievienojieties gravētāja Wi-Fi un izdzēsiet lapu ar <a>curl dzēšanas komandu</a>.` |  |
| T1200 | `Reload <code>http://192.168.4.1</code>. The controller should offer an upload screen.` | `Pārlādējiet <code>http://192.168.4.1</code>. Kontrollerim jāparāda augšupielādes ekrāns.` |  |
| T1201 | `Upload a working <code>index.html.gz</code>.` | `Augšupielādējiet strādājošu <code>index.html.gz</code>.` |  |
| T1202 | `Keep a copy of a working <code>index.html.gz</code> on your PC. The SD card backup cannot be restored from a page that does not open.` | `Glabājiet strādājoša <code>index.html.gz</code> kopiju datorā. SD kartes rezerves kopiju nevar atjaunot no lapas, kas neatveras.` |  |
| T1203 | `Other ways in` | `Citi piekļuves veidi` |  |
| T1204 | `The engraver also works over USB with LightBurn. Hanboost developer files: <code>github.com/Hanboost/T1-Developer-Resources</code>` | `Gravētājs darbojas arī caur USB ar LightBurn. Hanboost izstrādātāju faili: <code>github.com/Hanboost/T1-Developer-Resources</code>` |  |
| T1205 | `Avoid reflashing the controller firmware unless you must.` | `Bez vajadzības nepārrakstiet kontrollera programmaparatūru.` |  |

### Help, section Terms of use

| ID | English | Translation | Context |
|---|---|---|---|
| T1206 | `When you are asked` | `Kad jums jautā` |  |
| T1207 | `Once in each browser, before the first use, and again if this text changes. Settings shows the date.` | `Vienreiz katrā pārlūkā pirms pirmās lietošanas un atkal, ja šis teksts mainās. Datums redzams sadaļā Iestatījumi.` |  |
| T1208 | `Every confirmation of a dangerous action repeats that you are responsible for it.` | `Katrs bīstamas darbības apstiprinājums atkārto, ka par to esat atbildīgs jūs.` |  |
