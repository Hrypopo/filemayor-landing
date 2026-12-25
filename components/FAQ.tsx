import { Reveal } from './Reveal';

export const faqItems = [
  { q: 'What can I use without an AI account?', a: 'Scan, analyze, check duplicates or generate a PARA plan locally. The free tier includes watch mode, SOP filing and bulk organization. Hosted AI has usage limits. Your own provider may charge for requests.' },
  { q: 'What leaves my computer?', a: 'Optional cloud planning sends your prompt and sampled folder metadata. SOP filing sends the instructions and file metadata, plus excerpts if enabled. A connected AI client can receive tool results. The CLI also sends a usage ping unless disabled with FILEMAYOR_NO_TELEMETRY=1.' },
  { q: 'How do I undo one session?', a: 'The 4.3.3 candidate uses filemayor undo --list, then filemayor undo --session ID. Recovery in 4.3.2 can fail. The journal is under your home directory and can include other folders. Missing or changed files may prevent a full restore. Keep a separate backup.' },
  { q: 'Can I download FileMayor now?', a: 'Downloads are paused. Join the beta list for the reopening notice. If you already have 4.3.2, back up your files and avoid write commands, including dry runs. The published MCP server has a startup issue.' },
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
