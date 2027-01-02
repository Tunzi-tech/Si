'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { supabase } from '../../lib/supabase';

const EMPTY_FORM = {
  name: '',
  display_name: '',
  description: '',
  mission: '',
  entity_type_id: '',
  legal_status: 'unregistered',
  scope: 'local',
  website: '',
  city: '',
  country: '',
};

function titleCase(value = '') {
  return value.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default function PlatformPage() {
  const [session, setSession] = useState(null);
  const [member, setMember] = useState(null);
  const [entities, setEntities] = useState([]);
  const [entityTypes, setEntityTypes] = useState([]);
  const [sectors, setSectors] = useState([]);
  const [status, setStatus] = useState('Checking your access…');
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sectorFilter, setSectorFilter] = useState('all');
  const [showCreate, setShowCreate] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [selectedSectors, setSelectedSectors] = useState([]);
  const [notice, setNotice] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isAdmin = member?.role === 'admin' && member?.status === 'approved';

  const loadWorkspace = useCallback(async (user) => {
    if (!supabase || !user) return;

    setStatus('Checking your membership…');
    setError('');

    const { data: membership, error: memberError } = await supabase
      .from('members')
      .select('role, status')
      .eq('user_id', user.id)
      .maybeSingle();

    if (memberError) {
      setStatus('');
      setError('We could not verify your Si membership. Please refresh and try again.');
      return;
    }

    if (!membership || membership.status !== 'approved') {
      setMember(membership || null);
      setStatus('Your Si account is awaiting approval. Please contact an administrator.');
      return;
    }

    setMember(membership);
    setStatus('Loading the Entity Directory…');

    const [entityResult, typeResult, sectorResult] = await Promise.all([
      supabase
        .from('entities')
        .select('id, name, display_name, entity_type_id, description, mission, legal_status, operational_status, scope, verification_status, city, country, created_at, entity_types(name), entity_sectors(sectors(name))')
        .order('created_at', { ascending: false }),
      supabase
        .from('entity_types')
        .select('id, name')
        .eq('is_active', true)
        .order('name'),
      supabase
        .from('sectors')
        .select('id, name')
        .eq('is_active', true)
        .order('name'),
    ]);

    if (entityResult.error || typeResult.error || sectorResult.error) {
      setStatus('');
      setError(
        entityResult.error?.message ||
        typeResult.error?.message ||
        sectorResult.error?.message ||
        'The Entity Directory could not be loaded.'
      );
      return;
    }

    setEntities(entityResult.data || []);
    setEntityTypes(typeResult.data || []);
    setSectors(sectorResult.data || []);
    setStatus('');
  }, []);

  useEffect(() => {
    if (!supabase) {
      setStatus('Authentication is not configured. Please try again after deployment setup.');
      return undefined;
    }

    let active = true;

    const initialize = async () => {
      const { data, error: sessionError } = await supabase.auth.getSession();
      if (!active) return;

      if (sessionError || !data.session) {
        window.location.replace('/Si/login/');
        return;
      }

      setSession(data.session);
      await loadWorkspace(data.session.user);
    };

    initialize();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!active) return;
      if (event === 'SIGNED_OUT' || !nextSession) {
        window.location.replace('/Si/login/');
        return;
      }
      setSession(nextSession);
      loadWorkspace(nextSession.user);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [loadWorkspace]);

  const visibleEntities = useMemo(() => {
    const term = search.trim().toLowerCase();

    return entities.filter((entity) => {
      const typeName = entity.entity_types?.name || '';
      const entitySectors = (entity.entity_sectors || [])
        .map((item) => item.sectors?.name)
        .filter(Boolean);

      const matchesSearch = !term || [
        entity.name,
        entity.display_name,
        entity.description,
        entity.mission,
        typeName,
        entity.city,
        entity.country,
        ...entitySectors,
      ].filter(Boolean).join(' ').toLowerCase().includes(term);

      const matchesType = typeFilter === 'all' || String(entity.entity_type_id) === typeFilter;
      const matchesSector = sectorFilter === 'all' || entitySectors.includes(sectorFilter);

      return matchesSearch && matchesType && matchesSector;
    });
  }, [entities, search, typeFilter, sectorFilter]);

  function updateForm(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function toggleSector(id) {
    setSelectedSectors((current) => (
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    ));
  }

  async function createEntity(event) {
    event.preventDefault();
    if (!supabase || !session?.user || !member || member.status !== 'approved') return;

    setSaving(true);
    setError('');
    setNotice('');

    const payload = {
      name: form.name.trim(),
      display_name: form.display_name.trim() || null,
      description: form.description.trim() || null,
      mission: form.mission.trim() || null,
      entity_type_id: form.entity_type_id ? Number(form.entity_type_id) : null,
      legal_status: form.legal_status,
      scope: form.scope,
      website: form.website.trim() || null,
      city: form.city.trim() || null,
      country: form.country.trim() || null,
      created_by: session.user.id,
      verification_status: 'pending',
    };

    const { data: created, error: createError } = await supabase
      .from('entities')
      .insert(payload)
      .select('id')
      .single();

    if (createError) {
      setSaving(false);
      setError(createError.message);
      return;
    }

    if (selectedSectors.length) {
      const links = selectedSectors.map((sectorId) => ({
        entity_id: created.id,
        sector_id: sectorId,
      }));
      const { error: sectorError } = await supabase.from('entity_sectors').insert(links);
      if (sectorError) {
        setNotice('The Entity was created, but its sector links could not be saved. You can add them later.');
      }
    }

    setForm(EMPTY_FORM);
    setSelectedSectors([]);
    setShowCreate(false);
    setSaving(false);
    await loadWorkspace(session.user);
    setNotice((current) => current || 'Entity created. It is now visible in the shared directory and awaiting verification.');
  }

  async function verifyEntity(entityId, verificationStatus) {
    if (!supabase || !isAdmin) return;

    setError('');
    const { error: updateError } = await supabase
      .from('entities')
      .update({ verification_status: verificationStatus })
      .eq('id', entityId);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setEntities((current) => current.map((entity) => (
      entity.id === entityId ? { ...entity, verification_status: verificationStatus } : entity
    )));
  }

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    window.location.replace('/Si/');
  }

  if (status || error && !member) {
    return (
      <main className="workspace-shell workspace-centered">
        <div className="workspace-glow" aria-hidden="true" />
        <p className="workspace-kicker">SI / PLATFORM</p>
        <h1 className="workspace-title">Entities</h1>
        <p className="workspace-lead">{status || error}</p>
        {error && <p className="workspace-error">{error}</p>}
        <Link className="workspace-link" href="/">Back to home</Link>
      </main>
    );
  }

  return (
    <main className="workspace-shell">
      <button
        className="sidebar-mobile-toggle"
        type="button"
        aria-label="Open navigation"
        aria-expanded={sidebarOpen}
        onClick={() => setSidebarOpen(true)}
      >
        <span aria-hidden="true">☰</span>
        <span>Si</span>
      </button>

      {sidebarOpen && (
        <button
          className="sidebar-scrim"
          type="button"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={"workspace-sidebar" + (sidebarOpen ? " is-open" : "")}>
        <div className="sidebar-brand-row">
          <div className="chapter-brand-group">
            <span className="active-chapter-mark"><span>CHAPTER I</span><small className="chapter-title-stage"><span className="chapter-title-first">THE FIRST WAVE</span><span className="chapter-title-next">The New <em>Beginning.</em></span></small></span>
            <Link className="workspace-brand" href="/">Si</Link>
          </div>
          <button className="sidebar-close" type="button" aria-label="Close navigation" onClick={() => setSidebarOpen(false)}>×</button>
        </div>
        <div className="sidebar-section-label">WORKSPACE</div>
        <nav className="sidebar-navigation" aria-label="Main navigation">
          <a className="sidebar-nav-item is-active" href="#entity-directory" onClick={() => setSidebarOpen(false)}>
            <span className="sidebar-nav-icon" aria-hidden="true">◈</span>
            <span>Entities</span>
            <span className="sidebar-active-indicator" />
          </a>
        </nav>
        <div className="sidebar-bottom">
          {isAdmin && <span className="role-chip">Administrator</span>}
          <span className="sidebar-account-label">SIGNED IN AS</span>
          <span className="sidebar-account-email" title={session?.user?.email}>{session?.user?.email}</span>
          <button className="sidebar-signout" onClick={signOut}>
            <span aria-hidden="true">↗</span> Sign out
          </button>
        </div>
      </aside>

      <section className="workspace-content" id="entity-directory">
        <div className="workspace-heading">
          <div>
            <p className="workspace-kicker">SI / SHARED SPACE</p>
            <h1 className="workspace-title">Entities</h1>
            <p className="workspace-lead">
              Discover the organizations, institutions, projects and collectives that shape society.
            </p>
          </div>
          <button className="primary-button" onClick={() => { setShowCreate(true); setNotice(''); }}>
            <span aria-hidden="true">＋</span> Create an Entity
          </button>
        </div>

        <div className="directory-toolbar">
          <label className="search-field">
            <span className="sr-only">Search entities</span>
            <span aria-hidden="true">⌕</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search entities, sectors, places…"
            />
          </label>
          <label className="filter-field">
            <span className="sr-only">Filter by entity type</span>
            <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)}>
              <option value="all">All entity types</option>
              {entityTypes.map((type) => <option key={type.id} value={String(type.id)}>{type.name}</option>)}
            </select>
          </label>
          <label className="filter-field">
            <span className="sr-only">Filter by sector</span>
            <select value={sectorFilter} onChange={(event) => setSectorFilter(event.target.value)}>
              <option value="all">All sectors</option>
              {sectors.map((sector) => <option key={sector.id} value={sector.name}>{sector.name}</option>)}
            </select>
          </label>
        </div>

        {notice && <p className="workspace-notice" role="status">{notice}</p>}
        {error && <p className="workspace-error" role="alert">{error}</p>}

        <div className="directory-summary">
          <span>{visibleEntities.length} {visibleEntities.length === 1 ? 'entity' : 'entities'}</span>
          <span>Shared directory</span>
        </div>

        {visibleEntities.length === 0 ? (
          <section className="empty-state">
            <div className="empty-orbit" aria-hidden="true">◎</div>
            <h2>{entities.length === 0 ? 'A space for entities to emerge' : 'No matching entities'}</h2>
            <p>
              {entities.length === 0
                ? 'The directory is ready. Introduce the first company, association, institution, collective or project.'
                : 'Try another search term or adjust the filters.'}
            </p>
            {entities.length === 0 && (
              <button className="primary-button" onClick={() => setShowCreate(true)}>Create the first Entity</button>
            )}
          </section>
        ) : (
          <div className="entity-grid">
            {visibleEntities.map((entity) => {
              const entitySectors = (entity.entity_sectors || [])
                .map((item) => item.sectors?.name)
                .filter(Boolean);

              return (
                <article className="entity-card" key={entity.id}>
                  <div className="entity-card-top">
                    <span className="entity-type">{entity.entity_types?.name || 'Entity'}</span>
                    <span className={'verification-chip verification-' + entity.verification_status}>
                      {titleCase(entity.verification_status)}
                    </span>
                  </div>
                  <h2>{entity.display_name || entity.name}</h2>
                  {entity.display_name && <p className="entity-official-name">{entity.name}</p>}
                  <p className="entity-description">
                    {entity.description || entity.mission || 'No description has been added yet.'}
                  </p>
                  <div className="entity-tags">
                    {entitySectors.map((sector) => <span key={sector}>{sector}</span>)}
                  </div>
                  <div className="entity-card-footer">
                    <span>{[entity.city, entity.country].filter(Boolean).join(', ') || titleCase(entity.scope)}</span>
                    <span>{titleCase(entity.legal_status)}</span>
                  </div>
                  {isAdmin && entity.verification_status === 'pending' && (
                    <div className="verification-actions">
                      <button onClick={() => verifyEntity(entity.id, 'verified')}>Verify</button>
                      <button onClick={() => verifyEntity(entity.id, 'rejected')}>Reject</button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>

      {showCreate && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget && !saving) setShowCreate(false);
        }}>
          <section className="entity-modal" role="dialog" aria-modal="true" aria-labelledby="create-entity-title">
            <div className="modal-heading">
              <div>
                <p className="workspace-kicker">CONTRIBUTE TO SI</p>
                <h2 id="create-entity-title">Create an Entity</h2>
                <p>Introduce an organization, project, collective or initiative.</p>
              </div>
              <button className="modal-close" onClick={() => setShowCreate(false)} disabled={saving} aria-label="Close">×</button>
            </div>

            <form className="entity-form" onSubmit={createEntity}>
              <label>
                Entity name <span>*</span>
                <input required maxLength={160} value={form.name} onChange={(event) => updateForm('name', event.target.value)} placeholder="Enter the entity name" />
              </label>
              <label>
                Display name
                <input maxLength={160} value={form.display_name} onChange={(event) => updateForm('display_name', event.target.value)} placeholder="Optional public-facing name" />
              </label>
              <div className="form-two-columns">
                <label>
                  Entity type
                  <select value={form.entity_type_id} onChange={(event) => updateForm('entity_type_id', event.target.value)}>
                    <option value="">Choose a type</option>
                    {entityTypes.map((type) => <option key={type.id} value={type.id}>{type.name}</option>)}
                  </select>
                </label>
                <label>
                  Legal status
                  <select value={form.legal_status} onChange={(event) => updateForm('legal_status', event.target.value)}>
                    <option value="registered">Registered</option>
                    <option value="unregistered">Unregistered</option>
                    <option value="informal">Informal</option>
                    <option value="pending_verification">Pending verification</option>
                    <option value="not_applicable">Not applicable</option>
                  </select>
                </label>
              </div>
              <label>
                Description
                <textarea rows="3" maxLength={2000} value={form.description} onChange={(event) => updateForm('description', event.target.value)} placeholder="What is this entity and what does it do?" />
              </label>
              <label>
                Mission
                <textarea rows="2" maxLength={1200} value={form.mission} onChange={(event) => updateForm('mission', event.target.value)} placeholder="What purpose does it serve?" />
              </label>
              <fieldset className="sector-fieldset">
                <legend>Sectors</legend>
                <div className="sector-options">
                  {sectors.map((sector) => (
                    <label className="sector-option" key={sector.id}>
                      <input type="checkbox" checked={selectedSectors.includes(sector.id)} onChange={() => toggleSector(sector.id)} />
                      {sector.name}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="form-two-columns">
                <label>
                  Scope
                  <select value={form.scope} onChange={(event) => updateForm('scope', event.target.value)}>
                    <option value="local">Local</option>
                    <option value="regional">Regional</option>
                    <option value="national">National</option>
                    <option value="international">International</option>
                  </select>
                </label>
                <label>
                  Website
                  <input type="url" maxLength={500} value={form.website} onChange={(event) => updateForm('website', event.target.value)} placeholder="https://" />
                </label>
              </div>
              <div className="form-two-columns">
                <label>
                  City
                  <input maxLength={120} value={form.city} onChange={(event) => updateForm('city', event.target.value)} placeholder="City" />
                </label>
                <label>
                  Country
                  <input maxLength={120} value={form.country} onChange={(event) => updateForm('country', event.target.value)} placeholder="Country" />
                </label>
              </div>
              {error && <p className="workspace-error" role="alert">{error}</p>}
              <div className="form-actions">
                <button type="button" className="secondary-button" onClick={() => setShowCreate(false)} disabled={saving}>Cancel</button>
                <button type="submit" className="primary-button" disabled={saving || !form.name.trim()}>
                  {saving ? 'Creating…' : 'Create Entity'}
                </button>
              </div>
              <p className="form-footnote">New Entities appear in the shared directory with verification pending. Registration is not required.</p>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
