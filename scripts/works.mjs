import {
  readFileSync,
  mkdirSync,
  cpSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
const root = resolve(import.meta.dirname, "..");
const works = JSON.parse(
  readFileSync(resolve(root, "works-manifest.json"), "utf8"),
);
const config = JSON.parse(
  readFileSync(resolve(root, "site.config.json"), "utf8"),
);
const task = process.argv[2];
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
function run(args, cwd) {
  const result = spawnSync(npm, args, {
    cwd,
    stdio: "inherit",
    env: { ...process.env, CI: task === "test" ? "true" : process.env.CI },
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
if (!["install", "build", "test"].includes(task))
  throw new Error("Use install, build or test");
for (const work of works) {
  const cwd = resolve(root, "examples", work.slug);
  console.log(`\n${task.toUpperCase()} / ${work.title} / ${work.commit}`);
  if (task === "install") run(["ci"], cwd);
  if (task === "test") {
    run(["run", "build"], cwd);
    run(["test"], cwd);
  }
  if (task === "build") {
    const base = `${config.base}works/${work.slug}/`;
    run(["run", "build", "--", "--base", base], cwd);
    const out = resolve(root, "public", "works", work.slug);
    rmSync(out, { recursive: true, force: true });
    mkdirSync(out, { recursive: true });
    cpSync(resolve(cwd, "dist"), out, { recursive: true });
    const index = resolve(out, "index.html");
    // Educational demos should not compete with real businesses in search results.
    writeFileSync(
      index,
      readFileSync(index, "utf8").replace(
        "</head>",
        '<meta name="robots" content="noindex, follow"/></head>',
      ),
    );
  }
}
