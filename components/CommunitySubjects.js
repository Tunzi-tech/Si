'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function CommunitySubjects({ userId, search = '', memberships = [], onMembershipsChange = () => {} }) {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('General');
  const [message, setMessage] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      const [{ data }, { data: joined }] = await Promise.all([
        supabase.from('si_subjects').select('*').eq('status', 'published').order('created_at', { ascending: false }),
        supabase.from('si_subject_memberships').select('subject_id,status').eq('user_id', userId),
      ]);
      if (!active) return;
      setSubjects(data || []);
      onMembershipsChange(joined || []);
      setLoading(false);
    }
    if (userId) load();
    return () => { active = false; };
  }, [userId, onMembershipsChange]);

  async function changeMembership(subjectId, status) {
    const existing = memberships.find(item => item.subject_id === subjectId);
    if (existing?.status === status) {
      const { error } = await supabase.from('si_subject_memberships').delete().eq('subject_id', subjectId).eq('user_id', userId);
      if (!error) onMembershipsChange(items => items.filter(item => item.subject_id !== subjectId));
      return;
    }
    const { data, error } = await supabase.from('si_subject_memberships')
      .upsert({ subject_id: subjectId, user_id: userId, status }, { onConflict: 'subject_id,user_id' })
      .select('subject_id,status').single();
    if (!error && data) onMembershipsChange(items => [...items.filter(item => item.subject_id !== subjectId), data]);
  }

  async function createSubject(event) {
    event.preventDefault();
    if (!title.trim() || !description.trim()) return;
    setSaving(true);
    setMessage('');
    const { data: auth } = await supabase.auth.getUser();
    const creatorName = auth.user?.user_metadata?.full_name || auth.user?.user_metadata?.name || 'Si member';
    const { data, error } = await supabase.from('si_subjects').insert({
      title: title.trim(), description: description.trim(), category,
      creator_name: creatorName, created_by: userId, status: 'published'
    }).select('*').single();
    setSaving(false);
    if (error) { setMessage('Could not publish this subject. Check that the Si subjects migration has been run.'); return; }
    setSubjects(items => [data, ...items]);
    onMembershipsChange(items => [...items, { subject_id: data.id, status: 'joined' }]);
    setTitle(''); setDescription(''); setCreating(false);
    setMessage('Your subject is published. You are its first participant.');
  }

  const visible = subjects.filter(item => (item.title + ' ' + item.description + ' ' + item.category + ' ' + (item.creator_name || '')).toLowerCase().includes(search.toLowerCase()));

  return (
    <section className="signal-member-subjects" id="member-subjects">
      <div className="signal-member-subjects-heading">
        <div><p className="signal-eyebrow">MADE BY PEOPLE IN SI</p><h3>Subjects to <span>step into.</span></h3><p>Real subjects opened by members. Join to participate, or save one to return to later.</p></div>
        <button type="button" onClick={() => setCreating(value => !value)}>＋ Create a subject</button>
      </div>
      {creating && <form className="signal-create-subject-form" onSubmit={createSubject}>
        <label>Subject title<input value={title} onChange={event => setTitle(event.target.value)} maxLength={90} minLength={3} required placeholder="What should people explore?" /></label>
        <label>What is it about?<textarea value={description} onChange={event => setDescription(event.target.value)} maxLength={500} minLength={10} required placeholder="Describe the subject and what people can contribute." /></label>
        <label>Category<select value={category} onChange={event => setCategory(event.target.value)}><option>General</option><option>Science</option><option>Arts & culture</option><option>Society</option><option>Technology</option><option>Games</option><option>Environment</option><option>Other</option></select></label>
        <button type="submit" disabled={saving}>{saving ? 'Publishing…' : 'Publish subject'}</button>
      </form>}
      {message && <p className="signal-subject-feedback">{message}</p>}
      {loading ? <p className="signal-interest-no-match">Finding subjects created by members…</p> :
        <div className="signal-member-subject-grid">
          {visible.map(subject => {
            const membership = memberships.find(item => item.subject_id === subject.id)?.status;
            return <article className="signal-member-subject-card" key={subject.id}>
              <span>{subject.category} · created by {subject.creator_name || 'a Si member'}</span>
              <h3>{subject.title}</h3><p>{subject.description}</p>
              <div><button type="button" className={membership === 'joined' ? 'is-active' : ''} onClick={() => changeMembership(subject.id, 'joined')}>{membership === 'joined' ? 'Joined ✓' : 'Join to participate'}</button>
              <button type="button" className={membership === 'saved' ? 'is-active' : ''} onClick={() => changeMembership(subject.id, 'saved')}>{membership === 'saved' ? 'Saved ✓' : 'Save for later'}</button></div>
            </article>;
          })}
          {visible.length === 0 && <p className="signal-interest-no-match">{subjects.length ? 'No subjects match your search.' : 'No member-created subjects yet. Create the first one, or come back when others publish theirs.'}</p>}
        </div>}
    </section>
  );
}
