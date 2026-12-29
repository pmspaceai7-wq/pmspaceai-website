// fix-mojibake.mjs — inverse-transcode files corrupted by a PowerShell 5.1
// Get-Content -Raw (ANSI/cp1252 decode) + File.WriteAllText (UTF-8 encode) round-trip.
// Every cp1252-decodable char maps back to its original byte; chars >0xFF that are
// NOT cp1252-special would mean the file is (partly) clean -> abort that file.
import { readFileSync, writeFileSync } from "node:fs";

// cp1252 0x80-0x9F specials: byte -> code point (invert below)
const CP1252_HIGH = {
  0x80: 0x20ac, 0x82: 0x201a, 0x83: 0x0192, 0x84: 0x201e, 0x85: 0x2026,
  0x86: 0x2020, 0x87: 0x2021, 0x88: 0x02c6, 0x89: 0x2030, 0x8a: 0x0160,
  0x8b: 0x2039, 0x8c: 0x0152, 0x8e: 0x017d, 0x91: 0x2018, 0x92: 0x2019,
  0x93: 0x201c, 0x94: 0x201d, 0x95: 0x2022, 0x96: 0x2013, 0x97: 0x2014,
  0x98: 0x02dc, 0x99: 0x2122, 0x9a: 0x0161, 0x9b: 0x203a, 0x9c: 0x0153,
  0x9e: 0x017e, 0x9f: 0x0178,
};
const INV = new Map(Object.entries(CP1252_HIGH).map(([b, c]) => [c, Number(b)]));

function inverseTranscode(s) {
  const bytes = [];
  for (const ch of s) {
    const c = ch.codePointAt(0);
    if (INV.has(c)) bytes.push(INV.get(c));
    else if (c <= 0xff) bytes.push(c);
    else return null; // legit non-cp1252 char => not (fully) corrupted, abort
  }
  return Buffer.from(bytes);
}

for (const path of process.argv.slice(2)) {
  const s = readFileSync(path, "utf8");
  const out = inverseTranscode(s);
  if (!out) {
    console.log(`SKIP (clean or mixed)  ${path}`);
    continue;
  }
  const rt = Buffer.from(out.toString("utf8"), "utf8");
  if (!rt.equals(out)) {
    console.log(`SKIP (invalid UTF-8 after transcode)  ${path}`);
    continue;
  }
  writeFileSync(path, out);
  const before = (s.match(/[\u20ac\u2013\u2014\u2022\u201c\u201d\u2018\u2019\u2026\u0152\u2122]/g) || []).length;
  const after = (out.toString("utf8").match(/[\u20ac\u2013\u2014\u2022\u201c\u201d\u2018\u2019\u2026\u0152\u2122]/g) || []).length;
  console.log(`FIXED  ${path}  (specials ${before} -> ${after}, ${out.length} bytes)`);
}
