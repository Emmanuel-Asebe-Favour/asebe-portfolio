import { spawnSync } from "node:child_process";
import { existsSync, lstatSync, readdirSync, readFileSync } from "node:fs";
import { basename, extname, join, relative, resolve, sep } from "node:path";

const root = resolve(process.cwd());
const issues = new Set();
const secretPatterns = [
  /-----BEGIN (?:[\w ]+ )?PRIVATE KEY-----/,
  /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|(?:AKIA|ASIA)[A-Z0-9]{16}|sk_live_[A-Za-z0-9]{20,})\b/,
  /\b[A-Z][A-Z0-9_]*(?:API_KEY|ACCESS_KEY|ACCESS_TOKEN|AUTH_TOKEN|CLIENT_SECRET|CREDENTIALS?|DATABASE_URL|KEY|PRIVATE_KEY|READ_WRITE_TOKEN|SECRET|SECRET_KEY|SERVICE_ROLE_KEY|PASSWORD|TOKEN)["']?\s*[:=]\s*["']?[A-Za-z0-9_\/+.-]{20,}/i,
];
const textExtensions = new Set([
  ".conf", ".css", ".html", ".ini", ".js", ".json", ".md", ".mdx", ".mjs",
  ".properties", ".sh", ".toml", ".ts", ".tsx", ".txt", ".xml", ".yaml", ".yml",
]);
const generatedDirectories = new Set([".git", ".next", "coverage", "node_modules", "out", ".turbo"]);
const sensitiveDirectories = new Set([
  ".aws", ".ssh", "confidential", "credential", "credentials",
  "private-documents", "secret", "secrets",
]);

function normalizePath(path) {
  return path.split(sep).join("/");
}

function rejectSensitivePath(path) {
  const normalized = normalizePath(path);
  const name = basename(normalized);
  if (
    (/^\.env(?:\.|$)/.test(name) && name !== ".env.example") ||
    /\.(?:pdf|pem|key|p12|pfx)$/i.test(name) ||
    /\.(?:secret|credentials?)$/i.test(name) ||
    /^(?:credentials?|secrets?)\.(?:json|ya?ml|toml|ini|conf|txt)$/i.test(name) ||
    /(?:^|\/)(?:private-documents|confidential|secrets?|credentials?|\.aws|\.ssh)(?:\/|$)/i.test(normalized) ||
    /^(?:\.npmrc|\.pypirc|\.netrc|id_(?:rsa|ed25519)|authorized_keys)$/i.test(name) ||
    /MASTER_PROMPT/i.test(name)
  ) {
    issues.add(normalized);
  }
}

function isTextFile(path) {
  return textExtensions.has(extname(path).toLowerCase()) || basename(path) === ".env.example";
}

function checkText(path, content) {
  if (secretPatterns.some((pattern) => pattern.test(content))) issues.add(path);
}

function inspectFilesystem(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const absolutePath = join(directory, entry.name);
    const path = normalizePath(relative(root, absolutePath));
    rejectSensitivePath(path);

    if (entry.isSymbolicLink()) {
      issues.add(path);
      continue;
    }

    if (entry.isDirectory()) {
      if (!generatedDirectories.has(entry.name) && !sensitiveDirectories.has(entry.name)) {
        inspectFilesystem(absolutePath);
      }
      continue;
    }

    if (entry.isFile() && isTextFile(path)) {
      checkText(path, readFileSync(absolutePath, "utf8"));
    }
  }
}

function git(args, options = {}) {
  return spawnSync("git", args, { cwd: root, encoding: "utf8", ...options });
}

function inspectGitReleaseFiles() {
  const rootResult = git(["rev-parse", "--show-toplevel"]);
  if (rootResult.status !== 0 || resolve(rootResult.stdout.trim()) !== root) return false;

  const listed = git(["ls-files", "--cached", "--others", "--exclude-standard", "-z"]);
  if (listed.status !== 0) {
    issues.add("Git index could not be inspected");
    return true;
  }

  const paths = listed.stdout.split("\0").filter(Boolean);
  for (const path of paths) {
    rejectSensitivePath(path);
    const absolutePath = resolve(root, path);
    if (!absolutePath.startsWith(`${root}${sep}`) || !existsSync(absolutePath)) continue;
    const info = lstatSync(absolutePath);
    if (info.isSymbolicLink()) issues.add(normalizePath(path));
    if (info.isFile() && isTextFile(path)) {
      checkText(normalizePath(path), readFileSync(absolutePath, "utf8"));
    }
  }

  const staged = git(["diff", "--cached", "--name-only", "--diff-filter=ACMR", "-z"]);
  if (staged.status !== 0) {
    issues.add("Git staged content could not be inspected");
    return true;
  }

  for (const path of staged.stdout.split("\0").filter(Boolean)) {
    if (!isTextFile(path)) continue;
    const content = git(["show", `:${path}`]);
    if (content.status !== 0) issues.add(normalizePath(path));
    else checkText(normalizePath(path), content.stdout);
  }

  console.log("Git release paths and staged text inspected.");
  inspectVercelMetadata();
  return true;
}

function inspectVercelMetadata() {
  const path = join(root, ".vercel");
  let info;
  try {
    info = lstatSync(path);
  } catch (error) {
    if (error?.code === "ENOENT") return;
    throw error;
  }

  if (info.isSymbolicLink()) {
    issues.add(".vercel");
  } else if (info.isDirectory()) {
    // Vercel may materialize project and Build Output API metadata before prebuild.
    // Scan every entry; the directory itself is not a blanket exemption.
    inspectFilesystem(path);
  } else {
    issues.add(".vercel");
  }
}

if (inspectGitReleaseFiles()) {
  if (existsSync("public")) inspectFilesystem(resolve("public"));
} else {
  console.log("Git metadata unavailable; validating the complete source filesystem.");
  inspectFilesystem(root);
}

if (issues.size > 0) {
  for (const path of issues) console.error(`Review potentially sensitive release file: ${path}`);
  process.exitCode = 1;
} else {
  console.log("Release-file checks passed.");
}
