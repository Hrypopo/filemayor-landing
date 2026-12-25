import Link from 'next/link';
import { site } from '@/lib/site';
import { ThemeToggle } from './ThemeToggle';
import { Mark } from './Mark';

const links = [
  { href: '/why', label: 'Why' },
  { href: '/mcp', label: 'MCP' },
  { href: '/para', label: 'PARA' },
  { href: '/teams', label: 'Teams' },
  { href: '/docs', label: 'Docs' },
];

export function Nav() {
  return (
    <header
      className="sticky top-0 z-50 border-b border-border bg-bg/85 backdrop-blur-md backdrop-saturate-150"
    >
      <div className="container-prose flex h-14 items-center justify-between gap-6">
        <Link href="/" className="group inline-flex items-center gap-2">
          <Mark size={22} className="shrink-0" />
          <span className="font-display text-[20px] tracking-tight text-text">
            {site.name}
          </span>
          <span className="rounded-sm border border-accent/50 px-1.5 py-px font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
            Beta
          </span>
          <span aria-hidden className="font-mono text-[14px] text-text-3">
            —
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-3 transition-colors group-hover:text-accent">
            by {site.by}
          </span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-2 transition-colors hover:text-accent"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={site.github.landing}
            className="hidden font-mono text-[11px] uppercase tracking-[0.12em] text-text-2 transition-colors hover:text-accent sm:inline"
          >
            GitHub
          </a>
          <ThemeToggle />
          <Link href="/download" className="btn btn-primary text-xs">
            Download
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
