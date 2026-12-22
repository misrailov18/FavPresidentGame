# FavPresidentGame

A 20-question quiz that guesses your favorite US president. Plain HTML, CSS and JavaScript with no build step.

## Run it

Open `index.html` in a browser.

## Publish on GitHub Pages

1. The repository must be public (or on a paid GitHub plan).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.

After a minute or two the site is at <https://misrailov18.github.io/FavPresidentGame/>.

## How the guess works

Each pair of questions measures one of 10 traits. Your answers form a profile that is compared with a profile for each of 44 US presidents. The ratings in `data.js` are simplified, subjective judgments made for a game.

## Test

```bash
node --test tests/*.test.js
```
