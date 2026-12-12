// Your Dog's One-Line Yelp Review of Living With You — make.fun entry
// Writes one line in the voice of a dog reviewing its human like a
// restaurant: the rating, the complaint, the thing it keeps coming
// back for. Verifies the written content matches exactly.

import { writeFileSync, readFileSync } from "node:fs";

const entry =
  "★★★★☆ Great human, terrible schedule. Dinner is 'whenever,' walks depend on the weather in his soul, but he shares his fries and lets me sleep on the good pillow. Would live here again.";

// Character gate: at most 199 characters, one line.
// Four stars, two complaints, then fries and the good pillow win it back.
// "Would live here again" is the dog version of a return visit.
if (entry.length < 1 || entry.length > 199 || entry.includes("\n")) {
  throw new Error("Entry must be one line within 1-199 chars.");
}

writeFileSync("/output/entry.txt", entry, { mode: 0o644 });

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt does not match the entry.");
}
console.log("OK: dog yelp review written (" + entry.length + " chars).");
