# Architecture

The root Next.js layout shares the masthead, skip link, main landmark, and footer across the static home page, four project case studies, and the blog. Typed modules in `src/content/` own copy, metadata, navigation items, case-study evidence, and approved content.

| Path | Responsibility |
| --- | --- |
| `src/app/` | Shared layout, project and blog routes, per-page metadata, and the server-only document endpoint |
| `src/components/layout/` | Masthead, mobile disclosure, and footer |
| `src/components/sections/` | Core portfolio sections and shared section wrapper |
| `src/components/projects/` | Reusable project cards and combined technology and category filters |
| `src/components/blog/` | Shared category, publication date, and reading-time display |
| `src/components/ui/` | Interactive UI primitives |
| `src/content/` | Typed portfolio copy and site metadata |
| `src/lib/` | Theme initialization, Markdown loading, publication dates, and PDF approval and delivery |
| `src/styles/` | CSS tokens, Tailwind integration, and existing layout rules |
| `public/` | Public assets approved for website delivery |
| `docs/` | Design references and preview content inventory |

Add layout and project components, blog content, and reusable tests alongside the features that use them. Keeping interfaces with their content modules avoids a separate type layer for small, related models.

## Styling and theme

Tailwind 4 compiles through PostCSS. Global CSS custom properties define the editorial palette and typography. The default follows the OS color scheme, and a saved choice is applied before paint. The Lucide theme toggle exposes its pressed state. The mobile menu uses native disclosure semantics and closes on selection or Escape. Featured project cards are rendered by Server Components and passed to a small Client Component that handles filtering. Detail pages use Next.js links, shared navigation, and a short entry transition that respects reduced motion.

## Publication and document boundaries

The blog statically generates only slugs in its typed publication index. The server loads approved local Markdown and uses React Markdown for rendering with raw HTML disabled. Featured case studies are statically generated from the project catalogue. The approved asset registries are empty until verified material is supplied.

Downloads use a dynamic Node.js route because it checks the configured PDF and approval hash at request time. Local development reads from the private filesystem directory. Production uses `@vercel/blob` private `get()` with Vercel project-scoped OIDC (or an optional server-only `BLOB_READ_WRITE_TOKEN` fallback), cache bypass, and fixed pathnames; no request value can choose a storage key. Both providers cap reads at 8 MiB, verify the PDF signature, and compare SHA-256 on every response. The route never returns a Blob URL. The static homepage checks local files before showing local links; for Blob mode it only checks the connected store ID or static token and approved digest configuration, leaving object existence and exact bytes to the request-time endpoint. See [publishing.md](docs/publishing.md) and [Vercel deployment](docs/vercel-deployment.md).

## Asset locations

| Asset | Path |
| --- | --- |
| Approved photo | `public/images/profile.webp` |
| Approved CV | `ASEBE_DOCUMENTS_DIR/Emmanuel_Asebe_Favour_CV.pdf` |
| Approved résumé | `ASEBE_DOCUMENTS_DIR/Emmanuel_Asebe_Favour_Resume.pdf` |
| Project imagery | `public/projects/` |
| Certificate imagery | `public/certificates/` |
| Creative media and captions | `public/studio/` |

Files under `public/` are served directly. Keep original sensitive documents and the internship offer letter outside it.

## Build configuration

Strict TypeScript checks run independently and during production builds. Next.js 16.5.1 uses the TypeScript compiler API in this checkout because its default CLI integration failed to parse the compiler's configuration output on the verified environment. Recheck this workaround when upgrading Next.js.

The site reads an optional, validated HTTPS `ASEBE_SITE_URL` at build time. Local previews omit canonical URLs, emit `noindex`, disallow crawling, and produce an empty sitemap. A configured public build emits canonical and Open Graph URLs, permits crawling, and lists only the home, blog, published articles, and four public case studies. No production domain is configured until the owner confirms it. The masthead keeps its disclosure menu available below 84rem so large text reflows without horizontal clipping.

The confirmed LinkedIn profile URL is centralized with the other identity fields in `src/content/site.ts`. The hero, contact section, footer, and Person `sameAs` data render that single value. The owner-proposed Vercel URL is not configured until Vercel assigns it and the owner confirms the actual Production origin.

Interactive client boundaries are limited to the theme toggle, native-disclosure mobile navigation, and project filters; content sections and case-study copy remain server-rendered. A trace-backed trial of `content-visibility:auto` for offscreen sections reduced layout work in one trace but did not improve repeated Lighthouse scores and regressed the single desktop comparison, so it is not part of the final architecture. See the before/after runs and main-thread trace analysis in [DEVELOPMENT.md](DEVELOPMENT.md).

The release-file guard runs before production builds. In a valid Git checkout it inspects tracked and non-ignored untracked paths, staged text, public assets, and common accidental secret patterns. When Git metadata is absent or unusable, it walks the complete deployment source tree instead, rejecting private documents, prompts, environment files, credentials, symlinks, and confidential paths while checking text files for secret patterns. It also scans every file under `.vercel`: generated `project.json` and Build Output API metadata such as `output/config.json` are ordinary non-secret files, not an exempt directory. Nested secrets, private files, and unsafe symlinks still fail. `.gitignore` and `.vercelignore` keep local Vercel state out of source control and uploads. The guard fails closed if an available Git index or staged diff cannot be inspected. Private documents remain server-only and the private Vercel Blob adapter is implemented, but the store, token, and hosted objects have not been configured. The local PDFs remain outside Git and must match their exact owner-approved hashes before any upload.
