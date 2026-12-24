import type { Metadata } from 'next';
import Link from 'next/link';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { EmailCapture } from '@/components/EmailCapture';

export const metadata: Metadata = {
  title: 'Join the beta',
  description:
    'FileMayor is in public beta. Downloads are paused while we fix known bugs in dry-run and undo. Join the beta list to hear when they reopen.',
  alternates: { canonical: '/download' },
};

export default function DownloadPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="border-b border-border py-24 md:py-32">
          <div className="container-prose">
            <div className="section-label">Public beta</div>
            <h1 className="h-display text-[clamp(40px,6vw,80px)]">Downloads are paused.</h1>
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-text-2">
              <p>
                An independent review found bugs in the parts of FileMayor that are meant to keep your
                files safe: some &ldquo;dry runs&rdquo; moved files, and undo can fail. We won&rsquo;t ask
                anyone to trust their folders to it until those are fixed and tested.
              </p>
              <p>
                Leave your email and we&rsquo;ll write once, when downloads reopen.{' '}
                <Link href="/known-issues" className="underline underline-offset-2 hover:text-accent">
                  See the known issues
                </Link>
                .
              </p>
            </div>
            <div className="mt-10 max-w-xl">
              <EmailCapture />
            </div>
            <p className="mt-10 max-w-2xl text-sm leading-relaxed text-text-3">
              Already installed FileMayor? Until the fixes ship, back up any folder before organizing it,
              don&rsquo;t rely on <code>--dry-run</code> or undo, and don&rsquo;t use the MCP server.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
