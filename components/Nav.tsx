import Link from 'next/link';
import { site } from '@/lib/site';
import { ThemeToggle } from './ThemeToggle';
import { Mark } from './Mark';

export function Nav({ home = false }: { home?: boolean }) {
  return (
    <header className="border-b border-border">
      <div className="container-prose flex h-16 items-center justify-between gap-3 sm:h-[76px]">
        <Link href="/" className="inline-flex items-center gap-2.5">
          <Mark size={30} className="shrink-0" />
          <span className="font-display text-[22px] tracking-tight text-text">{site.name}</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-4 text-sm text-text-2 sm:gap-8">
          <Link href="/#cli" className="hidden hover:text-accent sm:block">
            Workflows
          </Link>
          <Link href="/docs" className="hover:text-accent">
            Guides
          </Link>
          <Link href={home ? '#answers' : '/download'} className="hidden hover:text-accent sm:block">
            {home ? 'Questions' : 'Get notified'}
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
