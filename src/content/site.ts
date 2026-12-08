interface SiteContent {
  readonly title: string;
  readonly description: string;
  readonly brand: string;
  readonly fullName: string;
  readonly location: string;
  readonly professionalTitle: string;
  readonly headline: readonly [string, string];
  readonly introduction: string;
  readonly email: string;
  readonly githubUrl?: `https://github.com/${string}`;
  readonly linkedinUrl?: `https://www.linkedin.com/in/${string}`;
}

export const site: SiteContent = {
  title: "Emmanuel Asebe Favour | ASEBE",
  brand: "ASEBE.",
  fullName: "Emmanuel Asebe Favour",
  location: "Nigeria",
  professionalTitle: "Backend Developer & AI-Native Engineer",
  headline: ["Building software", "to solve real problems."],
  introduction: "I'm Emmanuel Asebe Favour, a purpose-driven software developer building intelligent, reliable, and scalable digital solutions at the intersection of backend engineering, artificial intelligence, and automation.",
  email: "favourasebeemmanuel@gmail.com",
  description: "Experience and selected projects in software engineering, artificial intelligence, and automation.",
  githubUrl: "https://github.com/Emmanuel-Asebe-Favour",
  linkedinUrl: "https://www.linkedin.com/in/emmanuel-asebe-favour-432b12454",
};
