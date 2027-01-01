# Changelog

All notable changes to this project are documented in this file.

The format is based on Keep a Changelog, and this project uses semantic versioning.

## [1.3.0] - 2027-01-01

### Changed

- The default look is a near-black page with the Freefall glow band at the top, cropped from the brand reference art. Accents use orange, yellow, magenta, and indigo. The header control still switches to a warm light theme.

## [1.2.0] - 2026-12-16

### Changed

- Dark theme is a near-black page with a soft purple glow at the top that fades out as the page scrolls. Light theme is unchanged. The header theme control still switches between them.

## [1.1.0] - 2026-12-09

### Changed

- The page uses the shared theme: indigo accent, Inter, and a light or dark choice saved in this browser.
- Header, card, controls, and footer follow that theme. A short description and a privacy note sit above the converter.

## [1.0.2] - 2026-12-06

### Fixed

- Temperature results that are only floating-point noise beside the input now show as 0. Genuine tiny ratios, such as one metre in light-years, still show.

## [1.0.0] - 2026-12-06

### Added

- Convert length, weight, temperature, volume, area, speed, time, and data size in the browser.
- Live results, a swap control, a copy control, and a list of every other unit in the selected category.
- Decimal (KB, MB, GB) and binary (KiB, MiB, GiB) data units, labeled separately.
- Temperature conversions that include scale offsets.
- Rounding to six significant digits so results stay free of floating-point noise.
- Saved category and unit choices in local storage.
- Light and dark appearance that follows the system, on phones and desktops.
- Installable offline app: web manifest, icons, and a versioned service worker.

[1.0.0]: https://github.com/NoHateNate/unit-converter/releases/tag/v1.0.0
