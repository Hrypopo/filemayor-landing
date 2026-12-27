import type { Metadata } from 'next';
import Link from 'next/link';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy',
  description: `${site.name}'s privacy policy. How FileMayor handles your data.`,
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="section-divider section-pad">
          <div className="container-prose max-w-prose">
            <div className="section-label">Privacy</div>
            <h1 className="h-display text-[clamp(40px,6vw,72px)]">
              How FileMayor handles your data.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-text-2">
              Local inventory and rule-based planning run on your computer. Cloud AI, connected clients, licensing and website analytics have separate data flows.
            </p>

            <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.14em] text-text-3">
              Effective 26 April 2026 · Product disclosures revised for the 4.3.3 candidate
            </p>
          </div>
        </section>

        <section className="section-divider section-pad-sm">
          <div className="container-prose max-w-prose space-y-12 text-text-2">
            <div>
              <h2 className="font-display text-[28px] font-normal leading-tight tracking-tight text-text">
                What we do collect (and why)
              </h2>
              <dl className="mt-5 space-y-6 text-[15.5px] leading-relaxed">
                <div>
                  <dt className="font-display text-[19px] font-normal text-text">Email address</dt>
                  <dd className="mt-1.5">
                    Collected only when you subscribe to the mailing list (or, optionally,
                    when you register a license key). Used for release notifications and
                    support. Never sold, never used for marketing without explicit
                    opt-in.
                  </dd>
                </div>
                <div>
                  <dt className="font-display text-[19px] font-normal text-text">License activation events</dt>
                  <dd className="mt-1.5">
                    The client saves license information locally, including the key. Protect that file and its backups. Hosted AI requests can use the key for authentication.
                  </dd>
                </div>
                <div>
                  <dt className="font-display text-[19px] font-normal text-text">Crash reports</dt>
                  <dd className="mt-1.5">
                    Crash reporting is <strong className="text-text">not enabled</strong> in the desktop app at the
                    time of writing. When it ships, it will be opt-in by default, and file
                    paths will be redacted client-side before any report is sent. We will
                    update this paragraph the day it ships.
                  </dd>
                </div>
                <div>
                  <dt className="font-display text-[19px] font-normal text-text">CLI usage telemetry</dt>
                  <dd className="mt-1.5">
                    The FileMayor CLI sends one anonymous ping per version to{' '}
                    <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[13px]">filemayor.com/api/ping</code>.
                    The payload contains: CLI version, OS platform (darwin/linux/win32), CPU architecture, and the
                    top-level command name (e.g. &ldquo;scan&rdquo;, &ldquo;organize&rdquo;). No file names, paths,
                    contents, user identifiers, or IP addresses are stored. The ping fires at most once per version and
                    is not sent in CI environments. To opt out, set{' '}
                    <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[13px]">FILEMAYOR_NO_TELEMETRY=1</code>{' '}
                    in your environment. You can verify the full implementation in{' '}
                    <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[13px]">cli/core/telemetry.js</code>.
                  </dd>
                </div>
                <div>
                  <dt className="font-display text-[19px] font-normal text-text">Marketing-site analytics</dt>
                  <dd className="mt-1.5">
                    We use Vercel Analytics to measure aggregate page views, CTA clicks, and
                    performance metrics on{' '}
                    <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[13px]">filemayor.com</code>. No
                    cookies, no personal identifiers, no cross-site tracking. The data is
                    aggregate-only and we cannot link page views to individuals.
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <h2 className="font-display text-[28px] font-normal leading-tight tracking-tight text-text">
                AI feature data flow
              </h2>
              <p className="mt-5 text-[15.5px] leading-relaxed">
                Scan, explain and deterministic PARA planning run locally. Cloud planning sends your prompt, sampled paths and folder metadata to the hosted service or a configured provider. Hosted requests can include a device identifier or license token for quota and access checks.
              </p>
              <p className="mt-4 leading-relaxed">
                SOP filing sends extracted instructions and file metadata to the classifier. The read-contents option can include excerpts from documents. Your provider’s privacy terms apply. An MCP or skill client may also share tool output with its own model provider.
              </p>
              <p className="mt-4 leading-relaxed">
                In the 4.3.3 candidate, set FILEMAYOR_AI=off before launching FileMayor to block its AI tools. This setting does not control an external assistant. Keep private paths out of shared logs, local plans and backups.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[28px] font-normal leading-tight tracking-tight text-text">
                Your rights
              </h2>
              <p className="mt-5 text-[15.5px] leading-relaxed">
                You can request a copy of any data we hold about you (essentially: your
                email and your license activation log) at any time by writing to{' '}
                <a className="text-accent" href={`mailto:${site.author.email}`}>
                  {site.author.email}
                </a>
                . You can request deletion of the same. License keys are deactivated
                server-side on request; the local copy clears at next start.
              </p>
              <p className="mt-4 text-[15.5px] leading-relaxed">
                If you are in the EEA or UK, GDPR rights apply. If you are in California,
                CCPA rights apply. We honor both regardless of where you are based, because
                they are the right way to handle data.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[28px] font-normal leading-tight tracking-tight text-text">
                Children
              </h2>
              <p className="mt-5 text-[15.5px] leading-relaxed">
                {site.name} is not directed at users under 16. We do not knowingly collect
                data from minors. If you believe a minor has provided us with personal
                data, contact us and we will delete it.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[28px] font-normal leading-tight tracking-tight text-text">
                Contact
              </h2>
              <p className="mt-5 text-[15.5px] leading-relaxed">
                Privacy questions:{' '}
                <a className="text-accent" href={`mailto:${site.author.email}`}>
                  {site.author.email}
                </a>
                . For security reports, see{' '}
                <Link href="/docs/security" className="text-accent">
                  /docs/security
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
