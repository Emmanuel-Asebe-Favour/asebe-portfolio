# Release readiness

Phase 4 testing and optimization are complete locally. Phase 5A prepares production configuration. Phase 5B Part 1 has been published to GitHub `main`; no paid resource was created, no document was uploaded, and no deployment has occurred. Vercel project creation, Blob setup, upload, and deployment still require the owner's explicit approval. The owner-proposed URL `https://asebe-portfolio.vercel.app` remains unverified, and `ASEBE_SITE_URL` remains unset. The owner-approved LinkedIn-enabled PDFs are active locally and protected by their exact SHA-256 approvals; previous versions are preserved privately.

## Private document storage

The production adapter is implemented using `@vercel/blob` 2.4.0 and the private `get()` API. Development continues to use a Git-ignored filesystem directory. Both adapters resolve only the fixed `cv` and `resume` IDs and the production adapter uses these fixed versioned object keys:

- `approved/v1/Emmanuel_Asebe_Favour_CV.pdf`
- `approved/v1/Emmanuel_Asebe_Favour_Resume.pdf`

At request time, the server requires an exact 64-character approval SHA-256, retrieves the local file or authenticated private Blob by fixed ID (bypassing Blob CDN cache), bounds bytes to 8 MiB, checks the PDF signature, and recalculates SHA-256 before returning any content. Missing configuration, unknown IDs, storage failures, invalid content, and hash mismatches return 404. The endpoint preserves CV preview and download behavior, private/no-store/noindex/nosniff headers, and does not pass Blob URLs or tokens to the client.

Production variables: `ASEBE_DOCUMENTS_PROVIDER=vercel-blob`, `ASEBE_CV_SHA256`, and `ASEBE_RESUME_SHA256`. Connecting a private store supplies `BLOB_STORE_ID`; the SDK uses short-lived `VERCEL_OIDC_TOKEN` on Vercel. `BLOB_READ_WRITE_TOKEN` is an optional static fallback. Do not set `ASEBE_DOCUMENTS_DIR` in Vercel. The exact approved hashes are in [vercel-deployment.md](vercel-deployment.md). Reverify them before uploading only those PDFs to a private store. No store or blob objects have been created.

The homepage renders the existing fixed endpoint URLs when provider, token, and hash configuration are present. In Blob mode it does not read private files during static generation; the download endpoint verifies storage existence and the bytes per request. Therefore, before release, verify both fixed objects exist and match their hashes. Remove an approval hash to disable the endpoint; rebuild/redeploy to also remove its static homepage link.

## SEO and deployment origin

`ASEBE_SITE_URL` accepts only a root HTTPS origin without credentials, path, query, or fragment. Set it only after the owner confirms the actual public URL. When unset/invalid, canonical and indexable metadata are omitted, robots disallows crawling, and the sitemap is empty. Vercel preview access must be protected because robots directives do not enforce access restrictions.

The deployment setup, required variables, private store procedure, dashboard checklist, and hosted verification steps are in [vercel-deployment.md](vercel-deployment.md). The `.vercelignore`, `.gitignore`, and prebuild release-file guard protect private documents, environment files, master prompt, build output, dependencies, and temporary files. They are defense in depth; review all paths and the staged diff before future commit or deployment. Vercel's [environment variable configuration](https://vercel.com/docs/environment-variables) applies changed values only to subsequent deployments.

## Performance and accessibility limitations

The repeated mobile Lighthouse results and the cold-run TBT variability are in [DEVELOPMENT.md](../DEVELOPMENT.md). They are local simulated-lab results, and no field Core Web Vitals exist before deployment. The manual NVDA, VoiceOver, or Orca review has not been performed. The supplied CV and résumé are untagged PDFs. Automated accessibility results do not constitute a WCAG conformance certification.

The current production CSP allows inline framework scripts and styles. Review the deployed policy and any Vercel-added headers; adopting strict nonce/hash CSP requires a separately tested Next.js architecture change. A policy change must preserve theme initialization, streaming, and optimized assets.

## Release checklist

- Confirm actual HTTPS deployment URL with the owner; set `ASEBE_SITE_URL` in Production only.
- Review `git status`, all visible files, and staged diffs; verify master prompt, private PDFs, environment secrets, `node_modules`, build output, temporary files, and confidential material are excluded.
- Run `npm run check:release-files`, lint, typecheck, dependency audit, and production build.
- Connect only a private Vercel Blob store and verify it is project-scoped.
- Recalculate and verify approved document hashes before private upload.
- Test approved and unapproved/missing/altered document cases and ensure private URLs/tokens do not occur in HTML or network responses.
- Protect preview deployments, inspect CSP and response headers, verify metadata/robots/sitemap and all navigation destinations.
- Run responsive and keyboard checks in both themes. Track outstanding manual screen-reader review and PDF tagging separately.
- Re-run Lighthouse on the hosted build; report each run and variability. Review field metrics when there is sufficient real traffic.
