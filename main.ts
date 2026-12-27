import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const lines = text === "" ? [] : text.split("\n");
if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
const answer = lines.map((line) => [...line].reverse().join("")).join("\n");
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), lines.length > 0 ? answer + "\n" : "");
