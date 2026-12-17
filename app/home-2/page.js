'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '../../lib/supabase';

const signals = [
  { id: 'philosophy', name: 'Philosophy', note: 'Ideas, meaning, and different ways to see life', color: 'violet', symbol: '◉' },
  { id: 'games', name: 'Games', note: 'Play, discover, compete, or build something together', color: 'orange', symbol: '✳' },
  { id: 'colors', name: 'Colors & visual worlds', note: 'Aesthetics, design, images, and visual expression', color: 'pink', symbol: '◌' },
  { id: 'science', name: 'Science & discovery', note: 'Understand how things work and what is possible', color: 'cyan', symbol: '⌁' },
  { id: 'music', name: 'Music & sound', note: 'Listen, exchange, create, and discover sounds', color: 'blue', symbol: '♫' },
  { id: 'life', name: 'Life questions', note: 'Experiences, choices, relationships, and everyday life', color: 'gold', symbol: '✧' },
];

const intentions = [
  { id: 'discuss', title: 'Discuss an idea', description: 'Exchange thoughts and perspectives', symbol: '↗' },
  { id: 'ask', title: 'Ask a question', description: 'Find people who may think about it too', symbol: '?' },
  { id: 'play', title: 'Play or participate', description: 'Do something together, online or in real life', symbol: '▷' },
  { id: 'discover', title: 'Explore something', description: 'Follow curiosity without a fixed destination', symbol: '⌖' },
];

export default function HomePageTwo() {
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState('Checking your access…');
  const [email, setEmail] = useState('');
  const [selectedSignals, setSelectedSignals] = useState(['philosophy']);
  const [selectedIntentions, setSelectedIntentions] = useState([]);
  const [search, setSearch] = useState('');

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
    return () => { active = false; };
  }, []);

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    window.location.replace('/Si/');
  }

  function toggleValue(value, values, setter) {
    setter(values.includes(value) ? values.filter(item => item !== value) : [...values, value]);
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

  const visibleSignals = signals.filter(signal =>
    (signal.name + ' ' + signal.note).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="home-two-shell signal-space">
      <div className="signal-atmosphere" aria-hidden="true">
        <span className="signal-light signal-light-one" />
        <span className="signal-light signal-light-two" />
        <span className="signal-light signal-light-three" />
      </div>

      <header className="home-two-header signal-header">
        <Link className="home-two-brand" href="/">Si<span className="brand-point">.</span></Link>
        <nav className="signal-nav" aria-label="Main navigation">
          <a className="signal-nav-active" href="#discover">Discover</a>
          <a href="#your-signals">Your signals</a>
          <a href="#intentions">What to do</a>
        </nav>
        <div className="home-two-account">
          <span>{email}</span>
          <button className="home-two-button" onClick={signOut}>Sign out</button>
        </div>
      </header>

      <section className="signal-hero" id="discover">
        <div className="signal-hero-copy">
          <p className="signal-eyebrow"><span /> A SPACE FOR WHAT DRAWS US IN</p>
          <h1>What is on<br />your <span>mind?</span></h1>
          <p className="signal-hero-lead">An idea you want to discuss. Something you want to play. A question you keep returning to. Start with what genuinely interests you.</p>
          <div className="signal-search-wrap">
            <span>⌕</span>
            <input
              aria-label="Search interests and subjects"
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search a subject, question, or activity..."
            />
            <span className="signal-search-hint">EXPLORE</span>
          </div>
        </div>
        <div className="signal-orbit-art" aria-hidden="true">
          <div className="orbit orbit-outer" />
          <div className="orbit orbit-middle" />
          <div className="orbit orbit-inner" />
          <div className="orbit-core"><span>Si</span></div>
          <i className="orbit-dot dot-violet" />
          <i className="orbit-dot dot-cyan" />
          <i className="orbit-dot dot-orange" />
          <i className="orbit-dot dot-pink" />
        </div>
        <div className="signal-hero-foot"><span>01 — CURIOSITY</span><span>Every connection begins somewhere.</span></div>
      </section>

      <section className="signal-section" id="your-signals">
        <div className="signal-section-heading">
          <div>
            <p className="signal-eyebrow">FIND YOUR STARTING POINT</p>
            <h2>Things that <span>pull you in.</span></h2>
            <p className="signal-section-lead">Choose a subject, or several. These are not labels for who you are — just signals of what has your attention right now.</p>
          </div>
          <div className="signal-selection-count">{selectedSignals.length.toString().padStart(2, '0')} <span>SELECTED</span></div>
        </div>

        <div className="signal-card-grid">
          {visibleSignals.map(signal => (
            <button
              type="button"
              key={signal.id}
              className={'signal-card signal-' + signal.color + (selectedSignals.includes(signal.id) ? ' is-selected' : '')}
              onClick={() => toggleValue(signal.id, selectedSignals, setSelectedSignals)}
              aria-pressed={selectedSignals.includes(signal.id)}
            >
              <span className="signal-card-top"><span className="signal-symbol">{signal.symbol}</span><span className="signal-card-check">{selectedSignals.includes(signal.id) ? '✓' : '+'}</span></span>
              <span className="signal-card-title">{signal.name}</span>
              <span className="signal-card-note">{signal.note}</span>
              <span className="signal-card-glow" />
            </button>
          ))}
          {visibleSignals.length === 0 && <p className="signal-no-results">No exact match yet. Your subject can be something entirely new.</p>}
        </div>
        <p className="signal-create-note">Something missing? New subjects and more specific interests can be added as the space grows.</p>
      </section>

      <section className="signal-intentions-section" id="intentions">
        <div className="signal-section-heading">
          <div>
            <p className="signal-eyebrow">A SUBJECT IS ONLY THE BEGINNING</p>
            <h2>What would you like <span>to do with it?</span></h2>
            <p className="signal-section-lead">The same interest can lead to different experiences. One person may want to talk; another may want to play, make, learn, or ask.</p>
          </div>
        </div>
        <div className="intention-grid">
          {intentions.map(item => (
            <button
              type="button"
              key={item.id}
              className={'intention-card' + (selectedIntentions.includes(item.id) ? ' is-selected' : '')}
              onClick={() => toggleValue(item.id, selectedIntentions, setSelectedIntentions)}
              aria-pressed={selectedIntentions.includes(item.id)}
            >
              <span className="intention-symbol">{item.symbol}</span>
              <span className="intention-copy"><strong>{item.title}</strong><small>{item.description}</small></span>
              <span className="intention-check">{selectedIntentions.includes(item.id) ? '✓' : '+'}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="signal-next-step">
        <div className="next-step-light" aria-hidden="true" />
        <p className="signal-eyebrow">THE IDEA BEHIND SI</p>
        <h2>First, discover what<br /><span>brings us together.</span></h2>
        <p>Later, these signals can help Si reveal people with shared interests, complementary questions, or a desire to do something together. Not just who is similar — but who could create an interesting exchange.</p>
        <div className="next-step-flow"><span>INTEREST</span><i>→</i><span>EXCHANGE</span><i>→</i><span>CONNECTION</span></div>
      </section>

      <footer className="signal-footer">
        <Link className="home-two-brand" href="/">Si<span className="brand-point">.</span></Link>
        <span>A space shaped by what people bring into it.</span>
        <div><Link href="/choose/">Switch home</Link><Link href="/platform/">Home Page 1</Link></div>
      </footer>
    </main>
  );
}
