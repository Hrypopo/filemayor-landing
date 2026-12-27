'use client';
import { useState, FormEvent } from 'react';
import { track } from '@vercel/analytics';

export function EmailCapture() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === 'loading') return;
    setState('loading');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (!res.ok) throw new Error();
    } catch {
      setState('error');
      return;
    }
    setState('done');
    track('email_signup');
  }

  if (state === 'done') {
    return (
      <p role="status" className="text-accent">
        You’re on the list. We’ll email you when downloads reopen.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="max-w-md" aria-label="Download notification">
      <div className="flex flex-col gap-2 min-[370px]:flex-row">
        <input
          type="email"
          autoComplete="email"
          aria-label="Email address"
          required
          readOnly={state === 'loading'}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          className="min-w-0 flex-1 rounded-lg border border-border-strong bg-surface px-4 py-3 text-base text-text placeholder:text-text-3 focus:border-accent"
        />
        <button
          type="submit"
          disabled={state === 'loading'}
          className="btn btn-primary shrink-0 justify-center"
        >
          {state === 'loading' ? 'Joining…' : 'Notify me'}
        </button>
      </div>
      {state === 'error' ? (
        <p role="alert" className="mt-3 text-sm text-danger">
          We couldn’t save your email. Please try again.
        </p>
      ) : (
        <p className="mt-3 text-sm text-text-2">One email when downloads reopen.</p>
      )}
    </form>
  );
}
