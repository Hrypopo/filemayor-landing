'use client';

import { useState } from 'react';
import Link from 'next/link';

const workflows = [
  {
    name: 'Command line',
    short: 'CLI',
    href: '/docs/cli',
    link: 'Read the CLI guide',
    description:
      'See the proposed destination for each file. The command line also supports JSON output for scripts.',
    command: 'filemayor organize ./Downloads --dry-run',
    rows: [
      ['Boarding pass.pdf', 'Documents'],
      ['Cape Town.jpg', 'Images'],
      ['Trip clips.zip', 'Archives'],
      ['Voice note.mp3', 'Audio'],
    ],
    summary: '4 proposed moves · 0 files moved',
  },
  {
    name: 'PARA planning',
    short: 'PARA',
    href: '/para',
    link: 'Explore the PARA method',
    description:
      'Group files by how you use them. These four recent downloads land in Projects. Older files may go into Archives.',
    command: 'filemayor para ./Downloads',
    rows: [
      ['Projects', '4'],
      ['Areas', '0'],
      ['Resources', '0'],
      ['Archives', '0'],
    ],
    summary: '4 files · local plan ready for review',
  },
  {
    name: 'AI assistants',
    short: 'MCP',
    href: '/mcp',
    link: 'Explore MCP tools',
    description:
      'An assistant can use the MCP scan tool to list files in a chosen folder. Your assistant receives the tool results.',
    command: 'filemayor_scan({ path: "/demo/Downloads" })',
    rows: [
      ['Boarding pass.pdf', 'PDF'],
      ['Cape Town.jpg', 'JPG'],
      ['Trip clips.zip', 'ZIP'],
      ['Voice note.mp3', 'MP3'],
    ],
    summary: '4 files · read-only inventory',
  },
];

export function RealOutput() {
  const [index, setIndex] = useState(0);
  const active = workflows[index];
  return (
    <section id="cli" aria-labelledby="workflows-heading" className="section-divider bg-surface-2/50">
      <div className="container-prose grid items-center gap-9 py-14 md:py-20 lg:grid-cols-2 lg:gap-14">
        <div className="max-w-lg">
          <h2 id="workflows-heading" className="h-display text-[clamp(32px,3.6vw,48px)]">
            One folder, three ways.
          </h2>
          <div
            role="group"
            aria-label="Example workflow"
            className="mt-7 flex gap-6 border-b border-border-strong"
          >
            {workflows.map(({ name, short }, i) => (
              <button
                type="button"
                key={short}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                aria-controls="sample-output"
                className="-mb-px border-b-2 border-transparent pb-3 text-sm font-medium text-text-2 hover:text-text aria-pressed:border-accent aria-pressed:text-accent"
              >
                <span className="hidden sm:inline">{name}</span>
                <span className="sm:hidden">{short}</span>
              </button>
            ))}
          </div>
          <p className="mt-5 max-w-md leading-relaxed text-text-2 sm:min-h-[78px]">{active.description}</p>
          <Link
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
            href={active.href}
          >
            {active.link} <span aria-hidden>→</span>
          </Link>
        </div>
        <div
          id="sample-output"
          className="term-block overflow-hidden rounded-2xl border border-white/10 font-mono text-[12px] shadow-xl shadow-black/10 sm:text-[13px]"
        >
          <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.04] px-5 py-3 text-[11px] text-text-2">
            <svg
              aria-hidden
              viewBox="0 0 20 20"
              width="17"
              height="17"
              stroke="currentColor"
              strokeWidth="1.7"
              fill="none"
            >
              <path d="m3 4 6 6-6 6m8 0h6" />
            </svg>
            Sample output · unreleased build
          </div>
          <div aria-live="polite" className="p-5 sm:p-7">
            <div key={active.short} className="workflow-result">
              <code className="block break-words leading-relaxed text-accent">
                <span aria-hidden className="mr-2 text-white/60">
                  {index === 2 ? '›' : '$'}
                </span>
                {active.command}
              </code>
              <ul className="my-5 space-y-2.5">
                {active.rows.map(([label, value], i) => (
                  <li className="flex items-center gap-3 text-text-2" key={label}>
                    {index === 1 && (
                      <span
                        aria-hidden
                        className="size-2 rounded-sm"
                        style={{ backgroundColor: ['#38bdf8', '#f59e0b', '#34d399', '#a78bfa'][i] }}
                      />
                    )}
                    {label}
                    <span className="flex-1 border-b border-dotted border-white/20" />
                    <span className="text-text">{value}</span>
                  </li>
                ))}
              </ul>
              <p className="border-t border-white/10 pt-4 text-emerald-300">{active.summary}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
