export interface ProfessionalReferencesContent {
  readonly label: string;
  readonly heading: string;
  readonly statement: string;
  readonly contactHref: `#${string}`;
  readonly contactLabel: string;
}

export const references = {
  label: "REFERENCES",
  heading: "People who know my work.",
  statement: "Professional references are available upon request.",
  contactHref: "#contact",
  contactLabel: "Get in touch",
} satisfies ProfessionalReferencesContent;
