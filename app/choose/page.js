'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../lib/supabase';

export default function ChooseHomePage() {
  const router = useRouter();
  const [status, setStatus] = useState('Verifying your Si access…');
  const [memberRole, setMemberRole] = useState('');

  useEffect(() => {
    if (!supabase) {
      setStatus('Authentication is not configured. Please contact an administrator.');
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

      const { data: member, error: memberError } = await supabase
        .from('members')
        .select('role, status')
        .eq('user_id', data.session.user.id)
        .maybeSingle();

      if (!active) return;

      if (memberError) {
        setStatus('We could not verify your membership. Please refresh and try again.');
        return;
      }

      if (!member || member.status !== 'approved') {
        setStatus('Your Si account is awaiting approval. Please contact an administrator.');
        return;
      }

      setMemberRole(member.role || '');
      setStatus('');
    }

    verifyAccess();

    return () => {
      active = false;
    };
  }, []);

  if (status) {
    return (
      <main className="page home-choice-page">
        <div className="orb" aria-hidden="true" />
        <p className="eyebrow">SI / PRIVATE SPACE</p>
        <h1 className="choice-title">Si</h1>
        <p className="intro">{status}</p>
      </main>
    );
  }

  return (
    <main className="page home-choice-page">
      <div className="orb" aria-hidden="true" />
      <p className="eyebrow">SI / YOUR SPACE</p>
      <h1 className="choice-title">Choose your home</h1>
      <p className="intro">Select the Si experience you want to enter.</p>

      <div className="home-choice-grid">
        <button className="home-choice-card" onClick={() => router.push('/platform/')}>
          <span className="home-choice-number">01</span>
          <span className="home-choice-name">Home Page 1</span>
          <span className="home-choice-description">The existing Si platform and Entity Directory.</span>
          <span className="home-choice-action">Enter Home Page 1 <span aria-hidden="true">→</span></span>
        </button>

        <button className="home-choice-card home-choice-card-secondary" onClick={() => router.push('/home-2/')}>
          <span className="home-choice-number">02</span>
          <span className="home-choice-name">Home Page 2</span>
          <span className="home-choice-description">A separate space for new layouts, ideas and tests.</span>
          <span className="home-choice-action">Enter Home Page 2 <span aria-hidden="true">→</span></span>
        </button>
      </div>
      {memberRole === 'admin' && <p className="choice-footnote"><a href="/admin/chapters/">Open the Si Chapter Studio ↗</a></p>}
      <p className="choice-footnote">Both spaces are private and require an approved Si account.</p>
    </main>
  );
}
