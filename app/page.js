import Link from 'next/link';

export default function Home() {
  return (
    <main className="page">
      <div className="orb" aria-hidden="true" />
      <p className="eyebrow">A new beginning</p>
      <h1>Si</h1>
      <p className="intro">A space for ideas, connection, and what comes next.</p>
      <Link className="status access-link" href="/login/">Enter the platform</Link>
    </main>
  );
}
