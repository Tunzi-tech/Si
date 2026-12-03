'use client';

import { useState } from 'react';
import Link from 'next/link';
import { supabase } from '../../lib/supabase';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function sendSignInLink(event) {
    event.preventDefault();
    if (!supabase) {
      setMessage('Authentication is not configured yet. Please try again after deployment setup.');
      return;
    }
    setBusy(true);
    setMessage('');
    const redirectTo = `${window.location.origin}/Si/platform/`;
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: redirectTo },
    });
    setBusy(false);
    setMessage(error ? error.message : 'Check your email for your secure sign-in link.');
  }

  return (
    <main className="page auth-page">
      <div className="orb" aria-hidden="true" />
      <p className="eyebrow">Private platform</p>
      <h1 className="auth-title">Sign in</h1>
      <p className="intro">Use the email address invited to access Si.</p>
      <form className="auth-form" onSubmit={sendSignInLink}>
        <label htmlFor="email">Email address</label>
        <input id="email" type="email" autoComplete="email" required value={email}
          onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
        <button type="submit" disabled={busy}>{busy ? 'Sending…' : 'Email me a sign-in link'}</button>
      </form>
      {message && <p className="auth-message" role="status">{message}</p>}
      <Link className="back-link" href="/Si/">Back to home</Link>
    </main>
  );
}
