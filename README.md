# ASEBE portfolio

The professional portfolio of Emmanuel Asebe Favour, a Backend Developer & AI-Native Engineer. The site presents approved experience and education, four featured project case studies, technical skills, references, LinkedIn and contact details, an engineering blog, and a creative studio in a responsive editorial design.

## Architecture and technology

- Next.js App Router and React Server Components by default
- Strict TypeScript and Tailwind CSS
- Local Bodoni Moda and Inter fonts, with light and dark themes
- Typed content registries under `src/content/`
- Centralized profile configuration for GitHub and LinkedIn links used by the hero, contact section, footer, and Person structured data
- Fixed server-side document endpoints backed by local private files in development or Vercel Blob private storage in production
- Server-side SHA-256 approval checks on every PDF response

The production document adapter only reads the two fixed, versioned Blob pathnames. Tokens and storage paths remain server-side. Browser requests use `/documents/cv` and `/documents/resume`; each supports inline preview with `?preview=1` and downloads without the query parameter.

## Requirements

- Node.js 20.9 or later (Node.js 26.14.0 was verified locally and matches Vercel's current 26.x default)
- npm

## Install and run

```sh
npm ci
cp .env.example .env.local
```

For local PDF preview/download, configure the private directory and the approved document hashes in `.env.local`:

```dotenv
ASEBE_DOCUMENTS_PROVIDER=filesystem
ASEBE_DOCUMENTS_DIR=/absolute/path/to/private-documents
ASEBE_CV_SHA256=<owner-approved-cv-sha256>
ASEBE_RESUME_SHA256=<owner-approved-resume-sha256>
```

Keep `.env.local` and the `private-documents/` directory out of Git. The local PDFs are already approved and should be checked against their owner-approved hashes before copying them to any hosted store.

```sh
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run the quality checks and local production server with:

```sh
npm run lint
npm run typecheck
npm run check:release-files
npm run test:release-files
npm run build
npm run start
```

## Environment configuration

See [.env.example](.env.example). All document variables are server-only; do not prefix them with `NEXT_PUBLIC_`.

| Variable | Purpose |
| --- | --- |
| `ASEBE_DOCUMENTS_PROVIDER` | `filesystem` locally (default) or `vercel-blob` in production. |
| `ASEBE_DOCUMENTS_DIR` | Absolute local private directory; never point it under `public/`. |
| `ASEBE_CV_SHA256`, `ASEBE_RESUME_SHA256` | Exact approved PDF digests. Each response is rechecked against the configured digest. |
| `BLOB_STORE_ID`, `VERCEL_OIDC_TOKEN` | Vercel injects the connected store ID and short-lived OIDC credential. The Blob SDK uses them server-side; do not expose either to the client. |
| `BLOB_READ_WRITE_TOKEN` | Optional static credential fallback when OIDC is unavailable; keep server-only and out of source control. |
| `ASEBE_SITE_URL` | Confirmed public HTTPS origin. It controls canonical/OG origin, indexability, sitemap, and robots. Leave unset until the owner confirms the deployment URL. |

## Security model

Only the `cv` and `resume` document IDs are recognized. The server chooses a fixed filename or fixed private Blob pathname for each ID; request parameters cannot select a storage key. Responses are bounded to 8 MiB, must begin with a PDF signature, and must match the approved SHA-256 on every request. The CV is inline only when `?preview=1` is supplied; other responses download as attachments. Responses use private/no-store, noindex, and `nosniff` headers. Unknown IDs, missing configuration, storage errors, invalid PDFs, and altered bytes return 404. Private Blob URLs and credentials are never returned to the browser.

The deployment file guard, `.gitignore`, and `.vercelignore` exclude the master prompt, private documents, environment files, credentials, and build/temp files. The prebuild guard inspects Git paths when a valid checkout is present and performs a full source-tree scan when Git metadata is unavailable, as in some hosted build environments. It scans rather than exempts `.vercel`, allowing ordinary generated metadata while still rejecting secrets, private files, and symlinks within it. Run `npm run test:release-files` for regression coverage. The guard fails closed if a usable Git index cannot be inspected. Review `git status` and the complete staged diff before any future commit.

## Vercel deployment preparation

1. Import the connected GitHub repository in Vercel using the Next.js framework preset. Select a supported Node.js runtime.
2. Create a **private** Blob store for the Vercel project and connect it so Vercel supplies `BLOB_STORE_ID` and project-scoped OIDC to the Production Functions. Private Blob is available on all plans; Hobby includes bounded usage, and usage beyond Hobby limits is blocked rather than billed. Confirm plan eligibility and current quotas first.
3. Upload only the exact owner-approved PDFs to `approved/v1/Emmanuel_Asebe_Favour_CV.pdf` and `approved/v1/Emmanuel_Asebe_Favour_Resume.pdf`. Do not use a public store. Verify the uploaded bytes locally against the approval hashes before uploading.
4. In the Vercel Production environment, set `ASEBE_DOCUMENTS_PROVIDER=vercel-blob`, `ASEBE_CV_SHA256`, and `ASEBE_RESUME_SHA256` to the exact owner-approved document digests. Set `ASEBE_SITE_URL` only after Vercel has assigned the production URL and the owner confirms it. `https://asebe-portfolio.vercel.app` is a proposed URL, not yet verified or configured. Do not set indexable SEO values on protected preview deployments.
5. Redeploy only after release approval. Verify both document routes, exact response hashes, preview/download disposition, privacy headers, canonical/OG origin, robots, sitemap, and release checks on the resulting deployment.

This repository is prepared for deployment but has not been committed, pushed, or deployed as part of Phase 5A. Review [Vercel deployment instructions](docs/vercel-deployment.md) and [release readiness](docs/release-readiness.md) before release.

## Project documentation

- [Requirements](REQUIREMENTS.md) and [content inventory](docs/requirements.md)
- [Architecture](ARCHITECTURE.md)
- [Development status and verification](DEVELOPMENT.md)
- [Roadmap](ROADMAP.md)
- [Design system](docs/design-system.md)
- [Publishing workflow](docs/publishing.md)
- [Vercel deployment](docs/vercel-deployment.md)
- [Phase 5B GitHub and deployment checklist](docs/phase-5b-checklist.md)
- [Release-file security and readiness](docs/release-readiness.md)
- [Contributor instructions](AGENTS.md)
