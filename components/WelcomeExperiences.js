'use client';

import { useState } from 'react';
import Link from 'next/link';

const experiences = [
  { id:'discover', step:'LOOK AROUND', title:'See what is happening', intro:'A question is gathering perspectives. A small group is forming around an idea. Something is beginning.', scene:'Does progress always mean moving forward?', meta:'PHILOSOPHY · CONVERSATION', choices:[['Read the question','/space/philosophy/'],['Explore other subjects','/space/philosophy/'],['Join the conversation','/login/']] },
  { id:'subjects', step:'FOLLOW CURIOSITY', title:'Explore subjects', intro:'Move between subjects without having to decide what defines you. Follow whatever catches your attention.', scene:'Philosophy · Games · Science · Music · Visual worlds · Life questions', meta:'SIX STARTING SPACES', choices:[['Open Philosophy','/space/philosophy/'],['Visit Games','/space/games/'],['Explore Science','/space/science/']] },
  { id:'enter', step:'ENTER SI', title:'Continue into the platform', intro:'Beyond the public preview, members can take part, connect, and build shared activity.', scene:'Your spaces · Your interests · People · Activities', meta:'MEMBER AREA', choices:[['Member entry','/login/'],['See how Si begins','#first-wave'],['Browse public spaces','#spaces']] },
  { id:'question', step:'START WITH A QUESTION', title:'Bring an idea to discuss', intro:'A question can become a conversation. Different perspectives can open directions you had not considered.', scene:'Does progress always mean moving forward?', meta:'A SAMPLE DISCUSSION PROMPT', choices:[['Explore the topic','/space/philosophy/'],['Look at life questions','/space/life/'],['Add your perspective','/login/']] },
  { id:'experience', step:'SHARE AN EXPERIENCE', title:'Make room for your story', intro:'An observation, a moment, a lesson, or something you are still trying to understand can become a starting point.', scene:'Something I noticed changed how I see this…', meta:'A STORY STARTER', choices:[['Explore life questions','/space/life/'],['Find related subjects','/space/philosophy/'],['Share your experience','/login/']] },
  { id:'people', step:'FIND CONNECTIONS', title:'Find people with shared interests', intro:'Discover people through what they explore, ask, make, or want to contribute — not just through a profile.', scene:'People exploring · People asking · People building', meta:'CONNECTION POSSIBILITIES', choices:[['Explore shared subjects','/space/science/'],['See activities','/space/games/'],['Connect inside Si','/login/']] },
  { id:'participate', step:'TAKE PART', title:'Join an activity or challenge', intro:'Open rooms, online events, meetups, and challenges give people something to do together.', scene:'A co-op evening for curious players', meta:'SAMPLE ACTIVITY · PEOPLE JOINING', choices:[['Explore Games','/space/games/'],['See space activities','/space/music/'],['Take part as a member','/login/']] },
  { id:'create', step:'MAKE SOMETHING HAPPEN', title:'Start a project or initiative', intro:'A thought can become a shared experiment, a project, an initiative, or a collaboration.', scene:'Build a simple weather station together', meta:'SAMPLE PROJECT · FORMING', choices:[['Explore Science','/space/science/'],['Find creative spaces','/space/colors/'],['Start inside Si','/login/']] },
  { id:'contribute', step:'CONTRIBUTE', title:'Offer help, knowledge, or skills', intro:'Answer a question, share what you know, offer a skill, or help an idea move one step forward.', scene:'Research · Feedback · Skills · Support · Collaboration', meta:'WAYS TO CONTRIBUTE', choices:[['Find a question','/space/philosophy/'],['Explore a project theme','/space/science/'],['Offer your contribution','/login/']] },
];

export default function WelcomeExperiences() {
  const [active, setActive] = useState('discover');
  const current = experiences.find(item => item.id === active);
  return <div className="beginning-experience-shell">
    <div className="beginning-experience-wall">
      <div className="beginning-wall-label"><span className="beginning-wall-glint" /> THE SI PREVIEW · A WINDOW INTO THE PLATFORM</div>
      <p className="beginning-wall-copy">You can look around, follow different paths, and see what could happen here. The boundary stays clear: joining, publishing, and connecting with members happens inside Si.</p>
    </div>
    <div className="beginning-welcome-paths">
      {experiences.map((item,index) => <button type="button" key={item.id} onClick={() => setActive(item.id)} className={'beginning-welcome-card welcome-path-card ' + (active===item.id?'is-active':'')} aria-pressed={active===item.id}>
        <span className="beginning-welcome-step">{String(index+1).padStart(2,'0')} / {item.step}</span>
        <b>{item.title}</b>
        <p>{item.intro}</p>
        <span className="beginning-welcome-action">{active===item.id?'Preview open':'Look inside'} <i>↗</i></span>
      </button>)}
    </div>
    <section className="beginning-experience-preview" aria-live="polite">
      <div className="beginning-preview-top"><span><i /> NOW PREVIEWING</span><span>{String(experiences.findIndex(item=>item.id===active)+1).padStart(2,'0')} / 09</span></div>
      <div className="beginning-preview-content">
        <div className="beginning-preview-scene"><span>{current.meta}</span><h3>{current.scene}</h3><p>{current.intro}</p></div>
        <div className="beginning-preview-choices"><span className="beginning-preview-label">WHERE COULD YOU GO NEXT?</span>{current.choices.map(([label,href])=><Link href={href} key={label}>{label}<b>↗</b></Link>)}</div>
      </div>
      <div className="beginning-preview-boundary"><span>THE PREVIEW ENDS HERE</span><p>Choose a public space to keep exploring, or enter Si to take part and make things happen.</p><Link href="/login/">Cross into Si <b>↗</b></Link></div>
    </section>
  </div>;
}
