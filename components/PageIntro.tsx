interface PageIntroProps {
  kicker: string;
  title: string;
  lead: string;
  /** Surface classes; defaults to the corporate navy. */
  className?: string;
  children?: React.ReactNode;
}

/** Typographic page opening used instead of stock or staged imagery. */
export default function PageIntro({
  kicker,
  title,
  lead,
  className = "tone-ink on-dark",
  children,
}: PageIntroProps) {
  return (
    <section className={`page-intro ${className}`}>
      <div className="shell">
        <p className="kicker">{kicker}</p>
        <div className="page-intro__grid">
          <h1 className="h-page">{title}</h1>
          <p className="lead">{lead}</p>
        </div>
        {children}
      </div>
    </section>
  );
}
