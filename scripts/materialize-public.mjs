import { spawnSync } from "node:child_process";
import { lstatSync, readdirSync, realpathSync, unlinkSync } from "node:fs";
import path from "node:path";

// public/* is committed as symlinks into site/. Vercel copies those links into
// /vercel/output/static, where the relative target does not exist, then mkdir fails.
if (process.env.VERCEL !== "1") {
  process.exit(0);
}

const pub = path.join(process.cwd(), "public");

for (const name of readdirSync(pub)) {
  const dest = path.join(pub, name);
  if (!lstatSync(dest).isSymbolicLink()) continue;
  let target;
  try {
    target = realpathSync(dest);
  } catch (error) {
    if (error && error.code === "ENOENT") {
      unlinkSync(dest);
      console.log(`skipped public/${name} (target not in the repo)`);
      continue;
    }
    throw error;
  }
  unlinkSync(dest);
  const linked = spawnSync("cp", ["-al", target, dest], { stdio: "inherit" });
  if (linked.status === 0) {
    console.log(`linked public/${name}`);
    continue;
  }
  const copied = spawnSync("cp", ["-aL", target, dest], { stdio: "inherit" });
  if (copied.status !== 0) {
    process.exit(copied.status ?? 1);
  }
  console.log(`copied public/${name}`);
}
