import type { Metadata } from 'next';
import Link from 'next/link';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy',
  description: `${site.name}'s privacy policy. What stays on your machine, and what AI features send.`,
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
              Your files stay on your machine.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-text-2">
              {site.name} is a local-first application. The core engine runs entirely on
              your computer. The optional AI features in the Curative Triad call out to a
              configured AI provider with file names, sizes, paths and any SOP text you provide.
              File contents are sent only if you turn on &ldquo;Read inside documents&rdquo;.
              The CLI also sends an anonymous usage ping (details below).
            </p>

            <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.14em] text-text-3">
              Effective: 2026.04.26 · Last updated: 2026.04.26
            </p>
          </div>
        </section>

        <section className="section-divider section-pad-sm">
          <div className="container-prose max-w-prose space-y-12 text-text-2">
            <div>
              <h2 className="font-display text-[28px] font-normal leading-tight tracking-tight text-text">
                What we never collect
              </h2>
              <ul className="mt-5 space-y-2.5 text-[15.5px] leading-relaxed">
                <li className="flex gap-3">
                  <span aria-hidden className="mt-2.5 inline-block size-1 shrink-0 rounded-full bg-accent" />
                  <span>File contents, unless you turn on &ldquo;Read inside documents&rdquo; for AI features.</span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden className="mt-2.5 inline-block size-1 shrink-0 rounded-full bg-accent" />
                  <span>Detailed usage tracking. The CLI sends only the anonymous version ping described below.</span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden className="mt-2.5 inline-block size-1 shrink-0 rounded-full bg-accent" />
                  <span>Cookies on the marketing site beyond what is required for the theme toggle. No cross-site tracking.</span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden className="mt-2.5 inline-block size-1 shrink-0 rounded-full bg-accent" />
                  <span>Personal data beyond what you explicitly provide for licensing.</span>
                </li>
              </ul>
            </div>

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
                    When you activate a license, a one-line record is stored containing the
                    license key, activation timestamp, and an opaque machine identifier
                    (hashed). This enables the offline grace period and lets us recover
                    your license if you reinstall.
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
                When you run{' '}
                <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[14px]">filemayor explain</code>,{' '}
                <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[14px]">filemayor cure</code>, or
                use the SOP parser, file metadata is sent to the configured AI provider
                (Claude, Gemini, or OpenAI — whichever key you set; when Claude is your MCP
                client, no third-party provider is involved). What this includes:
              </p>
              <ul className="mt-4 space-y-2 text-[15.5px] leading-relaxed">
                <li className="flex gap-3">
                  <span aria-hidden className="mt-2.5 inline-block size-1 shrink-0 rounded-full bg-accent" />
                  <span>File names, paths, extensions, sizes, and modification timestamps.</span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden className="mt-2.5 inline-block size-1 shrink-0 rounded-full bg-accent" />
                  <span>Your prompt text and SOP text, when you provide them.</span>
                </li>
              </ul>
              <p className="mt-4 text-[15.5px] leading-relaxed">
                What this does not include by default:
              </p>
              <ul className="mt-4 space-y-2 text-[15.5px] leading-relaxed">
                <li className="flex gap-3">
                  <span aria-hidden className="mt-2.5 inline-block size-1 shrink-0 rounded-full bg-accent" />
                  <span>The contents of any file — unless you turn on &ldquo;Read inside documents&rdquo;, in which case excerpts of document text may be sent.</span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden className="mt-2.5 inline-block size-1 shrink-0 rounded-full bg-accent" />
                  <span>Any data from outside the directory you point it at.</span>
                </li>
              </ul>
              <p className="mt-4 text-[15.5px] leading-relaxed">
                The AI provider's own privacy policy applies to the data they receive.
                You can disable AI features entirely in settings or by setting{' '}
                <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[13px]">FILEMAYOR_AI=off</code> in
                your environment (in the current beta this switch may not block every AI request — see known issues). The non-AI commands (
                <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[13px]">scan</code>,{' '}
                <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[13px]">organize</code>,{' '}
                <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[13px]">clean</code>,{' '}
                <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[13px]">analyze</code>,{' '}
                <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[13px]">duplicates</code>,{' '}
                <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[13px]">dedupe</code>,{' '}
                <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[13px]">undo</code>) operate entirely
                on your machine.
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
