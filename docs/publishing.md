# Publishing portfolio content

Publish owner-approved material only. Assets under `public/` are directly accessible, so move files there only after reviewing them for personal details, workplace information, and third-party material. Keep the private master prompt and original documents outside the public site.

## Case studies

Project identity, categories, technologies, status, and repository links come from `src/content/projects.ts`. Add supporting material to the matching entry in `src/content/case-studies.ts`. Use repository documentation, confirmed contribution history, or owner-supplied evidence. Add demo links only after checking public access. Place approved screenshots in `public/projects/` and supply the image path, accurate alt text, dimensions, and an optional caption. An empty screenshot collection renders no gallery.

ASCII Art has a provisional overview pending implementation review and retains private repository access. The filter covers the featured projects because those entries have verified technology and category metadata. The additional project archive stays available independently.

### Project screenshot paths

Use the folders and filenames below when the corresponding real screenshots are approved. Remove personal information, access tokens, and private project details before placing approved exports in these public directories.

| Folder under `public/projects/` | Suggested filenames |
| --- | --- |
| `asebe-ai-agent/` | `publishing-workflow.webp`, `verification-status.webp`, `recovery-audit-log.webp` |
| `mj-cake-n-mores/` | `storefront.webp`, `product-management-dashboard.webp` |
| `campusflow-next/` | `ticket-workflow.webp`, `priority-queue.webp` |
| `ascii-art/` | `terminal-output.webp` |


## Certifications and Creative Studio

Add verified credentials and achievements to `src/content/credentials.ts`. Supply the issuer, date, credential ID, and verification link where available. Confirm that the credential ID and any certificate image may be published. Add approved creative entries to `src/content/studio.ts`. Local images use their actual dimensions. Local videos use native controls and require a WebVTT captions track. Use descriptive external links for work hosted elsewhere.

## Engineering blog

Add an approved Markdown article to `src/content/blog/posts/<slug>.md` and add its ID, title, description, category, and ISO publication date to `src/content/blog/index.ts`. Slugs use lowercase letters, digits, and hyphens. Start body headings at level two because the route supplies the article title as its level-one heading.

The registry controls which routes are generated. The index sorts by publication date and estimates reading time at 220 words per minute. The renderer omits raw HTML and inline images, and uses React Markdown’s default safe URL handling. Write drafts outside the publication registry.

## Professional photograph

The supplied photo is registered at `public/images/profile.webp` with its original 1152 × 1536 dimensions and descriptive alt text in `src/content/media.ts`. Next.js selects a responsive size. The hero keeps the full 3:4 composition and stacks the image below the copy on smaller screens.

## CV and résumé

Approved PDFs are delivered through `/documents/cv` and `/documents/resume`. Both support inline previews at `/documents/cv?preview=1` and `/documents/resume?preview=1`; requests without `?preview=1` download the PDF as an attachment.

1. Review the exact public-ready PDFs and obtain the owner’s approval. Inspect content and metadata for personal phone numbers or confidential information. Preserve the source documents separately.
2. For local development, keep the reviewed copies in the Git-ignored `private-documents/` folder, outside `public/`. The recognized filenames are `Emmanuel_Asebe_Favour_CV.pdf` and `Emmanuel_Asebe_Favour_Resume.pdf`. Set `ASEBE_DOCUMENTS_PROVIDER=filesystem`, an absolute `ASEBE_DOCUMENTS_DIR`, and the approved `ASEBE_CV_SHA256` / `ASEBE_RESUME_SHA256` values in server-only configuration.
3. For Vercel production, use a private Blob store, `ASEBE_DOCUMENTS_PROVIDER=vercel-blob`, project-scoped OIDC authentication, and the exact approved hashes. Vercel injects the store ID and uses a short-lived OIDC token; `BLOB_READ_WRITE_TOKEN` is an optional static fallback. Upload only the approved bytes to the fixed versioned pathnames documented in [vercel-deployment.md](vercel-deployment.md). Never place PDFs in `public/`, expose Blob URLs, or accept storage pathnames from a request.
4. Verify local files or hosted Blob bytes against the approved hashes. Both adapters enforce a maximum 8 MiB size, a PDF signature, and a fresh SHA-256 comparison on every request. Check preview/download disposition, no-store/noindex headers, and 404 behavior for unknown IDs, invalid hashes, missing objects/tokens, and altered bytes. Public document activation and deployment each require owner approval.

The route accepts fixed IDs, requires a matching hash, rejects symlinked or invalid files, and serves valid PDFs with no-store headers. Approved downloads are intended for public access. To revoke one, remove its hash from the runtime environment and rebuild to remove the link. A different copy requires a new review and hash.

The currently approved PDFs remain in Git-ignored `private-documents/`. The CV and résumé are available for inline preview and download. Their server-side SHA-256 approvals are configured locally and must be reverified before changing files or uploading to the private Blob store. Production support is implemented; Vercel resources and hosted objects have not been created. See [Vercel deployment](vercel-deployment.md) and [release readiness](release-readiness.md).

The owner approved and activated the LinkedIn-enabled CV and résumé on 2026-12-08 after exact SHA-256 verification. The active files remain under `private-documents/`; local approval hashes are configured in ignored `.env.local`. The previous approved versions are preserved privately in `private-documents/previous-approved/`. Any subsequent edits require a new exact-file review and approval before activation or upload.
