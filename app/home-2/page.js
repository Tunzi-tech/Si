'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '../../lib/supabase';

export default function HomePageTwo() {
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState('Checking your access…');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (!supabase) {
      setStatus('Authentication is not configured. Please try again after deployment setup.');
      return;
    }

    let active = true;

    async function verifyAccess() {
      const { data, error } = await supabase.auth.getSession();
      if (!active) return;

      if (error || !data.session) {
        window.location.replace('/Si/login/');
        return;
      }

      const user = data.session.user;
      const { data: member, error: memberError } = await supabase
        .from('members')
        .select('status')
        .eq('user_id', user.id)
        .maybeSingle();

      if (!active) return;

      if (memberError) {
        setStatus('We could not verify your Si membership. Please refresh and try again.');
        return;
      }

      if (!member || member.status !== 'approved') {
        setStatus('Your Si account is awaiting approval. Please contact an administrator.');
        return;
      }

      setEmail(user.email || '');
      setStatus('');
      setReady(true);
    }

    verifyAccess();

    return () => {
      active = false;
    };
  }, []);

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    window.location.replace('/Si/');
  }

  if (!ready) {
    return (
      <main className="page home-choice-page">
        <div className="orb" aria-hidden="true" />
        <p className="eyebrow">SI / HOME PAGE 2</p>
        <h1 className="choice-title">Si</h1>
        <p className="intro">{status}</p>
      </main>
    );
  }

  return (
    <main className="home-two-shell">
      <header className="home-two-header">
        <Link className="home-two-brand" href="/Si/">Si</Link>
        <div className="home-two-account">
          <span>{email}</span>
          <button className="home-two-button" onClick={signOut}>Sign out</button>
        </div>
      </header>

      <section className="home-two-content">
        <p className="workspace-kicker">SI / EXPERIMENTAL SPACE</p>
        <h1 className="home-two-title">Home Page 2</h1>
        <p className="home-two-lead">A separate space to explore and test the next Si experience.</p>

        <div className="home-two-test-area">
          <span className="home-two-label">TESTING SPACE</span>
          <h2>A new starting point.</h2>
          <p>This page is independent from Home Page 1. We can develop its structure and features here without changing the existing Entity Directory.</p>
        </div>

        <div className="home-two-actions">
          <Link className="home-two-button home-two-primary" href="/Si/choose/">Switch home page</Link>
          <Link className="home-two-back" href="/Si/platform/">Return to Home Page 1</Link>
        </div>
      </section>
    </main>
  );
}
