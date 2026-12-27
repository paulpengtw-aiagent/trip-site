// .bot-ci/site.mjs: the checks of the site's own files. It only reads them: no browser, no network, and the site's code is not run.
//   js         every .js file, and each script written into index.html, parses as a plain browser script
//   itinerary  itinerary.json is JSON, and has the fields that index.html reads, each of the right type
//   links      what index.html links to or loads from this site is a file of the repo that GitHub Pages publishes
// Run one with: bash scripts/ci.sh --fast --checks "js"
// It is in this folder, not in scripts/, because GitHub Pages leaves out a folder whose name starts with a dot.
import { readFileSync } from "node:fs";
import vm from "node:vm";

const errors = [];
const fail = (where, why) => errors.push(`${where}: ${why}`);
if (!process.env.CI_FILE_LIST) {
  console.error('run it through the engine: bash scripts/ci.sh --fast --checks "js itinerary links"');
  process.exit(2);
}
const files = readFileSync(process.env.CI_FILE_LIST, "utf8").split("\n").filter(Boolean);

// The tags of index.html outside comments, with their attributes, and the text inside each script and style.
function tags() {
  const html = readFileSync("index.html", "utf8");
  const attrs = `((?:[^>"']|"[^"]*"|'[^']*')*)`;
  const form = new RegExp(`<!--[\\s\\S]*?(?:-->|$)|<(script|style)\\b${attrs}>([\\s\\S]*?)(?:</\\1\\s*>|$)|<([a-z][\\w-]*)${attrs}>`, "gi");
  return [...html.matchAll(form)].filter((m) => m[1] || m[4]).map((m) => {
    const attributes = {};
    for (const a of (m[2] ?? m[5]).matchAll(/([^\s"'>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
      attributes[a[1].toLowerCase()] = (a[2] ?? a[3] ?? a[4] ?? "").replaceAll("&amp;", "&").trim();
    }
    const start = m[1] ? m.index + m[0].indexOf(">", m[1].length + 1 + m[2].length) + 1 : m.index;
    return { name: (m[1] ?? m[4]).toLowerCase(), attributes, text: m[3] ?? "", line: html.slice(0, start).split("\n").length };
  });
}

function js() {
  let count = 0;
  const parse = (code, filename, line) => {
    count++;
    try {
      new vm.Script(code, { filename, lineOffset: line - 1 }); // parses, and runs nothing
    } catch (error) {
      fail(String(error.stack).split("\n")[0], error.message);
    }
  };
  for (const file of files.filter((f) => /\.js$/i.test(f))) parse(readFileSync(file, "utf8"), file, 1);
  for (const { name, attributes, text, line } of tags()) {
    if (name !== "script" || "src" in attributes) continue;
    if (["", "text/javascript"].includes(attributes.type ?? "")) parse(text, "index.html", line);
    else fail(`index.html:${line}`, `this check can't parse a script of the type "${attributes.type}"; teach it to`);
  }
  if (!count) fail("index.html", "no script was found, here or in a .js file");
  return `${count} scripts`;
}

function itinerary() {
  const text = [(v) => typeof v === "string" && v.trim() !== "", "a text that is not empty"];
  const number = [(v) => typeof v === "number", "a number"];
  const whole = [(v) => Number.isInteger(v) && v > 0, "a whole number above 0"];
  const list = [Array.isArray, "a list"];
  const object = [(v) => v !== null && typeof v === "object" && !Array.isArray(v), "an object"];
  const date = [(v) => /^\d{4}-\d\d-\d\d$/.test(v) && new Date(`${v}T00:00:00Z`).toJSON()?.startsWith(v), "a date such as 2027-05-12"];
  // A name with a ? may be missing: index.html has a case for that.
  const TRIP = { title: text, country: text, start_date: date, length_days: whole, rates_to_twd: object, rates_date: text, days: list };
  const DAY = { day: whole, base: text, "stay?": object, items: list, "weather_risk?": text };
  const STAY = { name: text, lat: number, lng: number, cost: number, currency: text };
  const ITEM = { start: text, end: text, kind: text, ...STAY, walk_km: number, "wikivoyage?": text, "note?": text };
  const has = (value, fields, where) => {
    if (!object[0](value)) return fail(where, "has to be an object"), false;
    for (const [field, [right, what]] of Object.entries(fields)) {
      const name = field.replace("?", "");
      if (!(name in value)) {
        if (name === field) fail(`${where}.${name}`, "is missing");
      } else if (!right(value[name])) fail(`${where}.${name}`, `has to be ${what}`);
    }
    return true;
  };

  let trip;
  try {
    trip = JSON.parse(readFileSync("itinerary.json", "utf8"));
  } catch (error) {
    return fail("itinerary.json", error.message);
  }
  if (!has(trip, TRIP, "trip")) return;
  for (const [currency, rate] of Object.entries(trip.rates_to_twd ?? {})) if (!number[0](rate)) fail(`trip.rates_to_twd.${currency}`, "has to be a number");
  const days = list[0](trip.days) ? trip.days : [];
  if (!days.length) fail("trip.days", "holds no day");
  let count = 0;
  days.forEach((day, d) => {
    if (!has(day, DAY, `days[${d}]`)) return;
    if (object[0](day.stay)) has(day.stay, STAY, `days[${d}].stay`);
    if (list[0](day.items)) day.items.forEach((item, i) => { count++; has(item, ITEM, `days[${d}].items[${i}]`); });
  });
  return `${days.length} days, ${count} items`;
}

function links() {
  const all = tags();
  const ids = new Set(all.map((tag) => tag.attributes.id));
  const found = new Set();
  for (const { name, attributes, text } of all) {
    for (const key of ["href", "src", "poster"]) if (attributes[key]) found.add(attributes[key]);
    for (const part of (attributes.srcset ?? "").split(",")) if (part.trim()) found.add(part.trim().split(/\s+/)[0]);
    // In a script: what fetch() and load() get, and links in HTML that it writes; only where the address is written out as one plain text.
    if (name === "script") for (const m of text.matchAll(/\b(?:(?:fetch|load)\(\s*|(?:src|href)=)(["'`])([^"'`$\\]+)\1/g)) found.add(m[2]);
    for (const m of `${name === "style" ? text : ""} ${attributes.style ?? ""}`.matchAll(/url\(\s*["']?([^"')]+)/g)) found.add(m[1].trim());
  }
  const here = "https://site.invalid/trip-site/"; // GitHub Pages serves the site from this folder of its domain
  let count = 0;
  for (const link of found) {
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(link)) continue; // another site, mailto:, data:
    count++;
    let url, path;
    try {
      url = new URL(link, here);
      path = decodeURIComponent(url.pathname);
    } catch {
      fail(link, "is no address that can be read");
      continue;
    }
    if (!url.href.startsWith(here)) {
      fail(link, "leaves the folder of the site");
      continue;
    }
    path = path.slice("/trip-site/".length).replace(/(^|\/)$/, "$1index.html");
    if (!files.includes(path)) fail(link, `there is no file ${path} in the repo (small and capital letters count)`);
    else if (/(?:^|\/)[._]/.test(path)) fail(link, "GitHub Pages leaves out a name that starts with a dot or an underscore");
    if (path === "index.html" && url.hash.length > 1 && !ids.has(decodeURIComponent(url.hash.slice(1)))) fail(link, "nothing in index.html has this id");
  }
  if (!count) fail("index.html", "no local link was found, not even itinerary.json: this check can't read the page any more");
  return `${count} local links`;
}

const checks = { js, itinerary, links };
const name = process.argv[2];
if (!Object.hasOwn(checks, name)) {
  console.error(`usage: node .bot-ci/site.mjs ${Object.keys(checks).join("|")}`);
  process.exit(2);
}
const done = checks[name]();
for (const error of errors) console.log(`error: ${error}`);
console.log(`${name}: ${errors.length ? `${errors.length} errors` : `${done}, all right`}`);
process.exit(errors.length ? 1 : 0);
