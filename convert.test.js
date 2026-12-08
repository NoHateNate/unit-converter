import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  allowsNegative,
  categories,
  convert,
  findUnit,
  formatNumber,
  getCategory,
  parseInput,
  unitLabel,
  validateValue,
} from "./convert.js";

const root = fileURLToPath(new URL(".", import.meta.url));

function read(name) {
  return readFileSync(join(root, name));
}

function pngSize(name) {
  const buf = read(name);
  assert.equal(buf.toString("ascii", 12, 16), "IHDR");
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

test("covers every requested category", () => {
  assert.deepEqual(
    categories.map((category) => category.id),
    ["length", "mass", "temperature", "volume", "area", "speed", "time", "data"],
  );
  for (const category of categories) {
    assert.ok(category.units.length >= 2, category.id);
    assert.equal(new Set(category.units.map((unit) => unit.id)).size, category.units.length);
    assert.equal(category.defaults.length, 2);
    for (const id of category.defaults) findUnit(category.id, id);
    for (const unit of category.units) {
      if (category.id === "temperature") continue;
      assert.equal(typeof unit.factor, "number");
      assert.ok(unit.factor > 0 && Number.isFinite(unit.factor), unit.id);
    }
  }
});

test("labels decimal and binary data units", () => {
  const data = getCategory("data");
  const kilobyte = findUnit("data", "kb");
  const kibibyte = findUnit("data", "kib");
  assert.equal(kilobyte.note, "decimal");
  assert.equal(kibibyte.note, "binary");
  assert.match(unitLabel(kilobyte), /decimal/);
  assert.match(unitLabel(kibibyte), /binary/);
  assert.equal(convert("data", "kb", "b", 1), 1000);
  assert.equal(convert("data", "kib", "b", 1), 1024);
  assert.equal(convert("data", "mb", "b", 1), 1e6);
  assert.equal(convert("data", "mib", "b", 1), 1048576);
  assert.equal(formatNumber(convert("data", "gb", "gib", 1)), "0.931323");
  assert.equal(formatNumber(convert("data", "gib", "gb", 1)), "1.07374");
  assert.equal(formatNumber(convert("data", "mib", "mb", 1)), "1.04858");
  assert.ok(data.units.some((unit) => unit.symbol === "KiB"));
  assert.ok(data.units.some((unit) => unit.symbol === "KB"));
});

test("converts familiar length, mass, volume, area, speed, and time values", () => {
  assert.equal(formatNumber(convert("length", "in", "cm", 1)), "2.54");
  assert.equal(formatNumber(convert("length", "ft", "in", 1)), "12");
  assert.equal(formatNumber(convert("length", "m", "cm", 1)), "100");
  assert.ok(Math.abs(convert("length", "mi", "m", 1) - 1609.344) < 1e-9);
  assert.equal(formatNumber(convert("length", "m", "ft", 1)), "3.28084");
  assert.equal(formatNumber(convert("mass", "kg", "lb", 1)), "2.20462");
  assert.equal(formatNumber(convert("mass", "lb", "oz", 1)), "16");
  assert.equal(formatNumber(convert("volume", "l", "ml", 1)), "1000");
  assert.equal(convert("volume", "ml", "cm3", 250), 250);
  assert.equal(formatNumber(convert("area", "m2", "ft2", 1)), "10.7639");
  assert.equal(formatNumber(convert("speed", "mps", "kmh", 1)), "3.6");
  assert.equal(convert("time", "h", "min", 1), 60);
  assert.equal(convert("time", "d", "h", 1), 24);
  assert.equal(convert("time", "wk", "d", 1), 7);
  assert.equal(convert("time", "yr", "d", 1), 365.25);
});

test("temperature offsets and known fixed points", () => {
  assert.equal(convert("temperature", "c", "f", 0), 32);
  assert.equal(convert("temperature", "c", "f", 100), 212);
  assert.equal(convert("temperature", "c", "f", -40), -40);
  assert.equal(convert("temperature", "f", "c", 32), 0);
  assert.equal(convert("temperature", "f", "c", 212), 100);
  assert.equal(convert("temperature", "f", "c", -40), -40);
  assert.equal(formatNumber(convert("temperature", "c", "k", 0)), "273.15");
  assert.equal(formatNumber(convert("temperature", "k", "c", 0)), "-273.15");
  assert.equal(formatNumber(convert("temperature", "k", "f", 0)), "-459.67");
  assert.equal(convert("temperature", "c", "c", 12.5), 12.5);
});

test("round trips back to the same displayed value", () => {
  const samples = [0, 0.1, 1, 2.5, 42, 1000];
  for (const category of categories) {
    const values = category.id === "temperature" ? [...samples, -40, -10] : samples;
    for (const from of category.units) {
      for (const to of category.units) {
        for (const sample of values) {
          const forward = convert(category.id, from.id, to.id, sample);
          const back = convert(category.id, to.id, from.id, forward);
          assert.equal(
            formatNumber(back),
            formatNumber(sample),
            `${category.id} ${from.id} -> ${to.id} (${sample})`,
          );
          assert.ok(Math.abs(back - sample) <= Math.max(1e-9, Math.abs(sample) * 1e-9));
        }
      }
    }
  }
});

test("formats without floating-point noise", () => {
  assert.equal(formatNumber(0), "0");
  assert.equal(formatNumber(-0), "0");
  assert.equal(formatNumber(0.1 + 0.2), "0.3");
  assert.equal(formatNumber(0.30000000004), "0.3");
  assert.equal(formatNumber(1 / 3), "0.333333");
  assert.equal(formatNumber(1e-7), "1e-7");
  assert.equal(formatNumber(1e20), "1e+20");
  assert.equal(formatNumber(-273.15), "-273.15");
  assert.equal(formatNumber(12.000000000000002), "12");
  assert.doesNotMatch(formatNumber(0.1 + 0.2), /0000/);
  assert.throws(() => formatNumber(Number.NaN), TypeError);
  assert.throws(() => formatNumber(Number.POSITIVE_INFINITY), TypeError);
});

test("validates input text and sign", () => {
  assert.equal(parseInput("").empty, true);
  assert.equal(parseInput("   ").empty, true);
  assert.equal(parseInput("1.5").value, 1.5);
  assert.equal(parseInput(".5").value, 0.5);
  assert.equal(parseInput("  -4 ").value, -4);
  assert.equal(parseInput("1e-3").value, 0.001);
  assert.equal(parseInput("1E+2").value, 100);
  assert.match(parseInput("1,2").error, /dot/);
  assert.match(parseInput("abc").error, /valid number/);
  assert.match(parseInput("0x10").error, /valid number/);
  assert.match(parseInput("1.2.3").error, /valid number/);
  assert.match(parseInput("++1").error, /valid number/);
  assert.match(parseInput("1e").error, /valid number/);
  assert.match(parseInput("Infinity").error, /valid number/);
  assert.match(parseInput("1e400").error, /too large/);
  assert.equal(validateValue("length", -1), "Enter zero or a positive number.");
  assert.equal(validateValue("length", 0), "");
  assert.equal(validateValue("data", -0.5), "Enter zero or a positive number.");
  assert.equal(validateValue("temperature", -40), "");
  assert.equal(validateValue("temperature", 0), "");
  assert.equal(allowsNegative("temperature"), true);
  assert.equal(allowsNegative("mass"), false);
});

test("rejects unknown categories and units", () => {
  assert.throws(() => getCategory("energy"), /Unknown category/);
  assert.throws(() => convert("length", "m", "nope", 1), /Unknown unit/);
  assert.throws(() => convert("length", "m", "ft", Number.NaN), TypeError);
});

test("app shell is static, installable, and wired together", () => {
  const html = read("index.html").toString("utf8");
  const css = read("styles.css").toString("utf8");
  const app = read("app.js").toString("utf8");
  const sw = read("sw.js").toString("utf8");
  const manifest = JSON.parse(read("manifest.webmanifest").toString("utf8"));
  const pkg = JSON.parse(read("package.json").toString("utf8"));

  assert.match(html, /name="viewport"/);
  assert.match(html, /styles\.css/);
  assert.match(html, /app\.js/);
  assert.match(html, /manifest\.webmanifest/);
  assert.match(html, /apple-touch-icon/);
  assert.match(html, /<label/);
  assert.match(html, /aria-live/);
  assert.match(html, /prefers-color-scheme/);
  assert.doesNotMatch(html, /googleapis|google-analytics|gtag|cdn\./i);
  assert.match(
    html,
    /Privacy: runs 100% in your browser\. No account, no tracking, and your data never leaves your device\. Anything saved is stored only in this browser\./,
  );
  assert.match(app, /localStorage/);
  assert.match(app, /serviceWorker\.register\(\s*"\.\/sw\.js"/);
  assert.match(app, /from "\.\/convert\.js"/);
  assert.match(css, /prefers-color-scheme:\s*dark/);
  assert.equal(manifest.start_url, "./");
  assert.equal(manifest.scope, "./");
  assert.ok(manifest.icons.some((icon) => icon.sizes === "192x192" && icon.purpose === "any"));
  assert.ok(manifest.icons.some((icon) => icon.sizes === "512x512" && icon.purpose === "any"));
  assert.ok(manifest.icons.some((icon) => icon.sizes === "192x192" && icon.purpose === "maskable"));
  assert.ok(manifest.icons.some((icon) => icon.sizes === "512x512" && icon.purpose === "maskable"));
  for (const icon of manifest.icons) {
    assert.equal(statSync(join(root, icon.src.replace(/^\.\//, ""))).isFile(), true);
  }
  assert.match(sw, new RegExp(`VERSION = "${pkg.version}"`));
  for (const file of ["./index.html", "./styles.css", "./app.js", "./convert.js", "./manifest.webmanifest"]) {
    assert.ok(sw.includes(file), file);
  }
  assert.equal(pngSize("icons/icon-192.png").width, 192);
  assert.equal(pngSize("icons/icon-192.png").height, 192);
  assert.equal(pngSize("icons/icon-512.png").width, 512);
  assert.equal(pngSize("icons/icon-512.png").height, 512);
  assert.equal(pngSize("icons/icon-maskable-192.png").width, 192);
  assert.equal(pngSize("icons/icon-maskable-512.png").width, 512);
  assert.equal(pngSize("icons/icon-maskable-512.png").height, 512);
  assert.equal(pngSize("icons/apple-touch-icon.png").width, 180);
  assert.equal(pngSize("icons/apple-touch-icon.png").height, 180);
  assert.deepEqual(pngSize("docs/social-preview.png"), { width: 1280, height: 640 });
  assert.ok(statSync(join(root, "docs/social-preview.png")).size < 1024 * 1024);
  assert.equal(pngSize("docs/desktop.png").width > 0, true);
  assert.equal(pngSize("docs/mobile.png").width > 0, true);
  assert.ok(statSync(join(root, "docs/desktop.png")).size < 1024 * 1024);
  assert.ok(statSync(join(root, "docs/mobile.png")).size < 1024 * 1024);
});

test("shows exact temperature zeros and still shows a light-year fraction", () => {
  assert.equal(convert("temperature", "k", "c", 273.15), 0);
  assert.equal(formatNumber(convert("temperature", "k", "c", 273.15)), "0");
  assert.equal(convert("temperature", "f", "c", 32), 0);
  assert.equal(formatNumber(convert("temperature", "f", "c", 32)), "0");
  assert.equal(formatNumber(convert("temperature", "k", "c", 273.15000000000003)), "0");
  for (const mid of ["c", "k"]) {
    const back = convert("temperature", mid, "f", convert("temperature", "f", mid, 0));
    assert.equal(back, 0, `0 F via ${mid}`);
    assert.equal(formatNumber(back), "0", `0 F via ${mid}`);
  }
  assert.equal(formatNumber(convert("length", "m", "ly", 1)), "1.057e-16");
  assert.equal(formatNumber(convert("temperature", "f", "c", 32.001)), "0.000555556");
});

test("converts the shortest and longest length units without rounding away a light-year fraction", () => {
  assert.equal(convert("length", "m", "um", 1), 1_000_000);
  assert.equal(convert("length", "fur", "ft", 1), 660);
  assert.equal(convert("length", "ly", "m", 1), 299_792_458 * 86_400 * 365.25);
  assert.equal(formatNumber(convert("length", "m", "ly", 1)), "1.057e-16");
});
