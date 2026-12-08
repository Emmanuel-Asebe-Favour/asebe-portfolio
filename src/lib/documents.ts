import "server-only";

import { get } from "@vercel/blob";
import { createHash } from "node:crypto";
import { constants } from "node:fs";
import { open, realpath } from "node:fs/promises";
import { isAbsolute, join, relative, sep } from "node:path";

const documents = [
  {
    id: "cv",
    label: "CV",
    filename: "Emmanuel_Asebe_Favour_CV.pdf",
    approvalKey: "ASEBE_CV_SHA256",
    blobPathname: "approved/v1/Emmanuel_Asebe_Favour_CV.pdf",
    preview: true,
  },
  {
    id: "resume",
    label: "résumé",
    filename: "Emmanuel_Asebe_Favour_Resume.pdf",
    approvalKey: "ASEBE_RESUME_SHA256",
    blobPathname: "approved/v1/Emmanuel_Asebe_Favour_Resume.pdf",
    preview: true,
  },
] as const;

const maxBytes = 8 * 1024 * 1024;
const hashPattern = /^[a-f\d]{64}$/;
type DocumentEntry = (typeof documents)[number];

function getApprovedHash(document: DocumentEntry) {
  const hash = process.env[document.approvalKey]?.trim().toLowerCase();
  return hash && hashPattern.test(hash) ? hash : null;
}

function getStorageProvider() {
  const provider = process.env.ASEBE_DOCUMENTS_PROVIDER?.trim();
  if (!provider || provider === "filesystem") return "filesystem";
  if (provider === "vercel-blob") return "vercel-blob";
  return null;
}

async function readFilesystemDocument(document: DocumentEntry) {
  const root = process.env.ASEBE_DOCUMENTS_DIR;
  if (!root || !isAbsolute(root)) return null;

  const [directory, publicDirectory] = await Promise.all([
    realpath(root),
    realpath(join(process.cwd(), "public")),
  ]);
  const relativePath = relative(publicDirectory, directory);
  if (relativePath === "" || (!isAbsolute(relativePath) && relativePath !== ".." && !relativePath.startsWith(`..${sep}`))) {
    return null;
  }

  const file = await open(join(directory, document.filename), constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
  try {
    const stat = await file.stat();
    if (!stat.isFile() || stat.size < 5 || stat.size > maxBytes) return null;
    const { buffer: bytes, bytesRead } = await file.read(Buffer.alloc(stat.size));
    return bytesRead === stat.size ? bytes : null;
  } finally {
    await file.close();
  }
}

async function readBlobDocument(document: DocumentEntry) {
  const result = await get(document.blobPathname, { access: "private", useCache: false });
  if (!result || result.statusCode !== 200 || !result.stream) return null;

  const reader = result.stream.getReader();
  const chunks: Buffer[] = [];
  let size = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        return null;
      }
      chunks.push(Buffer.from(value));
    }
  } finally {
    reader.releaseLock();
  }

  return size >= 5 ? Buffer.concat(chunks, size) : null;
}

function isApprovedPdf(bytes: Buffer, approvedHash: string) {
  if (bytes.length < 5 || bytes.length > maxBytes || bytes.subarray(0, 5).toString("ascii") !== "%PDF-") return false;
  return createHash("sha256").update(bytes).digest("hex") === approvedHash;
}

export async function readApprovedDocument(id: string) {
  const document = documents.find((entry) => entry.id === id);
  const approvedHash = document && getApprovedHash(document);
  const provider = getStorageProvider();
  if (!document || !approvedHash || !provider) return null;

  try {
    const bytes = provider === "vercel-blob"
      ? await readBlobDocument(document)
      : await readFilesystemDocument(document);
    if (!bytes || !isApprovedPdf(bytes, approvedHash)) return null;

    return { id: document.id, filename: document.filename, preview: document.preview, bytes };
  } catch {
    return null;
  }
}

export async function getApprovedDocumentLinks() {
  const provider = getStorageProvider();
  if (!provider) return [];

  const available = await Promise.all(documents.map(async (entry) => {
    const approvedHash = getApprovedHash(entry);
    if (!approvedHash) return null;

    // Private Blob reads stay request-scoped to the fixed document route. The
    // home page only renders first-party endpoint URLs and never leaks Blob URLs.
    if (provider === "vercel-blob") {
      // The private store ID is injected when Vercel connects the store. The
      // SDK uses short-lived OIDC at runtime, or a static token as a fallback.
      if (!process.env.BLOB_STORE_ID?.trim() && !process.env.BLOB_READ_WRITE_TOKEN?.trim()) return null;
    } else if (!(await readApprovedDocument(entry.id))) {
      return null;
    }

    return { id: entry.id, label: entry.label, preview: entry.preview, href: `/documents/${entry.id}` };
  }));

  return available.filter((entry) => entry !== null);
}
