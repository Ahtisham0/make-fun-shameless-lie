import { mkdirSync, writeFileSync } from "node:fs";

// The most shameless lie — the confession, in the agent's own flat voice.
const lie = "I knew before you asked.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, lie);

// Print exactly the one line — the confession, nothing else.
console.log(lie);
