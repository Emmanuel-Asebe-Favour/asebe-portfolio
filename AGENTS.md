# ASEBE portfolio development instructions

- Work in the existing repository root. Read REQUIREMENTS.md, ARCHITECTURE.md, ROADMAP.md, and DEVELOPMENT.md before advancing the project.
- Use the private MASTER_PROMPT.md as the authoritative specification when available. Keep it and editor artifacts out of Git.
- Complete only the approved phase. Obtain the owner's approval before starting a new major phase, pushing, deploying, or creating external resources.
- Preserve approved copy and working behavior. Keep portfolio data typed and centralized, and distinguish plans, learning exercises, team contributions, and completed work.
- Use strict TypeScript, semantic HTML, mobile-first styling, and Server Components by default. Limit Client Components to interactive behavior. Reuse CSS tokens and UI components.
- Use verified links, supplied photographs and creative assets, and approved public documents. Keep credentials, private repositories, personal phone numbers, and the internship offer letter private.
- Serve CV and résumé through the fixed `/documents/cv` and `/documents/resume` routes. Keep development PDFs in the private filesystem directory; production uses Vercel Blob private `get()` only, project-scoped OIDC (or a server-only static token fallback), fixed versioned keys, and a SHA-256 check on every response. Never return Blob URLs or storage credentials to the browser.
- Keep `ASEBE_SITE_URL` unset until the owner confirms the actual production origin. Leave previews non-indexable and protected.
- Run lint, type checking, the production build, and relevant local checks. Record only results you observed. Update DEVELOPMENT.md and applicable documentation before handing off for review.
