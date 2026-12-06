import {
  categories,
  convert,
  findUnit,
  formatNumber,
  getCategory,
  parseInput,
  unitLabel,
  validateValue,
} from "./convert.js";

const STORAGE_KEY = "unit-converter.selection";

const els = {
  categoryList: document.querySelector("#category-list"),
  hint: document.querySelector("#category-hint"),
  fromValue: document.querySelector("#from-value"),
  fromUnit: document.querySelector("#from-unit"),
  fromError: document.querySelector("#from-error"),
  toValue: document.querySelector("#to-value"),
  toUnit: document.querySelector("#to-unit"),
  swap: document.querySelector("#swap"),
  copy: document.querySelector("#copy"),
  copyStatus: document.querySelector("#copy-status"),
  equation: document.querySelector("#equation"),
  allHeading: document.querySelector("#all-heading"),
  allUnits: document.querySelector("#all-units"),
  offline: document.querySelector("#offline-badge"),
};

const state = loadState();
let copyTimer = 0;

renderCategories();
renderUnits();
els.fromValue.value = "1";
update();
bind();
syncNetwork();
registerServiceWorker();

function bind() {
  els.categoryList.addEventListener("change", (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || input.name !== "category") return;
    state.category = input.value;
    const saved = state.selections[input.value];
    const category = getCategory(input.value);
    state.from = saved?.from || category.defaults[0];
    state.to = saved?.to || category.defaults[1];
    remember();
    renderUnits();
    update();
  });

  els.fromValue.addEventListener("input", update);
  els.fromUnit.addEventListener("change", () => {
    state.from = els.fromUnit.value;
    remember();
    update();
  });
  els.toUnit.addEventListener("change", () => {
    state.to = els.toUnit.value;
    remember();
    update();
  });
  els.swap.addEventListener("click", () => {
    const previous = state.from;
    state.from = state.to;
    state.to = previous;
    remember();
    renderUnits();
    update();
    els.swap.focus();
  });
  document.addEventListener("keydown", (event) => {
    if (event.altKey && (event.key === "s" || event.key === "S")) {
      event.preventDefault();
      els.swap.click();
    }
  });
  els.copy.addEventListener("click", copyResult);
  document.querySelector("#converter").addEventListener("submit", (event) => {
    event.preventDefault();
  });
  window.addEventListener("online", syncNetwork);
  window.addEventListener("offline", syncNetwork);
}

function renderCategories() {
  els.categoryList.replaceChildren();
  for (const category of categories) {
    const id = `category-${category.id}`;
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "category";
    input.id = id;
    input.value = category.id;
    input.checked = category.id === state.category;
    const text = document.createElement("span");
    text.textContent = category.label;
    label.append(input, text);
    els.categoryList.append(label);
  }
}

function renderUnits() {
  const category = getCategory(state.category);
  fillSelect(els.fromUnit, category.units, state.from);
  fillSelect(els.toUnit, category.units, state.to);
  state.from = els.fromUnit.value;
  state.to = els.toUnit.value;
  els.hint.textContent = category.hint;
}

function fillSelect(select, units, selected) {
  select.replaceChildren();
  const groups = [];
  const grouped = new Map();
  for (const unit of units) {
    const name = unit.group || "";
    if (!grouped.has(name)) {
      grouped.set(name, []);
      groups.push(name);
    }
    grouped.get(name).push(unit);
  }
  for (const name of groups) {
    const parent = name ? document.createElement("optgroup") : select;
    if (name) {
      parent.label = name;
      select.append(parent);
    }
    for (const unit of grouped.get(name)) {
      const option = document.createElement("option");
      option.value = unit.id;
      option.textContent = unitLabel(unit);
      parent.append(option);
    }
  }
  const available = [...select.options].some((option) => option.value === selected);
  select.value = available ? selected : select.options[0]?.value || "";
}

function update() {
  const category = getCategory(state.category);
  const parsed = parseInput(els.fromValue.value);
  els.copyStatus.textContent = "";

  if (!parsed.ok) {
    showIdle(category, parsed.empty ? "" : parsed.error);
    return;
  }
  const problem = validateValue(category.id, parsed.value);
  if (problem) {
    showIdle(category, problem);
    return;
  }

  let result;
  try {
    result = convert(category.id, state.from, state.to, parsed.value);
  } catch {
    showIdle(category, "Those units could not be converted.");
    return;
  }
  if (!Number.isFinite(result)) {
    showIdle(category, "That number is too large.");
    return;
  }

  const from = findUnit(category.id, state.from);
  const to = findUnit(category.id, state.to);
  const formatted = formatNumber(result);
  els.fromValue.setAttribute("aria-invalid", "false");
  els.fromError.textContent = "";
  els.toValue.value = formatted;
  els.copy.disabled = false;
  els.equation.textContent = `${formatNumber(parsed.value)} ${from.symbol} = ${formatted} ${to.symbol}`;
  els.allHeading.textContent = `${formatNumber(parsed.value)} ${from.symbol} in other ${category.label.toLowerCase()} units`;
  renderAll(category, from, parsed.value);
}

function showIdle(category, message) {
  els.fromValue.setAttribute("aria-invalid", message ? "true" : "false");
  els.fromError.textContent = message;
  els.toValue.value = "";
  els.copy.disabled = true;
  els.equation.textContent = "";
  els.allHeading.textContent = `Other ${category.label.toLowerCase()} units`;
  els.allUnits.replaceChildren();
  const empty = document.createElement("p");
  empty.className = "empty";
  empty.textContent = message
    ? "Fix the value above to compare every other unit."
    : "Enter a number to compare every other unit.";
  els.allUnits.append(empty);
}

function renderAll(category, from, value) {
  const table = document.createElement("table");
  table.setAttribute("aria-labelledby", "all-heading");
  const head = document.createElement("thead");
  const headRow = document.createElement("tr");
  for (const title of ["Unit", "Value"]) {
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.textContent = title;
    headRow.append(cell);
  }
  head.append(headRow);
  const body = document.createElement("tbody");
  for (const unit of category.units) {
    if (unit.id === from.id) continue;
    const result = convert(category.id, from.id, unit.id, value);
    const row = document.createElement("tr");
    if (unit.id === state.to) row.dataset.current = "true";
    const name = document.createElement("th");
    name.scope = "row";
    name.textContent = unitLabel(unit);
    const amount = document.createElement("td");
    amount.textContent = Number.isFinite(result) ? formatNumber(result) : "";
    row.append(name, amount);
    body.append(row);
  }
  table.append(head, body);
  els.allUnits.replaceChildren(table);
}

async function copyResult() {
  const formatted = els.toValue.value.trim();
  if (!formatted) return;
  const symbol = findUnit(state.category, state.to).symbol;
  const payload = `${formatted} ${symbol}`;
  let copied = false;
  try {
    await navigator.clipboard.writeText(payload);
    copied = true;
  } catch {
    els.toValue.removeAttribute("readonly");
    els.toValue.focus();
    els.toValue.select();
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    els.toValue.setAttribute("readonly", "");
  }
  els.copyStatus.textContent = copied ? `Copied ${payload}` : "Select the result and copy it manually.";
  window.clearTimeout(copyTimer);
  copyTimer = window.setTimeout(() => {
    els.copyStatus.textContent = "";
  }, 2500);
}

function remember() {
  state.selections[state.category] = { from: state.from, to: state.to };
  saveState();
}

function loadState() {
  const fallback = blankState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object") return fallback;
    const category = categories.find((item) => item.id === data.category);
    if (!category) return fallback;
    const selections = {};
    const stored = data.selections && typeof data.selections === "object" ? data.selections : {};
    for (const item of categories) {
      const pair = stored[item.id];
      const ids = new Set(item.units.map((unit) => unit.id));
      const from = pair && ids.has(pair.from) ? pair.from : item.defaults[0];
      const to = pair && ids.has(pair.to) ? pair.to : item.defaults[1];
      selections[item.id] = { from, to };
    }
    const current = selections[category.id];
    return {
      category: category.id,
      from: current.from,
      to: current.to,
      selections,
    };
  } catch {
    return fallback;
  }
}

function blankState() {
  const category = categories[0];
  const selections = {};
  for (const item of categories) {
    selections[item.id] = { from: item.defaults[0], to: item.defaults[1] };
  }
  return {
    category: category.id,
    from: category.defaults[0],
    to: category.defaults[1],
    selections,
  };
}

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        category: state.category,
        selections: state.selections,
      }),
    );
  } catch {
    // Private mode and blocked storage still leave the converter usable.
  }
}

function syncNetwork() {
  els.offline.hidden = navigator.onLine;
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {
    // The page still works online when the worker cannot be installed.
  });
}
