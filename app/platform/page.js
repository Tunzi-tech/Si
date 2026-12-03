'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '../../lib/supabase';

export default function PlatformPage() {
  const [status, setStatus] = useState('Checking your session…');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (!supabase) {
      setStatus('Authentication is not configured. Please try again after deployment setup.');
      return;
    }
    let active = true;
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!active) return;
      if (session) {
        setEmail(session.user.email || '');
        setStatus('');
      } else {
        window.location.replace('/Si/login/');
      }
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      if (session) {
        setEmail(session.user.email || '');
        setStatus('');
      } else {
        window.location.replace('/Si/login/');
      }
    });
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    window.location.replace('/Si/');
  }

  return (
    <main className="page auth-page">
      <div className="orb" aria-hidden="true" />
      <p className="eyebrow">Si platform</p>
      <h1 className="auth-title">Welcome</h1>
      {status ? <p className="intro">{status}</p> : <>
        <p className="intro">Signed in as {email}. Your private workspace will appear here.</p>
        <button className="auth-button" onClick={signOut}>Sign out</button>
      </>}
      <Link className="back-link" href="/Si/">Home</Link>
    </main>
  );
}
