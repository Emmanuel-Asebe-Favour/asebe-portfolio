import type { Metadata } from "next";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { CreativeStudio } from "@/components/sections/creative-studio";
import { Credentials } from "@/components/sections/credentials";
import { DocumentDownloads } from "@/components/sections/document-downloads";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { ProfessionalReferences } from "@/components/sections/professional-references";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { getApprovedDocumentLinks } from "@/lib/documents";
import { professionalPortrait } from "@/content/media";
import { site } from "@/content/site";
import { publicUrl } from "@/lib/site-url";

const canonical = publicUrl("/");

export const metadata: Metadata = canonical ? {
  alternates: { canonical },
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: "ASEBE",
    type: "website",
    url: canonical,
    images: professionalPortrait ? [professionalPortrait.src] : undefined,
  },
} : {};

export default async function Home() {
  const documents = await getApprovedDocumentLinks();
  const cv = documents.find(({ id }) => id === "cv");
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: canonical,
    mainEntity: {
      "@type": "Person",
      name: site.fullName,
      jobTitle: site.professionalTitle,
      url: canonical,
      image: professionalPortrait ? publicUrl(professionalPortrait.src) : undefined,
      sameAs: [site.githubUrl, site.linkedinUrl].filter((url): url is NonNullable<typeof url> => Boolean(url)),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema).replace(/</g, "\\u003c") }} />
      <Hero cvHref={cv?.href} />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Credentials />
      <CreativeStudio />
      <DocumentDownloads links={documents} />
      <ProfessionalReferences />
      <Contact />
    </>
  );
}
