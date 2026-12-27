import Link from 'next/link';

export function ProofStrip() {
  return (
    <section className="container-prose flex flex-wrap gap-6 py-12 text-text-2">
      <Link href="/known-issues">Known issues →</Link>
      <Link href="/docs/security">Review safety limits →</Link>
      <Link href="/download">Get notified when downloads reopen →</Link>
    </section>
  );
}
