import Link from 'next/link';

/** Shown above install instructions while the beta is paused. */
export function PausedNotice({ what = 'FileMayor' }: { what?: string }) {
  return (
    <div className="container-prose pt-8">
      <div role="note" className="rounded-lg border border-accent/40 bg-accent/10 p-4 text-[15px] leading-relaxed text-text">
        <strong>Paused during the beta.</strong> {what} has known bugs we&rsquo;re fixing, so please
        don&rsquo;t install it from the instructions below yet.{' '}
        <Link href="/known-issues" className="underline underline-offset-2 hover:text-accent">Known issues</Link>
        {' · '}
        <Link href="/download" className="underline underline-offset-2 hover:text-accent">Join the beta list</Link>
      </div>
    </div>
  );
}
