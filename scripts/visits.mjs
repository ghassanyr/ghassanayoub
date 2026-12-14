// Visit counts from the site's nginx log, read from standard input: `pnpm visits`.
import { createInterface } from "node:readline";

// nginx's "combined" format.
const LINE = /^(\S+) \S+ \S+ \[([^:]+):[^\]]*\] "(\S+) (\S+)[^"]*" (\d{3}) \S+ "[^"]*" "([^"]*)"/;
const BOTS = /bot|crawl|spider|slurp|headless|preview|curl|wget|python/i;

const days = new Map(); // day -> visitors
const pages = new Map(); // path -> { views, visitors }
const sources = new Map(); // host -> visits
const downloads = new Set();

for await (const line of createInterface({ input: process.stdin })) {
  const match = LINE.exec(line);
  if (!match) continue;
  const [, ip, day, method, target, status, agent] = match;
  if (BOTS.test(agent)) continue;

  // An address and browser on one day stand for one visitor.
  const visitor = `${day} ${ip} ${agent}`;
  const url = new URL(target, "http://site");

  if (method === "GET" && /\.pdf$/i.test(url.pathname) && /^(200|206)$/.test(status)) {
    downloads.add(`${visitor} ${url.pathname}`);
  }
  if (method !== "POST" || url.pathname !== "/hit" || status !== "204") continue;

  const path = url.searchParams.get("p");
  if (!path) continue;
  if (!days.has(day)) days.set(day, new Set());
  days.get(day).add(visitor);
  if (!pages.has(path)) pages.set(path, { views: 0, visitors: new Set() });
  pages.get(path).views += 1;
  pages.get(path).visitors.add(visitor);
  const from = url.searchParams.get("from");
  if (from) sources.set(from, (sources.get(from) ?? 0) + 1);
}

// Log addresses come from strangers, so control characters are dropped.
const clean = (text) => text.replace(/[\u0000-\u001f\u007f-\u009f]/g, "").slice(0, 60);
const time = (day) => Date.parse(day.replaceAll("/", " "));

function table(title, rows) {
  console.log(`\n${title}`);
  if (rows.length === 0) console.log("  none yet");
  for (const [name, ...numbers] of rows) {
    console.log(`  ${clean(name).padEnd(34)}${numbers.map((n) => String(n).padStart(9)).join("")}`);
  }
}

table(
  "Visitors by day",
  [...days].sort(([a], [b]) => time(a) - time(b)).map(([day, set]) => [day, set.size]),
);
table(
  "Pages (views, visitors)",
  [...pages]
    .sort(([, a], [, b]) => b.visitors.size - a.visitors.size || b.views - a.views)
    .slice(0, 20)
    .map(([path, { views, visitors }]) => [path, views, visitors.size]),
);
table("Came from", [...sources].sort(([, a], [, b]) => b - a).slice(0, 10));
console.log(`\nCV and other PDF downloads: ${downloads.size}`);
