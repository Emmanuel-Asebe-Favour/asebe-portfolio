import { execFileSync } from "node:child_process";
import { existsSync, lstatSync, readdirSync, readFileSync } from "node:fs";
import { basename, extname, join } from "node:path";

const issues = new Set();
const secretPatterns = [
  /-----BEGIN (?:[\w ]+ )?PRIVATE KEY-----/,
  /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|(?:AKIA|ASIA)[A-Z0-9]{16}|sk_live_[A-Za-z0-9]{20,})\b/,
];
const textExtensions = new Set([".ts", ".tsx", ".js", ".mjs", ".json", ".md", ".mdx", ".yml", ".yaml", ".toml", ".css"]);

function rejectSensitivePath(path) {
  const name = basename(path);
  if (
    /^\.env(?:\.|$)/.test(name) && name !== ".env.example" ||
    /\.(?:pdf|pem|key|p12|pfx)$/i.test(name) ||
    /(?:^|\/)(?:private-documents|\.vercel)(?:\/|$)/.test(path) ||
    /MASTER_PROMPT/i.test(name)
  ) issues.add(path);
}

function checkText(path, content) {
  if (secretPatterns.some((pattern) => pattern.test(content))) issues.add(path);
}

function inspectPublic(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    rejectSensitivePath(path);
    if (entry.isSymbolicLink()) issues.add(path);
    if (entry.isDirectory()) inspectPublic(path);
  }
}

if (existsSync("public")) inspectPublic("public");

if (existsSync(".git")) {
  const git = (...args) => execFileSync("git", args, { encoding: "utf8" });
  const paths = git("ls-files", "--cached", "--others", "--exclude-standard", "-z").split("\0").filter(Boolean);

  for (const path of paths) {
    rejectSensitivePath(path);
    if (!existsSync(path)) continue;
    const info = lstatSync(path);
    if (info.isFile() && textExtensions.has(extname(path))) {
      checkText(path, readFileSync(path, "utf8"));
    }
  }

  const staged = git("diff", "--cached", "--name-only", "--diff-filter=ACMR", "-z").split("\0").filter(Boolean);
  for (const path of staged) {
    if (textExtensions.has(extname(path))) checkText(path, git("show", `:${path}`));
  }
} else {
  console.log("Git index unavailable in this build context. Public asset paths were checked.");
}

if (issues.size > 0) {
  for (const path of issues) console.error(`Review potentially sensitive release file: ${path}`);
  process.exitCode = 1;
} else {
  console.log("Release-file checks passed.");
}
