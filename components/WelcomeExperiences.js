'use client';

import Link from 'next/link';

const experiences = [
  {
    id:'discover', step:'LOOK AROUND', title:'See what is happening',
    intro:'A question is gathering perspectives. A small group is forming around an idea. Something is beginning.',
    meta:'PHILOSOPHY · CONVERSATION', scene:'Does progress always mean moving forward?',
    body:'A member opens a question. People bring different experiences, challenge assumptions, and add new directions to the discussion.',
    sample:[['Maya · Perspective','Progress can mean moving forward, but it can also mean noticing what we should stop doing.'],['Youssef · Question','Who gets to decide what progress looks like?'],['Lina · New angle','Maybe we should measure it by what becomes possible for more people.']],
    choices:[['Read the question','/space/philosophy/'],['Explore other subjects','/space/philosophy/'],['Join the conversation','/login/']]
  },
  {
    id:'subjects', step:'FOLLOW CURIOSITY', title:'Explore subjects',
    intro:'Move between subjects without having to decide what defines you. Follow whatever catches your attention.',
    meta:'SIX STARTING SPACES', scene:'One curiosity can lead somewhere unexpected.',
    body:'Start with a subject, follow a related topic, then move to another space. Your interests are paths to explore, not labels you have to fit.',
    sample:[['PHILOSOPHY','Meaning · Ethics · Identity'],['SCIENCE','Astronomy · Biology · Discovery'],['GAMES','Co-op · Game design · Game worlds'],['MUSIC & SOUND','Listening · Creation · Sound design']],
    choices:[['Open Philosophy','/space/philosophy/'],['Visit Games','/space/games/'],['Explore Science','/space/science/']]
  },
  {
    id:'enter', step:'ENTER SI', title:'Continue into the platform',
    intro:'Beyond the public preview, members can take part, connect, and build shared activity.',
    meta:'MEMBER AREA', scene:'From looking around to taking part.',
    body:'Inside Si, approved members can use their interests to find spaces, explore people and activities, join rooms, and contribute to shared projects.',
    sample:[['YOUR SPACES','Follow subjects and topics that matter to you.'],['ROOMS & EVENTS','Join a conversation, session, or gathering.'],['PEOPLE & CONNECTIONS','Find others through shared interests and intentions.'],['PROJECTS & INITIATIVES','Help move an idea from thought to action.']],
    choices:[['Member entry','/login/'],['See how Si begins','#first-wave'],['Browse public spaces','#spaces']]
  },
  {
    id:'question', step:'START WITH A QUESTION', title:'Bring an idea to discuss',
    intro:'A question can become a conversation. Different perspectives can open directions you had not considered.',
    meta:'A SAMPLE DISCUSSION PROMPT', scene:'Does progress always mean moving forward?',
    body:'A question is posted into a space. Others can respond with a perspective, ask for clarification, or introduce a related question.',
    sample:[['OPEN QUESTION','What does progress mean in your own life or community?'],['PERSPECTIVE 01','Sometimes progress is changing direction rather than moving faster.'],['PERSPECTIVE 02','It can also mean making something fairer or more accessible.']],
    choices:[['Explore the topic','/space/philosophy/'],['Look at life questions','/space/life/'],['Add your perspective','/login/']]
  },
  {
    id:'experience', step:'SHARE AN EXPERIENCE', title:'Make room for your story',
    intro:'An observation, a moment, a lesson, or something you are still trying to understand can become a starting point.',
    meta:'A STORY STARTER', scene:'Something I noticed changed how I see this…',
    body:'A member shares an experience without needing to turn it into a perfect lesson. Others can listen, relate, ask thoughtful questions, or share a different experience.',
    sample:[['A MOMENT','I noticed how differently people experience the same place depending on whether they feel welcome there.'],['A REFLECTION','It made me think about what actually makes a community open.'],['A QUESTION','What small thing has made you feel included somewhere?']],
    choices:[['Explore life questions','/space/life/'],['Find related subjects','/space/philosophy/'],['Share your experience','/login/']]
  },
  {
    id:'people', step:'FIND CONNECTIONS', title:'Find people with shared interests',
    intro:'Discover people through what they explore, ask, make, or want to contribute — not just through a profile.',
    meta:'CONNECTION POSSIBILITIES', scene:'People meet through what they are doing.',
    body:'Instead of relying only on profile details, Si can surface meaningful connection points: a question someone is exploring, a project they are building, or help they can offer.',
    sample:[['EXPLORING','Someone is learning about astronomy and looking for a group to observe the night sky.'],['ASKING','Someone wants to understand how communities can become more welcoming.'],['BUILDING','A small team is looking for a designer and a researcher for an early project.']],
    choices:[['Explore shared subjects','/space/science/'],['See activities','/space/games/'],['Connect inside Si','/login/']]
  },
  {
    id:'participate', step:'TAKE PART', title:'Join an activity or challenge',
    intro:'Open rooms, online events, meetups, and challenges give people something to do together.',
    meta:'SAMPLE ACTIVITY · PEOPLE JOINING', scene:'A co-op evening for curious players',
    body:'An activity gives people a clear invitation: what is happening, who it is for, and how to join. It can happen online or in a real place.',
    sample:[['THE PLAN','A relaxed co-op session. Bring a game suggestion or join a team already forming.'],['FORMAT','Open room · Online · New players welcome'],['NEXT STEP','Meet the group, choose a game, and play together.']],
    choices:[['Explore Games','/space/games/'],['See space activities','/space/music/'],['Take part as a member','/login/']]
  },
  {
    id:'create', step:'MAKE SOMETHING HAPPEN', title:'Start a project or initiative',
    intro:'A thought can become a shared experiment, a project, an initiative, or a collaboration.',
    meta:'SAMPLE PROJECT · FORMING', scene:'Build a simple weather station together',
    body:'An early idea becomes a project when people gather around a shared goal, divide tasks, exchange knowledge, and make progress visible.',
    sample:[['THE IDEA','Build a low-cost weather station and collect local observations.'],['PEOPLE NEEDED','Someone interested in sensors, someone to document results, and curious testers.'],['FIRST MILESTONE','Choose components and agree on what to measure.']],
    choices:[['Explore Science','/space/science/'],['Find creative spaces','/space/colors/'],['Start inside Si','/login/']]
  },
  {
    id:'contribute', step:'CONTRIBUTE', title:'Offer help, knowledge, or skills',
    intro:'Answer a question, share what you know, offer a skill, or help an idea move one step forward.',
    meta:'WAYS TO CONTRIBUTE', scene:'A useful contribution can be one small step.',
    body:'Not every contribution needs to become a long commitment. A helpful answer, a useful resource, feedback, or a few hours of support can move something forward.',
    sample:[['KNOWLEDGE','Explain a concept or point someone towards a useful resource.'],['SKILLS','Offer design, translation, research, coding, or practical help.'],['SUPPORT','Give feedback, test an idea, or help organize a shared activity.']],
    choices:[['Find a question','/space/philosophy/'],['Explore a project theme','/space/science/'],['Offer your contribution','/login/']]
  },
];

export default function WelcomeExperiences() {
  return <div className="beginning-experience-shell">
    <div className="beginning-experience-wall">
      <div className="beginning-wall-label"><span className="beginning-wall-glint" /> THE SI PREVIEW · A WINDOW INTO THE PLATFORM</div>
      <p className="beginning-wall-copy">Choose any path to see a fuller example of how it could work inside Si. Explore the examples here; joining, publishing, and connecting with members happens inside Si.</p>
    </div>
    <div className="beginning-welcome-paths" id="welcome-paths">
      {experiences.map((item,index) => <a key={item.id} href={'#experience-' + item.id} className="beginning-welcome-card welcome-path-card">
        <span className="beginning-welcome-step">{String(index+1).padStart(2,'0')} / {item.step}</span>
        <b>{item.title}</b>
        <p>{item.intro}</p>
        <span className="beginning-welcome-action">Look inside <i>↘</i></span>
      </a>)}
    </div>
    <div className="beginning-experience-sections">
      {experiences.map((item,index) => <section className="beginning-experience-preview beginning-experience-detail" id={'experience-' + item.id} key={item.id}>
        <div className="beginning-preview-top"><span><i /> EXAMPLE {String(index+1).padStart(2,'0')} · {item.step}</span><a href="#welcome-paths">BACK TO PATHS ↑</a></div>
        <div className="beginning-preview-content">
          <div className="beginning-preview-scene">
            <span>{item.meta}</span><h3>{item.scene}</h3><p>{item.body}</p>
            <div className="beginning-example-feed">
              {item.sample.map(([label,body]) => <article key={label}><b>{label}</b><p>{body}</p></article>)}
            </div>
          </div>
          <div className="beginning-preview-choices"><span className="beginning-preview-label">WHERE COULD YOU GO NEXT?</span>{item.choices.map(([label,href])=><Link href={href} key={label}>{label}<b>↗</b></Link>)}</div>
        </div>
        <div className="beginning-preview-boundary"><span>THE PREVIEW ENDS HERE</span><p>This is an illustrative example, not a live member post. Continue into a public space, or enter Si to take part.</p><Link href="/login/">Cross into Si <b>↗</b></Link></div>
      </section>)}
    </div>
  </div>;
}
