interface SectionHeadingProps {
  id: string;
  label: string;
  heading: string;
  introduction?: string;
}

export function SectionHeading({ id, label, heading, introduction }: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <p className="section-label">{label}</p>
      <h2 id={id}>{heading}</h2>
      {introduction && <p className="section-intro">{introduction}</p>}
    </header>
  );
}
