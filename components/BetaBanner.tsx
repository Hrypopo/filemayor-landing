import Link from 'next/link';

export function BetaBanner() {
  return (
    <div role="status" className="border-b border-accent/20 bg-accent/[0.08] text-text">
      <div className="container-prose flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2.5 text-center text-[13px] leading-snug">
        <span>Beta downloads paused for safety checks.</span>
        <Link href="/known-issues" className="font-medium text-accent underline underline-offset-2">
          Known issues
        </Link>
      </div>
    </div>
  );
}
