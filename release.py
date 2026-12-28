#!/usr/bin/env python3
"""Make or check the files of a release.

  python3 release.py make 0.10.0    build the pages and write release/0.10.0/*.gz and SHA256SUMS
  python3 release.py check 0.10.0   compare release/0.10.0 with its checksums and with the pages

release/<version>/README.md is the text of the GitHub release. Write it by hand before "check".
"""
import gzip, hashlib, os, re, subprocess, sys

FILES = {"index.html.gz": "pages/main.html", "create.html.gz": "pages/create.html",
         "help.html.gz": "pages/help.html", "lang-lv.json.gz": "i18n/lang-lv.json"}


def stop(text):
    sys.exit("STOPPED: " + text)


def read(path):
    if not os.path.isfile(path):
        stop(path + " is missing")
    with open(path, "rb") as f:
        return f.read()


def make(version, folder):
    if os.path.exists(folder + "/SHA256SUMS"):
        stop(folder + " already has release files. Released files are never changed, use a new version number.")
    subprocess.run([sys.executable, "build.py"], check=True)
    os.makedirs(folder, exist_ok=True)
    lines = []
    for name, source in sorted(FILES.items()):
        data = gzip.compress(read(source), 9, mtime=0)
        with open(f"{folder}/{name}", "wb") as f:
            f.write(data)
        lines.append(f"{hashlib.sha256(data).hexdigest()}  {name}\n")
    with open(folder + "/SHA256SUMS", "w") as f:
        f.writelines(lines)


def check(version, folder):
    sums = dict(reversed(l.split()) for l in read(folder + "/SHA256SUMS").decode().splitlines() if l.strip())
    if set(sums) != set(FILES):
        stop("SHA256SUMS must list exactly: " + ", ".join(FILES))
    for name, source in FILES.items():
        data = read(f"{folder}/{name}")
        if hashlib.sha256(data).hexdigest() != sums[name]:
            stop(name + " does not match its checksum")
        if gzip.decompress(data) != read(source):
            stop(f"{name} is not the same as {source}")
        print(f"ok  {name}  {len(data)} bytes")
    page = re.search(rb'PAGE_VERSION="([0-9.]+)', read("pages/main.html"))
    if not page or page[1].decode() != version:
        stop("the main page says version " + (page[1].decode() if page else "?") + ", not " + version)
    text = read(folder + "/README.md").decode()
    if not text.startswith("# ") or version not in text.split("\n", 1)[0]:
        stop("the first line of README.md must be a title with the version")
    if version not in read("CHANGELOG.md").decode():
        stop("CHANGELOG.md does not mention " + version)
    print("ok  version, release text and changelog")


if __name__ == "__main__":
    if len(sys.argv) != 3 or sys.argv[1] not in ("make", "check") or not re.fullmatch(r"\d+\.\d+\.\d+", sys.argv[2]):
        sys.exit(__doc__)
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    {"make": make, "check": check}[sys.argv[1]](sys.argv[2], "release/" + sys.argv[2])
