import crypto from "node:crypto";

// Normalize: strip comments, collapse whitespace, lowercase.
// Catches reformatted dupes; doesn't catch logical reimplementations.
export function normalizeCode(code) {
  return code
    .replace(/\/\/.*$/gm, "")
    .replace(/#.*$/gm, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

export function codeHash(code) {
  return crypto.createHash("sha256").update(normalizeCode(code)).digest("hex").slice(0, 16);
}

export function trigrams(s) {
  const t = s.toLowerCase().replace(/\s+/g, " ").trim();
  const set = new Set();
  for (let i = 0; i < t.length - 2; i++) {
    set.add(t.slice(i, i + 3));
  }
  return set;
}

export function jaccard(a, b) {
  if (a.size === 0 && b.size === 0) {
    return 1;
  }
  let inter = 0;
  for (const x of a) {
    if (b.has(x)) {
      inter++;
    }
  }
  return inter / (a.size + b.size - inter);
}
