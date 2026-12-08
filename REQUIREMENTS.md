# Portfolio requirements

These requirements summarize the 26-section private master development prompt. See [ROADMAP.md](ROADMAP.md) for phase assignments and [content inventory](docs/requirements.md) for the current portfolio.

## Identity and audience

Build a formal professional portfolio for **Emmanuel Asebe Favour**, branded **ASEBE**. Present the title **Backend Developer & AI-Native Engineer**, location **Nigeria**, the supplied email address, confirmed GitHub profile, and confirmed LinkedIn profile at `https://www.linkedin.com/in/emmanuel-asebe-favour-432b12454`. Keep profile URLs centralized and use the approved LinkedIn URL in hero, contact, footer, and Person structured data. Serve recruiters, employers, founders, clients, collaborators, and open-source communities. Describe expertise and current learning accurately.

## Public experience

| Area | Requirements |
| --- | --- |
| Navigation | Home, About, Experience, Projects, Skills, Education, Professional References, Contact, Certifications, Creative Studio, Blog, and Download CV. Provide responsive navigation and a keyboard-operable theme switcher. |
| Hero | Use “Building software to solve real problems.” with the supplied introduction, professional name and title, and actual photograph when provided. Offer work, CV, contact, GitHub, and confirmed LinkedIn links. |
| About | Use the supplied introduction and philosophy. Cover the SaiKet internship selection, engineering fellowship, computer science studies, current technical learning, and creative interests. |
| Experience | Use a timeline. Show SaiKet Systems as a full-stack internship offer received in December 2026 and describe responsibilities prospectively. Show the Learn2Earn / Talent Nation fellowship at Otukpo Campus from February 2026 to expected February 2027. Include the Mastercard Foundation × CcHUB GATEWAY training. Use verified dates and achievements. |
| Featured projects | Feature Asebe AI Agent as the flagship in development, MJ Cake N Mores, CampusFlow Next, and ASCII Art. Use the supplied technologies and engineering details, distinguish CampusFlow contributions from team work, and keep ASCII Art source private. |
| Additional projects | Include Go Reloaded, DSA Challenge, Prompt Patterns, Debug Control, Role Prompts, and Prompt Basics. Verify remaining details and links. Distinguish personal, team, forked, and learning work. Filter by categories and technologies. |
| Case studies | Reuse a detail template for overview, problem, solution, stack, architecture, decisions, challenges, contributions, lessons, status, and actual screenshots. Link to verified repositories and demos when available. |
| Skills | Group languages, backend, frontend, databases, AI and data foundations, tools, and topics currently being learned. Avoid arbitrary proficiency ratings. |
| Education | Use **Academic background.** with vertically stacked cards. Present University of the People BSc Computer Science and BYU-Pathway PathwayConnect as in progress. Include the engineering fellowship and GATEWAY video production and editing training using supplied status and dates. |
| Certifications | Prepare a reusable component accepting title, issuer, issue date, credential ID, verification URL, and image. Publish supplied and verified credentials. |
| Creative Studio | Prepare a reusable gallery for supplied images, videos, descriptions, and links covering production, editing, storytelling, content creation, and AI-assisted creative workflows. |
| Blog | Use local Markdown or MDX. Support article pages, metadata, categories, and reading time. Publish owner-supplied articles. |
| Professional References | Place immediately before Contact. Use **REFERENCES**, **People who know my work.**, and “Professional references are available upon request.” Do not display individual names or positions. Use a typed, reusable editorial notice with a thin border and generous whitespace. Link **Get in touch →** to Contact. |
| Contact | Show the confirmed email, GitHub, and LinkedIn links. Communicate interest in engineering, internships, collaborations, freelance work, and creative technology. Email is suitable initially. Any delivery feedback requires a real delivery mechanism. |
| Footer | Present the ASEBE brand and professional identity with shortcuts to Projects, Contact, and the top of the page. |
| Documents and photograph | Place the supplied portrait to the right of the desktop hero headline and stack it on mobile. Preserve its proportions and optimize delivery. Review the private CV and résumé for accuracy and privacy, then enable preview and download only after the owner approves the exact bytes. Serve PDFs from fixed endpoints with a matching approval hash. See [publishing.md](docs/publishing.md). |

## Content details for the core and extended phases

- The hero introduces backend engineering, artificial intelligence, and automation. The About section uses “Learning, building and exploring.” and the owner's curiosity, consistency, and purpose statement.
- Describe the fellowship's Go and Python engineering, Git and GitHub workflows, peer review and code defences, backend validation, persistence, testing, algorithms, AI foundations, and architecture. Describe the GATEWAY training in production, editing, storytelling, media, and technology-assisted workflows. Keep the existing Computer Science Student data available for the education timeline.
- For Asebe AI Agent, list Python, FastAPI, Next.js, TypeScript, PostgreSQL, Supabase, and Alembic. Highlight orchestration, migrations, repository architecture, publishing verification and recovery, append-only audit logs, and tests. Describe AI-powered capabilities as under development.
- For MJ Cake N Mores, cover the React, TypeScript, and Vite interface, Go backend, SQLite database, administration, and product management. For CampusFlow Next, cover the Python CLI, JSON persistence, ticket lifecycle, IDs, notes, validation, workflow protection, and automated tests. For ASCII Art, use a provisional description of Go text transformation and command-line character representation until its implementation can be checked.
- Skills include Python, Go, JavaScript, TypeScript, HTML, CSS, Bash, and SQL. Group FastAPI, REST, validation, persistence, and testing under backend. Group React, Next.js, Vite, and responsive development under frontend. Include PostgreSQL, Supabase, SQLite, and JSON storage, plus NumPy, Matplotlib, Jupyter, prompt engineering, optimization, and machine learning foundations. Include Git, GitHub, Linux, VS Code, Codex CLI, and Python virtual environments. Identify agent development, system design, algorithms, machine learning theory, CI/CD, and advanced backend architecture as current learning.

## Engineering and release

- The editorial design direction uses near-black and warm ivory, Bodoni Moda and Inter, a subtle grid, generous whitespace, and asymmetric composition where useful. Apply it consistently across the core portfolio.

- Use Next.js App Router, strict TypeScript, React, Tailwind CSS, Lucide React, ESLint, Git, and GitHub. Use Framer Motion where it serves a later interaction. Target Vercel during the approved deployment phase.
- Preserve centralized typed content, reusable components, semantic HTML, appropriate error handling, and server rendering by default. Initial development requires no database, paid APIs, or tracking.
- Use mobile-first layouts, neutral palettes, restrained accents, professional typography, balanced spacing, and light and dark themes. Support keyboard navigation, visible focus, accessible contrast, and reduced motion.
- Optimize supplied images and defer offscreen media where appropriate. Limit client JavaScript. Provide meaningful titles and descriptions, Open Graph metadata, robots configuration, sitemap, and appropriate structured data before release. Local previews stay noindex until a confirmed HTTPS origin is configured.
- Approved CV and résumé access is bound to exact SHA-256 values and fixed server-side document IDs. Keep the PDFs outside `public/`; use private object storage and the same server-side approval check for hosted release.
- Document storage supports the local Git-ignored filesystem for development and a private Vercel Blob store for production. Production reads use fixed versioned pathnames, project-scoped Vercel OIDC (or a server-only `BLOB_READ_WRITE_TOKEN` fallback), an 8 MiB bound, PDF signature validation, and per-request SHA-256 verification. Never return private Blob URLs or credentials to the browser.
- Production SEO origin is configurable with `ASEBE_SITE_URL`; keep it unset until the actual public HTTPS deployment URL is confirmed by the owner. An unset or invalid value keeps pages noindex and the sitemap empty.
- Protect credentials, private repositories, private contact information, and sensitive documents. Validate user input where applicable and review dependency advisories. Preserve original documents and publish public versions only after approval. Keep the internship offer letter private.
- Verify public claims, dates, repository URLs, screenshots, demos, certifications, and creative assets before publishing. Use supplied evidence for credentials and achievements.
- Test mobile, tablet, and desktop. Repeat mobile Lighthouse runs when simulated throttling is variable; use Chrome traces, long-task/bootup audits, JavaScript and client-component analysis to investigate elevated TBT. Retain an optimization only when measured results and user behavior justify its trade-offs. Run automated and manual checks appropriate to the feature. Review accessibility, security, performance, SEO, and links before release.
- Keep project documentation current. Obtain approval before each new major phase, any push, deployment, or external resource creation.
