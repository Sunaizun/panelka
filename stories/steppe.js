STORIES.push({
  id: 'steppe',
  title: 'Steppe Runner',
  format: 'Comic',
  mood: ['Tense', 'Warm'],
  genre: ['Adventure', 'Sci-fi'],
  status: 'Ongoing',
  scene: 'steppe',
  pal: ['#3aa7d8', '#ffe39a', '#e0b04a', '#b9802f', '#6b431f', '#fffdf0'],
  about:
    'The network is down across the whole steppe, so letters travel the old way: one courier, one mechanical horse, nine hundred kilometres.',
  cast: { A: { hair: 3, hc: '#241a1a', fit: '#c8352e' }, B: { kind: 'horse', fit: '#9fb4c4' } },
  chapters: [
    {
      n: 1,
      name: 'Nine hundred kilometres',
      panels: [
        'steppe|a.b.|* One letter. Four days. No signal.',
        'steppe|A.|A: How far, Tulpar?',
        'plain|B.|B: 611 km. Battery: 40 percent.',
        'steppe|A>|A: Then we ride at noon and charge as we go.',
        'steppe||# FWOOOOM',
        'speed|A!|A: Dust storm! Panels in!',
        'plain|B!|B: Battery: 9 percent.',
        "steppe|A-|A: Shut down. I'll walk you.",
        'steppe|a-b_|* She pulled a 300 kilo horse until dark.',
        'plain|A.|* Then, very far off: a lamp.',
        "steppe|A+B.|A: Someone's awake. / B: Battery: 2 percent.",
        'steppe|a+b+|* 598 km to go.',
      ],
    },
  ],
});
