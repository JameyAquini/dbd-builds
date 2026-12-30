# DBD builds

A Dead by Daylight fan site. Plain HTML, CSS and JavaScript, so there is nothing to install or build.

## Put it online with GitHub Pages

1. Make a new **public** repository on GitHub.
2. Choose **Add file > Upload files**, then drag in everything from inside this folder. `index.html` must sit at the top level of the repository, not inside another folder.
3. Press **Commit changes**.
4. Open **Settings > Pages**. Under **Branch**, pick `main` and `/ (root)`, then press **Save**.
5. Wait a minute or two. The site will be at `https://YOUR-NAME.github.io/YOUR-REPO/`.

## Keep it up to date

Two small files change often. Open one on GitHub, press the pencil, edit it and commit.

**shrine.json**: the four perks on sale, and when they reset (Tuesdays at 15:00 UTC). Perk names must match the names in `data.js` exactly.

```json
{"perks":["Last Stand","Distortion","Hex: Overture of Doom","Surge"],"end":"2027-01-05T15:00:00Z"}
```

**codes.json**: one code per line, as code, reward and last day. Leave the last day empty if there isn't one. Codes disappear from the site by themselves once their last day is over.

```json
["SCOOBY", "Scooby Snacks and Scooby's Collar Tag charms", "2027-01-11"],
```

Every line except the last needs a comma at the end.

## What is where

| File | What it holds |
| --- | --- |
| `index.html`, `style.css` | The page and its look |
| `app.js` | Builds, perks, generator, build maker, shrine, codes and the challenges |
| `data.js` | Perks, killers, items and add-ons, with what they do |
| `builds.js` | Every build |
| `peerjs.min.js` | [PeerJS](https://peerjs.com) (MIT licence), which connects players in bingo |
| `*.webp` | Pictures |

## Try it on your computer

Opening `index.html` by double-clicking mostly works, but browsers block the codes, shrine and share pictures that way. Run `python3 -m http.server` in this folder and open `http://localhost:8000` instead.

## Credits

Unofficial fan site, not affiliated with or endorsed by Behaviour Interactive. Dead by Daylight artwork belongs to Behaviour Interactive and its licensors. Game data comes from the [Dead by Daylight Wiki](https://deadbydaylight.wiki.gg/) and community datasets.
