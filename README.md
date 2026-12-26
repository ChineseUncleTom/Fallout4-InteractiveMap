# Fallout 4 · Commonwealth Interactive Map

Open [index.html](index.html) in a modern browser. The app runs offline, including the map, fonts and collectibles. Keep the assets and data folders alongside the HTML file. No build step or account is required.

- Drag the map or use the arrow keys to pan. Scroll, pinch or use **+** and **−** to zoom. The crosshair returns to the initial view.
- Select a pin to read its location hint. A numbered pin groups nearby items. Pick one from the group to focus it.
- Choose **Mark as collected**. Reopen the item to reverse it, or use **Undo** immediately. **Hide collected** leaves unfinished items visible.
- Use the category rows to toggle pins and **/** to search by name or place. The checklist shows the same filtered items. Check its boxes to log pickups or select a name to jump to the map.
- The layers control switches between terrain and roads. Phones have a menu in the upper left for search, filters and progress.

## Firebase Hosting

[Open the live map](https://fallout4-interactive-map.web.app) · [View deployments](https://github.com/ChineseUncleTom/Fallout4-InteractiveMap/actions/workflows/firebase-hosting.yml)

Push to `main` to update the live site. A same-repository pull request targeting `main` gets a seven-day preview URL in its GitHub Actions run summary. Forks skip deployment. The **Run workflow** button on the Firebase Hosting workflow can redeploy `main`.

GitHub Actions uses [Workload Identity Federation](https://github.com/FirebaseExtended/action-hosting-deploy#authenticate-with-workload-identity-federation-recommended) with a dedicated Hosting service account. The provider checks the repository and owner IDs and workflow paths. Renaming or moving the workflows requires updating the Google Cloud trust conditions.

Edit the root source files, `assets/` and `data/`. The Firebase predeploy hooks run the data tests and build `public/` before each deployment. Generated files, offline archives, research pages and progress backups stay out of Git. To preview locally with Node 24 and the Firebase CLI, run these commands at the repository root.

```powershell
node tools/build.mjs
firebase emulators:start --only hosting
```

For a manual release, sign in with `firebase login` if needed, then run `firebase deploy --only hosting`. The default project is `fallout4-interactive-map`. Use **Export progress** on your offline copy and **Import progress** on the live site to bring your checks across.

## Saving progress

On the [live map](https://fallout4-interactive-map.web.app), select **Sign in** at the bottom of the sidebar, then **Sign in with Google**. On a phone, open the menu first. Use the same account on each device.

- **Add local checks to this account** merges previously collected items from this browser. The button shows how many are missing. It never replaces account progress. Signing out restores your separate local collection.
- Check and uncheck items as usual. Wait for **Synced** before closing the tab. During a connection interruption, changes are queued in memory while the tab stays open. If a save fails, reconnect in **Account** and verify your recent changes.
- Firebase Authentication manages Google sign-in. Firestore stores a list of collected item IDs under `collections/{uid}` in Iowa, US. The app requests only the signed-in user's document. The map, filters and search history stay on your device. Sign out on shared devices.

When signed out, the app saves individual item IDs to this browser’s local storage. Moving the file, using another browser, changing the web address or clearing site data may make earlier progress unavailable. File URL storage behavior varies between browsers. If storage is blocked, the sidebar indicates session-only tracking.

Use the sidebar gear to **Export progress** as a JSON file. **Import progress** merges a backup into the current collection and preserves existing checks. The app has no connection to game saves.

### Maintaining sync

The project uses the no-cost Firebase Spark plan. [Authentication limits](https://firebase.google.com/docs/auth/limits) and [Firestore quotas](https://firebase.google.com/docs/firestore/quotas) apply across the project. Production sync is enabled only on the two official Firebase Hosting domains. Opening a file or a preview deployment keeps progress local.

GitHub Actions deploys Hosting only. The current Google provider and Firestore rules are provisioned separately. When changing item IDs, run `node tools/rules.mjs`, test the rules and deploy them with `firebase deploy --only firestore:rules` before publishing the map. The Hosting build checks that the rule list matches the item data.

To test locally with the Firebase CLI, Java 21+, Chrome and `playwright-core`, set `CHROME_PATH` to the browser executable and run the following from the project directory. The browser test fetches the Firebase SDK from Google and uses simulated accounts with the demo project.

```powershell
node tools/build.mjs
firebase emulators:exec --project demo-fo4 --only "auth,firestore,hosting" "node tests/rules.cjs && node tests/sync.cjs"
```

## Coverage

The tracker covers 267 entries from the original Commonwealth. It excludes DLC, Creation Club additions and items introduced by the next-gen update.

| Category | Entries | Counting rule |
| --- | ---: | --- |
| Bobbleheads | 20 | One for each skill or attribute |
| Magazines | 117 | Includes the two obtainable copies of the same Grognak issue |
| Power armor | 35 | Frame sites and quest rewards, including owned suits. Parts may vary by level |
| Fusion cores | 32 | Selected fixed sites, one check per site even when several cores can be found |
| Holotape games | 5 | Red Menace and four games bundled with RobCo Fun. Each magazine and game pair counts once |
| Holotapes | 25 | Selected recordings, including all nine fixed Eddie Winter pickups |
| Notes | 24 | Selected letters and clues, including all six bottle messages |
| Robot models | 8 | Includes three mixed model kits |
| SPECIAL book | 1 | You’re SPECIAL! in Sanctuary Hills |

Positions use Commonwealth world units. Interiors usually point to a building or entrance. Unmarked outdoor sites, some robot model locations, and map registration are approximate. Follow the finding hints for the last part of the route. The map covers selected pickups.

## Reference checks

REA used its installed command line and temporary headless Chrome sessions. Both owned browser processes were closed by REA. The following are evidence IDs from the two scenario captures.

| Target | Runtime evidence | Observation and limits |
| --- | --- | --- |
| [Fallout 4 Map](https://fallout4map.com/) | `ev_e62f7f8d2668e40c6d40c48f33f3a671f18167818471051c738753c1b78b4711` | The page returned a CAPTCHA. Its map UI and collection behavior could not be observed. |
| [MMO4ever Commonwealth map](https://mmo4ever.com/fallout4/maps/world-map/) | `ev_f90c2ad7ef328d5f1d48f5182ff75cdc02b6ab59d3d24a664ec39c68536f9d6c` | The accessibility snapshot exposed the location guide and REA clicked the Bobbleheads filter. The text snapshot did not establish the visual effect of the click. |
| Saved Fallout 4 Map page | `ev_c07f6a985889f73d8eef9f8ef34fdfe7372e84c4084b2cf950deaa21226e07ff` | REA analyzed the local page’s extracted `window.mapData` assignment without executing it. Reading that JSON and the HTML showed separate filters for bobbleheads, holotapes, holotape games, notes and perk magazines. The configuration included counts, with no per-item coordinates or release-version breakdown. |

The layout, clustering, checklist, persistence, import and export are independent implementation choices. The rendered location categories and public coordinate tables informed the map design.

## Credits

This is an unofficial fan companion. Fallout 4 and its game assets belong to their respective owners. No affiliation with Bethesda or ZeniMax is implied.

- Terrain comes from [the Commonwealth image in SuperKondrat’s map project](https://github.com/SuperKondrat/Fallout4_Interactive_Map/blob/main/Map.jpg). The road layer uses [Commonwealth Cartography’s background](https://github.com/Mappalachia/Commonwealth_Cartography/blob/master/CommonwealthCartography/img/Commonwealth.jpg). See its [credits and game asset notice](https://github.com/Mappalachia/Commonwealth_Cartography#licensing) and the bundled [GPL v3 license](assets/atlas-LICENSE.txt). The browser applies display colors to the stored images.
- [PyPipboyApp collectible coordinates](https://github.com/matzman666/PyPipboyApp/blob/master/widgets/shared/res/collectables-processed.json), [MMO4ever](https://mmo4ever.com/fallout4/maps/world-map/), and [dryoo’s mapping data](https://github.com/dryoo/fallout4map.de) informed world positions. Interior duplicates from Kellogg’s memories were omitted.
- [The Organized Gamer’s magazine guide](https://www.theorganizedgamer.com/fallout-4/magazines/), [bobblehead list](https://www.theorganizedgamer.com/fallout-4/bobbleheads/), [RobCo Fun list](https://www.cavaliersgaming.com/games/fallout-4/magazines/robco-fun/), [SPECIAL book guide](https://game-maps.com/fallout4/magazines-yrs-fallout-4) and [Prima’s model guide](https://primagames.com/eguides/fallout-4-eguide/inv/miscellaneous/knickknacks) informed pickup names and directions.
- Power armor sites were checked against [Weyland’s guide](https://steamcommunity.com/sharedfiles/filedetails/?id=1884760258), [Prima Games](https://primagames.com/tips/all-fallout-4-power-armor-locations-listed) and [Dot Esports](https://dotesports.com/fallout/news/all-power-armor-locations-in-fallout-4).
- Story recording references include [Gamer Guides](https://www.gamerguides.com/fallout-4/database/holotapes/commonwealth-holotapes), [Eddie Winter’s tapes](https://wiki.eso-ui.com/index.php/Fallout_4%3AEddie%27s_Peace), and [The Devil’s Due](https://www.gamepressure.com/fallout4/the-devils-due-museum-of-witchcraft/z68059). Note locations were cross-checked with [GameFAQs](https://gamefaqs.gamespot.com/ps4/164592-fallout-4/faqs/79245), [Gamer Guides](https://www.gamerguides.com/fallout-4/guide/walkthrough/lexington/human-error), and the [bottle message guide](https://steamcommunity.com/sharedfiles/filedetails/?id=3280941003).
- The sidebar landscape is an original AI-generated illustration. Barlow, Barlow Condensed and Share Tech Mono are distributed with their SIL Open Font Licenses in [assets/fonts](assets/fonts/).

## Checks

Run the data checks with `node --test tests/data.test.cjs`. The optional browser tests run with `node tests/browser.cjs` when `playwright-core` is available and `CHROME_PATH` points to Chrome. These checks use temporary browser profiles, including a touch viewport and a profile with storage disabled.
