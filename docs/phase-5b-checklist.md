# Phase 5B GitHub and deployment checklist

The initial GitHub publication requirements in this checklist are complete: the reviewed initial commit is on `main`. This document now serves as the remaining deployment preparation checklist. Vercel account/project/Blob setup, document upload, and deployment require separate explicit owner authorization.

## Reference privacy

The Professional References section is intentionally name-free and displays “Professional references are available upon request.” Public source, metadata, and documentation must not include individual reference names, positions, or contact details.

## Initial Git commit allowlist

The initial commit should contain the exact reviewed source and public assets below. Do not add ignored private material.

```text
.env.example
.gitignore
.vercelignore
AGENTS.md
ARCHITECTURE.md
DEVELOPMENT.md
README.md
REQUIREMENTS.md
ROADMAP.md
docs/design-system.md
docs/phase-5b-checklist.md
docs/publishing.md
docs/release-readiness.md
docs/requirements.md
docs/vercel-deployment.md
eslint.config.mjs
next.config.ts
package-lock.json
package.json
postcss.config.mjs
public/certificates/.gitkeep
public/documents/.gitkeep
public/images/.gitkeep
public/images/profile.webp
public/projects/.gitkeep
public/projects/ascii-art/.gitkeep
public/projects/asebe-ai-agent/.gitkeep
public/projects/campusflow-next/.gitkeep
public/projects/mj-cake-n-mores/.gitkeep
scripts/check-release-files.mjs
src/app/blog/[slug]/page.tsx
src/app/blog/page.tsx
src/app/documents/[document]/route.ts
src/app/favicon.ico
src/app/layout.tsx
src/app/not-found.tsx
src/app/page.tsx
src/app/projects/[slug]/page.tsx
src/app/robots.ts
src/app/sitemap.ts
src/components/blog/article-byline.tsx
src/components/layout/detail-page.tsx
src/components/layout/mobile-navigation.tsx
src/components/layout/site-footer.tsx
src/components/layout/site-header.tsx
src/components/projects/project-card.tsx
src/components/projects/project-filters.tsx
src/components/sections/about.tsx
src/components/sections/contact.tsx
src/components/sections/creative-studio.tsx
src/components/sections/credentials.tsx
src/components/sections/document-downloads.tsx
src/components/sections/editorial-section.tsx
src/components/sections/education.tsx
src/components/sections/experience.tsx
src/components/sections/hero.tsx
src/components/sections/professional-references.tsx
src/components/sections/projects.tsx
src/components/sections/section-heading.tsx
src/components/sections/skills.tsx
src/components/ui/portfolio-image.tsx
src/components/ui/theme-toggle.tsx
src/content/about.ts
src/content/blog/index.ts
src/content/blog/posts/.gitkeep
src/content/case-studies.ts
src/content/credentials.ts
src/content/education.ts
src/content/experience.ts
src/content/media.ts
src/content/navigation.ts
src/content/projects.ts
src/content/references.ts
src/content/site.ts
src/content/skills.ts
src/content/studio.ts
src/lib/articles.ts
src/lib/documents.ts
src/lib/publication-date.ts
src/lib/site-url.ts
src/lib/theme.ts
src/styles/advanced.module.css
src/styles/editorial.module.css
src/styles/globals.css
tsconfig.json
```

Before staging, compare `git ls-files --cached --others --exclude-standard` against the allowlist above and run `npm run check:release-files`. Review all candidate paths, then inspect the staged names, diff, and whitespace checks. A proposed initial commit message is:

```text
feat: add ASEBE editorial portfolio
```

## Files that must remain excluded

Keep all of the following out of Git and Vercel build uploads:

- `MASTER_PROMPT.md`, `MASTER_PROMPT.mdx`, and editor backup copies.
- `.env.local`, every other environment file except `.env.example`, and all credentials.
- The entire `private-documents/` directory, including active PDFs and `previous-approved/` copies. PDFs are ignored globally by `*.pdf`.
- `node_modules/`, `.next/`, `out/`, coverage output, generated TypeScript build files, and `.vercel/` state.
- Logs, temporary files, editor backups, private repositories, and confidential documents.

`.gitignore`, `.vercelignore`, and `scripts/check-release-files.mjs` all enforce overlapping exclusions. Recheck `git check-ignore -v` for the master prompt, private PDFs, `.env.local`, `node_modules`, `.next`, and `.vercel` before release. No documents should be uploaded until Phase 5B is approved.

## Connect GitHub to Vercel

1. The owner selected Vercel Hobby for a personal, non-commercial professional portfolio. Keep the site focused on professional identity, employment opportunities, networking, and collaboration. Do not add service advertisements, paid freelance offers, or client solicitation. Confirm current Hobby terms and quotas in the account before setup. Do not start a paid plan, purchase add-ons, or buy a custom domain.
2. After Phase 5B authorization, create or sign into a Vercel personal account using GitHub, then choose **Add New → Project**. Import `Emmanuel-Asebe-Favour/asebe-portfolio` from GitHub. Grant the integration access only to this repository where possible.
3. Use `main` as the Production Branch, the Next.js framework preset, repository root `./`, and Node.js `26.x`. Keep the default Next build and output settings. Enable deployment protection for preview deployments.
4. Create and connect a **private** Vercel Blob store only after Phase 5B authorization. Hobby includes bounded Blob usage; confirm current quotas before creating the store. Use Vercel project-scoped OIDC rather than a static token where available.
5. Set server-only Production variables: `ASEBE_DOCUMENTS_PROVIDER=vercel-blob`, `ASEBE_CV_SHA256=39340198133e15f22834aeb23e96e67bc2aae1679c52bdb759920f9c9325b551`, and `ASEBE_RESUME_SHA256=0049b2cfd80aac2ff32a93c7f7cd3fa1b9ac38aaae95ba2d80d3d4458314187d`. Vercel supplies `BLOB_STORE_ID` and the runtime OIDC credential; use `BLOB_READ_WRITE_TOKEN` only as an optional server-only fallback. Do not configure `ASEBE_DOCUMENTS_DIR` in Vercel.
6. Upload only the exact owner-approved PDF bytes to `approved/v1/Emmanuel_Asebe_Favour_CV.pdf` and `approved/v1/Emmanuel_Asebe_Favour_Resume.pdf` in the private store. Verify the stored bytes match the hashes above. Never publish Blob URLs.
7. Do not set `ASEBE_SITE_URL` yet. `https://asebe-portfolio.vercel.app` is only the preferred proposed URL; its current response is `404 DEPLOYMENT_NOT_FOUND`, which does not establish availability or project assignment. Confirm the actual Production URL after Vercel assigns it, then obtain owner confirmation before configuring canonical metadata.
8. The reviewed initial commit is already published. Only after explicit deployment approval, configure and deploy, then verify the homepage, project/blog routes, canonical/OG metadata, robots, sitemap, security headers, and approved document responses. Verify preview and download bytes and headers, and test unknown IDs, missing hashes, altered content, and storage failures.

Required environment names and additional verification detail are in [Vercel deployment preparation](vercel-deployment.md). The current mobile Lighthouse TBT variability, pending manual screen-reader review, untagged PDFs, and inline-script/style CSP allowance remain documented limitations; do not claim full WCAG certification.
