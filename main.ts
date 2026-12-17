import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "Formula: [Name], [peer] cut [pain] by [%] in [days] days — want the playbook?",
  "Example: Maya, a rival SaaS cut demo no-shows by 31% in 30 days — want the playbook?",
].join("\n") + "\n";

if (entry.length > 280 || entry.trim().split(/\s+/).length >= 40) throw new Error("entry over limit");
const out = process.env.OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry, "utf8");
