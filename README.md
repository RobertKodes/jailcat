# jailcat

The $JAIL website. Plain HTML, CSS and JavaScript with no dependencies.

## Launch day

Edit `public/config.js` and push. Vercel redeploys by itself.

| Value | What it does |
| --- | --- |
| `contract` | Token address on Base. Until it is set, Copy CA says "soon". |
| `buy` | The $JAIL page on crimepad. Until it is set, Buy says "soon". |
| `chart`, `x`, `telegram` | Links in the menu. Hidden while empty. |
| `crimepad` | crimepad's account on X. |

## Deploy

Import the repository in Vercel and press Deploy. The settings are in `vercel.json`.

The preview card on X and Telegram uses the project's main domain. After you add or change a domain, redeploy once so the card picks it up. To force an address, set `SITE_URL` in Vercel's environment variables.

## Run it locally

```
npm run build
npx serve dist
```

## Files

- `public/index.html`, `style.css`: the page
- `public/intro.js`: the opening, where he jumps through the glass
- `public/app.js`: searchlight, witness, mugshots, escape
- `public/art.js`: the drawings as vector paths
- `public/art/`: downloads, icons and the preview card
