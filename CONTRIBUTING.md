# Contributing

Thanks for helping improve Unit Converter.

## Development

Serve the repo root over HTTP, then open the site. Opening `index.html` as a file will not work, because the page loads a JavaScript module.

```bash
python3 -m http.server 8080
```

Visit http://localhost:8080

Run the tests before you open a pull request:

```bash
node --test
```

Node.js 20 or newer is enough. There is no install step and no build.

## Project layout

- `convert.js` holds the conversion math. Keep browser code in `app.js`.
- `convert.test.js` covers the categories, temperature offsets, rounding, and round trips.
- `sw.js` is the versioned service worker. Bump `VERSION` when you change a cached file so installed copies update.
- The site has no build step and no runtime dependencies. Please keep it that way.

## Pull requests

Describe what changed and how you tested it. The GitHub Pages workflow runs `node --test` and then deploys the repo root from `main`.

## Reporting issues

Use the bug report or feature request form. For a wrong result, include the category, both units, the value you typed, and the result you expected.
