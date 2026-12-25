const stats: [string, string][] = [
  ['Desktop', 'Mac, Windows, Linux'],
  ['CLI', 'scriptable inventory'],
  ['PARA', 'offline planning'],
  ['MCP', 'agent tools'],
];

export function HeroProof() {
  return (
    <section aria-label="Trust and compatibility" className="section-divider">
      <div className="container-prose flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-6">
        <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
          {stats.map(([value, label]) => (
            <div key={label} className="flex items-baseline gap-2">
              <span className="font-display text-[22px] tracking-tight text-text">{value}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-3">
                {label}
              </span>
            </div>
          ))}
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-3">
          Preview a folder before moving files.
        </p>
      </div>
    </section>
  );
}
