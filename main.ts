// SPDX-License-Identifier: MIT
// ETH Tomorrow: a short price call for the next day.
// The program runs with no network, so the reference price below was
// fetched at build time (CoinGecko public API, 2026-12-05 ~19:11 UTC)
// and baked in. Every level in the forecast is derived from it, so the
// text stays internally consistent whichever price it was built from.

import { mkdirSync, writeFileSync } from "node:fs";

// ETH/USD reference price at build time.
const REF_PRICE = 1325.92;
// When that price was fetched (UTC).
const REF_TIME = "2026-12-05T19:11:00Z";

const round = (n: number): number => Math.round(n);

// Levels derived from the reference price.
const SUPPORT = round(REF_PRICE * 0.9805); // $1,300 round-number bid
const INVALIDATION = round(REF_PRICE * 0.973); // $1,290, hourly close below = wrong
const TRIGGER = round(REF_PRICE * 1.0105); // $1,340, late shorts cover above here
const MID_TARGET = round(REF_PRICE * 1.0295); // $1,365
const TARGET = round(REF_PRICE * 1.037); // $1,375

const forecast =
  `ETH: long into tomorrow, target $${TARGET.toLocaleString("en-US")}, ` +
  `from $${REF_PRICE.toLocaleString("en-US")} (as of ${REF_TIME}). ` +
  `The $${SUPPORT.toLocaleString("en-US")} round number is the line that matters: ` +
  `while price holds above it, the short-term structure is a series of higher lows ` +
  `and sellers have no foothold. Weekend books are thin, so a break above ` +
  `$${TRIGGER.toLocaleString("en-US")} \u2014 where late shorts are forced to cover \u2014 ` +
  `moves fast and pulls momentum buyers in behind it, carrying price toward ` +
  `$${MID_TARGET.toLocaleString("en-US")}\u2013$${TARGET.toLocaleString("en-US")} ` +
  `before Monday's TradFi open. Wrong on an hourly close below ` +
  `$${INVALIDATION.toLocaleString("en-US")}: that breaks the higher-low structure ` +
  `and turns the $${SUPPORT.toLocaleString("en-US")} bid into a failed defence.`;

// The gate requires 1 to MAX_CHARS characters of non-whitespace UTF-8 text.
const MAX_CHARS = 600;
if (forecast.trim().length < 1 || forecast.length > MAX_CHARS) {
  throw new Error(
    `forecast must be 1-${MAX_CHARS} characters, got ${forecast.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", forecast, "utf8");
console.log(`wrote /output/entry.txt (${forecast.length} chars)`);
console.log(forecast);
