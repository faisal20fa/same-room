/* Edit the name here. It appears in the header, the title and the contact page. */
window.BRAND = { name: 'Dr. Sultan Almujil', line: 'Leadership advisory' };
/* Three destinations, two flights. flight = a clip from space to the ground; it rests on its last frame. */
window.WORLDS = [
  { id: 'w-room', nav: 'Same room', title: 'Same room', video: 'horizon', poster: 'horizon', facts: [['Different outcome', 'Why one person changes after training and another does not.'], ['Prepared for', 'Public Health Authority'], ['Our role', 'Six-month advisor for leadership and employee development.'], ['Here', 'Who we are, and the health ecosystem we know.']] },
  { id: 'w-skills', nav: 'Skills', title: 'Skills', flight: 'earth', facts: [['Who', 'Every department, at every level.'], ['Based on', 'Your competency framework, the weakest points first.'], ['Covers', 'Leadership, communication, storytelling, business etiquette, problem solving and more.'], ['Here', 'Our services, and how we deliver them.']] },
  { id: 'w-simulate', nav: 'Simulate', title: 'Simulate', flight: 'venus', peek: 'build', peekName: 'The Big Bid', facts: [['Example', 'The Big Bid, one of our simulations.'], ['Made for', 'Managers and senior leaders, 12 to 24 people.'], ['Develops', 'Priorities, influence, decisions under pressure.'], ['Here', 'The simulation, the people and how to begin.']] }
];
window.PARTS = [['who', 'Who we are'], ['ecosystem', 'Ecosystem'], ['services', 'Services'], ['how', 'How'], ['simulation', 'Simulation'], ['people', 'People'], ['contact', 'Contact']];
window.PITCH = {
  levels: ['Senior leaders', 'Managers', 'New leaders', 'Specialists and employees'],
  // name, the weakness it answers, what it looks like when strong, focus per level, interventions
  competencies: [
    ['Leadership', 'People follow the instruction, then wait for the next one.', 'People commit to the direction because they accept the leader\'s authority.',
      ['Leading change and setting direction across departments', 'Choosing the style that fits the situation, delegating whole tasks', 'Moving from colleague to leader, first delegation and feedback', 'Taking ownership and leading without a title'], 'Course, simulation, coaching'],
    ['Communication', 'The message is correct, and it is understood in three ways.', 'Voice, presence and words carry the same message.',
      ['Messages to staff, partners and the public', 'Difficult conversations and clear direction', 'Listening, asking, and feedback people can use', 'Clear updates, questions and meetings'], 'Course, recorded practice, peer circle'],
    ['Storytelling', 'Strong data, and no decision at the end of the meeting.', 'The audience moves from context to facts, to belief, to action.',
      ['Turning strategy into a story people repeat', 'Presenting a case and asking for support', 'A first presentation with a strong opening', 'Explaining technical work to non-specialists'], 'Workshop, case challenge, recorded practice'],
    ['Business etiquette', 'Late replies, long meetings, promises without dates.', 'Colleagues and partners know what to expect, every time.',
      ['Presence, discretion and representing the Authority', 'Running meetings and disagreeing with respect', 'Professional presence and reliability', 'Messages, meetings, punctuality and follow-through'], 'Workshop, 30-day habit, toolkit'],
    ['Problem solving', 'The discussion starts with solutions.', 'The team agrees on the problem and its cause before it chooses.',
      ['Framing problems that cross departments', 'Root cause, options and trade-offs', 'A simple method used every time', 'Separating evidence, assumption and symptom'], 'Workshop, case challenge, action project'],
    ['Strategic thinking', 'Everything is a priority.', 'Each task is tied to a goal, and lower-value work stops.',
      ['Scenarios, priorities and measures', 'Linking the department\'s work to strategy', 'Planning beyond the week', 'Knowing which goal your work serves'], 'Course, simulation, advisory'],
    ['Deciding under pressure', 'Decisions wait for information that will not arrive.', 'The team knows what is enough to act on, and reviews it afterwards.',
      ['Crisis decisions and public messages', 'Deciding, escalating and reviewing', 'Staying calm and asking for what is missing', 'Acting within your authority and escalating on time'], 'Simulation, case challenge, coaching'],
    ['Self-awareness', 'The first reaction becomes the reputation.', 'People notice their interpretation before they act on it.',
      ['The effect of a leader\'s words and gestures', 'Reading the room and regulating emotion', 'How repeated behaviour becomes reputation', 'One small behaviour, repeated for 30 days'], 'Leaders\' talk, workshop, 30-day habit']
  ],
  scenes: [
    { name: 'Build', video: 'build', facts: [['What happens', 'Four teams open one shared bid with limited resources.'], ['What they do', 'Receive, plan and trade against a three-minute clock.'], ['What it develops', 'Prioritising and planning.'], ['What we observe', 'Who plans and who reacts.']] },
    { name: 'Crisis', video: 'crisis', facts: [['What happens', 'An event interrupts the quarter: heat, supply, cyber, inspection.'], ['What they do', 'Choose what to protect and what to give up.'], ['What it develops', 'Deciding under pressure, crisis communication.'], ['What we observe', 'Speed, calm, and the use of information.']] },
    { name: 'Decide', video: 'committee', facts: [['What happens', 'A committee watches while teams bargain. Agreements are verbal.'], ['What they do', 'Offer, promise, then keep or break it.'], ['What it develops', 'Negotiation, influence and reliability.'], ['What we observe', 'Whether actions match words.']] },
    { name: 'Result', video: 'full', facts: [['What happens', 'Four quarters end and the committee announces its decision.'], ['What they do', 'See what each team did, on one screen.'], ['What it develops', 'Reflection, feedback and accountability.'], ['What we observe', 'Evidence the rest of the course works on.']] }
  ],
  courses: {
    2: ['before', 'game', 'after', 'after'],
    3: ['before', 'before', 'game', 'after', 'after', 'after'],
    4: ['before', 'before', 'before', 'game', 'after', 'after', 'after', 'after'],
    5: ['before', 'before', 'before', 'before', 'game', 'after', 'after', 'after', 'after', 'after']
  }
};
