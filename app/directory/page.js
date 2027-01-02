'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { supabase } from '../../lib/supabase';

const spaces = [
  { name: 'Philosophy', slug: 'philosophy', detail: 'Ideas, meaning, ethics, and different ways to see life.', kind: 'Space', symbol: '◉' },
  { name: 'Games', slug: 'games', detail: 'Play, discover, compete, and build together.', kind: 'Space', symbol: '✳' },
  { name: 'Colors & visual worlds', slug: 'colors', detail: 'Art, design, images, and visual expression.', kind: 'Space', symbol: '◌' },
  { name: 'Science & discovery', slug: 'science', detail: 'Understand how things work and what is possible.', kind: 'Space', symbol: '⌁' },
  { name: 'Music & sound', slug: 'music', detail: 'Listen, exchange, create, and discover sounds.', kind: 'Space', symbol: '♫' },
  { name: 'Life questions', slug: 'life', detail: 'Experiences, choices, relationships, and everyday life.', kind: 'Space', symbol: '✧' },
];

const categories = [
  { id: 'all', label: 'Everything', intro: 'A shared map of what people, groups, and ideas are bringing into Si.' },
  { id: 'spaces', label: 'Spaces', intro: 'Open areas for exploring broad interests and meeting around them.' },
  { id: 'subjects', label: 'Subjects', intro: 'Specific subjects created by members. Join to participate or save one for later.' },
  { id: 'people', label: 'People', intro: 'Discover people, their interests, experiences, and ways they want to connect.' },
  { id: 'organizations', label: 'Organizations', intro: 'Companies, associations, institutions, collectives, and other groups.' },
  { id: 'projects', label: 'Projects', intro: 'Ideas and initiatives taking shape through shared effort.' },
  { id: 'activities', label: 'Activities & events', intro: 'Conversations, rooms, meetups, challenges, events, and things to do together.' },
];

export default function DirectoryPage() {
  const [active, setActive] = useState('all');
  const [search, setSearch] = useState('');
  const [subjects, setSubjects] = useState([]);
  const [status, setStatus] = useState('Loading directory…');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    async function load() {
      if (!supabase) {
        setStatus('Directory access is not configured.');
        return;
      }
      const { data: sessionData } = await supabase.auth.getSession();
      if (!alive) return;
      if (!sessionData.session) {
        window.location.replace('/Si/login/');
        return;
      }
      const user = sessionData.session.user;
      const { data: member, error: memberError } = await supabase
        .from('members').select('status').eq('user_id', user.id).maybeSingle();
      if (!alive) return;
      if (memberError || !member || member.status !== 'approved') {
        setStatus('Your Si membership is not approved yet.');
        return;
      }
      const { data, error } = await supabase
        .from('si_subjects').select('id,title,description,category,creator_name')
        .eq('status', 'published').order('created_at', { ascending: false }).limit(100);
      if (!alive) return;
      if (error) {
        setStatus('Subjects are temporarily unavailable. Please check the Si subjects database setup.');
      } else {
        setSubjects(data || []);
        setStatus('');
        setReady(true);
      }
    }
    load();
    return () => { alive = false; };
  }, []);

  const selectedCategory = categories.find(item => item.id === active) || categories[0];
  const normalized = search.trim().toLowerCase();
  const visibleSpaces = spaces.filter(item => (item.name + ' ' + item.detail).toLowerCase().includes(normalized));
  const visibleSubjects = subjects.filter(item => (item.title + ' ' + (item.description || '') + ' ' + (item.category || '') + ' ' + (item.creator_name || '')).toLowerCase().includes(normalized));
  const showSpaces = active === 'all' || active === 'spaces';
  const showSubjects = active === 'all' || active === 'subjects';
  const emptyCategories = ['people', 'organizations', 'projects', 'activities'];
  const showComing = active === 'all' ? emptyCategories : emptyCategories.includes(active) ? [active] : [];
  const categoryName = id => categories.find(item => item.id === id)?.label || id;

  if (!ready) {
    return <main className="si-directory-page"><p className="si-directory-kicker">SI / DIRECTORY</p><h1>Directory<span>.</span></h1><p className="si-directory-status">{status}</p></main>;
  }

  return (
    <main className="si-directory-page">
      <header className="si-directory-header">
        <Link href="/home-2/" className="si-directory-back">← Back to Home Page 2</Link>
        <p className="si-directory-kicker">EXPLORE WHAT IS TAKING SHAPE</p>
        <h1>A directory of <em>possibilities.</em></h1>
        <p className="si-directory-lead">Find spaces to enter, subjects to follow, people to meet, organizations to discover, projects to support, and activities to join.</p>
        <label className="si-directory-search"><span>⌕</span><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search the directory…" /></label>
      </header>

      <nav className="si-directory-categories" aria-label="Directory categories">
        {categories.map(item => <button key={item.id} type="button" className={active === item.id ? 'is-active' : ''} onClick={() => setActive(item.id)}>{item.label}</button>)}
      </nav>

      <section className="si-directory-content">
        <div className="si-directory-section-heading">
          <div><p className="si-directory-kicker">THE DIRECTORY</p><h2>{selectedCategory.label}</h2><p>{selectedCategory.intro}</p></div>
          <span>{(showSpaces ? visibleSpaces.length : 0) + (showSubjects ? visibleSubjects.length : 0)} available</span>
        </div>

        {showSpaces && (
          <section className="si-directory-group">
            <h3>Spaces</h3>
            <div className="si-directory-grid">
              {visibleSpaces.map(item => <Link href={'/space/' + item.slug + '/'} className="si-directory-card" key={item.slug}>
                <span className="si-directory-card-symbol">{item.symbol}</span><small>SPACE</small><h4>{item.name}</h4><p>{item.detail}</p><b>Enter space <i>↗</i></b>
              </Link>)}
              {visibleSpaces.length === 0 && <p className="si-directory-empty">No spaces match this search.</p>}
            </div>
          </section>
        )}

        {showSubjects && (
          <section className="si-directory-group">
            <h3>Member-created subjects</h3>
            <div className="si-directory-grid">
              {visibleSubjects.map(item => <article className="si-directory-card" key={item.id}>
                <small>{item.category || 'COMMUNITY SUBJECT'}{item.creator_name ? ' · BY ' + item.creator_name : ''}</small>
                <h4>{item.title}</h4><p>{item.description || 'A subject opened by a member of Si.'}</p>
                <Link href="/home-2/#your-signals">Find and join this subject <i>↗</i></Link>
              </article>)}
              {visibleSubjects.length === 0 && <p className="si-directory-empty">No published member-created subjects match this search yet.</p>}
            </div>
          </section>
        )}

        {showComing.map(id => <section className="si-directory-group" key={id}>
          <h3>{categoryName(id)}</h3>
          <div className="si-directory-coming">
            <span>{id === 'people' ? '◎' : id === 'organizations' ? '▤' : id === 'projects' ? '⌁' : '◷'}</span>
            <div><h4>{id === 'people' ? 'People and connections' : id === 'organizations' ? 'Organizations and collectives' : id === 'projects' ? 'Projects and initiatives' : 'Activities, rooms, and events'}</h4>
              <p>{id === 'people' ? 'Member profiles and connection preferences will appear here.' : id === 'organizations' ? 'Verified organization and entity pages will appear here.' : id === 'projects' ? 'Published projects and initiatives will appear here.' : 'Published activities, challenges, meetups, and events will appear here.'}</p>
            </div>
            <span className="si-directory-coming-label">DIRECTORY SECTION</span>
          </div>
        </section>)}
      </section>
      <footer className="si-directory-footer"><Link href="/home-2/">← Return to Si</Link><span>A directory shaped by what people bring into it.</span></footer>
    </main>
  );
}
