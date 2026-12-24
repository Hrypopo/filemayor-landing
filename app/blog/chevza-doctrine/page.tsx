import type { Metadata } from 'next';
import Link from 'next/link';
import { Article, P, H2, H3, Pull } from '@/components/Article';

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://filemayor.com' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://filemayor.com/blog' },
    { '@type': 'ListItem', position: 3, name: 'Inside the Chevza Doctrine', item: 'https://filemayor.com/blog/chevza-doctrine' },
  ],
};

export const metadata: Metadata = {
  title: 'Inside the Chevza Doctrine',
  description:
    'How FileMayor allows intelligent planning without risking uncontrolled execution.',
  alternates: { canonical: '/blog/chevza-doctrine' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Inside the Chevza Doctrine: six layers between an AI plan and your filesystem.',
  description: 'How FileMayor allows intelligent planning without risking uncontrolled execution.',
  datePublished: '2026-04-26',
  author: { '@type': 'Person', name: 'Lehlohonolo Goodwill Nchefu', url: 'https://filemayor.com' },
  publisher: { '@type': 'Organization', name: 'FileMayor', url: 'https://filemayor.com' },
  url: 'https://filemayor.com/blog/chevza-doctrine',
  image: { '@type': 'ImageObject', url: 'https://filemayor.com/opengraph-image', width: 1200, height: 630 },
};

export default function Post() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Article
        header={{
          kicker: 'Security · architecture',
        title: 'Inside the Chevza Doctrine: six layers between an AI plan and your filesystem.',
        dek: 'How FileMayor allows intelligent planning without risking uncontrolled execution.',
        date: '2026.04.26',
        readTime: '7 min read',
      }}
    >
      <P>
        FileMayor operates on one of the most sensitive surfaces in computing — your
        filesystem. It can move files, rename them, delete them, reorganize entire
        directory trees. Introducing AI into this environment creates a problem.
      </P>
      <Pull>
        How do you allow intelligent planning without risking uncontrolled execution?
      </Pull>
      <P>
        The answer is the Chevza Doctrine — a layered safety architecture that sits
        between intent and action.
      </P>

      <H2>The principle</H2>
      <P>
        No single component should have the authority to decide, validate, and execute.
        Instead, FileMayor splits responsibility across six layers.
      </P>

      <H3>1. Jail</H3>
      <P>
        The Jailer constrains scope. It is symlink-aware. It ensures operations are
        limited to allowed directories and refuses any path that escapes the intended
        boundary, including indirect paths through symlinks.
      </P>

      <H3>2. Vault</H3>
      <P>
        The Vault holds secrets — license keys, AI provider credentials, webhook signing
        secrets. They live in the OS keychain, never on disk in plaintext.
      </P>

      <H3>3. Guardrail</H3>
      <P>
        The Guardrail inspects every batch the AI returns, before validation. It
        pattern-matches against destructive shapes — mass-deletes beyond a threshold,
        recursive renames over protected paths, ambiguous overwrites. These are hard
        constraints, not suggestions.
      </P>

      <H3>4. Halt</H3>
      <P>
        The Halt layer treats the journal as durable state. Moves are designed to write
        their intent to disk before the move happens, and their completion after, so a forced
        shutdown mid-operation can be rolled back. In the current beta this is not guaranteed.
      </P>

      <H3>5. Architect</H3>
      <P>
        The Architect validates the plan as a whole. It refuses domain-scattering moves
        that would split semantically related files. It detects circular dependencies
        between operations. Plans that fail validation never reach execution.
      </P>

      <H3>6. Security</H3>
      <P>
        The final boundary. Path traversal checks, rate limiting, input validation. The
        layer with the fewest interesting decisions and the most consequential bugs if it
        ever fails.
      </P>

      <H2>Why layers matter</H2>
      <P>
        A single safety check is fragile. Layered systems are resilient because failure in
        one layer is caught by another, responsibilities are isolated, and behavior is
        easier to reason about.
      </P>

      <H2>AI plus safety</H2>
      <P>
        AI systems are powerful because they generalize. They are risky for the same
        reason. The Doctrine ensures that AI can propose, but cannot directly execute.
        There is always a boundary.
      </P>

      <H2>What this means in practice</H2>
      <P>
        When you run FileMayor: the AI suggests a plan, the Doctrine validates it, the
        execution engine applies it safely, and you can undo it. At no point does a single
        component control the entire flow.
      </P>

      <H2>Closing</H2>
      <P>
        Most tools treat safety as a feature. FileMayor treats it as architecture. The
        Chevza Doctrine is not visible in the UI. You will not see it when things go
        right. But it is the reason things do not go wrong. And when you are dealing with
        your filesystem, that is what matters.
      </P>
      <P>
        For the canonical reference — code locations, exit codes, vulnerability disclosure
        process — see{' '}
        <Link href="/docs/security" className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
          /docs/security
        </Link>
        .
      </P>
      </Article>
    </>
  );
}
