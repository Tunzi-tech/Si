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
  const [search, setSearch] = useState('');
  const [selectedIntentions, setSelectedIntentions] = useState([]);
  const [selectedInterests, setSelectedInterests] = useState(() => signals.map(signal => signal.id));
  const [interestPickerOpen, setInterestPickerOpen] = useState(false);
  const [interestSearch, setInterestSearch] = useState('');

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

  function toggleInterest(id) {
    setSelectedInterests(current =>
      current.includes(id) ? current.filter(item => item !== id) : [...current, id]
    );
  }

  function toggleIntention(id) {
    setSelectedIntentions(current =>
      current.includes(id) ? current.filter(item => item !== id) : [...current, id]
    );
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
        <div className="chapter-brand-group">
          <span className="active-chapter-mark"><span>CHAPTER I</span><small className="chapter-title-stage"><span className="chapter-title-first">THE FIRST WAVE</span><span className="chapter-title-next">The New <em>Beginning.</em></span></small></span>
          <Link className="home-two-brand" href="/">Si<span className="brand-point">.</span></Link>
        </div>
        <nav className="signal-nav" aria-label="Main navigation">
          <a className="signal-nav-active" href="#your-signals">Discover</a>
          <a href="#your-direction">Your direction</a>
        </nav>
        <div className="signal-search-wrap signal-top-search">
          <span>⌕</span>
          <input
            aria-label="Search interests and subjects"
            value={search}
            onChange={event => setSearch(event.target.value)}
            placeholder="Search anything..."
          />
        </div>
        <div className="home-two-account">
          <span>{email}</span>
          <button className="home-two-button" onClick={signOut}>Sign out</button>
        </div>
      </header>

      <nav className="signal-action-subnav" aria-label="What would you like to do?">
        <span className="signal-action-label">WHAT WOULD YOU LIKE TO DO?</span>
        <div className="signal-action-options">
          {intentions.map(item => (
            <button
              type="button"
              key={item.id}
              className={'signal-action-option' + (selectedIntentions.includes(item.id) ? ' is-selected' : '')}
              onClick={() => toggleIntention(item.id)}
              aria-pressed={selectedIntentions.includes(item.id)}
              title={item.description}
            >
              <span>{item.symbol}</span>
              {item.title}
              <i>{selectedIntentions.includes(item.id) ? '✓' : '+'}</i>
            </button>
          ))}
        </div>
      </nav>

      <aside className="signal-interest-sidebar" aria-label="Your interests">
        <div className="signal-sidebar-heading">
          <span className="signal-sidebar-orbit">◉</span>
          <span>YOUR INTERESTS</span>
        </div>
        <p className="signal-sidebar-caption">Choose where to go</p>
        <nav className="signal-interest-list">
          {signals.filter(signal => selectedInterests.includes(signal.id)).map(signal => (
            <Link key={signal.id} href={'/space/' + signal.id + '/'} className={'signal-interest-link signal-interest-' + signal.color}>
              <span>{signal.symbol}</span>
              <span>{signal.name}</span>
              <i>↗</i>
            </Link>
          ))}
        </nav>
        <button type="button" className="signal-add-interest" onClick={() => setInterestPickerOpen(true)}>
          <span>＋</span> Add interests
        </button>
        <div className="signal-sidebar-foot">INTERESTS CAN CHANGE</div>
      </aside>

      {interestPickerOpen && (
        <div className="signal-interest-modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setInterestPickerOpen(false); }}>
          <section className="signal-interest-picker" role="dialog" aria-modal="true" aria-labelledby="signal-interest-picker-title">
            <div className="signal-interest-picker-heading">
              <div>
                <p className="signal-eyebrow">MAKE THIS SPACE YOURS</p>
                <h2 id="signal-interest-picker-title">Add your interests</h2>
                <p>Choose the subjects you want to see in your sidebar. You can change them whenever you like.</p>
              </div>
              <button type="button" className="signal-interest-picker-close" onClick={() => setInterestPickerOpen(false)} aria-label="Close interest selector">×</button>
            </div>
            <label className="signal-interest-picker-search">
              <span>⌕</span>
              <input value={interestSearch} onChange={event => setInterestSearch(event.target.value)} placeholder="Find an interest..." autoFocus />
            </label>
            <div className="signal-interest-picker-list">
              {signals.filter(signal => (signal.name + ' ' + signal.note).toLowerCase().includes(interestSearch.toLowerCase())).map(signal => (
                <button type="button" key={signal.id} onClick={() => toggleInterest(signal.id)} className={'signal-interest-choice signal-interest-' + signal.color + (selectedInterests.includes(signal.id) ? ' is-selected' : '')} aria-pressed={selectedInterests.includes(signal.id)}>
                  <span className="signal-interest-choice-symbol">{signal.symbol}</span>
                  <span><b>{signal.name}</b><small>{signal.note}</small></span>
                  <i>{selectedInterests.includes(signal.id) ? '✓' : '+'}</i>
                </button>
              ))}
              {signals.filter(signal => (signal.name + ' ' + signal.note).toLowerCase().includes(interestSearch.toLowerCase())).length === 0 && <p className="signal-interest-no-match">No interests match that search yet.</p>}
            </div>
            <div className="signal-interest-picker-footer">
              <span>{selectedInterests.length} selected</span>
              <button type="button" onClick={() => setInterestPickerOpen(false)}>Done</button>
            </div>
          </section>
        </div>
      )}

      <div className="signal-discovery-layout">
      <section className="signal-section" id="your-signals">
        <div className="signal-section-heading">
          <div>
            <p className="signal-eyebrow">FIND YOUR STARTING POINT</p>
            <h2>Things that <span>pull you in.</span></h2>
            <p className="signal-section-lead">Choose a subject to enter. Each one opens a living space to explore, exchange ideas, ask questions, meet people, and discover things happening together.</p>
          </div>
        </div>

        <div className="signal-card-grid">
          {visibleSignals.map(signal => (
            <Link
              key={signal.id}
              href={'/space/' + signal.id + '/'}
              className={'signal-card signal-card-link signal-' + signal.color}
              aria-label={'Enter the ' + signal.name + ' space'}
            >
              <span className="signal-card-top"><span className="signal-symbol">{signal.symbol}</span><span className="signal-card-check">↗</span></span>
              <span className="signal-card-title">{signal.name}</span>
              <span className="signal-card-note">{signal.note}</span>
              <span className="signal-card-glow" />
              <span className="signal-enter-label">ENTER SPACE</span>
            </Link>
          ))}
          {visibleSignals.length === 0 && <p className="signal-no-results">No exact match yet. Your subject can be something entirely new.</p>}
        </div>
        <p className="signal-create-note">Something missing? New subjects and more specific interests can be added as the space grows.</p>
      </section>
      <section className="signal-direction-empty" id="your-direction" aria-label="Your direction">
        <span className="signal-direction-mark">↗</span>
        <p className="signal-eyebrow">YOUR DIRECTION</p>
        <div className="signal-direction-line" />
      </section>
      </div>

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
