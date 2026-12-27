import type { Metadata } from 'next';
import Link from 'next/link';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { EmailCapture } from '@/components/EmailCapture';

export const metadata: Metadata = {
  title: 'Download notifications',
  description:
    'FileMayor is in public beta. Downloads are paused while we fix known bugs in dry-run and undo. Get an email when downloads reopen.',
  alternates: { canonical: '/download' },
};

export default function DownloadPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="container-prose py-16 md:py-24">
          <h1 className="h-display text-[clamp(36px,5vw,68px)]">Get notified</h1>
          <p className="my-6 max-w-xl text-lg leading-relaxed text-text-2">
            In the current release, some previews can move files and undo can fail. We’re testing fixes before
            making FileMayor available again.
          </p>
          <EmailCapture />
          <p className="mt-10 max-w-xl text-sm leading-relaxed text-text-2">
            Already installed FileMayor? Avoid running it on important folders and keep separate backups.{' '}
            <Link href="/known-issues" className="text-accent underline underline-offset-2">
              See known issues
            </Link>
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
