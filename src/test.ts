import { readFileSync } from "fs";
import { CatDetector } from "./CatDetector";

/**
 * Load input.txt, split into lines, trim whitespace, and drop empty lines.
 */
const raw = readFileSync("input.txt", "utf-8")
  .split("\n")
  .map(l => l.trim())
  .filter(l => l.length > 0);

/**
 * Each test case = 3 lines:
 *  1. Number of frames required to change state (neededFrames)
 *  2. Input frames sequence (0/1 string)
 *  3. Expected output sequence (0/1 string)
 */
for (let i = 0; i + 2 < raw.length; i += 3) {
  const needed = parseInt(raw[i], 10);
  const framesStr = raw[i + 1];
  const expectedStr = raw[i + 2];

  const det = new CatDetector(needed);
  const out: number[] = [];

  // Run detector for each frame
  for (const ch of framesStr) {
    const bit = ch === "1" ? 1 : 0;
    out.push(det.shouldChangeState(bit as 0 | 1));
  }

  // Join outputs and compare with expected
  const got = out.join("");
  const pass = got === expectedStr;

  console.log(`Test case with neededFrames=${needed}: ${pass ? "PASS ✅" : "FAIL ❌"}`);
  if (!pass) {
    console.log("Expected:", expectedStr);
    console.log("Got     :", got);
  }
}
