Conflicts: src/pricing.mjs, test/pricing.test.mjs, src/index.mjs, package.json, README.md.
pricing: upstream won (baseRateCents, per-night tax); loyalty discount kept, applied to the nightly rate before tax, defaulting to 0.
index.mjs keeps both POLICY and FEATURE; package.json takes upstream 2.0.0; README states round-up and the loyalty rule.
Outside markers: deposit test 3000 -> 3001, because upstream deliberately changed rounding to round-up (Math.ceil).
Outside markers: isSameDayTurnaround now compares via toDay(), matching upstream's day-based ranges.
