# Install, update and roll back

**For testing and research only, not for real work.** This software is provided "as is", without any warranty.

Do this while the machine is idle. Join the engraver Wi-Fi; the address is `http://192.168.4.1`.

**Upload the `.gz` files as they are. Do not unpack them, rename them or upload `.html` files.**

## 1. Back up the original page

On a PC on the engraver Wi-Fi (in Windows PowerShell type `curl.exe`):

```
curl -o index-original.html.gz http://192.168.4.1/index.html.gz
```

Check that the file is not empty. Keep it. Without it you cannot go back to the original page.

Write down the output of the `$$` command too.

## 2. First install

1. Download the four `.gz` files from `release/0.10.0/`. Do not unpack or rename them. You can check them against `SHA256SUMS`.
2. In the original page open About > Update WEBUI.
3. Upload `create.html.gz` and `help.html.gz`.
4. Upload `index.html.gz` last. It replaces the original page.
5. Reload. Read and accept the terms, press Home, then pass the three laser tests in Settings.

Latvian is optional: in Settings, at the top, add `lang-lv.json.gz`.

## Update

Install in this order, with the machine idle:

1. Create and Help: Settings > Files in the controller storage.
2. Main page: Settings > Web page and storage > Install new page.
3. Latvian, if you use it: Settings, at the top, Add a language file.

After an update from 0.8.0 the page asks you to read and accept the new safety rules and terms.

## Roll back

- If the page opens: Settings > Web page and storage > Roll back (returns the previous version of these pages).
- If the page does not open, or to return to the original page: open `http://192.168.4.1/?forcefallback=yes` and upload your backup, named `index.html.gz`. This recovery page was tested on one T1.
- If that does not work, delete the page and reload; the controller should then offer the upload screen:

```
curl "http://192.168.4.1/files?path=/&action=delete&filename=index.html.gz"
```

The engraver also works over USB with LightBurn.
