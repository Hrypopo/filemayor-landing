const examples = [
  ['01', 'Inventory', 'scan ./Inbox --json', 'List the files in a test folder. JSON output makes the inventory easy to filter or save.'],
  ['02', 'Diagnosis', 'explain ./Inbox', 'See where large files or clutter are concentrated before choosing what to change.'],
  ['03', 'Local preview', 'para ./Inbox', 'Review proposed destinations in Projects, Areas, Resources and Archives. This saves a plan locally and leaves the files in place.'],
];

export function RealOutput() {
  return (
    <section id="cli" className="border-b border-border py-20">
      <div className="container-prose">
        <div className="section-label">CLI walkthrough</div>
        <h2 className="h-display text-[clamp(36px,5vw,56px)]">How local inspection works.</h2>
        <p className="mt-5 text-text-2">These examples describe the candidate build. Wait for downloads to reopen before trying them.</p>
        <ol className="my-9 divide-y divide-border">
          {examples.map(([number, title, cmd, description]) => (
            <li key={number} className="grid gap-5 py-7 md:grid-cols-[1fr_2fr]">
              <h3 className="text-xl"><span className="mr-3 font-mono text-sm text-accent">{number}</span>{title}</h3>
              <div>
                <code className="break-words text-accent">filemayor {cmd}</code>
                <p className="mt-3 max-w-prose leading-relaxed text-text-2">{description}</p>
              </div>
            </li>
          ))}
        </ol>
        <a className="btn btn-mono" href="/docs/cli">Read the CLI guide →</a>
      </div>
    </section>
  );
}
