# Vercel deployment preparation

The repository's initial commit is published to GitHub `main`. This guide prepares for a later, explicitly approved Vercel release. It does not authorize Vercel account changes, project or Blob creation, document upload, or deployment.

## Proposed origin and plan

The proposed URL is `https://asebe-portfolio.vercel.app`. A read-only HTTPS check on 2026-12-08 returned Vercel `404 DEPLOYMENT_NOT_FOUND`. This confirms that no deployment currently serves the URL, but does not prove the name is available or assigned to this project. No Vercel project exists yet, so availability and assignment must be confirmed in Vercel when the project is created. Keep `ASEBE_SITE_URL` unset until the actual Production URL shown in Project Settings or the deployment dashboard is confirmed by the owner. Do not use the proposal as a canonical URL before then.

The owner selected Vercel Hobby for this personal, non-commercial professional portfolio. Keep the content focused on professional identity, employment, networking, and collaboration; do not add service advertisements, paid freelance offers, or client solicitation. Recheck current Hobby terms and quotas in the account before setup. No subscription, paid add-on, or custom domain is authorized. See [Vercel plan pricing and use](https://vercel.com/pricing), [Hobby plan terms](https://vercel.com/legal/terms), and [Hobby limits](https://vercel.com/docs/plans/hobby).

Private Blob is available on all Vercel plans. Hobby currently includes bounded free usage; when limits are exceeded, Blob access is blocked until the quota period resets rather than billed as overage. Confirm current account limits before setup. No Blob store has been created. See [Blob usage and pricing](https://vercel.com/docs/vercel-blob/usage-and-pricing) and [private storage](https://vercel.com/docs/vercel-blob/private-storage).

## Connect GitHub to Vercel after Phase 5B approval

1. Sign in to Vercel and create a project by importing `Emmanuel-Asebe-Favour/asebe-portfolio` from GitHub. Grant Vercel access only to this repository if the GitHub authorization flow permits repository selection.
2. Select the `main` production branch and the Next.js framework preset. Keep the project root at `./` (the repository root); do not create a nested application directory. Use the repository's lockfile and default Next.js build/output settings.
3. Select Node.js `26.x`, matching the tested local Node.js `26.14.0`, and confirm the selected runtime in both build and Function settings.
4. Enable deployment protection for preview deployments. Keep preview builds non-indexable and do not add production document secrets to Preview or Development unless they are specifically required and separately reviewed.
5. Before the first release deployment, import the owner-approved commit and configure Production variables. The first assigned `*.vercel.app` URL can then be checked with the owner. Only after the owner confirms that exact public URL should `ASEBE_SITE_URL` be added and the site rebuilt/redeployed with canonical metadata.
6. Verify the deployed site, document routes, response headers, SEO outputs, and logs using the checklist below. Record the assigned live URL; do not assume the proposed URL was assigned.

## Production environment variables

Set application variables only in the Vercel Production environment. These names are server-side and must never use the `NEXT_PUBLIC_` prefix.

| Name | Value or source |
| --- | --- |
| `ASEBE_DOCUMENTS_PROVIDER` | `vercel-blob` |
| `ASEBE_CV_SHA256` | `39340198133e15f22834aeb23e96e67bc2aae1679c52bdb759920f9c9325b551` (owner-approved LinkedIn-enabled CV). |
| `ASEBE_RESUME_SHA256` | `0049b2cfd80aac2ff32a93c7f7cd3fa1b9ac38aaae95ba2d80d3d4458314187d` (owner-approved LinkedIn-enabled résumé). |
| `ASEBE_SITE_URL` | Exact owner-confirmed assigned production HTTPS origin, with no path. Leave unset before assignment and confirmation. |
| `BLOB_STORE_ID` | Injected by Vercel when the connected private Blob store is attached to the project. |
| `VERCEL_OIDC_TOKEN` | Short-lived project-scoped identity credential supplied by the Vercel runtime for the Blob SDK. Never expose it to browser code. |
| `BLOB_READ_WRITE_TOKEN` | Optional server-only fallback if project-scoped OIDC is unavailable. Prefer OIDC; never commit this token. |

Do not set `ASEBE_DOCUMENTS_DIR` in Vercel. For local development, keep `ASEBE_DOCUMENTS_PROVIDER=filesystem`, `ASEBE_DOCUMENTS_DIR` outside `public/`, and approved hashes in the ignored `.env.local`.

The active local PDFs have the following owner-approved hashes:

- CV: `39340198133e15f22834aeb23e96e67bc2aae1679c52bdb759920f9c9325b551`
- Résumé: `0049b2cfd80aac2ff32a93c7f7cd3fa1b9ac38aaae95ba2d80d3d4458314187d`

Both active PDFs contain clickable links to the confirmed LinkedIn profile. The prior approved versions are preserved in `private-documents/previous-approved/`. Production document hashes must match the active approved values above. Do not upload any documents until Phase 5B is explicitly approved.

## Private Blob setup and document integrity

After Phase 5B approval, open the Vercel project's Storage settings, create a Blob store, set access to **Private**, and connect it to the project. Prefer Vercel's project-scoped OIDC integration. Do not create a public store, expose private Blob URLs, or copy storage credentials into source files. Private Blob availability on Hobby does not remove the plan's usage caps.

The two pathnames are fixed in `src/lib/documents.ts` and cannot be selected by request parameters:

- `approved/v1/Emmanuel_Asebe_Favour_CV.pdf`
- `approved/v1/Emmanuel_Asebe_Favour_Resume.pdf`

Upload only the exact owner-approved PDF bytes to those paths. The server reads the blobs by fixed path, bounds reads to 8 MiB, checks the PDF signature, and validates SHA-256 on every preview/download request. Unknown IDs, missing hashes, storage errors, malformed or altered files, and hashes outside their approval state return 404. The application returns only its own `/documents/...` routes and never exposes Blob URLs, storage tokens, or provider error details.

## Production SEO

SEO configuration reads a validated HTTPS root origin from `ASEBE_SITE_URL`. When unset or invalid, canonical and Open Graph URLs are omitted, pages remain noindex, robots disallows crawling, and the sitemap is empty. After the exact assigned origin is confirmed, set `ASEBE_SITE_URL` to that root and redeploy. Verify the home page, project/blog metadata, Person structured data, sitemap, and robots output against that exact origin. Robots rules do not protect Vercel previews; use deployment protection.

## Release and verification checklist

The `prebuild` hook runs `npm run check:release-files`. The guard uses tracked, staged, and non-ignored untracked file listings in a valid Git checkout. If `.git` is absent or invalid, it recursively checks the complete deployment source tree without invoking Git. It rejects sensitive filenames and paths (including environment files other than `.env.example`, private documents, PDFs, keys, master prompts, and confidential directories), symlinks, and recognized secret patterns in text. Vercel may create `.vercel` before the prebuild hook. The guard scans its contents, including generated `.vercel/project.json` and `.vercel/output/config.json` metadata, rather than skipping the directory; nested credentials, private documents, environment files, prompts, and symlinks remain errors. Vercel uses `project.json` for project linking ([project configuration guide](https://vercel.com/kb/guide/how-can-i-use-github-actions-with-vercel)) and `output/config.json` for the [Build Output API](https://vercel.com/docs/build-output-api/configuration). `.gitignore` and `.vercelignore` exclude `.vercel` from repository commits and CLI source uploads. Generated dependency/build directories are skipped. If Git metadata is detected but its index or staged diff cannot be read, the check fails closed. Regression tests cover accepted Vercel metadata and rejected sensitive files in both Git and Git-free contexts. Do not remove or bypass this guard.

Before any release, inspect the complete working tree and ensure the private master prompt, private documents, secrets, dependencies, build output, temporary files, and confidential material are excluded. Run:

```sh
npm run check:release-files
npm run test:release-files
npm run lint
npm run typecheck
npm audit --audit-level=moderate
npm run build
```

Then verify local and hosted document preview/download behavior, exact bytes, content dispositions, private/no-store/noindex/nosniff headers, unknown document IDs, missing approval, altered content, storage failures, responsive layouts, keyboard operation, themes, navigation, SEO metadata, robots, and sitemap. Check deployment logs for credentials or private URLs. Review CSP on the preview; the current policy permits inline framework scripts/styles and a nonce/hash CSP needs a separately tested Next.js change. Local mobile Lighthouse TBT varies, manual screen-reader testing remains outstanding, and the PDFs are untagged. Do not claim full accessibility certification.

## Dashboard checklist

- Confirm current Hobby terms and quotas before project and storage setup.
- Import the connected GitHub repository and configure the repository root as the project root.
- Confirm `main`, Next.js, Node.js 26.x, and preview deployment protection.
- Create and connect a private Blob store only after Phase 5B authorization; use OIDC and check limits.
- Set only the exact approved document digests and provider in Production.
- Confirm the actual assigned production URL and owner approval before setting `ASEBE_SITE_URL`.
- Deploy only after explicit Phase 5B approval, then verify the full release checklist and record the actual URL.
