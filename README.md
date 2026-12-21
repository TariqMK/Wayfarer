![Wayfarer. Plan the trip. Print the route.](assets/banner.png)

Wayfarer builds trip itineraries on your computer, day by day, and exports them as posters, PDFs or plain text. Works offline. Sends no data.

Website: [tariqmk.github.io/Wayfarer](https://tariqmk.github.io/Wayfarer/)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/editor-dark.png">
  <img src="assets/screenshots/editor-light.png" alt="Wayfarer editor with a five-day sample trip: the day list on the left, the route line with each entry, and one entry open for editing" width="840">
</picture>

## Download

1. Open the [Releases page](https://github.com/TariqMK/Wayfarer/releases).
2. Download the file for your computer:
   - Windows x64: `Wayfarer-vX.Y.Z-windows-x64.exe`
   - macOS Apple Silicon: `Wayfarer-vX.Y.Z-macos-arm64.zip`
   - Linux x64: `Wayfarer-vX.Y.Z-linux-x64.tar.gz`
3. Put the app in a folder you can change, for example a folder in Documents. Wayfarer stores your data next to it.
4. Open the file. Wayfarer does not need an installer.

**Caution:** Do not put Wayfarer in `Program Files` or another protected folder. It can't save trips there.

**Note:** The Windows and macOS builds are unsigned.
- Windows can show a warning the first time. Select **More info**, then **Run anyway**.
- On macOS, move `Wayfarer.app` out of Downloads before you open it. macOS can otherwise run it from a temporary read-only location. Approve the app the first time under System Settings > Privacy & Security.

**Note:** The macOS build is for Apple Silicon only.

**Note:** Windows needs the Microsoft Edge WebView2 Runtime. Windows 11 includes it. Linux needs GTK 3 and WebKit2GTK 4.1.

## Plan a trip

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/trips-dark.png">
  <img src="assets/screenshots/trips-light.png" alt="The Trips screen with three sample trips, each with its route strip, dates and number of days" width="840">
</picture>

1. Select **New trip**.
2. Enter the **Trip title**, **Subtitle** and **Trip notes**.
3. Select **Add day**. Each new day gets the date after the previous day.
4. Optional: change the date of the day, or enter a label for it. A day with no label shows as **Day 1**, **Day 2** and so on.
5. Select **Add entry** in **Morning**, **Afternoon** or **Evening**.
6. Set the **Type**, **From**, **To**, **Duration** and **Notes**.
7. Select **Overnight** for an entry that continues into the next day. Set the number of nights in **Spans**.
8. Select **Done**.
9. Select **Save**, or press Ctrl+S (Cmd+S on macOS).

To go to a day in a long trip, select it in the day list. To hide the entries of a day, select **Collapse** on that day.

Each type has its own line style on the route:

| Type | Line |
|---|---|
| Flight | Long dashes |
| Train | Rail track |
| Drive, Taxi | Thick solid |
| Bus | Thin solid |
| Walk | Small dots |
| Hike | Large dots |
| Boat | Wave |
| Cycle | Short dashes |
| Motorbike | Dash and dot |
| Stop or note | Faint line |

### Change the order

- Drag an entry to another position, part of the day or day.
- Drag a day by its grip to move the whole day.
- Without a mouse: select an entry and use **Move up** or **Move down**. On a day, use the up and down arrows.

### Undo a deletion

**Delete entry** and **Remove day** show **Undo** for 6 seconds. Deleted items are not removed from the saved file until you select **Save**.

### Delete a trip

**Caution:** This deletes the trip file. You can't undo it.

1. On the Trips screen, select **Delete** on the trip.
2. Select **Delete** to confirm.

## Export a trip

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/poster-route-dark.png">
  <img src="assets/screenshots/poster-route-light.png" alt="Preview of a sample trip in the Route line poster style" width="840">
</picture>

1. Select **Preview** to see the poster.
2. Select **Export**.
3. Set **Format**: **PDF**, **Image** or **Text**.
4. Set **Poster style**. **Route line** is the default.
   - **Route line**: the trip as one line, in the style of a rail map.
   - **Survey sheet**: a map sheet with contour lines, in two columns.
   - **Ticket stack**: each entry as a ticket.
   - **Departure board**: each entry as a row on a station departure board.
   - **Metro map**: the places of the trip as stations on one metro line, with the days below.
   - **Week planner**: a calendar grid, with a column for each day and a row for each part of the day.
   - **Travel journal**: each day as a short paragraph, set in a serif font.
5. Set **Appearance**: **Light** or **Dark**.
6. Select **Export**. The Save dialog opens in `WayfarerData/exports`.
7. Select **Save**.

**Caution:** Dark posters use a lot of ink. Use **Light** to print.

- **PDF** gives A4 pages. Long trips continue on more pages.
- **Image** gives one PNG image.
- **Text** gives a plain text file. **Copy** puts the same text on the clipboard.

The poster style you select in **Preview** is saved with the trip.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/poster-survey-dark.png">
  <img src="assets/screenshots/poster-survey-light.png" alt="Preview of a sample trip in the Survey sheet poster style: a contour map header and days in two columns" width="840">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/poster-tickets-dark.png">
  <img src="assets/screenshots/poster-tickets-light.png" alt="Preview of a sample trip in the Ticket stack poster style: each entry as a ticket" width="840">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/poster-board-dark.png">
  <img src="assets/screenshots/poster-board-light.png" alt="Preview of a sample trip in the Departure board poster style: each entry as a row with from, to, travel type and time" width="840">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/poster-metro-dark.png">
  <img src="assets/screenshots/poster-metro-light.png" alt="Preview of a sample trip in the Metro map poster style: the places of the trip as stations on one line" width="840">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/poster-planner-dark.png">
  <img src="assets/screenshots/poster-planner-light.png" alt="Preview of a sample trip in the Week planner poster style: a column for each day and a row for each part of the day" width="840">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/poster-journal-dark.png">
  <img src="assets/screenshots/poster-journal-light.png" alt="Preview of a sample trip in the Travel journal poster style: each day as a short paragraph" width="840">
</picture>

## Check for updates

1. Select the version number next to **Wayfarer** in the header.
2. Read the result. If a newer version exists, select **Open release page**.

Wayfarer does not download or install anything.

If the result is "Can't check GitHub's security certificate":

1. Correct the date and time of the computer.
2. Check any antivirus or VPN that inspects web traffic.
3. Select the version number again.

## Move or back up your data

1. Close Wayfarer.
2. Copy or move the `WayfarerData` folder together with the app.

**Caution:** If you move only the app, it starts with an empty `WayfarerData` folder. If you delete the folder, you delete your trips.

## If Wayfarer does not start

If the Trips screen does not load within 8 seconds, the window shows "Wayfarer could not start."

1. Close the window.
2. Open Wayfarer again.
3. If the message comes back, [report a problem on GitHub](https://github.com/TariqMK/Wayfarer/issues/new). Give your Wayfarer version and your operating system. You need a free GitHub account.

**Note:** Wayfarer 1.1.0 opened a blank window on macOS. Download 1.1.1 or later.

## Privacy

- Wayfarer works offline. All fonts, icons and libraries are inside the app.
- There are no accounts, telemetry, tracking or analytics.
- All your data is in one folder, `WayfarerData`, next to the app. On macOS it is next to `Wayfarer.app`.
  - `trips`: your saved trips
  - `exports`: where the Save dialog opens. A file goes elsewhere only if you choose a different folder in the dialog.
  - `webview`: the working files of the app's window. The app removes this folder when it closes.
- Wayfarer stores no user data in your user profile.
- **Caution:** The system unpacks the Windows and Linux app to the temporary folder while it runs. These are program files, not your data. The app removes them when it closes.
- **Note:** On macOS, the system's web view can keep its own working files in your Library folder. The app can't move these files. Your trips and exports are not in them.
- Wayfarer makes one network connection, and only when you ask. When you select the version number, the app asks GitHub (api.github.com) for the latest release. It sends nothing else and nothing is downloaded.
- During that check, your operating system confirms that GitHub's security certificate is genuine, as it does for a web browser. To do this, the system can contact Microsoft, Apple or the company that issued the certificate.

## Limitations

- There is no general undo. **Undo** covers only the last deleted entry or day.
- **Image** and **PDF** exports are pictures of the poster. You cannot select the text in them.
- A saved trip has one file. Wayfarer does not sync trips between computers.
- There is no build for Intel Macs.

## Run from source

Requires Python 3.11 or later.

1. Create a virtual environment:

   ```bash
   python3 -m venv venv
   ```

2. Install Wayfarer and the development tools:

   ```bash
   venv/bin/python -m pip install -e ".[dev]"
   ```

3. Start the app:

   ```bash
   venv/bin/python -m wayfarer
   ```

**Note:** On Windows, use `python` in step 1 and `venv\Scripts\python` in place of `venv/bin/python`. On Linux, also install `PyGObject` and the GTK packages listed in [Download](#download).

From source, the data folder is `WayfarerData` in the project root. Git ignores it.

### Run the tests

```bash
venv/bin/python -m pytest
```

### Run the end-to-end check

The check opens the app window with made-up trips in a new temporary folder. It opens, saves, exports and deletes trips, then checks the files on disk. The window closes by itself after about 20 s. Your own trips are not used.

```bash
venv/bin/python scripts/check_e2e.py
```

**Note:** Run it on the computer's desktop. It needs a display.

### Check the code

```bash
venv/bin/python -m ruff check wayfarer tests
```

### Build the app

```bash
venv/bin/pyinstaller --noconfirm Wayfarer.spec
```

The build is in `dist/`. PyInstaller builds only for the system it runs on.

## Update the Screenshots and Site

The README images and the product site use the real app with made-up sample trips. Never use real trips.

1. Install the tools: `pip install websocket-client PySide6 Pillow fonttools brotli`
2. On Windows, retake the screenshots. The screenshot script needs WebView2.

   ```bash
   venv\Scripts\python assets/make_screenshots.py
   ```

   The version label shows the newest git tag. To set another label, for example before a release, set `WAYFARER_VERSION_LABEL` (for example `v1.2.0`) before you run the script.

3. Rebuild the icon, banner, social card and site copies:

   ```bash
   venv/bin/python assets/make_assets.py
   ```

4. If the social card changed, upload `assets/social-card.png` again under **Settings** > **General** > **Social preview** on GitHub.

**Note:** The screenshot script uses a temporary data folder. Your own trips do not load.

**Note:** `make_assets.py` writes the files in `docs/app/`: the poster code and its styles, the fonts and the sample trip. Do not edit them by hand. Run the script after you change the posters, the route lines or `app.css`, then check the site.

## Creating a Release

1. Open **Actions** > **Release** on GitHub.
2. Select **Run workflow** on the `main` branch.
3. Set **Draft or public release**. A draft is visible only to the repository owner until published.
4. Set **Version increase**: **patch**, **minor** or **major**.
5. Select **Run workflow**.

The workflow finds the highest version in the existing tags and releases, including drafts, and adds the increase. It runs the tests first. It creates the tag and release only after all three builds succeed. It never commits to a branch. The source always holds the development version `0.0.0.dev0`.

No secrets are needed. The workflow uses the token that GitHub supplies.

## Credits

- [html2canvas](https://github.com/niklasvh/html2canvas), MIT licence.
- [truststore](https://github.com/sethmlarson/truststore), MIT licence.
- [Lucide](https://lucide.dev) icons, ISC licence.
- IBM Plex Sans, IBM Plex Mono, Figtree, Newsreader, DM Sans and DM Mono from [Fontsource](https://fontsource.org), SIL Open Font License.
