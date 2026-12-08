interface AcademicEntry {
  readonly institution: string;
  readonly programme: string;
  readonly status?: string;
  readonly highlights?: readonly string[];
}

export const education: readonly AcademicEntry[] = [
  {
    institution: "University of the People",
    programme: "Bachelor of Science in Computer Science",
    status: "In progress",
    highlights: [
      "Develop a strong academic foundation in computer science, programming, computational thinking, and problem-solving.",
      "Combine theoretical knowledge with practical software engineering projects and independent research.",
      "Continuously strengthen my technical and analytical skills.",
    ],
  },
  {
    institution: "BYU-Pathway Worldwide",
    programme: "PathwayConnect",
    status: "In progress",
  },
  {
    institution: "Learn2Earn / Talent Nation",
    programme: "Software & AI Engineering Fellowship",
    status: "February 2026 – February 2027 (expected)",
  },
  {
    institution: "Mastercard Foundation × CcHUB",
    programme: "GATEWAY Programme — Video Production & Editing",
  },
];
