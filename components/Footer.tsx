import Link from 'next/link';
import { site } from '@/lib/site';
import { Mark } from './Mark';

const links = [
  ['Guides', '/docs'],
  ['CLI', '/docs/cli'],
  ['MCP', '/mcp'],
  ['Known issues', '/known-issues'],
  ['Privacy', '/privacy'],
  ['Terms', '/terms'],
  ['Contact', 'mailto:' + site.author.email],
];

const more = [
  ['Why FileMayor', '/why'],
  ['Teams', '/teams'],
  ['PARA', '/para'],
  ['Compare', '/vs'],
  ['Blog', '/blog'],
  ['Changelog', '/changelog'],
  ['Security', '/docs/security'],
  ['AI assistant guide', '/skill'],
  ['Press', '/press'],
  ['GitHub', site.github.landing],
  ['Instagram', site.socials.instagram],
  ['Français', '/fr'],
  ['Português', '/pt'],
];

function LinkList({ items }: { items: string[][] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-3">
      {items.map(([label, href]) => (
        <li key={href}>
          <Link href={href} className="hover:text-accent">
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="section-divider">
      <div className="container-prose flex flex-wrap items-start justify-between gap-7 py-10 text-sm text-text-2">
        <Link href="/" className="flex items-center gap-2">
          <Mark size={22} />© {new Date().getFullYear()} {site.name} by {site.by}
        </Link>
        <nav aria-label="Footer" className="max-w-xl">
          <LinkList items={links} />
          <details className="mt-4">
            <summary className="mb-4 w-fit cursor-pointer hover:text-accent">More resources</summary>
            <LinkList items={more} />
          </details>
        </nav>
      </div>
    </footer>
  );
}
