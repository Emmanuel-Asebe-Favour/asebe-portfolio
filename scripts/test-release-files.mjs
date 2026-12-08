import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const guardScript = resolve(scriptDirectory, "check-release-files.mjs");
const fixtureRoot = mkdtempSync(join(tmpdir(), "asebe-release-guard-"));
const secret = "abcdefghijklmnopqrstuvwxyz012345";
let passed = 0;

function createFixture(name, files = {}) {
  const directory = join(fixtureRoot, name);
  mkdirSync(directory, { recursive: true });
  for (const [path, contents] of Object.entries(files)) {
    const target = join(directory, path);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, contents);
  }
  return directory;
}

function runCase(name, directory, expectedStatus, setup) {
  setup?.(directory);
  const result = spawnSync(process.execPath, [guardScript], {
    cwd: directory,
    encoding: "utf8",
    env: { ...process.env, GIT_DIR: "/dev/null" },
  });
  const passedCase = result.status === expectedStatus;
  if (!passedCase) {
    throw new Error(
      `${name}: expected exit ${expectedStatus}, got ${result.status}\n${result.stdout ?? ""}${result.stderr ?? ""}`,
    );
  }
  console.log(`✓ ${name}`);
  passed += 1;
}

function createGitFixture(name, files = {}) {
  const directory = createFixture(name, { ".gitignore": ".vercel\n", ...files });
  const result = spawnSync("git", ["init", "--quiet"], { cwd: directory, encoding: "utf8" });
  if (result.status !== 0) throw new Error(`Could not initialize ${name}: ${result.stderr}`);
  return directory;
}

function runGitCase(name, directory, expectedStatus) {
  const env = { ...process.env };
  delete env.GIT_DIR;
  const result = spawnSync(process.execPath, [guardScript], {
    cwd: directory,
    encoding: "utf8",
    env,
  });
  if (result.status !== expectedStatus) {
    throw new Error(
      `${name}: expected exit ${expectedStatus}, got ${result.status}\n${result.stdout ?? ""}${result.stderr ?? ""}`,
    );
  }
  console.log(`✓ ${name}`);
  passed += 1;
}

try {
  const safeMetadata = createFixture("safe-vercel-metadata", {
    ".vercel/project.json": JSON.stringify({
      projectId: "prj_0123456789abcdefghijklmn",
      orgId: "team_0123456789abcdefghijklmn",
    }),
    ".vercel/output/config.json": JSON.stringify({ version: 3, routes: [] }),
  });
  runCase("accepts Vercel project and Build Output metadata", safeMetadata, 0);

  const secretVercelConfig = createFixture("vercel-token", {
    ".vercel/project.json": JSON.stringify({ VERCEL_TOKEN: secret }),
  });
  runCase("rejects a credential inside Vercel metadata", secretVercelConfig, 1);

  const credentialMetadata = createFixture("vercel-credential-metadata", {
    ".vercel/project.json": JSON.stringify({ serviceCredential: secret }),
  });
  runCase("rejects unknown credential fields in project metadata", credentialMetadata, 1);

  const environmentFile = createFixture("vercel-env", {
    ".vercel/.env.production": "ASEBE_DOCUMENTS_PROVIDER=vercel-blob\n",
  });
  runCase("rejects environment files inside .vercel", environmentFile, 1);

  const privateDocument = createFixture("vercel-private-pdf", {
    ".vercel/private-documents/approved.pdf": "%PDF-1.7\n",
  });
  runCase("rejects private PDF paths inside .vercel", privateDocument, 1);

  const masterPrompt = createFixture("vercel-master-prompt", {
    ".vercel/MASTER_PROMPT.md": "Private project instructions\n",
  });
  runCase("rejects master prompts inside .vercel", masterPrompt, 1);

  const credentialDirectory = createFixture("vercel-credentials", {
    ".vercel/credentials.json": JSON.stringify({ account: "private" }),
  });
  runCase("rejects credential files inside .vercel", credentialDirectory, 1);

  const unsafeSymlink = createFixture("vercel-symlink", { "outside.txt": "safe target" });
  runCase("rejects symlinks inside .vercel", unsafeSymlink, 1, (directory) => {
    mkdirSync(join(directory, ".vercel"), { recursive: true });
    symlinkSync("../outside.txt", join(directory, ".vercel", "external-link"));
  });

  const blobToken = createFixture("vercel-blob-token", {
    ".vercel/output/config.json": JSON.stringify({ BLOB_READ_WRITE_TOKEN: secret }),
  });
  runCase("rejects a Blob token in generated output metadata", blobToken, 1);

  const ignoredSafeMetadata = createGitFixture("git-safe-vercel-metadata", {
    ".vercel/project.json": JSON.stringify({ projectId: "prj_0123456789abcdefghijklmn" }),
  });
  runGitCase("checks and accepts Vercel metadata ignored by Git", ignoredSafeMetadata, 0);

  const ignoredCredential = createGitFixture("git-vercel-secret", {
    ".vercel/credentials.json": JSON.stringify({ credential: "do-not-ship" }),
  });
  runGitCase("checks and rejects sensitive files ignored by Git", ignoredCredential, 1);

  const rootSymlink = createGitFixture("git-vercel-root-symlink");
  symlinkSync("missing-vercel-directory", join(rootSymlink, ".vercel"));
  runGitCase("rejects a dangling .vercel symlink", rootSymlink, 1);

  console.log(`Release-file regression tests passed (${passed} cases).`);
} finally {
  rmSync(fixtureRoot, { recursive: true, force: true });
}
