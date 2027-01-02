'use client';

import { useState } from 'react';
import Link from 'next/link';

const experiences = [
  {
    id:'discover', step:'01 · LOOK AROUND', title:'See what is happening',
    intro:'Get a feel for the conversations, ideas, and activities taking shape.',
    meta:'A CONVERSATION', scene:'Does progress always mean moving forward?',
    body:'A question opens a space for different experiences, thoughtful disagreement, and new directions.',
    sample:[['A PERSPECTIVE','Progress can mean moving forward — but sometimes it means noticing what we should stop doing.'],['A QUESTION','Who gets to decide what progress looks like?'],['A NEW ANGLE','Maybe we measure it by what becomes possible for more people.']],
    choices:[['Open Philosophy','/space/philosophy/'],['See what is moving','/#in-motion']]
  },
  {
    id:'subjects', step:'02 · FOLLOW CURIOSITY', title:'Explore subjects',
    intro:'Move between subjects and follow whatever catches your attention.',
    meta:'SIX STARTING SPACES', scene:'One curiosity can lead somewhere unexpected.',
    body:'Subjects are doorways, not labels. Follow a topic, discover another perspective, and move freely between spaces.',
    sample:[['PHILOSOPHY','Meaning · Ethics · Identity'],['SCIENCE','Astronomy · Biology · Discovery'],['GAMES','Co-op · Game design · Game worlds']],
    choices:[['Philosophy','/space/philosophy/'],['Games','/space/games/'],['Science','/space/science/']]
  },
  {
    id:'enter', step:'03 · ENTER SI', title:'Continue into Si',
    intro:'Go beyond the preview and take part as a member.',
    meta:'MEMBER AREA', scene:'From looking around to taking part.',
    body:'Inside Si, approved members can join rooms, meet people through shared interests, and contribute to projects and activities.',
    sample:[['SPACES','Follow subjects and topics.'],['ROOMS & EVENTS','Join conversations, sessions, and gatherings.'],['PROJECTS','Help move an idea towards action.']],
    choices:[['Member entry','/login/'],['Read about Si','/#first-wave']]
  },
  {
    id:'question', step:'04 · ASK', title:'Start with a question',
    intro:'Bring a question and open it to different perspectives.',
    meta:'A SAMPLE DISCUSSION', scene:'What does progress mean in your community?',
    body:'A question can invite perspectives, follow-up questions, and discoveries that no single person would reach alone.',
    sample:[['PERSPECTIVE 01','Progress can mean changing direction rather than moving faster.'],['PERSPECTIVE 02','It can mean making something fairer or more accessible.'],['NEXT QUESTION','What would progress look like here?']],
    choices:[['Explore Philosophy','/space/philosophy/'],['Explore Life questions','/space/life/'],['Bring your question','/login/']]
  },
  {
    id:'experience', step:'05 · SHARE', title:'Share an experience',
    intro:'Make room for a story, an observation, or something you are still figuring out.',
    meta:'A STORY STARTER', scene:'Something I noticed changed how I see this…',
    body:'An experience can become a point of connection. Others can listen, relate, ask, or share a different experience.',
    sample:[['A MOMENT','The same place can feel different depending on whether people feel welcome there.'],['A REFLECTION','What actually makes a community open?'],['AN INVITATION','What small thing has made you feel included?']],
    choices:[['Explore Life questions','/space/life/'],['Explore Philosophy','/space/philosophy/'],['Share inside Si','/login/']]
  },
  {
    id:'people', step:'06 · CONNECT', title:'Find connections',
    intro:'Discover people through what they explore, ask, make, and want to contribute.',
    meta:'CONNECTION POSSIBILITIES', scene:'People meet through what they are doing.',
    body:'A shared question, an emerging project, or a skill someone can offer can become a meaningful connection point.',
    sample:[['EXPLORING','Someone is learning astronomy and looking for a group to observe the night sky.'],['ASKING','Someone wants to understand how communities become more welcoming.'],['BUILDING','A small team is looking for a designer and a researcher.']],
    choices:[['Explore Science','/space/science/'],['Explore shared interests','/space/colors/'],['Connect inside Si','/login/']]
  },
  {
    id:'participate', step:'07 · TAKE PART', title:'Join something happening',
    intro:'Find rooms, online events, meetups, challenges, and activities.',
    meta:'SAMPLE ACTIVITY', scene:'A co-op evening for curious players',
    body:'An activity makes participation clear: what is happening, who can join, and what people can do together.',
    sample:[['THE PLAN','A relaxed co-op session. Bring a game suggestion or join a team.'],['FORMAT','Open room · Online · New players welcome'],['NEXT STEP','Meet the group, choose a game, and play.']],
    choices:[['Explore Games','/space/games/'],['Explore Music','/space/music/'],['Take part','/login/']]
  },
  {
    id:'create', step:'08 · CREATE', title:'Make something happen',
    intro:'Turn a thought into a project, initiative, experiment, or collaboration.',
    meta:'SAMPLE PROJECT', scene:'Build a simple weather station together',
    body:'People gather around a shared goal, exchange knowledge, divide tasks, and make progress visible.',
    sample:[['THE IDEA','Build a low-cost weather station and collect local observations.'],['PEOPLE NEEDED','Someone interested in sensors, documentation, and testing.'],['FIRST STEP','Choose components and decide what to measure.']],
    choices:[['Explore Science','/space/science/'],['Explore visual worlds','/space/colors/'],['Start inside Si','/login/']]
  },
  {
    id:'contribute', step:'09 · CONTRIBUTE', title:'Offer what you can',
    intro:'Share knowledge, skills, feedback, resources, or a little time.',
    meta:'WAYS TO CONTRIBUTE', scene:'A useful contribution can be one small step.',
    body:'Not every contribution needs a long commitment. A helpful answer or a few hours of support can move something forward.',
    sample:[['KNOWLEDGE','Explain a concept or share a useful resource.'],['SKILLS','Offer design, translation, research, coding, or practical help.'],['SUPPORT','Test an idea, give feedback, or help organize an activity.']],
    choices:[['Find a question','/space/philosophy/'],['Explore Science','/space/science/'],['Offer help inside Si','/login/']]
  }
];

export default function WelcomeExperiences() {
  const [activeId, setActiveId] = useState('discover');
  const active = experiences.find(item => item.id === activeId) || experiences[0];

  return <div className="beginning-experience-shell beginning-experience-hub">
    <div className="beginning-experience-wall">
      <div className="beginning-wall-label"><span className="beginning-wall-glint" /> A WINDOW INTO SI</div>
      <p className="beginning-wall-copy">Explore a little of what happens here. Choose a path; its example and next steps will appear alongside it. These are illustrative previews, not live member posts.</p>
    </div>
    <div className="beginning-welcome-paths" id="welcome-paths" role="tablist" aria-label="Ways to explore Si">
      {experiences.map(item => <button key={item.id} type="button" role="tab" aria-selected={activeId === item.id} aria-controls="welcome-experience-panel" className={'beginning-welcome-card welcome-path-card' + (activeId === item.id ? ' is-active' : '')} onClick={() => setActiveId(item.id)}>
        <span className="beginning-welcome-step">{item.step}</span>
        <b>{item.title}</b>
        <p>{item.intro}</p>
        <span className="beginning-welcome-action">{activeId === item.id ? 'You are here' : 'Explore this path'} <i>↗</i></span>
      </button>)}
    </div>
    <section className="beginning-experience-preview beginning-experience-detail is-selected" id="welcome-experience-panel" role="tabpanel" aria-live="polite">
      <div className="beginning-preview-top"><span><i /> {active.meta}</span><span className="beginning-preview-index">{active.step}</span></div>
      <div className="beginning-preview-content">
        <div className="beginning-preview-scene">
          <h3>{active.scene}</h3>
          <p>{active.body}</p>
          <div className="beginning-example-feed">
            {active.sample.map(([label,body]) => <article key={label}><b>{label}</b><p>{body}</p></article>)}
          </div>
        </div>
        <div className="beginning-preview-choices"><span className="beginning-preview-label">FOLLOW THIS PATH</span>{active.choices.map(([label,href])=><Link href={href} key={label}>{label}<b>↗</b></Link>)}</div>
      </div>
      <div className="beginning-preview-boundary"><span>YOUR NEXT STEP</span><p>Keep exploring the public spaces, or sign in to take part in the member area.</p><Link href="/login/">Enter Si <b>↗</b></Link></div>
    </section>
  </div>;
}
