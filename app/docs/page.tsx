import type { Metadata } from 'next';
import Link from 'next/link';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://filemayor.com' },
    { '@type': 'ListItem', position: 2, name: 'Docs', item: 'https://filemayor.com/docs' },
  ],
};

export const metadata: Metadata = {
  title: 'Documentation',
  description: 'FileMayor CLI reference, SOP format, security architecture.',
  alternates: { canonical: '/docs' },
};

const sections = [
  {
    href: '/docs/cli',
    label: 'CLI reference',
    desc: 'Commands, examples and exit codes.',
  },
  {
    href: '/docs/sop',
    label: 'SOP format',
    desc: 'Write filing rules in plain English. Review AI-assisted suggestions.',
  },
  {
    href: '/docs/security',
    label: 'Security architecture',
    desc: 'Preview scope, AI data flows and session recovery.',
  },
];

export default function DocsIndex() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Nav />
      <main id="main" className="container-prose py-24 md:py-32">
        <div className="section-label">Documentation</div>
        <h1 className="h-display text-[clamp(40px,6vw,72px)]">FileMayor guides.</h1>
        <p className="mt-6 max-w-prose text-lg leading-relaxed text-text-2">
          Check your version before following a guide. Start with a small test folder.
        </p>

        <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
          {sections.map((s) => (
            <li key={s.href} className="bg-surface p-7">
              <Link href={s.href} className="group block">
                <h2 className="font-display text-2xl text-text transition-colors group-hover:text-accent">
                  {s.label} <span aria-hidden>→</span>
                </h2>
                <p className="mt-3 text-[14px] leading-relaxed text-text-2">{s.desc}</p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
