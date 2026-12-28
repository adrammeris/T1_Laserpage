# Make a release

1. Change the pages and `PAGE_VERSION` in `pages/main.html`. Run the tests.
2. Add the version to `CHANGELOG.md`.
3. `python3 release.py make 0.10.0` builds the four `.gz` files and their checksums.
4. Write `release/0.10.0/README.md`. It becomes the release text; its first line is the title. Copy the text of the last version and change it.
5. Change the folder name in `README.md` and `INSTALL.md`.
6. `python3 release.py check 0.10.0`, then test the files on a real engraver.
7. Push to `main`.
8. On GitHub: Actions > Draft release > Run workflow, and type the version.
9. Open Releases, check the draft and press **Publish release**.

The workflow only makes a draft. It stops if a file does not match its checksum or the pages, or if the version already has a release.
