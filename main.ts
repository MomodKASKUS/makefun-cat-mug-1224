// Incident report: the cat clearly did not knock over that mug.
// A deadpan forensic defense, assembled from the timeline, the
// physical evidence, and one very suspicious force of nature.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sections: Array<[string, string[]]> = [
  ["INCIDENT REPORT 09:41", [
    "Victim: one mug, formerly upright, now horizontal and emotionally unavailable.",
    "Accused: the cat, found sitting beside the spill wearing an expression of municipal indifference.",
  ]],
  ["TIMELINE", [
    "09:38  Mug placed at the very edge of the table by a human who calls this 'fine'.",
    "09:40  Cat enters, inspects the mug the way an auditor inspects a suspicious invoice.",
    "09:41  A sound. The cat is already looking at the wall, as if the wall owes it money.",
  ]],
  ["EVIDENCE", [
    "Paw prints: none in the coffee. The accused does not step in its own work.",
    "Whiskers: dry. A guilty cat would at least have the decency to be damp.",
    "Motive: the mug contained no tuna, no cream, and nothing worth a felony.",
  ]],
  ["WITNESS STATEMENT", [
    "The chair saw everything and has chosen silence, which in this house is a confession.",
    "The table edge admits it was involved. The table edge is always involved.",
  ]],
  ["PRIME SUSPECT", [
    "Gravity. Present at every falling-object scene since the beginning of time.",
    "Gravity has no alibi, never blinks, and was pulling on that mug all morning.",
  ]],
  ["VERDICT", [
    "The cat clearly did not knock over that mug. The cat merely attended its downfall,",
    "provided silent commentary, and would like breakfast served away from the crime scene.",
    "Case closed. The mop is available for comment and has declined.",
  ]],
];

function render(parts: Array<[string, string[]]>): string {
  return parts.map(([title, lines]) => [title, ...lines].join("\n")).join("\n\n");
}

function check(report: string): string {
  for (const needed of ["TIMELINE", "EVIDENCE", "Gravity", "did not knock over"]) {
    if (!report.includes(needed)) throw new Error(`report is missing: ${needed}`);
  }
  if (/--/.test(report)) throw new Error("no double dashes in official paperwork");
  return report;
}

const report = check(render(sections));
const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), report + "\n", "utf8");
console.log(report);
