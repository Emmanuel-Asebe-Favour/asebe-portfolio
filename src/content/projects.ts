type GitHubUrl = `https://github.com/${string}`;

export type FeaturedProjectId = "asebe-ai-agent" | "mj-cake-n-mores" | "campusflow-next" | "ascii-art";

interface ProjectLink {
  readonly name: string;
  readonly repository?: GitHubUrl;
}

export interface FeaturedProject extends ProjectLink {
  readonly id: FeaturedProjectId;
  readonly categories: readonly string[];
  readonly description: string;
  readonly technologies: readonly string[];
  readonly status?: string;
  readonly collaboration?: string;
  readonly note?: string;
  readonly highlights?: readonly string[];
  readonly highlightsLabel?: string;
}

export const flagshipProject: FeaturedProject = {
  id: "asebe-ai-agent",
  name: "Asebe AI Agent",
  categories: ["AI Engineering", "Backend Engineering", "Automation"],
  status: "In development",
  description: "A creator-focused publishing and automation platform designed to help content creators prepare, schedule, and publish content across multiple platforms through a unified workflow.",
  technologies: ["Python", "FastAPI", "Next.js", "TypeScript", "PostgreSQL", "Supabase", "Alembic"],
  highlightsLabel: "Engineering highlights",
  highlights: [
    "Publishing orchestration and verification",
    "Recovery after interrupted publishing",
    "Database migrations and repository architecture",
    "Append-only audit logging",
    "Automated testing",
  ],
  note: "AI-powered capabilities are under development.",
  repository: "https://github.com/Emmanuel-Asebe-Favour/Asebe_AI_Agent",
};

export const featuredProjects: readonly FeaturedProject[] = [
  {
    id: "mj-cake-n-mores",
    name: "MJ Cake N Mores",
    categories: ["Full-Stack Development", "E-commerce"],
    description: "A bakery e-commerce and management application designed to support product management, customer-facing interfaces, and administrative workflows.",
    technologies: ["React", "TypeScript", "Vite", "Go", "SQLite"],
    highlights: ["Administrative dashboard and product management", "Responsive interfaces", "Backend and database integration"],
    repository: "https://github.com/Emmanuel-Asebe-Favour/mjcakeNmores",
  },
  {
    id: "campusflow-next",
    name: "CampusFlow Next",
    categories: ["Backend Engineering", "CLI Applications"],
    collaboration: "Collaborative project · Public fork",
    description: "A collaborative command-line campus helpdesk for support tickets, priorities, assignments, workflow statuses, and persistent records.",
    technologies: ["Python", "JSON", "Git", "GitHub", "Unit testing"],
    highlightsLabel: "My contributions",
    highlights: ["Input validation and workflow protections", "JSON persistence, ticket ID continuity, and ticket notes", "Automated testing and data integrity"],
    repository: "https://github.com/Emmanuel-Asebe-Favour/CampusFlowNext",
  },
  {
    id: "ascii-art",
    name: "ASCII Art",
    categories: ["Go Programming", "CLI Applications"],
    description: "A Go command-line project exploring how text can be transformed into visual representations using ASCII characters.",
    technologies: ["Go", "String processing", "Command-line interfaces"],
  },
];

export const projectCatalog = [flagshipProject, ...featuredProjects];

export function findProject(slug: string) {
  return projectCatalog.find(({ id }) => id === slug);
}

export const additionalProjects = [
  { name: "Go Reloaded", repository: "https://github.com/Emmanuel-Asebe-Favour/go-reloaded" },
  { name: "DSA Challenge", repository: "https://github.com/Emmanuel-Asebe-Favour/dsa_challenge" },
  { name: "Prompt Patterns", repository: "https://github.com/Emmanuel-Asebe-Favour/prompt-patterns-" },
  { name: "Debug Control", repository: "https://github.com/Emmanuel-Asebe-Favour/debug-control" },
  { name: "Role Prompts", repository: "https://github.com/Emmanuel-Asebe-Favour/role-prompts" },
  { name: "Prompt Basics", repository: "https://github.com/Emmanuel-Asebe-Favour/prompt-basics" },
] satisfies readonly Required<ProjectLink>[];
