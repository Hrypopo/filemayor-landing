import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Known issues',
  description: 'Known bugs in the FileMayor public beta, and what to do until they are fixed.',
  alternates: { canonical: '/known-issues' },
};

const ISSUES: { sev: 'Critical' | 'High'; title: string; body: string }[] = [
  { sev: 'Critical', title: '“Dry run” can move files', body: 'dedupe --dry-run moved duplicates to the trash, and apply --dry-run could execute a previously saved plan. Treat every command as real until this is fixed.' },
  { sev: 'Critical', title: 'Undo is not guaranteed', body: 'If the undo journal cannot be written, moves can continue without a record, so undo may not be able to restore them. Back up before organizing.' },
  { sev: 'Critical', title: 'A planned move can leave the chosen folder', body: 'In testing, an AI-generated relative path targeted a file outside the selected folder.' },
  { sev: 'Critical', title: 'Desktop: “Skip this move” is ignored', body: 'Moves you untick in the desktop approval screen can still be carried out.' },
  { sev: 'Critical', title: 'FILEMAYOR_AI=off does not fully disable AI', body: 'Cloud AI requests can still be attempted with AI turned off.' },
  { sev: 'High', title: 'The MCP server does not start', body: 'The published filemayor-mcp package fails at startup with a missing module. Don’t install it for now.' },
  { sev: 'High', title: 'Failures can report success', body: 'Some failed runs exit with code 0 and a success message. Check the folder yourself afterwards.' },
  { sev: 'High', title: 'Large AI planning requests fail', body: 'Planning around 20 or more files can exceed the AI service’s input limit.' },
  { sev: 'High', title: 'Browser version can report moves it didn’t make', body: 'The web (PWA) version is not equivalent to the desktop app and can show moves as done when nothing moved.' },
];

export default function KnownIssuesPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="border-b border-border py-24 md:py-32">
          <div className="container-prose">
            <div className="section-label">Public beta</div>
            <h1 className="h-display text-[clamp(36px,5vw,64px)]">Known issues</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-2">
              These came from an independent review. Downloads stay paused until the critical ones are
              fixed and each fix has a test that proves it. Until then, back up any folder before you
              let FileMayor touch it.
            </p>
            <ul className="mt-12 space-y-6">
              {ISSUES.map((i) => (
                <li key={i.title} className="rounded-lg border border-border p-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className={`rounded-sm px-1.5 py-px font-mono text-[10px] uppercase tracking-[0.14em] ${i.sev === 'Critical' ? 'bg-red-500/15 text-red-400' : 'bg-accent/15 text-accent'}`}>
                      {i.sev}
                    </span>
                    <h2 className="text-lg font-medium text-text">{i.title}</h2>
                  </div>
                  <p className="mt-2 leading-relaxed text-text-2">{i.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
