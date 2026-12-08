export interface ExperienceEntry {
  readonly id: string;
  readonly role: string;
  readonly organization: string;
  readonly period?: string;
  readonly website?: `https://${string}`;
  readonly highlights: readonly string[];
}

export const experience = {
  label: "Experience",
  heading: "Learning through building.",
  entries: [
    {
      id: "saiket-systems",
      role: "Full Stack Development Intern",
      organization: "SaiKet Systems",
      period: "December 2026 · Internship offer received",
      website: "https://saiketsystems.in/",
      highlights: [
        "Selected for a full-stack development internship.",
        "The internship offers an opportunity to work with modern web technologies, develop user-friendly interfaces, and gain professional software engineering experience.",
      ],
    },
    {
      id: "engineering-fellowship",
      role: "Software & AI Engineering Fellow",
      organization: "Learn2Earn / Talent Nation AI Engineering Fellowship · Otukpo Campus",
      period: "February 2026 – February 2027 (expected)",
      highlights: [
        "Develop practical software solutions using Python, Go, Git, and modern software engineering practices.",
        "Collaborate on team-based projects such as CampusFlow Next, implementing workflow validation, data persistence, automated testing, and reliable backend functionality.",
        "Apply professional development workflows using GitHub Issues, feature branches, pull requests, code reviews, and structured data contracts.",
        "Participate in peer reviews and technical code defences.",
        "Study the mathematical foundations of artificial intelligence and machine learning, including linear algebra, probability, statistics, optimization, and information theory.",
        "Develop expertise in AI agents, backend architecture, data structures, algorithms, and full-stack development.",
        "Build independent software projects that address real-world challenges through intelligent automation.",
      ],
    },
    {
      id: "video-production",
      role: "Video Production & Editing Trainee",
      organization: "Mastercard Foundation × CcHUB GATEWAY Programme",
      highlights: [
        "Develop practical skills in video production, professional editing, visual storytelling, and digital content creation.",
        "Explore the intersection of artificial intelligence, technology, and creative media.",
      ],
    },
  ] satisfies readonly ExperienceEntry[],
};
