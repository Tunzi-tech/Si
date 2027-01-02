import Link from 'next/link';
import ChapterUpdates from '../components/ChapterUpdates';

const chapterSignals = [
  { number: '01', title: 'Spaces to explore', detail: 'Subjects become places to meet, exchange ideas, and discover different perspectives.', color: 'violet' },
  { number: '02', title: 'People and conversations', detail: 'Questions, rooms, discussions, and shared curiosity create the first connections.', color: 'blue' },
  { number: '03', title: 'Things happening together', detail: 'Online events, real-life meetups, challenges, and activities bring ideas into motion.', color: 'gold' },
  { number: '04', title: 'Possibilities taking shape', detail: 'Projects, initiatives, collaborations, and opportunities grow from what people do together.', color: 'pink' },
];

const movingExamples = [
  { type: 'CONVERSATION', symbol: '◉', color: 'violet', title: 'Does progress always mean moving forward?', detail: 'A question opening a discussion about progress, society, and the choices we make.', space: 'Philosophy', href: '/space/philosophy/', movement: 'Discussion growing' },
  { type: 'LOOKING FOR PLAYERS', symbol: '✳', color: 'orange', title: 'A co-op evening for curious players', detail: 'A small group is forming to explore cooperative games and try something new.', space: 'Games', href: '/space/games/', movement: 'People joining' },
  { type: 'IDEA TAKING SHAPE', symbol: '⌁', color: 'cyan', title: 'Build a simple weather station together', detail: 'An early science project looking for curious minds to research, test, and learn.', space: 'Science & discovery', href: '/space/science/', movement: 'Project forming' },
  { type: 'CREATIVE EXCHANGE', symbol: '♫', color: 'blue', title: 'Sounds that remind us of a place', detail: 'Share recordings, music, and memories connected to places around the world.', space: 'Music & sound', href: '/space/music/', movement: 'New contributions' },
];

const exploreSpaces = [
  { slug: 'philosophy', number: '01', name: 'Philosophy', symbol: '◉', color: 'violet', line: 'Explore meaning, identity, ethics, society, and the ways we think.', tags: 'Questions · Perspectives · Conversations' },
  { slug: 'games', number: '02', name: 'Games', symbol: '✳', color: 'orange', line: 'Find players, start a game, take on challenges, or build playful worlds.', tags: 'Co-op · Game design · Challenges' },
  { slug: 'colors', number: '03', name: 'Colors & visual worlds', symbol: '◌', color: 'pink', line: 'Share visual inspiration, explore design, and make things together.', tags: 'Art · Design · Photography' },
  { slug: 'science', number: '04', name: 'Science & discovery', symbol: '⌁', color: 'cyan', line: 'Follow questions, exchange discoveries, and explore how things work.', tags: 'Nature · Research · Technology' },
  { slug: 'music', number: '05', name: 'Music & sound', symbol: '♫', color: 'blue', line: 'Listen together, discover sounds, and find creative connections.', tags: 'Listening · Creation · Discovery' },
  { slug: 'life', number: '06', name: 'Life questions', symbol: '✧', color: 'gold', line: 'Share experiences and think through choices, relationships, and change.', tags: 'Experiences · Growth · Everyday life' },
];

export default function Home() {
  return (
    <main className="beginning-page">
      <header className="beginning-nav">
        <Link href="/" className="beginning-brand"><span className="beginning-mark">✳</span> Si</Link>
        <span className="beginning-nav-note chapter-title-stage" aria-label="A platform in its first chapter; Chapter I — The First Wave">
          <span className="chapter-title-first">A PLATFORM IN ITS FIRST CHAPTER</span>
          <span className="chapter-title-next">CHAPTER I — THE FIRST WAVE</span>
        </span>
        <Link href="/login/" className="beginning-nav-enter">Member entry <span>↗</span></Link>
      </header>

      <section className="beginning-welcome" aria-label="Discover Si and get started">
        <div className="beginning-welcome-intro">
          <p className="beginning-kicker"><span /> A PLACE TO FIND WHAT MOVES YOU</p>
          <h1>What brings you <em>here?</em></h1>
          <p>Si brings people together around questions, interests, and things they want to make happen. You can look around, join something, or start with an idea of your own.</p>
        </div>
        <div className="beginning-welcome-paths">
          <Link href="#in-motion" className="beginning-welcome-card welcome-new">
            <span className="beginning-welcome-step">NEW TO SI</span>
            <b>See what is happening</b>
            <p>Discover conversations, people coming together, and ideas taking shape.</p>
            <span className="beginning-welcome-action">See what is moving <i>↗</i></span>
          </Link>
          <Link href="#spaces" className="beginning-welcome-card welcome-explore">
            <span className="beginning-welcome-step">FOLLOW YOUR CURIOSITY</span>
            <b>Explore subjects</b>
            <p>Find a topic that interests you and see the different ways to take part.</p>
            <span className="beginning-welcome-action">Explore spaces <i>↗</i></span>
          </Link>
          <Link href="/login/" className="beginning-welcome-card welcome-member">
            <span className="beginning-welcome-step">READY TO PARTICIPATE</span>
            <b>Enter the platform</b>
            <p>Continue into Si to connect with people and take part in shared activities.</p>
            <span className="beginning-welcome-action">Member entry <i>↗</i></span>
          </Link>
          <Link href="/space/philosophy/" className="beginning-welcome-card welcome-explore">
            <span className="beginning-welcome-step">START WITH A QUESTION</span>
            <b>Bring an idea to discuss</b>
            <p>Follow a question, exchange perspectives, and let a conversation begin.</p>
            <span className="beginning-welcome-action">Find a discussion <i>↗</i></span>
          </Link>
          <Link href="/space/life/" className="beginning-welcome-card welcome-new">
            <span className="beginning-welcome-step">SHARE AN EXPERIENCE</span>
            <b>Make room for your story</b>
            <p>Share something you have experienced, learned, noticed, or wondered about.</p>
            <span className="beginning-welcome-action">Explore life questions <i>↗</i></span>
          </Link>
          <Link href="/login/" className="beginning-welcome-card welcome-member">
            <span className="beginning-welcome-step">CONNECT WITH PEOPLE</span>
            <b>Find people with shared interests</b>
            <p>Meet others who are exploring a subject, looking for collaborators, or asking similar questions.</p>
            <span className="beginning-welcome-action">Find your connections <i>↗</i></span>
          </Link>
          <Link href="/login/" className="beginning-welcome-card welcome-explore">
            <span className="beginning-welcome-step">TAKE PART</span>
            <b>Join an activity or challenge</b>
            <p>Take part in a room, an online event, a meetup, or something people are doing together.</p>
            <span className="beginning-welcome-action">See ways to participate <i>↗</i></span>
          </Link>
          <Link href="/login/" className="beginning-welcome-card welcome-new">
            <span className="beginning-welcome-step">MAKE SOMETHING HAPPEN</span>
            <b>Start a project or initiative</b>
            <p>Bring people around an idea and turn a shared intention into something real.</p>
            <span className="beginning-welcome-action">Start creating <i>↗</i></span>
          </Link>
          <Link href="/login/" className="beginning-welcome-card welcome-member">
            <span className="beginning-welcome-step">CONTRIBUTE</span>
            <b>Offer help, knowledge, or skills</b>
            <p>Support a project, answer a question, share what you know, or help someone move forward.</p>
            <span className="beginning-welcome-action">Find where you can help <i>↗</i></span>
          </Link>
        </div>
        <div className="beginning-welcome-quick">
          <span>ALREADY KNOW WHERE YOU WANT TO GO?</span>
          <Link href="#in-motion">Join a conversation</Link>
          <Link href="#spaces">Find a subject</Link>
          <Link href="/login/">Sign in</Link>
        </div>
      </section>

      <section className="beginning-hero">
        <div className="beginning-sky" aria-hidden="true"><span className="beginning-sun" /><span className="beginning-orbit orbit-one" /><span className="beginning-orbit orbit-two" /><span className="beginning-island island-one" /><span className="beginning-island island-two" /><span className="beginning-island island-three" /></div>
      <section className="beginning-motion" id="in-motion">
        <div className="beginning-motion-heading">
          <div>
            <p className="beginning-kicker"><span /> THE PLATFORM IN MOTION</p>
            <h2>Things are <em>moving.</em></h2>
            <p>Explore the conversations, people, and ideas that can bring a space to life.</p>
          </div>
          <span className="beginning-motion-live"><i /> EXAMPLE ACTIVITY</span>
        </div>
        <div className="beginning-motion-grid">
          {movingExamples.map(item => (
            <Link href={item.href} className={'beginning-motion-card ' + item.color} key={item.title}>
              <div className="beginning-motion-card-top"><span>{item.type}</span><b>{item.symbol}</b></div>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <div className="beginning-motion-card-bottom"><span>{item.space}</span><span className="beginning-motion-status"><i />{item.movement}</span></div>
            </Link>
          ))}
        </div>
        <p className="beginning-motion-note">These are sample activities showing the kinds of movement members can create. They are examples, not live member posts yet.</p>
      </section>

      <section className="beginning-spaces beginning-spaces-inside" id="spaces">
        <div className="beginning-spaces-heading">
          <div>
            <p className="beginning-kicker"><span /> STEP INSIDE</p>
            <h2>Spaces to <em>explore.</em></h2>
            <p>Different subjects. Different ways to enter a conversation. Choose a space that catches your curiosity and see where it leads.</p>
          </div>
          <span className="beginning-spaces-index">SIX DOORWAYS<br />INTO SI</span>
        </div>
        <div className="beginning-spaces-grid">
          {exploreSpaces.map(space => (
            <Link href={'/space/' + space.slug + '/'} className={'beginning-space-card ' + space.color} key={space.slug}>
              <div className="beginning-space-top"><span>{space.number} / SPACE</span><span className="beginning-space-symbol">{space.symbol}</span></div>
              <h3>{space.name}</h3>
              <p>{space.line}</p>
              <span className="beginning-space-tags">{space.tags}</span>
              <span className="beginning-space-open">Explore space <b>↗</b></span>
            </Link>
          ))}
        </div>
        <p className="beginning-spaces-footnote">These spaces are starting points, not labels. You can explore more than one, follow a question, or simply see what people are discovering.</p>
      </section>
        <div className="beginning-copy" id="first-wave">
          <p className="beginning-kicker"><span /> CHAPTER I — THE FIRST WAVE</p>
          <h1>The New<br /><em>Beginning.</em></h1>
          <p className="beginning-subtitle">Every beginning starts with a thought.</p>
          <p className="beginning-story">Si begins with a simple idea: people should be able to find one another through what they wonder about, what they care about, and what they want to make possible.</p>
          <p className="beginning-story">Not just profiles to look at or feeds to scroll through. A living space where ideas become conversations, conversations open doors, and people can turn shared curiosity into something real.</p>
          <p className="beginning-story">This is the first wave. The platform will take shape as new spaces, ways to participate, and connections are introduced. What you see here is the beginning of that journey.</p>
          <Link href="/login/" className="beginning-cta">Enter Si <span>→</span></Link>
          <span className="beginning-cta-note">For invited and approved members</span>
        </div>
        <aside className="beginning-chapter-card">
          <p className="beginning-kicker">WHAT IS TAKING SHAPE</p>
          <h2>A platform that grows in waves.</h2>
          {chapterSignals.map(item => <div className="beginning-signal" key={item.number}>
            <span className={'beginning-signal-number ' + item.color}>{item.number}</span>
            <div><h3>{item.title}</h3><p>{item.detail}</p></div>
          </div>)}
        </aside>
        <div className="beginning-bottom-note"><span className="beginning-star">✦</span><div><strong>THE FIRST WAVE</strong><p>A new beginning, a growing community, and a world of possibilities.</p></div><span className="beginning-bottom-line" /><span className="beginning-bottom-status">01 / IN MOTION</span></div>
      </section>



      <aside className="beginning-chapter-rail" aria-label="Si chapters">\n        <p className="beginning-rail-label">THE CHAPTERS</p>\n        <a className="beginning-rail-item is-current" href="#first-wave"><span className="beginning-rail-number">01</span><span className="beginning-rail-copy"><strong>The First Wave</strong><small>Read the opening chapter</small></span><i>↗</i></a>\n        <div className="beginning-rail-item is-upcoming"><span className="beginning-rail-number">02</span><span className="beginning-rail-copy"><strong>From curiosity to connection</strong><small>Coming in a later wave</small></span></div>\n        <div className="beginning-rail-item is-upcoming"><span className="beginning-rail-number">03</span><span className="beginning-rail-copy"><strong>When ideas become action</strong><small>Taking shape</small></span></div>\n      </aside>\n\n      <ChapterUpdates />
      <section className="beginning-next">
        <p className="beginning-kicker">THE STORY CONTINUES</p>
        <h2>Not everything is here yet.<br /><em>That is part of the beginning.</em></h2>
        <p>New features, spaces, and ways to connect will arrive as Si develops. This page is the chapter doorway: a place to understand the direction, follow what is being introduced, and step into the platform when you are ready.</p>
        <Link href="/login/" className="beginning-text-link">Continue into Si <span>↗</span></Link>
      </section>
      <footer className="beginning-footer"><Link href="/" className="beginning-brand"><span className="beginning-mark">✳</span> Si</Link><span>THE NEW BEGINNING · CHAPTER I</span></footer>
    </main>
  );
}
