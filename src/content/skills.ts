interface SkillGroup {
  readonly name: string;
  readonly skills: readonly string[];
}

export const skillGroups = [
  { name: "Programming languages", skills: ["Python", "Go", "JavaScript", "TypeScript", "HTML", "CSS", "Bash", "SQL"] },
  { name: "Backend engineering", skills: ["FastAPI", "Go", "REST APIs", "Input validation", "Database integration", "Automated testing", "JSON persistence"] },
  { name: "Frontend development", skills: ["React", "Next.js", "Vite", "Responsive web development"] },
  { name: "Databases", skills: ["PostgreSQL", "Supabase", "SQLite", "JSON-based storage"] },
  { name: "AI and data engineering foundations", skills: ["NumPy", "Matplotlib", "Jupyter", "Prompt engineering", "Mathematical optimization", "Machine learning foundations"] },
  { name: "Development tools", skills: ["Git", "GitHub", "Linux", "VS Code", "Codex CLI", "Python virtual environments"] },
] satisfies readonly SkillGroup[];

export const currentLearning: SkillGroup = {
  name: "Currently learning",
  skills: ["AI agent development", "System design", "Data structures and algorithms", "Machine learning theory", "CI/CD", "Advanced backend architecture"],
};
