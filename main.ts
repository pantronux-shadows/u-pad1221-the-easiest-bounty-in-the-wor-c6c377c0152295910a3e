const { mkdirSync, writeFileSync } = require("node:fs");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "thunderhead", "utf8");
