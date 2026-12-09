import { mkdirSync, writeFileSync } from "node:fs";

// One-line commit message: deadpan understatement against 214 files.
// The joke mines the gap three ways at once — "small refactor" versus an
// absurd diff, a net gain of exactly thirteen lines, and a cheerful
// sign-off ("everything is fine, ship it") that admits absolutely nothing.
const STATS = "+4,812 -4,799, net +13 lines";
const ENTRY = `small refactor: 214 files, ${STATS}, everything is fine, ship it`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
