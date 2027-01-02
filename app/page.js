import Link from 'next/link';
import ChapterUpdates from '../components/ChapterUpdates';

const chapterSignals = [
  { number: '01', title: 'Spaces to explore', detail: 'Subjects become places to meet, exchange ideas, and discover different perspectives.', color: 'violet' },
  { number: '02', title: 'People and conversations', detail: 'Questions, rooms, discussions, and shared curiosity create the first connections.', color: 'blue' },
  { number: '03', title: 'Things happening together', detail: 'Online events, real-life meetups, challenges, and activities bring ideas into motion.', color: 'gold' },
  { number: '04', title: 'Possibilities taking shape', detail: 'Projects, initiatives, collaborations, and opportunities grow from what people do together.', color: 'pink' },
];

export default function Home() {
  return (
    <main className="beginning-page">
      <header className="beginning-nav">
        <Link href="/" className="beginning-brand"><span className="beginning-mark">✳</span> Si</Link>
        <span className="beginning-nav-note">A PLATFORM IN ITS FIRST CHAPTER</span>
        <Link href="/login/" className="beginning-nav-enter">Member entry <span>↗</span></Link>
      </header>

      <section className="beginning-hero">
        <div className="beginning-sky" aria-hidden="true"><span className="beginning-sun" /><span className="beginning-orbit orbit-one" /><span className="beginning-orbit orbit-two" /><span className="beginning-island island-one" /><span className="beginning-island island-two" /><span className="beginning-island island-three" /></div>
        <div className="beginning-copy">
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

      <ChapterUpdates />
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
