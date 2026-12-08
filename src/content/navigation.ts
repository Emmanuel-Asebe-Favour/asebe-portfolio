interface NavigationLink {
  readonly label: string;
  readonly href: `/#${string}` | "/blog";
}

export const navigation = [
  { label: "Home", href: "/#top" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Education", href: "/#education" },
  { label: "Certifications", href: "/#certifications" },
  { label: "Studio", href: "/#studio" },
  { label: "Blog", href: "/blog" },
  { label: "References", href: "/#references" },
  { label: "Contact", href: "/#contact" },
] satisfies readonly NavigationLink[];
