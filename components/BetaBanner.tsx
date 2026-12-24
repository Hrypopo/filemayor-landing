import Link from 'next/link';

export function BetaBanner() {
  return (
    <div role="status" className="border-b border-accent/30 bg-accent/10 text-text">
      <div className="container-prose flex flex-wrap items-center justify-center gap-x-2 gap-y-1 py-2 text-center text-[13px] leading-snug">
        <span className="rounded-sm border border-accent/50 px-1.5 py-px font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
          Beta
        </span>
        <span>
          FileMayor is in public beta. We&rsquo;re fixing known bugs in dry-run and undo, and downloads are paused until they&rsquo;re fixed.
        </span>
        <Link href="/known-issues" className="underline underline-offset-2 hover:text-accent">
          Known issues
        </Link>
      </div>
    </div>
  );
}
