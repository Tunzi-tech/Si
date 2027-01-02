'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '../../lib/supabase';
import CommunitySubjects from '../../components/CommunitySubjects';

const signals = [
  { id: 'philosophy', name: 'Philosophy', note: 'Ideas, meaning, and different ways to see life', color: 'violet', symbol: '◉' },
  { id: 'games', name: 'Games', note: 'Play, discover, compete, or build something together', color: 'orange', symbol: '✳' },
  { id: 'colors', name: 'Colors & visual worlds', note: 'Aesthetics, design, images, and visual expression', color: 'pink', symbol: '◌' },
  { id: 'science', name: 'Science & discovery', note: 'Understand how things work and what is possible', color: 'cyan', symbol: '⌁' },
  { id: 'music', name: 'Music & sound', note: 'Listen, exchange, create, and discover sounds', color: 'blue', symbol: '♫' },
  { id: 'life', name: 'Life questions', note: 'Experiences, choices, relationships, and everyday life', color: 'gold', symbol: '✧' },
];

const interestOptions = [
  ...signals.map(signal => ({ ...signal, category: 'Spaces' })),
  ...[
    ['philosophy','Meaning & purpose','Existence, purpose, and what makes life meaningful'],
    ['philosophy','Ethics & morality','Values, responsibility, fairness, and right or wrong'],
    ['philosophy','Identity & self','Who we are, how we change, and how we understand ourselves'],
    ['philosophy','Ways of thinking','Logic, reasoning, perspectives, and critical thinking'],
    ['philosophy','Consciousness & mind','Awareness, perception, memory, and the mind'],
    ['philosophy','Knowledge & truth','Beliefs, evidence, uncertainty, and understanding'],
    ['philosophy','Society & philosophy','How people live together and shape societies'],
    ['philosophy','Existential questions','Freedom, choice, time, death, and existence'],
    ['games','Co-op & multiplayer','Playing and collaborating with other people'],
    ['games','Indie games','Independent games and original experiences'],
    ['games','Game design','Mechanics, worlds, systems, and player experience'],
    ['games','Game development','Building games, tools, and interactive projects'],
    ['games','Tabletop & board games','Board games, role-playing, and shared play'],
    ['games','Competitive games','Strategy, competition, and improving skills'],
    ['games','Game worlds & stories','Characters, narratives, and worldbuilding'],
    ['colors','Graphic design','Visual communication, layout, and typography'],
    ['colors','Digital art','Illustration, painting, and digital creation'],
    ['colors','Photography','Images, composition, light, and visual stories'],
    ['colors','Architecture & spaces','Buildings, interiors, and environments'],
    ['colors','Fashion & style','Clothing, expression, materials, and trends'],
    ['colors','Animation & motion','Moving images, motion design, and visual effects'],
    ['colors','3D & virtual worlds','3D art, modelling, and immersive spaces'],
    ['science','Physics','Matter, energy, forces, and the universe'],
    ['science','Biology & living systems','Life, organisms, cells, and ecosystems'],
    ['science','Chemistry','Elements, reactions, and materials'],
    ['science','Astronomy & space','Planets, stars, galaxies, and space exploration'],
    ['science','Mathematics','Numbers, structures, patterns, and problem solving'],
    ['science','Technology & engineering','Tools, inventions, machines, and systems'],
    ['science','Earth & environment','Climate, geology, nature, and sustainability'],
    ['science','Neuroscience','The brain, nervous system, and behaviour'],
    ['science','Scientific discovery','Research, experiments, and new questions'],
    ['music','Music discovery','Finding artists, genres, and sounds'],
    ['music','Music creation','Writing, composing, and producing music'],
    ['music','Instruments','Learning, playing, and discussing instruments'],
    ['music','Electronic music','Synthesis, electronic sounds, and production'],
    ['music','Live music','Concerts, performances, and music gatherings'],
    ['music','Sound design','Audio experiences, effects, and soundscapes'],
    ['music','Music theory','Rhythm, harmony, melody, and structure'],
    ['life','Personal growth','Learning, change, habits, and development'],
    ['life','Relationships','Friendship, family, connection, and communication'],
    ['life','Daily life','Routines, experiences, and everyday discoveries'],
    ['life','Work & careers','Work life, professions, and career paths'],
    ['life','Education & learning','Learning methods, knowledge, and teaching'],
    ['life','Culture & traditions','Cultural experiences, customs, and heritage'],
    ['life','Travel & places','Places, journeys, and local discoveries'],
    ['life','Health & wellbeing','Wellbeing, balance, movement, and self-care'],
    ['life','Food & cooking','Food culture, recipes, and cooking'],
    ['life','Nature & outdoor life','Animals, plants, landscapes, and outdoor activities'],
    ['life','Community & society','Communities, social questions, and collective life'],
  ].map(([space, name, note]) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    space,
    category: 'Subjects',
    name,
    note,
    color: signals.find(signal => signal.id === space).color,
    symbol: signals.find(signal => signal.id === space).symbol,
  })),
  ...[
    ['life','Sports & movement','Play, train, follow sports, and move together','Activities'],
    ['life','Writing & reading','Write, read, exchange stories, and explore ideas','Activities'],
    ['science','Research & experimentation','Investigate questions and test ideas','Activities'],
    ['colors','Making & creating','Make things, build, design, and experiment','Activities'],
    ['life','Volunteering','Give time, skills, and support to shared efforts','Activities'],
    ['life','Environment','Nature, climate, conservation, and sustainable living','Causes'],
    ['life','Education for all','Access to learning, knowledge, and opportunity','Causes'],
    ['life','Community wellbeing','Stronger, healthier, more connected communities','Causes'],
    ['life','Equality & fairness','Fairness, inclusion, rights, and opportunity','Causes'],
    ['science','Technology','Digital tools, computing, and emerging technologies','Fields'],
    ['colors','Art & design','Creative practice, visual culture, and design','Fields'],
    ['life','Business & entrepreneurship','Organizations, ideas, and building ventures','Fields'],
    ['science','Biological sciences','Living systems, organisms, and life processes','Fields'],
    ['philosophy','Meaning of progress','What progress means and who it serves','Questions'],
    ['philosophy','How should we live?','Choices, values, and ways of living','Questions'],
    ['life','How do communities form?','Belonging, cooperation, and collective life','Questions'],
    ['science','How does the universe work?','The principles and mysteries of the universe','Questions'],
    ['life','Learn something together','Shared learning, practice, and discovery','Things to do'],
    ['life','Collaborate on an idea','Find others and move an idea forward','Things to do'],
    ['life','Meet people nearby','Discover local people and activities','Things to do'],
    ['life','Start a project','Turn an interest into something tangible','Things to do'],
    ['philosophy','Ethics','Values, responsibility, fairness, and right or wrong','Subjects'],
    ['life','Psychology','Behaviour, emotion, thought, and the human mind','Subjects'],
    ['science','Astronomy','Stars, planets, galaxies, and the wider universe','Subjects'],
    ['games','Game design','Mechanics, worlds, systems, and player experience','Subjects'],
    ['life','Sports','Movement, games, training, and competition','Activities'],
    ['life','Writing','Writing, reading, and sharing stories','Activities'],
    ['science','Research','Investigating questions and developing knowledge','Activities'],
    ['colors','Creating','Making, building, designing, and experimenting','Activities'],
    ['life','Social justice','Rights, equality, fairness, and social change','Causes'],
    ['science','Biology','Living systems, organisms, and life processes','Fields'],
    ['philosophy','Meaning','Purpose, existence, and what makes life meaningful','Questions'],
    ['philosophy','Identity','Who we are and how we understand ourselves','Questions'],
    ['life','Society','How people live together and shape communities','Questions'],
    ['philosophy','Consciousness','Awareness, perception, and the nature of the mind','Questions'],
    ['life','Learning','Discovering knowledge and developing skills','Things to do'],
    ['life','Collaborating','Working with others on shared ideas','Things to do'],
    ['life','Exploring','Discovering subjects, places, and new experiences','Things to do'],
  ].map(([space, name, note, category]) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    space,
    category,
    name,
    note,
    color: signals.find(signal => signal.id === space).color,
    symbol: signals.find(signal => signal.id === space).symbol,
  })),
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
  const [currentUserId, setCurrentUserId] = useState('');
  const [subjectMemberships, setSubjectMemberships] = useState([]);
  const [avatarUrl, setAvatarUrl] = useState('');
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedIntentions, setSelectedIntentions] = useState([]);
  const [selectedInterests, setSelectedInterests] = useState(() => interestOptions.filter(interest => interest.category === 'Spaces' || ['Ethics', 'Psychology', 'Astronomy', 'Game design', 'Sports', 'Writing', 'Research', 'Creating', 'Environment', 'Education for all', 'Social justice', 'Technology', 'Art & design', 'Business & entrepreneurship', 'Biology', 'Meaning', 'Identity', 'Society', 'Consciousness', 'Volunteering', 'Learning', 'Collaborating', 'Exploring'].includes(interest.name)).map(interest => interest.id));
  const [interestsInSidebar, setInterestsInSidebar] = useState(false);
  const [interestPickerOpen, setInterestPickerOpen] = useState(false);
  const [interestSearch, setInterestSearch] = useState('');
  const [liveTime, setLiveTime] = useState(() => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }));
  const [showLiveTime, setShowLiveTime] = useState(false);

  useEffect(() => {
    const updateTime = () => setLiveTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }));
    updateTime();
    const clock = window.setInterval(updateTime, 1000);
    const transition = window.setInterval(() => setShowLiveTime(current => !current), 6500);
    return () => { window.clearInterval(clock); window.clearInterval(transition); };
  }, []);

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
      setCurrentUserId(user.id);
      setAvatarUrl(user.user_metadata?.avatar_url || user.user_metadata?.picture || '');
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
        <h1 className="choice-title">See<span className="brand-blue-a">a</span>.</h1>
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
          <Link className="home-two-brand" href="/">See<span className="brand-blue-a">a</span><span className="brand-point">.</span></Link>
        </div>
        <nav className="signal-nav" aria-label="Main navigation">
          <a className="signal-nav-active" href="#home-discover">Discover</a>
          <a href="#your-signals">Spaces</a>
          <a href="#rooms">Rooms</a>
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
        <div className="signal-search-shortcuts" aria-label="Quick links">
          <a href="#your-signals">Subjects <i>↗</i></a>
          <a href="#your-direction">Causes <i>↗</i></a>
          <a href="/communities/">Communities <i>↗</i></a>
        </div>
        <div className="home-two-account signal-account">
          <button
            type="button"
            className="signal-account-avatar"
            onClick={() => setAccountMenuOpen(current => !current)}
            aria-label="Open account menu"
            aria-expanded={accountMenuOpen}
          >
            {avatarUrl ? <img src={avatarUrl} alt="Your profile" referrerPolicy="no-referrer" /> : <span>{(email || 'S').slice(0, 1).toUpperCase()}</span>}
          </button>
          {accountMenuOpen && (
            <div className="signal-account-menu">
              <span>{email}</span>
              <button type="button" onClick={signOut}>Sign out</button>
            </div>
          )}
        </div>
      </header>

      <nav className="signal-action-subnav" aria-label="To do today">
        <span className={"signal-action-label" + (showLiveTime ? " is-clock" : "")} aria-live="polite"><span className="signal-action-question">WHAT WOULD YOU LIKE TO DO TODAY?</span><span className="signal-action-clock" aria-label="Current local time">{liveTime}</span></span>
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
        <div className="signal-go-to">
          <span>EITHER</span>
          <a href="#your-signals">Calls <i>↗</i></a>
          <a href="#your-direction">Your direction <i>↗</i></a>
        </div>
      </nav>

      <aside className="signal-interest-sidebar" id="your-interests-sidebar" aria-label="Explore spaces and your interests">
        <section className="signal-sidebar-invitation">
          <p>START SOMEWHERE</p>
          <h2>Something here<br /><em>might pull you in.</em></h2>
          <span>Explore spaces shaped by subjects, questions, and things people want to do together.</span>
          <a href="#your-signals">Explore spaces <i>↗</i></a>
        </section>
        <div className="signal-sidebar-divider" />
        <div className="signal-sidebar-heading">
          <span className="signal-sidebar-orbit">◉</span>
          <span>YOUR INTERESTS</span>
        </div>
        <p className="signal-sidebar-caption">{interestsInSidebar ? 'Your selected directions' : 'Open Your direction to see your interests'}</p>
        {interestsInSidebar && (
          <>
            <nav className="signal-interest-list">
              {['Spaces', 'Activities', 'Causes', 'Fields', 'Questions', 'Things to do'].map(category => {
                const items = interestOptions.filter(interest => interest.category === category && selectedInterests.includes(interest.id));
                return items.length ? (
                  <section className="signal-interest-group" key={category}>
                    <h3>{category}</h3>
                    {items.map(signal => (
                      <Link key={signal.id} href={'/space/' + (signal.space || signal.id) + '/' + (signal.category === 'Spaces' ? '' : '?topic=' + encodeURIComponent(signal.name) + '#space-topics')} className={'signal-interest-link signal-interest-' + signal.color}>
                        <span>{signal.symbol}</span><span>{signal.name}</span><i>↗</i>
                      </Link>
                    ))}
                  </section>
                ) : null;
              })}
              {selectedInterests.length === 0 && <p className="signal-sidebar-empty">No interests selected yet.</p>}
            </nav>
            <button type="button" className="signal-add-interest" onClick={() => setInterestPickerOpen(true)}>
              <span>＋</span> Add interests
            </button>
          </>
        )}
        <div className="signal-sidebar-directory">
          <Link href="/directory/"><span>▦</span> Open directory <i>↗</i></Link>
        </div>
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
              {['Spaces', 'Subjects', 'Activities', 'Causes', 'Fields', 'Questions', 'Things to do'].map(category => {
                const items = interestOptions.filter(signal => signal.category === category && (signal.name + ' ' + signal.note).toLowerCase().includes(interestSearch.toLowerCase()));
                return items.length ? (
                  <section className="signal-picker-group" key={category}>
                    <h3>{category}</h3>
                    {items.map(signal => (
                      <button type="button" key={signal.id} onClick={() => toggleInterest(signal.id)} className={'signal-interest-choice signal-interest-' + signal.color + (selectedInterests.includes(signal.id) ? ' is-selected' : '')} aria-pressed={selectedInterests.includes(signal.id)}>
                        <span className="signal-interest-choice-symbol">{signal.symbol}</span>
                        <span><b>{signal.name}</b><small>{signal.note}</small></span>
                        <i>{selectedInterests.includes(signal.id) ? '✓' : '+'}</i>
                      </button>
                    ))}
                  </section>
                ) : null;
              })}
              {interestOptions.filter(signal => (signal.name + ' ' + signal.note).toLowerCase().includes(interestSearch.toLowerCase())).length === 0 && <p className="signal-interest-no-match">No interests match that search yet.</p>}
            </div>
            <div className="signal-interest-picker-footer">
              <span>{selectedInterests.length} selected</span>
              <button type="button" onClick={() => setInterestPickerOpen(false)}>Done</button>
            </div>
          </section>
        </div>
      )}

      <div className="signal-discovery-layout" id="home-discover">
      <section className="signal-section" id="your-signals">
        <div className="signal-section-heading">
          <div>
            <p className="signal-eyebrow">FIND YOUR STARTING POINT</p>
            <h2>Things that <span>pull you in.</span></h2>
            <p className="signal-section-lead">Choose a subject to enter. Each one opens a living space to explore, exchange ideas, ask questions, meet people, and discover things happening together.</p>
          </div>
        </div>

        <CommunitySubjects userId={currentUserId} search={search} memberships={subjectMemberships} onMembershipsChange={setSubjectMemberships} />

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
        <div className="signal-direction-intro">
          <h2>A place for what you want to <em>keep close.</em></h2>
          <p>Collect the parts of Si that matter to you. Subjects to explore, communities to belong to, people to meet, causes to follow, and opportunities to return to. Your direction becomes your personal inventory across the platform.</p>
        </div>
        <div className="signal-direction-inventory">
          {[
            { name: 'Causes', icon: '◎', detail: 'Causes you care about and want to follow', href: '/directory/' },
            { name: 'Calls', icon: '↗', detail: 'Invitations, requests, and opportunities to respond to', href: '/directory/' },
            { name: 'Subjects', icon: '⌕', detail: 'Subjects you want to explore or participate in', href: '#your-signals', count: subjectMemberships.length },
            { name: 'Spaces', icon: '◉', detail: 'Spaces you want to keep within reach', href: '#your-signals' },
            { name: 'Communities', icon: '✳', detail: 'Communities you want to be part of', href: '/communities/' },
            { name: 'People', icon: '◌', detail: 'People you want to connect with', href: '/directory/' },
            { name: 'Organizations', icon: '▤', detail: 'Organizations whose work you want to follow', href: '/directory/' },
            { name: 'Projects', icon: '⌘', detail: 'Projects you may want to support or contribute to', href: '/directory/' },
            { name: 'Activities & events', icon: '▷', detail: 'Things happening that you may want to take part in', href: '#events' },
          ].map(item => (
            <Link href={item.href} className="signal-inventory-card" key={item.name}>
              <span className="signal-inventory-icon">{item.icon}</span>
              <span className="signal-inventory-copy"><b>{item.name}</b><small>{item.detail}</small></span>
              <span className="signal-inventory-status">{item.count ? item.count + ' saved / joined' : 'Explore'} <i>↗</i></span>
            </Link>
          ))}
        </div>
        <p className="signal-inventory-note">Your inventory can grow as you discover more of Si. Start with one thing that matters to you.</p>
        <button
          type="button"
          className={'signal-direction-interest-toggle' + (interestsInSidebar ? ' is-active' : '')}
          onClick={() => setInterestsInSidebar(current => !current)}
          aria-expanded={interestsInSidebar}
          aria-controls="your-interests-sidebar"
        >
          <span>◉</span>
          Your interests
          <i>{interestsInSidebar ? '−' : '+'}</i>
        </button>
        {interestsInSidebar && (
          <div className="signal-direction-interest-subitems" aria-label="Your selected interest categories">
            {['Spaces', 'Subjects', 'Activities', 'Causes', 'Fields', 'Questions', 'Things to do'].map(category => {
              const items = interestOptions.filter(interest => interest.category === category && selectedInterests.includes(interest.id));
              return items.length ? (
                <div className="signal-direction-interest-category" key={category}>
                  <span>{category}</span>
                  <div>
                    {items.map(interest => (
                      <Link
                        key={interest.id}
                        href={'/space/' + (interest.space || interest.id) + '/' + (interest.category === 'Spaces' ? '' : '?topic=' + encodeURIComponent(interest.name) + '#space-topics')}
                      >
                        {interest.name} <i>↗</i>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null;
            })}
          </div>
        )}
        {interestsInSidebar && subjectMemberships.length > 0 && (
          <div className="signal-direction-interest-subitems signal-direction-member-subjects">
            <div className="signal-direction-interest-category"><span>Subjects</span><div>
              <a href="#member-subjects">Your joined and saved subjects ({subjectMemberships.length}) <i>↗</i></a>
            </div></div>
          </div>
        )}
        <div className="signal-direction-line" />
      </section>
      </div>

      <section className="signal-hub-listing signal-hub-rooms" id="rooms">
        <div className="signal-hub-listing-heading">
          <div><p className="signal-eyebrow">COME TOGETHER</p><h2>Rooms that are <span>open.</span></h2><p>Small spaces to talk, play, listen, learn, or make something together.</p></div>
          <span className="signal-hub-listing-tag">ROOMS ACROSS SI</span>
        </div>
        <div className="signal-hub-listing-grid">
          {[
            {space:'philosophy',name:'The open question',detail:'Bring a thought. Explore different perspectives.',kind:'Conversation room'},
            {space:'games',name:'Looking for players',detail:'Find a team and start a co-op session.',kind:'Play together'},
            {space:'music',name:'Now playing together',detail:'Share tracks and discover unexpected sounds.',kind:'Listening room'},
          ].map(room => <Link className="signal-hub-listing-card" href={'/space/' + room.space + '/#rooms'} key={room.name}>
            <span>{room.kind}</span><h3>{room.name}</h3><p>{room.detail}</p><b>Enter this space <i>↗</i></b>
          </Link>)}
        </div>
        <p className="signal-hub-listing-note">Illustrative room examples. Open the subject space to explore its rooms.</p>
      </section>

      <section className="signal-hub-listing signal-hub-events" id="events">
        <div className="signal-hub-listing-heading">
          <div><p className="signal-eyebrow">BEYOND THE FEED</p><h2>Events to take <span>part in.</span></h2><p>Online gatherings and shared experiences that bring people together.</p></div>
          <span className="signal-hub-listing-tag">ONLINE + IN PERSON</span>
        </div>
        <div className="signal-hub-listing-grid">
          {[
            {space:'games',name:'Community co-op night',detail:'Meet players, choose a game, and play together.',kind:'Games'},
            {space:'science',name:'The science of everyday things',detail:'Bring a question and explore how things work.',kind:'Science & discovery'},
            {space:'music',name:'A journey through sound',detail:'A shared listening session and exchange.',kind:'Music & sound'},
          ].map(event => <Link className="signal-hub-listing-card" href={'/space/' + event.space + '/#events'} key={event.name}>
            <span>{event.kind}</span><h3>{event.name}</h3><p>{event.detail}</p><b>Explore event <i>↗</i></b>
          </Link>)}
        </div>
        <p className="signal-hub-listing-note">Illustrative event examples. Open a subject space for its event details.</p>
      </section>

      <section className="signal-next-step">
        <div className="next-step-light" aria-hidden="true" />
        <p className="signal-eyebrow">THE IDEA BEHIND SI</p>
        <h2>First, discover what<br /><span>brings us together.</span></h2>
        <p>Later, these signals can help Si reveal people with shared interests, complementary questions, or a desire to do something together. Not just who is similar — but who could create an interesting exchange.</p>
        <div className="next-step-flow"><span>INTEREST</span><i>→</i><span>EXCHANGE</span><i>→</i><span>CONNECTION</span></div>
      </section>

      <footer className="signal-footer">
        <Link className="home-two-brand" href="/">See<span className="brand-blue-a">a</span><span className="brand-point">.</span></Link>
        <span>A space shaped by what people bring into it.</span>
        <div><Link href="/choose/">Switch home</Link><Link href="/platform/">Home Page 1</Link></div>
      </footer>
    </main>
  );
}
