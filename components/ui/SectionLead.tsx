interface SectionLeadProps {
  id: string;
  title: string;
  subtitle: string;
}

export function SectionLead({ id, title, subtitle }: SectionLeadProps) {
  return (
    <header className="section-lead">
      <div className="section-lead__route" aria-hidden="true">
        <i />
        <span />
      </div>
      <h2 id={id}>{title}</h2>
      <p>{subtitle}</p>
    </header>
  );
}