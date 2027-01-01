# Unit Converter

![Unit Converter on the Freefall glow banner](docs/banner.png)

Privacy: runs 100% in your browser. No account, no tracking, and your data never leaves your device. Anything saved is stored only in this browser.

A small unit converter that runs entirely in the browser. Pick a category and two units, type a value, and the result updates as you type. The same value is also listed in every other unit in that category.

Nothing is uploaded and there is no tracking. After the first visit the app works offline, and you can install it on a phone or a computer. The default look is the dark glow theme. The header control can switch to a warm light theme, and that choice stays in this browser.

**Live demo:** https://nohatenate.github.io/unit-converter/

## Screenshots

![Unit Converter on a desktop layout, converting meters to feet](docs/desktop.png)

![Unit Converter on a phone-width layout](docs/mobile.png)

## Categories

- Length
- Weight / mass
- Temperature (Celsius, Fahrenheit, and kelvin, with the scale offsets included)
- Volume (metric, US, and Imperial, labeled separately)
- Area
- Speed
- Time
- Data size, with decimal units (KB, MB, GB, powers of 1,000) and binary units (KiB, MiB, GiB, powers of 1,024) labeled as such

Results use up to six significant digits, so binary floating-point noise does not show up in the number.

## Run it locally

The app is static. Any simple file server works. Opening `index.html` directly will not, because the page loads a JavaScript module.

```bash
python3 -m http.server 8080
```

Then visit http://localhost:8080

Run the unit tests with Node.js 20 or newer:

```bash
node --test
```

There is no install step and no build.

## Install it

This site is a progressive web app.

- **Chrome or Edge on a computer:** open the demo and use the install icon in the address bar (or the browser menu).
- **Android:** open the demo in Chrome and choose Install app or Add to Home screen.
- **iPhone and iPad:** open the demo in Safari, tap the Share button, then Add to Home Screen.

The service worker saves the app shell on the first visit. Later visits work without a network connection, including the last category and units you picked. When a new version is published, the next online visit replaces the saved copy.

## License

[MIT](LICENSE). Copyright (c) 2026 unit-converter contributors.

`theme.css` and `theme.js` started from the shared look used by [screenshot-search](https://github.com/NoHateNate/screenshot-search) and are covered by that same MIT license. The glow band is cropped from the Freefall brand reference. The Inter typeface in `fonts/` is licensed under the SIL Open Font License. See [fonts/OFL.txt](fonts/OFL.txt).
