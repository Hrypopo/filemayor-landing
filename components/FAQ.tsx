import { Reveal } from './Reveal';

export const faqItems = [
  {
    q: 'Is it really free?',
    a: 'Yes — every feature, on every platform. Watch mode, the AI assistant, SOP automation, unlimited bulk organize, CSV export: all included, no trial, no account, no card. For unlimited AI planning you can plug in your own model key (Gemini, OpenAI, Claude, or local Ollama), but the built-in free tier works out of the box.',
  },
  {
    q: 'Does FileMayor send my files anywhere?',
    a: 'Your files stay on your machine. The optional AI features (the Curative Triad) send file metadata — names, sizes, paths, extensions — plus any SOP text you provide to an AI service. File contents are sent only if you turn on “Read inside documents”. The CLI also sends an anonymous version ping (disable with FILEMAYOR_NO_TELEMETRY=1).',
  },
  {
    q: 'How does Undo work?',
    a: 'Moves are recorded in a journal kept inside the workspace. `filemayor undo` reverses the most recent operation; `undo --all` is designed to reverse the entire session. In the current beta undo is not guaranteed — if a journal write fails, those moves may not be undoable — so keep backups of anything important.',
  },
  {
    q: 'Can I script it?',
    a: 'Yes. The CLI is the canonical surface. Many commands accept `--json`, so you can pipe to jq, integrate with shell scripts, or wire it into CI. The Desktop app is a visual layer over the same engine; the browser version is a limited preview and is not equivalent.',
  },
  {
    q: 'What if the AI proposes a bad plan?',
    a: 'The Curative Triad separates planning from execution by design. `cure` outputs a plan; nothing is touched until you run `apply`. The Guardrail layer additionally refuses destructive batches even when planned. And if a plan slips through that you regret, `undo --all` can usually roll it back.',
  },
];

export function FAQ() {
  return (
    <section
      id="answers"
      className="section-divider section-pad-sm"
      aria-labelledby="answers-heading"
    >
      <Reveal className="container-prose max-w-prose">
        <div className="section-label">Answers</div>
        <h2
          id="answers-heading"
          className="font-display text-[clamp(28px,3.5vw,40px)] font-normal leading-tight tracking-tight text-text"
        >
          Honest answers.
        </h2>

        <ul className="mt-10 divide-y divide-border border-y border-border">
          {faqItems.map((it) => (
            <li key={it.q}>
              <details className="group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6">
                  <h3 className="font-display text-[19px] font-normal leading-snug tracking-tight text-text">
                    {it.q}
                  </h3>
                  <span
                    aria-hidden
                    className="mt-2 inline-block size-2.5 shrink-0 rounded-full border border-border-strong transition-all group-open:border-accent group-open:bg-accent"
                  />
                </summary>
                <p className="-mt-2 max-w-prose pb-7 text-[15px] leading-relaxed text-text-2">
                  {it.a}
                </p>
              </details>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
