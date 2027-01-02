'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '../../../lib/supabase';

const spaces = {
  philosophy: {
    name: 'Philosophy', color: 'violet', symbol: '◉',
    tagline: 'Ideas become more interesting when we think through them together.',
    description: 'A place for questions, perspectives, thought experiments, and conversations about meaning, society, identity, and the way we see the world.',
    topics: ['Meaning & purpose', 'Ethics', 'Identity', 'Society', 'Ways of thinking'],
    rooms: [{ name: 'The open question', people: 12, detail: 'An easy place to enter a conversation', status: 'Open now' }, { name: 'Late-night thinking', people: 7, detail: 'Slow conversations, no rush', status: 'Starting soon' }, { name: 'Ideas in practice', people: 5, detail: 'Bring a thought and test it', status: 'Open now' }],
    events: [{ day: '18', month: 'DEC', name: 'Can we agree to disagree?', kind: 'Live group conversation', time: 'Today · 19:30' }, { day: '20', month: 'DEC', name: 'A question worth keeping', kind: 'Community circle', time: 'Sunday · 17:00' }],
    prompts: ['What belief have you changed your mind about?', 'Can a good question be more useful than an answer?', 'What makes a life meaningful?'],
    people: ['Maya', 'Youssef', 'Lina', 'Adam']
  },
  games: {
    name: 'Games', color: 'orange', symbol: '✳',
    tagline: 'Find your people. Start a game. Make something together.',
    description: 'Discover players, creative challenges, casual sessions, game nights, and people building playful experiences together.',
    topics: ['Co-op & multiplayer', 'Indie games', 'Game design', 'Challenges', 'Tabletop'],
    rooms: [{ name: 'Looking for players', people: 18, detail: 'Find a team for your next session', status: 'Open now' }, { name: 'Build & play lab', people: 9, detail: 'Share prototypes and test ideas', status: 'Open now' }, { name: 'Casual game lounge', people: 14, detail: 'Drop in and meet new players', status: 'Starting soon' }],
    events: [{ day: '18', month: 'DEC', name: 'Community co-op night', kind: 'Play together', time: 'Today · 20:00' }, { day: '21', month: 'DEC', name: 'Mini game jam', kind: 'Create in a team', time: 'Monday · 16:00' }],
    prompts: ['What game do you wish more people knew?', 'Looking for people to play with this week?', 'What would you build if you had a small team?'],
    people: ['Noah', 'Amira', 'Karim', 'Sami']
  },
  colors: {
    name: 'Colors & visual worlds', color: 'pink', symbol: '◌',
    tagline: 'A shared space for visual ideas, inspiration, and making.',
    description: 'Explore visual culture, design, photography, illustration, color, places, and the worlds people imagine and create.',
    topics: ['Visual inspiration', 'Design', 'Photography', 'Illustration', 'Creative projects'],
    rooms: [{ name: 'The inspiration wall', people: 11, detail: 'Share what catches your eye', status: 'Open now' }, { name: 'Make something together', people: 6, detail: 'A relaxed creative room', status: 'Open now' }, { name: 'Visual feedback circle', people: 8, detail: 'Thoughtful feedback, shared openly', status: 'Starting soon' }],
    events: [{ day: '19', month: 'DEC', name: 'One color, many worlds', kind: 'Creative challenge', time: 'Saturday · 15:00' }, { day: '22', month: 'DEC', name: 'Show your process', kind: 'Community showcase', time: 'Tuesday · 18:00' }],
    prompts: ['What image has stayed in your mind recently?', 'Which colors feel like home to you?', 'What are you currently making or imagining?'],
    people: ['Nour', 'Salma', 'Eli', 'Rim']
  },
  science: {
    name: 'Science & discovery', color: 'cyan', symbol: '⌁',
    tagline: 'Stay curious. Follow a question further than you planned.',
    description: 'A space to ask how things work, exchange discoveries, explore research, and learn with people from different backgrounds.',
    topics: ['Nature & space', 'Technology', 'Research', 'How things work', 'Future ideas'],
    rooms: [{ name: 'Ask the curious', people: 16, detail: 'Bring any question, big or small', status: 'Open now' }, { name: 'Discovery exchange', people: 8, detail: 'Interesting findings from everywhere', status: 'Open now' }, { name: 'Future possibilities', people: 10, detail: 'Explore what might become possible', status: 'Starting soon' }],
    events: [{ day: '18', month: 'DEC', name: 'The science of everyday things', kind: 'Open discussion', time: 'Today · 18:30' }, { day: '23', month: 'DEC', name: 'Curiosity session: space', kind: 'Guided exploration', time: 'Wednesday · 17:30' }],
    prompts: ['What have you always wanted to understand?', 'Which recent discovery surprised you?', 'What question could connect different fields?'],
    people: ['Ilyes', 'Meriem', 'Omar', 'Aya']
  },
  music: {
    name: 'Music & sound', color: 'blue', symbol: '♫',
    tagline: 'Listen together, discover new sounds, and find your next collaboration.',
    description: 'From listening circles and music discovery to creating, sharing sounds, discussing artists, and meeting people who hear the world differently.',
    topics: ['Music discovery', 'Listening together', 'Making music', 'Sound worlds', 'Artists & culture'],
    rooms: [{ name: 'Now playing together', people: 24, detail: 'A shared listening room', status: 'Open now' }, { name: 'Discover something new', people: 13, detail: 'Trade tracks and unexpected finds', status: 'Open now' }, { name: 'Studio corner', people: 6, detail: 'Ideas, experiments, collaboration', status: 'Starting soon' }],
    events: [{ day: '18', month: 'DEC', name: 'A journey through sound', kind: 'Group listening session', time: 'Today · 21:00' }, { day: '20', month: 'DEC', name: 'Bring one track, tell its story', kind: 'Listening circle', time: 'Sunday · 18:00' }],
    prompts: ['What song describes your day without explaining it?', 'What sound do you wish you could share?', 'Looking for someone to create or explore music with?'],
    people: ['Lea', 'Anis', 'Mina', 'Fares']
  },
  life: {
    name: 'Life questions', color: 'gold', symbol: '✧',
    tagline: 'Real experiences. Honest questions. Different ways of living.',
    description: 'A thoughtful space for everyday experiences, relationships, choices, work, change, and the questions that do not always have simple answers.',
    topics: ['Everyday life', 'Relationships', 'Personal growth', 'Work & direction', 'Experiences'],
    rooms: [{ name: 'A place to talk', people: 15, detail: 'Open conversation, listen or share', status: 'Open now' }, { name: 'Different perspectives', people: 9, detail: 'See a question from another angle', status: 'Open now' }, { name: 'Small steps circle', people: 7, detail: 'Ideas, encouragement, and reflection', status: 'Starting soon' }],
    events: [{ day: '19', month: 'DEC', name: 'The choices that shape us', kind: 'Community conversation', time: 'Saturday · 19:00' }, { day: '22', month: 'DEC', name: 'Stories from everyday life', kind: 'Listening circle', time: 'Tuesday · 20:00' }],
    prompts: ['What is something you understand differently now?', 'What makes a place feel welcoming?', 'What question are you carrying these days?'],
    people: ['Hana', 'Mehdi', 'Rania', 'Tarek']
  }
};

const topicGroups = {
  philosophy: [
    ['Meaning & purpose','Purpose, meaning of life, values, fulfilment, existence'],
    ['Ethics & morality','Right and wrong, responsibility, justice, moral dilemmas'],
    ['Identity & self','Personal identity, consciousness, selfhood, belonging'],
    ['Society & politics','Power, freedom, community, social structures, citizenship'],
    ['Ways of thinking','Logic, critical thinking, beliefs, bias, reasoning'],
    ['Knowledge & truth','What we know, evidence, reality, certainty, perception'],
    ['Mind & consciousness','Thought, emotion, awareness, memory, free will'],
    ['Love & relationships','Connection, friendship, care, intimacy, human bonds'],
    ['Life & death','Mortality, change, time, beginnings, endings'],
    ['Art & beauty','Aesthetics, creativity, taste, interpretation'],
    ['Technology & humanity','AI, progress, ethics of innovation, the future'],
    ['Spirituality & existence','Wonder, faith, nature of existence, the unknown']
  ],
  games: [
    ['Co-op & multiplayer','Team play, online co-op, shared worlds, party games'],
    ['Competitive & esports','Ranked play, tournaments, strategy, esports communities'],
    ['Casual & social games','Quick sessions, party games, friendly play'],
    ['Indie games','Independent releases, hidden gems, small studios'],
    ['PC gaming','PC games, platforms, setups, communities'],
    ['Console gaming','PlayStation, Xbox, Nintendo and console communities'],
    ['Mobile gaming','Mobile games, casual play, strategy and multiplayer'],
    ['Tabletop & board games','Board games, card games, role-playing and game nights'],
    ['Game discovery','Recommendations, reviews, new releases, gaming lists'],
    ['Game design','Mechanics, level design, storytelling, player experience'],
    ['Game development','Programming, engines, tools, production and publishing'],
    ['Streaming & creators','Live streams, streamers, content creation, communities'],
    ['Watch parties','Watching tournaments, streams, showcases together'],
    ['Speedrunning','Routes, records, practice, community events'],
    ['Mods & custom content','Mods, maps, skins, user-generated content'],
    ['Virtual worlds & sandbox','Building, simulation, open worlds, creative play'],
    ['Retro & arcade','Classic games, preservation, arcade culture'],
    ['Game audio & music','Soundtracks, sound design, game audio'],
    ['Challenges & game jams','Creative prompts, competitions, collaborative jams'],
    ['Looking for players','Find teammates, squads, guilds and regular groups'],
    ['Gaming hardware & setups','Controllers, keyboards, PCs, consoles and setups'],
    ['Narrative & roleplay','Story-rich games, roleplay, interactive fiction']
  ],
  colors: [
    ['Graphic & visual design','Identity, layouts, typography, posters'],
    ['Photography','Street, portrait, landscape, documentary'],
    ['Illustration & drawing','Digital art, sketching, painting, character art'],
    ['3D & digital worlds','3D art, animation, environments, rendering'],
    ['Architecture & spaces','Buildings, interiors, urban and spatial design'],
    ['Fashion & style','Clothing, styling, textiles, personal expression'],
    ['Film & visual storytelling','Cinema, video, editing, visual narratives'],
    ['Color & composition','Palettes, visual harmony, contrast, form'],
    ['Creative tools','Software, workflows, techniques, resources'],
    ['Art movements & culture','History, movements, artists, visual culture'],
    ['Creative challenges','Prompts, collaborations, practice, feedback'],
    ['Portfolios & projects','Showcase work, find collaborators, develop ideas']
  ],
  science: [
    ['Space & astronomy','Cosmos, planets, stars, exploration'],
    ['Physics','Matter, energy, forces, quantum ideas'],
    ['Biology & life','Living systems, evolution, cells, biodiversity'],
    ['Earth & climate','Geology, oceans, climate, environment'],
    ['Technology & computing','Computers, software, networks, emerging tech'],
    ['Artificial intelligence','Machine learning, AI applications, ethics'],
    ['Engineering & invention','Design, systems, robotics, making'],
    ['Mathematics','Patterns, numbers, logic, applied mathematics'],
    ['Psychology & behavior','Mind, learning, perception, behavior'],
    ['Health & human body','Human biology, neuroscience, wellbeing science'],
    ['Research & discoveries','Papers, experiments, breakthroughs, methods'],
    ['Future possibilities','Speculation grounded in science, emerging ideas']
  ],
  music: [
    ['Music discovery','New artists, genres, recommendations'],
    ['Listening together','Listening rooms, shared albums, themed sessions'],
    ['Music creation','Songwriting, composing, producing'],
    ['Instruments & practice','Guitar, piano, drums, voice and more'],
    ['Electronic & digital music','Electronic genres, synthesis, beatmaking'],
    ['Genres & scenes','Jazz, rock, hip-hop, classical, ambient and more'],
    ['Artists & culture','Artist stories, music history, scenes'],
    ['Sound design','Foley, soundscapes, field recording'],
    ['Live music & concerts','Gigs, festivals, concert meetups'],
    ['Music technology','DAWs, plugins, recording and studio setups'],
    ['Bands & collaboration','Find musicians, form groups, start projects'],
    ['Radio, podcasts & spoken audio','Audio shows, storytelling, voice']
  ],
  life: [
    ['Everyday experiences','Daily life, routines, small discoveries'],
    ['Relationships & friendship','Connection, communication, boundaries'],
    ['Personal growth','Learning, change, confidence, self-understanding'],
    ['Work & direction','Careers, purpose, transitions, work life'],
    ['Learning & education','Study, skills, curiosity, learning paths'],
    ['Culture & society','Communities, traditions, social change'],
    ['Home & lifestyle','Living spaces, habits, practical life'],
    ['Travel & places','Journeys, local discoveries, places to meet'],
    ['Wellbeing & balance','Rest, stress, energy, everyday balance'],
    ['Decisions & uncertainty','Choices, risk, change, difficult moments'],
    ['Creativity & hobbies','Interests, making, leisure, exploration'],
    ['Stories & perspectives','Life stories, lessons, different viewpoints']
  ]
};

const feed = [
  { type: 'CHALLENGE', author: 'Community prompt', initials: '✦', time: 'This week', title: 'Make something small with someone new.', body: 'Find one person in this space, exchange a playful idea, and turn it into a tiny shared experiment. Keep it simple and show what you discover.', replies: 6, tone: 'pink' },
  { type: 'QUESTION', author: 'Maya', initials: 'M', time: '8 min ago', title: 'Do we discover what we like, or do we learn to like what we discover?', body: 'I keep thinking about how much our environment shapes our taste. Curious how other people see this.', replies: 8, tone: 'violet' },
  { type: 'OPEN INVITATION', author: 'Youssef', initials: 'Y', time: '21 min ago', title: 'I would love to hear different perspectives on this.', body: 'I am opening a small conversation room later today. No preparation needed — just bring a thought or a question.', replies: 4, tone: 'cyan' },
  { type: 'SHARED DISCOVERY', author: 'Lina', initials: 'L', time: '46 min ago', title: 'Something interesting I came across', body: 'This made me look at a familiar subject from a completely different angle. What has changed your perspective recently?', replies: 12, tone: 'pink' }
];

export default function SubjectSpacePage({ subject }) {
  const space = spaces[subject];
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState('Checking your access…');
  const [email, setEmail] = useState('');
  const [joinedRooms, setJoinedRooms] = useState([]);
  const [goingEvents, setGoingEvents] = useState([]);
  const [draft, setDraft] = useState('');
  const [notice, setNotice] = useState('');
  const [showCreateRoom, setShowCreateRoom] = useState(false);
  const [roomTitle, setRoomTitle] = useState('');
  const [roomDescription, setRoomDescription] = useState('');
  const [roomMode, setRoomMode] = useState('Open room');
  const [customRooms, setCustomRooms] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState('');
  const [discoveryFilter, setDiscoveryFilter] = useState('All');
  const [savedItems, setSavedItems] = useState([]);
  const [participatingItems, setParticipatingItems] = useState([]);
  const [showActivityNav, setShowActivityNav] = useState(true);
  const [showPageNav, setShowPageNav] = useState(true);

  useEffect(() => {
    if (!supabase) { setStatus('Authentication is not configured.'); return; }
    let active = true;
    async function verifyAccess() {
      const { data, error } = await supabase.auth.getSession();
      if (!active) return;
      if (error || !data.session) { window.location.replace('/Si/login/'); return; }
      const user = data.session.user;
      const { data: member, error: memberError } = await supabase.from('members').select('status').eq('user_id', user.id).maybeSingle();
      if (!active) return;
      if (memberError) { setStatus('We could not verify your Si membership. Please refresh and try again.'); return; }
      if (!member || member.status !== 'approved') { setStatus('Your Si account is awaiting approval. Please contact an administrator.'); return; }
      setEmail(user.email || '');
      setStatus('');
      setReady(true);
    }
    verifyAccess();
    return () => { active = false; };
  }, []);

  const discoveryItems = [
    ...feed.map(item => ({ id: 'feed-' + item.title, category: item.type === 'CHALLENGE' ? 'Challenges' : item.type === 'QUESTION' ? 'Conversations' : item.type === 'OPEN INVITATION' ? 'Invitations' : 'Discoveries', type: item.type.replace('OPEN INVITATION', 'INVITATION'), title: item.title, detail: item.body, when: item.time, people: item.replies + ' responses', action: item.type === 'CHALLENGE' ? 'Participate' : 'Join conversation' })),
    ...(space?.rooms || []).map(room => ({ id: 'room-' + room.name, category: 'Rooms', type: 'OPEN ROOM', title: room.name, detail: room.detail, when: room.status, people: room.people + ' people here', action: 'Join room' })),
    ...customRooms.map(room => ({ id: 'room-' + room.name, category: 'Rooms', type: 'COMMUNITY ROOM', title: room.name, detail: room.detail, when: room.status, people: room.people + ' here', action: 'Join room' })),
    ...(space?.events || []).map(event => ({ id: 'event-' + event.name, category: 'Online events', type: 'ONLINE EVENT', title: event.name, detail: event.kind, when: event.time, people: 'Community gathering', action: 'Participate' })),
    { id: 'meetup-' + subject, category: 'Real-life meetups', type: 'IN-PERSON MEETUP', title: 'Meet people from ' + (space?.name || 'this space') + ' in real life', detail: 'A community meetup to continue a good conversation offline. Suggest a place, time, or activity with others.', when: 'Community-organised', people: 'Meet in person', action: 'I’m interested' },
    { id: 'collab-' + subject, category: 'Collaborations', type: 'SHARED ACTIVITY', title: 'Start something together', detail: 'Find people who want to explore an idea, create a small project, or learn by doing.', when: 'Open invitation', people: 'Find collaborators', action: 'Take part' }
  ];
  const discoveryFilters = ['All', 'Conversations', 'Rooms', 'Online events', 'Real-life meetups', 'Challenges', 'Invitations', 'Discoveries', 'Collaborations'];
  const visibleDiscoveryItems = discoveryFilter === 'All' ? discoveryItems : discoveryItems.filter(item => item.category === discoveryFilter);

  function createRoom(event) {
    event.preventDefault();
    if (!roomTitle.trim()) { setNotice('Give your room a name first.'); return; }
    setCustomRooms(old => [{ name: roomTitle.trim(), people: 1, detail: roomDescription.trim() || 'A new space to take part together', status: 'Open now', mode: roomMode }, ...old]);
    setRoomTitle(''); setRoomDescription(''); setRoomMode('Open room'); setShowCreateRoom(false);
    setNotice('Your room has been added to this preview. Connecting rooms to the shared Si community is the next step.');
  }

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    window.location.replace('/Si/');
  }

  if (!ready) return <main className="page"><p className="eyebrow">SI / COMMUNITY SPACE</p><h1 className="choice-title">Si</h1><p className="intro">{status}</p></main>;
  if (!space) return <main className="page"><p className="eyebrow">SI / SPACE NOT FOUND</p><h1 className="choice-title">Explore</h1><p className="intro">This space could not be found.</p><Link className="workspace-link" href="/home-2/">Return to discovery</Link></main>;

  function postPrompt() {
    if (!draft.trim()) { setNotice('Add a thought or question before sharing.'); return; }
    setNotice('Your draft is ready. Publishing will be connected when the community activity system is enabled.');
  }

  return (
    <main className={'community-space space-' + space.color}>
      <header className="community-header">
        <Link className="community-brand" href="/home-2/">Si<span>.</span></Link>
        <nav aria-label="Space navigation"><Link href="/home-2/">Discover</Link><a className="current" href="#activity">Community</a><a href="#rooms">Rooms</a><a href="#events">Events</a></nav>
        <div className="community-account"><span>{email}</span><button onClick={signOut}>Sign out</button></div>
      </header>

              <div className="space-activity-dock">
          <div className="space-activity-dock-heading">
            <div><p className="space-activity-sidebar-label">STEP INTO THIS SPACE</p><span>Find a way to take part — online or in the world around you.</span></div>
            <button type="button" className="space-activity-toggle" aria-expanded={showActivityNav} onClick={() => setShowActivityNav(value => !value)}>{showActivityNav ? 'Hide activities' : 'Explore activities'} <span>{showActivityNav ? '−' : '+'}</span></button>
          </div>
          {showActivityNav && <nav className="space-activity-dock-links" aria-label="Explore activities in this space">
            <button type="button" className="space-activity-nav-link" onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })}><span>◉</span><span>Online events</span><i>↗</i></button>
            <button type="button" className="space-activity-nav-link" onClick={() => { setDiscoveryFilter('Real-life meetups'); document.getElementById('activity')?.scrollIntoView({ behavior: 'smooth' }); }}><span>⌖</span><span>Real-life meetups</span><i>↗</i></button>
            <button type="button" className="space-activity-nav-link" onClick={() => { setDiscoveryFilter('Challenges'); document.getElementById('activity')?.scrollIntoView({ behavior: 'smooth' }); }}><span>✳</span><span>Challenges</span><i>↗</i></button>
            <button type="button" className="space-activity-nav-link" onClick={() => { setDiscoveryFilter('All'); document.getElementById('activity')?.scrollIntoView({ behavior: 'smooth' }); }}><span>⌁</span><span>Activities</span><i>↗</i></button>
          </nav>}
        </div>

      <aside className="space-page-dock" aria-label="Page contents">
        <div className="space-page-dock-heading">
          <div><p className="space-page-sidebar-label">ON THIS PAGE</p><span>Jump directly to any part of this space.</span></div>
          <button type="button" className="space-page-toggle" aria-expanded={showPageNav} onClick={() => setShowPageNav(value => !value)}>{showPageNav ? "Hide map" : "Page map"} <span>{showPageNav ? "−" : "+"}</span></button>
        </div>
        {showPageNav && <nav className="space-page-dock-links" aria-label="Sections on this page">
          <a href="#space-overview"><span>◈</span>Overview</a>
          <a href="#space-topics"><span>⌘</span>Explore topics</a>
          <a href="#events"><span>◉</span>Events & meetups</a>
          <a href="#rooms"><span>⌂</span>Open rooms</a>
          <a href="#activity"><span>⌁</span>Conversations & activities</a>
          <a href="#space-pulse"><span>✳</span>Space pulse</a>
          <a href="#space-challenges"><span>✦</span>Challenges</a>
          <a href="#space-questions"><span>?</span>Questions</a>
          <a href="#space-meetups"><span>⌖</span>Real-life meetups</a>
        </nav>}
      </aside>

      <div className="community-wrap">
        <div className="space-breadcrumb"><Link href="/home-2/">← All subjects</Link><span>/</span><span>{space.name}</span><span className="preview-label">SPACE PREVIEW</span></div>

        <section className="space-intro" id="space-overview">
          <div className="space-intro-copy">
            <p className="space-kicker"><i /> SI COMMUNITY SPACE</p>
            <div className="space-title-row"><span className="space-emblem">{space.symbol}</span><h1>{space.name}</h1></div>
            <div className="space-intro-actions"><a className="space-primary-action" href="#activity">Explore the conversations <span>↘</span></a><a className="space-secondary-action" href="#rooms">Find a room</a></div>
          </div>
          <section className="space-members-panel" aria-label="People in this space">
            <div className="space-members-heading"><span>PEOPLE IN THIS SPACE</span><b>↗</b></div>
            <p className="space-members-label">MEMBERS HERE</p>
            <div className="space-members-list">
              {space.people.map((person, index) => <div className="space-member-row" key={person}>
                <span className={'space-member-avatar member-tone-' + index}>{person.slice(0, 1)}</span>
                <span className="space-member-name">{person}</span>
                <span className="space-member-presence"><i /> In this space</span>
              </div>)}
            </div>
            <h3>Different people. Shared curiosity.</h3>
            <p className="space-members-caption">These people are here with you — exploring, exchanging, and taking part in the same space.</p>
          </section>
        </section>

        <section className="space-topic-explorer" id="space-topics" aria-label={space.name + ' topics'}>
          <div className="topic-explorer-heading"><div><p className="space-kicker">EXPLORE THE SUBJECT</p><h2>Find your corner of <span>{space.name}.</span></h2><p>Explore a specific area, or move between different interests whenever you like.</p></div><span>{topicGroups[subject]?.length || 0} AREAS TO EXPLORE</span></div>
          <div className="space-topic-grid">{(topicGroups[subject] || []).map(([topic, detail], index) => <button type="button" className={'space-topic-card ' + (selectedTopic === topic ? 'is-selected' : '')} key={topic} onClick={() => { setSelectedTopic(old => old === topic ? '' : topic); setNotice(''); }}><span className="topic-card-number">{String(index + 1).padStart(2,'0')}</span><strong>{topic}</strong><small>{detail}</small><i>Explore ↗</i></button>)}</div>
          {selectedTopic && <div className="selected-topic-bar"><span>YOUR CURRENT EXPLORATION</span><strong>{selectedTopic}</strong><button onClick={() => { setDraft('I would like to explore ' + selectedTopic + ' with others.'); document.getElementById('activity')?.scrollIntoView({behavior:'smooth'}); }}>Find conversations about this ↘</button><button className="topic-clear" onClick={() => setSelectedTopic('')}>Clear</button></div>}
        </section>

        <div className="space-preview-note"><span>i</span><p>This is a design preview with example activity. Real conversations, members, room attendance, and event bookings will appear here once those community features are connected to Si.</p></div>



        <div className="community-main-grid">
          <div className="community-primary-column">
            <section className="community-section events-section" id="events">
              <div className="community-section-heading"><div><p className="space-kicker">BEYOND THE FEED</p><h2>Things happening <span>together.</span></h2><p>Online sessions, community gatherings, and real-life meetups.</p></div><span className="event-section-tag">ONLINE + IN PERSON</span></div>
              <div className="space-event-list">{space.events.map(event => <article className="space-event-card" key={event.name}><div className="event-date"><strong>{event.day}</strong><span>{event.month}</span></div><div className="event-info"><span>{event.kind}</span><h3>{event.name}</h3><p>{event.time}</p></div><button onClick={() => setGoingEvents(old => old.includes(event.name) ? old.filter(x => x !== event.name) : [...old, event.name])}>{goingEvents.includes(event.name) ? 'Interested ✓' : 'View event ↗'}</button></article>)}</div>
            </section>

            <section className="community-section rooms-section" id="rooms">
              <div className="community-section-heading"><div><p className="space-kicker">COME TOGETHER</p><h2>Rooms that are <span>open.</span></h2><p>Find people to play, talk, create, listen, or work on something together.</p></div><button className="space-create-button" onClick={() => setShowCreateRoom(value => !value)}>{showCreateRoom ? 'Close' : '+ Create a room'}</button></div>
              {showCreateRoom && <form className="space-create-room-form" onSubmit={createRoom}><div><p className="space-kicker">START SOMETHING</p><h3>Create a room</h3><p>Give people a clear reason to join you.</p></div><label>Room name<input value={roomTitle} onChange={e => setRoomTitle(e.target.value)} placeholder="e.g. Co-op night, open discussion…" maxLength={70} required /></label><label>What will happen?<input value={roomDescription} onChange={e => setRoomDescription(e.target.value)} placeholder="A short description" maxLength={120} /></label><label>Room format<select value={roomMode} onChange={e => setRoomMode(e.target.value)}><option>Open room</option><option>Game session</option><option>Creative workshop</option><option>Discussion</option><option>Listening room</option></select></label><button className="space-create-submit" type="submit">Create room <span>↗</span></button></form>}
              <div className="space-room-grid">{[...customRooms, ...space.rooms].map((room, index) => <article className="space-room-card" key={room.name}><div className="room-card-top"><span className="room-glyph">{['◉','⌁','✳'][index % 3]}</span><span className={room.status === 'Open now' ? 'room-status is-open' : 'room-status'}><i />{room.status}</span></div><h3>{room.name}</h3><p>{room.detail}</p><div className="room-card-bottom"><span>◉ {room.people} here</span><button onClick={() => setJoinedRooms(old => old.includes(room.name) ? old.filter(x => x !== room.name) : [...old, room.name])}>{joinedRooms.includes(room.name) ? 'Joined ✓' : 'Enter room →'}</button></div></article>)}</div>
            </section>

            <section className="community-section discovery-section" id="activity">
              <div className="community-section-heading"><div><p className="space-kicker">FIND YOUR NEXT CONNECTION</p><h2>Explore the <span>conversations.</span></h2><p>One place to discover what people are doing here — online, in rooms, through shared activities, or in real life. Join now, take part, or save something for later.</p></div><span className="activity-indicator"><i /> {visibleDiscoveryItems.length} ACTIVITIES</span></div>
              <div className="discovery-filters" aria-label="Filter activities">{discoveryFilters.map(filter => <button type="button" key={filter} className={discoveryFilter === filter ? 'active' : ''} onClick={() => setDiscoveryFilter(filter)}>{filter}</button>)}</div>
              <div className="discovery-list">{visibleDiscoveryItems.map(item => <article className="discovery-item" key={item.id}>
                <div className="discovery-item-main"><div className="discovery-item-meta"><span className="discovery-type">{item.type}</span><span>{item.when}</span></div><h3>{item.title}</h3><p>{item.detail}</p><div className="discovery-item-foot"><span>{item.people}</span><span>{item.category}</span></div></div>
                <div className="discovery-item-actions"><button className="discovery-primary-action" onClick={() => { if (item.category === 'Rooms') { setJoinedRooms(old => old.includes(item.title) ? old : [...old, item.title]); setNotice('You selected “' + item.title + '”. Room access will become shared when rooms are connected to Si.'); } else if (item.category === 'Online events') { setGoingEvents(old => old.includes(item.title) ? old : [...old, item.title]); setNotice('You marked “' + item.title + '” to participate. Event registration will be connected to Si.'); } else { setParticipatingItems(old => old.includes(item.id) ? old.filter(id => id !== item.id) : [...old, item.id]); setNotice('You selected “' + item.title + '”. Participation will be connected to the shared Si community.'); } }}>{item.category === 'Rooms' && joinedRooms.includes(item.title) ? 'Joined ✓' : item.category === 'Online events' && goingEvents.includes(item.title) ? 'Interested ✓' : participatingItems.includes(item.id) ? 'Selected ✓' : item.action} <span>↗</span></button><button className={'discovery-save-action ' + (savedItems.includes(item.id) ? 'is-saved' : '')} onClick={() => setSavedItems(old => old.includes(item.id) ? old.filter(id => id !== item.id) : [...old, item.id])}>{savedItems.includes(item.id) ? 'Saved ✓' : 'Save for later'}</button></div>
              </article>)}</div>
              {visibleDiscoveryItems.length === 0 && <p className="discovery-empty">Nothing in this category yet. Try another filter or start something new.</p>}
              {notice && <p className="space-notice">{notice}</p>}
              <div className="discovery-composer">
                <div><p className="space-kicker">ADD TO THE SPACE</p><h3>Have something to start?</h3><p>Share a question, open a conversation, or invite people into an activity.</p></div>
                <div className="composer-content"><textarea value={draft} onChange={e => setDraft(e.target.value)} placeholder={'Bring a thought, question, discovery, or invitation into ' + space.name + '…'} rows={2} /><div className="composer-bottom"><span>Start a conversation or invite others in.</span><button onClick={postPrompt}>Share a thought <span>↗</span></button></div></div>
              </div>
            </section>
          </div>

          <aside className="community-side-column">
            <section className="side-panel pulse-panel" id="space-pulse">
              <div className="side-panel-heading"><span>SPACE PULSE</span><b>✳</b></div>
              <h3>Things are taking shape.</h3>
              <p className="pulse-intro">A glimpse of the activity bringing this space to life.</p>
              <div className="pulse-item"><span className="pulse-icon pulse-icon-one">↗</span><div><strong>Conversations opening</strong><small>Questions and fresh perspectives</small></div><i /></div>
              <div className="pulse-item"><span className="pulse-icon pulse-icon-two">✳</span><div><strong>People coming together</strong><small>Rooms, teams, and shared sessions</small></div><i /></div>
              <div className="pulse-item"><span className="pulse-icon pulse-icon-three">⌁</span><div><strong>New things being discovered</strong><small>Ideas, creations, and experiences</small></div><i /></div>
            </section>
            <section className="side-panel challenge-panel" id="space-challenges"><div className="side-panel-heading"><span>TAKE PART</span><b>✦</b></div><h3>Challenges & shared ideas</h3><p className="pulse-intro">Small invitations to make, explore, or try something with others.</p><div className="challenge-card"><span>THIS WEEK'S CHALLENGE</span><strong>{space.name === 'Games' ? 'Make a tiny game concept in 30 minutes.' : 'Share one discovery that changed your perspective.'}</strong><small>Join others · Create at your own pace</small><button onClick={() => { setDiscoveryFilter('Challenges'); document.getElementById('activity')?.scrollIntoView({ behavior: 'smooth' }); }}>Explore challenges ↗</button></div></section>
            <section className="side-panel prompt-panel" id="space-questions"><div className="side-panel-heading"><span>QUESTIONS TO OPEN A DOOR</span><b>✧</b></div>{space.prompts.map((prompt, i) => <button className="prompt-item" key={prompt} onClick={() => { setDraft(prompt); setNotice('Question added to your composer. Make it yours before sharing.'); document.getElementById('activity')?.scrollIntoView({ behavior: 'smooth' }); }}><span>0{i + 1}</span><strong>{prompt}</strong><i>↗</i></button>)}</section>
            <section className="side-panel meetup-panel" id="space-meetups"><div className="meetup-icon">⌖</div><p className="space-kicker">TAKE IT INTO THE WORLD</p><h3>Good conversations can leave the screen.</h3><p>Small gatherings, local meetups, workshops, walks, and shared experiences can grow from this space.</p><button onClick={() => { setDiscoveryFilter('Real-life meetups'); document.getElementById('activity')?.scrollIntoView({ behavior: 'smooth' }); }}>Explore real-life meetups ↗</button></section>
            <div className="space-guideline"><span>✦</span><p><strong>Make room for every perspective.</strong> Be curious, respectful, and open to a conversation that takes an unexpected direction.</p></div>
          </aside>
        </div>
      </div>

      <footer className="community-footer"><Link className="community-brand" href="/home-2/">Si<span>.</span></Link><span>{space.name} · A space shaped by the people who enter it.</span><Link href="/choose/">Switch home experience</Link></footer>
    </main>
  );
}
