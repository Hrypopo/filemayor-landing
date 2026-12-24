const pillars = [
  {
    h: 'Local-first.',
    p: 'Files stay on your machine. AI planning sends file names and paths, not contents (unless you opt in). The CLI sends an anonymous version ping you can disable.',
  },
  {
    h: 'Supply-chain conscious.',
    p: 'A small set of runtime dependencies. No bloated node_modules in your trust boundary.',
  },
  {
    h: 'Rollback safety.',
    p: 'Moves are journaled so a session can usually be undone with one command. Undo is not yet guaranteed in the beta.',
  },
  {
    h: 'Extensible SOPs.',
    p: 'Write your filing rules in plain English. The SOP parser turns them into deterministic system actions.',
  },
];

export function WhyFileMayor() {
  return (
    <section
      id="why"
      className="border-t border-border py-24 md:py-32"
      aria-labelledby="why-heading"
    >
      <div className="container-prose">
        <div className="section-label">Why FileMayor</div>
        <h2 id="why-heading" className="h-display text-[clamp(36px,5vw,56px)]">
          The middle ground between your file browser and rm.
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
          {pillars.map((p) => (
            <div key={p.h} className="bg-surface p-8">
              <h3 className="font-display text-[26px] font-normal leading-tight tracking-tight text-accent">
                {p.h}
              </h3>
              <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-text-2">{p.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
