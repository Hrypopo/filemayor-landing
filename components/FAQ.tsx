import Link from 'next/link';

export const faqItems = [
  {
    q: 'Can I use the version I already have?',
    a: 'Keep version 4.3.2 away from important folders. A preview can move files, undo can fail and the MCP server may fail to start. Keep separate backups and wait for the next tested release.',
  },
  {
    q: 'Do I need an AI account?',
    a: 'No. FileMayor can scan a folder, look for duplicates and suggest folders by file type locally. AI planning is optional. A provider may charge for it.',
  },
  {
    q: 'What information leaves my computer?',
    a: 'Cloud planning sends your request and a sample of folder metadata. Filing by a written procedure also sends your instructions and can include file excerpts if enabled. Connected assistants can receive tool results. The command line sends a usage ping by default.',
  },
  {
    q: 'Can I undo a move?',
    a: 'FileMayor keeps a local history of moves. Undo can fail if a file changes, a destination is occupied or the history is missing. Always keep a separate backup.',
  },
];

export function FAQ() {
  return (
    <section id="answers" className="section-divider" aria-labelledby="answers-heading">
      <div className="container-prose grid gap-8 py-14 md:grid-cols-[2fr_3fr] md:gap-14 md:py-20">
        <div>
          <h2 id="answers-heading" className="h-display text-[clamp(32px,3.6vw,48px)]">
            Common questions
          </h2>
          <Link
            href="/docs"
            className="mt-5 inline-block text-sm font-medium text-accent underline underline-offset-4"
          >
            Browse the guides
          </Link>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {faqItems.map(({ q, a }) => (
            <details key={q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium text-text">
                {q}
                <svg
                  aria-hidden
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  className="shrink-0 text-accent"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M2 9h14" />
                  <path d="M9 2v14" className="group-open:hidden" />
                </svg>
              </summary>
              <p className="max-w-prose pb-6 leading-relaxed text-text-2">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
