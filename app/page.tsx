import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { Hero } from '@/components/Hero';
import { HeroProof } from '@/components/HeroProof';
import { RealOutput } from '@/components/RealOutput';
import { FAQ, faqItems } from '@/components/FAQ';
import { Footer } from '@/components/Footer';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'FileMayor — File Organizer Public Beta',
  description:
    'Downloads are paused while we test previews, move approval and recovery. See known issues and join the notification list.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <HeroProof />
        <RealOutput />
        <FAQ />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: site.name,
            description: site.description,
            url: site.url,
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Windows, macOS, Linux',
            softwareVersion: site.version,
            applicationSubCategory: 'File Management',
            releaseNotes: `${site.url}/changelog`,
            featureList: ['Local inventory', 'Folder diagnosis', 'Duplicate detection', 'PARA planning'],
            author: {
              '@type': 'Person',
              name: site.author.name,
              alternateName: site.author.handle,
            },
            publisher: {
              '@type': 'Organization',
              name: site.name,
              url: site.url,
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'FileMayor', item: site.url },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqItems.map((it) => ({
              '@type': 'Question',
              name: it.q,
              acceptedAnswer: { '@type': 'Answer', text: it.a },
            })),
          }),
        }}
      />
    </>
  );
}
