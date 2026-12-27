'use client';

import { useState } from 'react';

const files = [
  { name: 'Boarding pass.pdf', folder: 'Documents', icon: 'M8 9h8M8 12h8M8 15h5', color: '#d5674b' },
  { name: 'Cape Town.jpg', folder: 'Images', icon: 'M5 16l5-5 4 4 2-2 3 3M15 8h.01', color: '#549b86' },
  { name: 'Voice note.mp3', folder: 'Audio', icon: 'M7 11v2m3-5v8m4-10v12m3-8v4', color: '#8c81ce' },
  { name: 'Trip clips.zip', folder: 'Archives', icon: 'M10 7h2m0 3h2m-4 3h2m0 3h2', color: '#568dce' },
];

function FolderIcon() {
  return (
    <svg
      aria-hidden
      width="20"
      height="18"
      viewBox="0 0 22 18"
      fill="currentColor"
      className="shrink-0 text-accent"
    >
      <path d="M1 3a2 2 0 012-2h5l2.5 2.5H19a2 2 0 012 2V15a2 2 0 01-2 2H3a2 2 0 01-2-2z" opacity=".55" />
      <rect x="1" y="6" width="20" height="11" rx="2" />
    </svg>
  );
}

export function HeroDemo() {
  const [preview, setPreview] = useState(true);

  return (
    <div className="relative isolate min-w-0">
      <svg
        aria-hidden
        viewBox="0 0 690 530"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-[16%] -z-10 h-[132%] w-[132%] text-accent"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
      >
        {Array.from({ length: 15 }, (_, i) => (
          <path
            key={i}
            opacity={0.05 + i * 0.012}
            d={
              'M0 ' +
              (230 + i * 10) +
              ' C190 ' +
              (230 + i * 10) +
              ' 40 ' +
              (8 + i * 5) +
              ' 295 ' +
              (8 + i * 5) +
              ' S495 ' +
              (445 + i * 5) +
              ' 690 ' +
              (445 + i * 5)
            }
          />
        ))}
      </svg>
      <figure
        id="example"
        className="min-w-0 rounded-2xl border border-border-strong bg-surface shadow-[0_28px_80px_-30px_rgb(var(--accent)_/_0.18),0_14px_40px_-25px_rgb(0_0_0_/_0.32)]"
      >
        <figcaption className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4 sm:p-6">
          <span className="flex items-center gap-2.5 font-medium">
            <FolderIcon />
            Downloads
          </span>
          <div
            role="group"
            aria-label="Example folder view"
            className="flex rounded-lg border border-border bg-surface-2 p-1 text-[13px]"
          >
            {['Before', 'Preview'].map((label, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={preview === (index === 1)}
                onClick={() => setPreview(index === 1)}
                className="rounded-md px-3 py-1.5 text-text-2 aria-pressed:bg-surface aria-pressed:font-medium aria-pressed:text-text aria-pressed:shadow-sm"
              >
                {label}
              </button>
            ))}
          </div>
        </figcaption>
        <ul className="divide-y divide-border px-4 sm:px-6" aria-live="polite">
          {files.map((file) => (
            <li
              key={file.name}
              className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 py-4 text-[13px] sm:py-5 sm:text-[15px]"
            >
              <span className="flex items-center gap-2 sm:gap-3">
                <svg aria-hidden width="26" height="26" viewBox="0 0 24 24" style={{ color: file.color }}>
                  <rect x="1" y="1" width="22" height="22" rx="5" fill="currentColor" opacity=".14" />
                  <path
                    d={file.icon}
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
                {file.name}
              </span>
              <span
                key={String(preview)}
                className="workflow-result flex w-[104px] items-center gap-1.5 text-text-2 sm:w-[138px] sm:gap-3"
              >
                <span aria-hidden className="hidden text-text-3 sm:inline">
                  {preview ? '→' : '·'}
                </span>
                <FolderIcon />
                {preview ? file.folder : 'Downloads'}
              </span>
            </li>
          ))}
        </ul>
        <p className="rounded-b-2xl border-t border-border bg-surface-2/60 px-4 py-3.5 text-[13px] text-text-2 sm:px-6">
          Interactive example · 4 sample files
        </p>
      </figure>
    </div>
  );
}
