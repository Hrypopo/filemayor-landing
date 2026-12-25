import Link from 'next/link';
import { PausedNotice } from './PausedNotice';
import { Nav } from './Nav';
import { Footer } from './Footer';

type Topic = [heading: string, text: string, example?: string];

export function Guide({ label, title, intro, topics }: {
  label: string; title: string; intro: string; topics: Topic[];
}) {
  return (
    <>
      <Nav />
      <PausedNotice />
      <main id="main" className="container-prose py-24 md:py-32">
        <div className="section-label">{label}</div>
        <h1 className="h-display max-w-4xl text-[clamp(40px,6vw,76px)]">{title}</h1>
        <p className="mb-14 mt-6 max-w-3xl text-xl leading-relaxed text-text-2">{intro}</p>
        {topics.map(([heading, text, example]) => (
          <section key={heading} className="grid gap-5 border-t border-border py-9 md:grid-cols-[1fr_2fr]">
            <h2 className="font-display text-2xl tracking-tight">{heading}</h2>
            <div className="min-w-0">
              <p className="max-w-prose leading-relaxed text-text-2">{text}</p>
              {example && <pre className="mt-5 overflow-x-auto rounded-xl border border-border bg-surface p-5 text-sm leading-loose text-accent"><code>{example}</code></pre>}
            </div>
          </section>
        ))}
        <nav aria-label="Related guides" className="mt-9 flex flex-wrap gap-6 text-accent">
          <Link href="/docs/cli">CLI reference</Link>
          <Link href="/docs/sop">SOP filing</Link>
          <Link href="/docs/security">Safety and recovery</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/download">Join the beta →</Link>
        </nav>
      </main>
      <Footer />
    </>
  );
}
