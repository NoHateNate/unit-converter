/**
 * Unit conversions shared by the page and the Node tests.
 * Linear units convert through a single base. Temperature uses offsets.
 */

export const categories = [
  {
    id: "length",
    label: "Length",
    hint: "Metric, imperial, nautical, and astronomical lengths.",
    defaults: ["m", "ft"],
    units: [
      { id: "um", name: "micrometer", symbol: "µm", factor: 1e-6, group: "Metric" },
      { id: "mm", name: "millimeter", symbol: "mm", factor: 0.001, group: "Metric" },
      { id: "cm", name: "centimeter", symbol: "cm", factor: 0.01, group: "Metric" },
      { id: "m", name: "meter", symbol: "m", factor: 1, group: "Metric" },
      { id: "km", name: "kilometer", symbol: "km", factor: 1000, group: "Metric" },
      { id: "in", name: "inch", symbol: "in", factor: 0.0254, group: "Imperial / US" },
      { id: "ft", name: "foot", symbol: "ft", factor: 0.3048, group: "Imperial / US" },
      { id: "yd", name: "yard", symbol: "yd", factor: 0.9144, group: "Imperial / US" },
      { id: "fur", name: "furlong", symbol: "fur", factor: 201.168, group: "Imperial / US" },
      { id: "mi", name: "mile", symbol: "mi", factor: 1609.344, group: "Imperial / US" },
      { id: "nmi", name: "nautical mile", symbol: "nmi", factor: 1852, group: "Nautical" },
      { id: "ly", name: "light-year", symbol: "ly", factor: 9_460_730_472_580_800, group: "Astronomical" },
    ],
  },
  {
    id: "mass",
    label: "Weight",
    hint: "These are mass units, which is what a scale actually measures. A tonne is 1,000 kilograms.",
    defaults: ["kg", "lb"],
    units: [
      { id: "mg", name: "milligram", symbol: "mg", factor: 1e-6, group: "Metric" },
      { id: "g", name: "gram", symbol: "g", factor: 0.001, group: "Metric" },
      { id: "kg", name: "kilogram", symbol: "kg", factor: 1, group: "Metric" },
      { id: "t", name: "tonne", symbol: "t", note: "metric", factor: 1000, group: "Metric" },
      { id: "oz", name: "ounce", symbol: "oz", factor: 0.028349523125, group: "Imperial / US" },
      { id: "lb", name: "pound", symbol: "lb", factor: 0.45359237, group: "Imperial / US" },
      { id: "st", name: "stone", symbol: "st", factor: 6.35029318, group: "Imperial / US" },
      { id: "uston", name: "short ton", symbol: "US ton", factor: 907.18474, group: "Imperial / US" },
    ],
  },
  {
    id: "temperature",
    label: "Temperature",
    hint: "Offsets are included: 0 °C is 32 °F, and 0 K is -273.15 °C.",
    defaults: ["c", "f"],
    units: [
      { id: "c", name: "Celsius", symbol: "°C" },
      { id: "f", name: "Fahrenheit", symbol: "°F" },
      { id: "k", name: "kelvin", symbol: "K" },
    ],
  },
  {
    id: "volume",
    label: "Volume",
    hint: "US and Imperial liquid measures are different. The unit name says which one it is.",
    defaults: ["l", "us_gal"],
    units: [
      { id: "ml", name: "milliliter", symbol: "mL", factor: 0.001, group: "Metric" },
      { id: "l", name: "liter", symbol: "L", factor: 1, group: "Metric" },
      { id: "cm3", name: "cubic centimeter", symbol: "cm³", factor: 0.001, group: "Metric" },
      { id: "m3", name: "cubic meter", symbol: "m³", factor: 1000, group: "Metric" },
      { id: "tsp", name: "teaspoon", symbol: "tsp", note: "US", factor: 0.00492892159375, group: "US customary" },
      { id: "tbsp", name: "tablespoon", symbol: "tbsp", note: "US", factor: 0.01478676478125, group: "US customary" },
      { id: "us_floz", name: "fluid ounce", symbol: "US fl oz", factor: 0.0295735295625, group: "US customary" },
      { id: "us_cup", name: "cup", symbol: "US cup", factor: 0.2365882365, group: "US customary" },
      { id: "us_pt", name: "pint", symbol: "US pt", factor: 0.473176473, group: "US customary" },
      { id: "us_qt", name: "quart", symbol: "US qt", factor: 0.946352946, group: "US customary" },
      { id: "us_gal", name: "gallon", symbol: "US gal", factor: 3.785411784, group: "US customary" },
      { id: "in3", name: "cubic inch", symbol: "in³", factor: 0.016387064, group: "US customary" },
      { id: "ft3", name: "cubic foot", symbol: "ft³", factor: 28.316846592, group: "US customary" },
      { id: "imp_floz", name: "fluid ounce", symbol: "imp fl oz", factor: 0.0284130625, group: "Imperial" },
      { id: "imp_pt", name: "pint", symbol: "imp pt", factor: 0.56826125, group: "Imperial" },
      { id: "imp_qt", name: "quart", symbol: "imp qt", factor: 1.1365225, group: "Imperial" },
      { id: "imp_gal", name: "gallon", symbol: "imp gal", factor: 4.54609, group: "Imperial" },
    ],
  },
  {
    id: "area",
    label: "Area",
    hint: "Square units, plus hectares and acres.",
    defaults: ["m2", "ft2"],
    units: [
      { id: "mm2", name: "square millimeter", symbol: "mm²", factor: 1e-6, group: "Metric" },
      { id: "cm2", name: "square centimeter", symbol: "cm²", factor: 1e-4, group: "Metric" },
      { id: "m2", name: "square meter", symbol: "m²", factor: 1, group: "Metric" },
      { id: "ha", name: "hectare", symbol: "ha", factor: 10000, group: "Metric" },
      { id: "km2", name: "square kilometer", symbol: "km²", factor: 1e6, group: "Metric" },
      { id: "in2", name: "square inch", symbol: "in²", factor: 0.00064516, group: "Imperial / US" },
      { id: "ft2", name: "square foot", symbol: "ft²", factor: 0.09290304, group: "Imperial / US" },
      { id: "yd2", name: "square yard", symbol: "yd²", factor: 0.83612736, group: "Imperial / US" },
      { id: "ac", name: "acre", symbol: "ac", factor: 4046.8564224, group: "Imperial / US" },
      { id: "mi2", name: "square mile", symbol: "mi²", factor: 2589988.110336, group: "Imperial / US" },
    ],
  },
  {
    id: "speed",
    label: "Speed",
    hint: "A knot is one nautical mile per hour.",
    defaults: ["kmh", "mph"],
    units: [
      { id: "mps", name: "meter per second", symbol: "m/s", factor: 1 },
      { id: "kmh", name: "kilometer per hour", symbol: "km/h", factor: 1000 / 3600 },
      { id: "mph", name: "mile per hour", symbol: "mph", factor: 1609.344 / 3600 },
      { id: "kn", name: "knot", symbol: "kn", factor: 1852 / 3600 },
      { id: "fts", name: "foot per second", symbol: "ft/s", factor: 0.3048 },
    ],
  },
  {
    id: "time",
    label: "Time",
    hint: "A year here is exactly 365.25 days.",
    defaults: ["h", "min"],
    units: [
      { id: "ns", name: "nanosecond", symbol: "ns", factor: 1e-9 },
      { id: "us", name: "microsecond", symbol: "µs", factor: 1e-6 },
      { id: "ms", name: "millisecond", symbol: "ms", factor: 0.001 },
      { id: "s", name: "second", symbol: "s", factor: 1 },
      { id: "min", name: "minute", symbol: "min", factor: 60 },
      { id: "h", name: "hour", symbol: "h", factor: 3600 },
      { id: "d", name: "day", symbol: "d", factor: 86400 },
      { id: "wk", name: "week", symbol: "wk", factor: 604800 },
      { id: "yr", name: "year", symbol: "yr", note: "365.25 days", factor: 31557600 },
    ],
  },
  {
    id: "data",
    label: "Data",
    hint: "Decimal KB, MB, and GB count by 1,000. Binary KiB, MiB, and GiB count by 1,024.",
    defaults: ["gb", "gib"],
    units: [
      { id: "bit", name: "bit", symbol: "bit", factor: 0.125, group: "Decimal (SI)" },
      { id: "b", name: "byte", symbol: "B", factor: 1, group: "Decimal (SI)" },
      { id: "kbit", name: "kilobit", symbol: "kbit", note: "decimal", factor: 125, group: "Decimal (SI)" },
      { id: "kb", name: "kilobyte", symbol: "KB", note: "decimal", factor: 1000, group: "Decimal (SI)" },
      { id: "mbit", name: "megabit", symbol: "Mbit", note: "decimal", factor: 125000, group: "Decimal (SI)" },
      { id: "mb", name: "megabyte", symbol: "MB", note: "decimal", factor: 1e6, group: "Decimal (SI)" },
      { id: "gbit", name: "gigabit", symbol: "Gbit", note: "decimal", factor: 125000000, group: "Decimal (SI)" },
      { id: "gb", name: "gigabyte", symbol: "GB", note: "decimal", factor: 1e9, group: "Decimal (SI)" },
      { id: "tb", name: "terabyte", symbol: "TB", note: "decimal", factor: 1e12, group: "Decimal (SI)" },
      { id: "pb", name: "petabyte", symbol: "PB", note: "decimal", factor: 1e15, group: "Decimal (SI)" },
      { id: "kibit", name: "kibibit", symbol: "Kibit", note: "binary", factor: 128, group: "Binary (IEC)" },
      { id: "kib", name: "kibibyte", symbol: "KiB", note: "binary", factor: 1024, group: "Binary (IEC)" },
      { id: "mib", name: "mebibyte", symbol: "MiB", note: "binary", factor: 1048576, group: "Binary (IEC)" },
      { id: "gib", name: "gibibyte", symbol: "GiB", note: "binary", factor: 1073741824, group: "Binary (IEC)" },
      { id: "tib", name: "tebibyte", symbol: "TiB", note: "binary", factor: 1099511627776, group: "Binary (IEC)" },
      { id: "pib", name: "pebibyte", symbol: "PiB", note: "binary", factor: 1125899906842624, group: "Binary (IEC)" },
    ],
  },
];

export function getCategory(categoryId) {
  const category = categories.find((item) => item.id === categoryId);
  if (!category) {
    throw new Error(`Unknown category "${categoryId}"`);
  }
  return category;
}

export function findUnit(categoryId, unitId) {
  const unit = getCategory(categoryId).units.find((item) => item.id === unitId);
  if (!unit) {
    throw new Error(`Unknown unit "${unitId}" in ${categoryId}`);
  }
  return unit;
}

export function unitLabel(unit) {
  const extra = unit.note ? `, ${unit.note}` : "";
  return `${unit.name} (${unit.symbol}${extra})`;
}

export function allowsNegative(categoryId) {
  return getCategory(categoryId).id === "temperature";
}

/**
 * @param {string} raw
 * @returns {{ ok: true, empty: false, value: number } | { ok: false, empty: boolean, error: string }}
 */
export function parseInput(raw) {
  if (typeof raw !== "string") {
    return { ok: false, empty: false, error: "Enter a number." };
  }
  const text = raw.trim();
  if (text === "") {
    return { ok: false, empty: true, error: "" };
  }
  if (text.includes(",")) {
    return { ok: false, empty: false, error: "Use a dot for the decimal point." };
  }
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(text)) {
    return { ok: false, empty: false, error: "Enter a valid number." };
  }
  const value = Number(text);
  if (!Number.isFinite(value)) {
    return { ok: false, empty: false, error: "That number is too large." };
  }
  return { ok: true, empty: false, value };
}

/**
 * @returns {string} An empty string when the value is acceptable.
 */
export function validateValue(categoryId, value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return "Enter a finite number.";
  }
  if (!allowsNegative(categoryId) && value < 0) {
    return "Enter zero or a positive number.";
  }
  return "";
}

// Cancellation against an offset leaves a residue of a few ulps. A result this
// small beside the input is that residue. Linear ratios are not compared here,
// so a genuine tiny result such as 1 m in light-years still comes through.
const TEMPERATURE_RELATIVE_EPSILON = 1e-9;

export function convert(categoryId, fromId, toId, value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError("Value must be a finite number");
  }
  const from = findUnit(categoryId, fromId);
  const to = findUnit(categoryId, toId);
  if (from.id === to.id) return value;
  if (categoryId === "temperature") {
    return snapTemperatureNoise(value, fromKelvin(to.id, toKelvin(from.id, value)));
  }
  if (from.factor === to.factor) return value;
  return (value * from.factor) / to.factor;
}

function snapTemperatureNoise(input, result) {
  const scale = Math.abs(input);
  if (scale !== 0 && Math.abs(result) <= scale * TEMPERATURE_RELATIVE_EPSILON) {
    return 0;
  }
  return result;
}

/**
 * Format with up to 6 significant digits and no binary residue
 * such as 0.30000000000000004. Exact integers stay integers.
 */
export function formatNumber(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError("Expected a finite number");
  }
  if (value === 0) return "0";

  const negative = value < 0;
  const magnitude = Math.abs(value);
  const nearest = Math.round(magnitude);
  if (nearest !== 0 && Number.isSafeInteger(nearest)) {
    const scale = Math.max(1, nearest);
    if (Math.abs(magnitude - nearest) <= scale * 1e-10) {
      return `${negative ? "-" : ""}${nearest}`;
    }
  }

  const precision = magnitude.toPrecision(6);
  let body;
  if (/e/i.test(precision)) {
    body = precision
      .toLowerCase()
      .replace(/(\.\d*?)0+e/, "$1e")
      .replace(/\.e/, "e")
      .replace(/e([+-]?\d+)$/, (_, raw) => {
        const exponent = Number(raw);
        return `e${exponent >= 0 ? "+" : ""}${exponent}`;
      });
  } else {
    body = precision.replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
  }
  return `${negative ? "-" : ""}${body}`;
}

function toKelvin(unitId, value) {
  switch (unitId) {
    case "c":
      return value + 273.15;
    case "f":
      return ((value - 32) * 5) / 9 + 273.15;
    case "k":
      return value;
    default:
      throw new Error(`Unknown temperature unit "${unitId}"`);
  }
}

function fromKelvin(unitId, kelvin) {
  switch (unitId) {
    case "c":
      return kelvin - 273.15;
    case "f":
      return ((kelvin - 273.15) * 9) / 5 + 32;
    case "k":
      return kelvin;
    default:
      throw new Error(`Unknown temperature unit "${unitId}"`);
  }
}
