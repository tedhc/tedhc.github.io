/* Theodore Cheng — personal site as a scripted research agent in a Messages-style conversation,
   built on the Smartisan OS 3 design system (window.Smt).
   The agent is not a model: every answer was written by hand. It shows each step and source so a visitor can check it. */
(function () {
  var React = window.React, h = React.createElement, S = window.Smt;
  var useState = React.useState, useEffect = React.useEffect, useRef = React.useRef;
  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EMAIL = 'theodore.hc@outlook.com';

  /* What the agent can read. */
  var DOCS = [
    { id: 'about', title: 'About', summary: 'Who Theodore is', body: [
      'Theodore Cheng is a researcher and designer based in Toronto.',
      'He studies how the architecture of an interface shapes the quality of human–AI interaction.'
    ] },
    { id: 'path', title: 'Path', summary: 'Education and roles', body: [
      'University of Waterloo · Bachelor of Mathematics.',
      'NYU Tandon · MS, Integrated Design and Media.',
      'TRIYO · Product Designer.',
      'Thomson Reuters · User Experience Designer, 2022–2025.',
      'Thomson Reuters · Senior Analyst, Data and AI Ethics Research, 2025–.',
      'University of Waterloo · PhD, Systems Design Engineering, from January 2027, supervised by Professor Catherine Burns.'
    ] },
    { id: 'focus', title: 'Research focus', summary: 'HCI, human–AI coordination', body: [
      'His research is in HCI and design: human–AI coordination, joint cognitive systems, HCI theory and responsible design.',
      'Governance is the motivation; the contribution he aims for is in interface and interaction design.',
      'Catherine Burns’s research on Cognitive Work Analysis is close to the questions he wants to study.'
    ] },
    { id: 'gulf', title: 'The Gulf of Oversight', summary: 'An early framework', body: [
      'A design-theory counterpart to Norman’s gulfs of execution and evaluation.',
      'Four dimensions: [dimension 1], [dimension 2], [dimension 3], [dimension 4].',
      'He has since widened the question from supervising AI to human–AI interaction quality in general.'
    ] },
    { id: 'priority', title: 'Priority Inversion', summary: 'A related concept', body: [
      'A concept that came out of the Gulf of Oversight work: [one-sentence definition].'
    ] },
    { id: 'pubs', title: 'Publications', summary: 'CUI ’25, HCII ’25', body: [
      '[Paper title]. CUI ’25. Sole author.',
      '[Paper title]. HCII ’25. Sole author.'
    ] },
    { id: 'tr', title: 'Thomson Reuters', summary: 'Design, then AI ethics', body: [
      'As a User Experience Designer (2022–2025) he designed agentic AI products for legal and tax professionals, including CoCounsel.',
      'As a Senior Analyst in Data and AI Ethics Research (2025–) he works on EU AI Act compliance.',
      'Building agentic AI products before studying how people and AI systems work together is where his research questions come from.'
    ] },
    { id: 'photo', title: 'Photography', summary: 'Off the clock', body: [
      'He shoots with a Leica Q3 43, a Leica M6 and a Leica Minilux, and prefers candid moments to staged ones.'
    ] },
    { id: 'contact', title: 'Contact', summary: 'Email first', body: [
      'Email: ' + EMAIL,
      'LinkedIn: [your profile URL]',
      'Google Scholar: [your profile URL]'
    ] }
  ];
  function doc(id) { for (var i = 0; i < DOCS.length; i++) if (DOCS[i].id === id) return DOCS[i]; return null; }

  /* What the agent can answer; keys route a typed question here. */
  var INTENTS = [
    { id: 'research', ask: 'What do you research?', keys: ['research', 'study', 'studies', 'hci', 'interaction', 'interface', 'focus', 'topic', 'work on', 'joint cognitive', 'coordination'],
      sources: ['focus', 'gulf'],
      short: 'Theodore studies how the architecture of an interface shapes the quality of human–AI interaction. The work sits in HCI and design: human–AI coordination, joint cognitive systems, HCI theory and responsible design.',
      more: 'Governance is the reason the work matters to him, not the contribution; what he aims to add is in interface and interaction design. An early framework of his, the Gulf of Oversight, was written as a counterpart to Norman’s gulfs. He has since widened the question beyond supervising AI to interaction quality in general.' },
    { id: 'gulf', ask: 'What is the Gulf of Oversight?', keys: ['gulf', 'oversight', 'norman', 'framework', 'priority', 'inversion'],
      sources: ['gulf', 'priority'],
      short: 'The Gulf of Oversight is an early framework of Theodore’s, written as a design-theory counterpart to Norman’s gulfs of execution and evaluation. It has four dimensions: [dimension 1], [dimension 2], [dimension 3] and [dimension 4].',
      more: 'Working on it led to a related concept, Priority Inversion: [one-sentence definition]. He has since moved past the framework’s focus on supervision toward human–AI interaction quality more broadly.' },
    { id: 'phd', ask: 'Where is your PhD?', keys: ['phd', 'waterloo', 'burns', 'doctor', 'school', 'university', 'supervis', 'cognitive work', 'advisor'],
      sources: ['path', 'focus'],
      short: 'From January 2027 he is doing a PhD in Systems Design Engineering at the University of Waterloo, supervised by Professor Catherine Burns.',
      more: 'Burns’s research on Cognitive Work Analysis is close to the questions he wants to study: human–AI coordination and joint cognitive systems.' },
    { id: 'tr', ask: 'What did you build at Thomson Reuters?', keys: ['thomson', 'reuters', 'cocounsel', 'build', 'built', 'job', 'work at', 'eu ai act', 'compliance', 'design', 'product'],
      sources: ['tr', 'path'],
      short: 'From 2022 to 2025 he was a User Experience Designer at Thomson Reuters, designing agentic AI products for legal and tax professionals, including CoCounsel. Since 2025 he has been a Senior Analyst in Data and AI Ethics Research, working on EU AI Act compliance.',
      more: 'Building agentic AI products first, and studying how people and AI systems work together second, is where his research questions come from.' },
    { id: 'path', ask: 'How did you get here?', keys: ['background', 'math', 'nyu', 'education', 'path', 'career', 'history', 'triyo', 'degree', 'get here'],
      sources: ['path'],
      short: 'Mathematics at the University of Waterloo, then an MS in Integrated Design and Media at NYU Tandon. Then product design at TRIYO and UX design at Thomson Reuters, followed by AI ethics research there. Next is a PhD back at Waterloo.',
      more: 'Each step came at the same question from a different side: first the formal tools, then design research, then building and governing AI products in practice.' },
    { id: 'pubs', ask: 'What have you published?', keys: ['publication', 'paper', 'publish', 'cui', 'hcii', 'article'],
      sources: ['pubs'],
      short: 'Two sole-authored papers: [Paper title] at CUI ’25 and [Paper title] at HCII ’25.',
      more: 'Both sit in HCI and look at human–AI interaction. [One sentence on what each paper argues.]' },
    { id: 'photo', ask: 'What do you do outside work?', keys: ['photo', 'camera', 'leica', 'hobby', 'outside', 'free time'],
      sources: ['photo'],
      short: 'He photographs, with a Leica Q3 43, a Leica M6 and a Leica Minilux, and prefers candid moments to staged ones.',
      more: '[A sentence about what you like to photograph.]' },
    { id: 'contact', ask: 'How can I reach you?', keys: ['contact', 'email', 'reach', 'linkedin', 'scholar', 'hire', 'talk', 'collaborat'],
      sources: ['contact'],
      short: 'Email is the quickest way: ' + EMAIL + '.',
      more: 'He is also on LinkedIn ([your profile URL]) and Google Scholar ([your profile URL]).' }
  ];
  function intent(id) { for (var i = 0; i < INTENTS.length; i++) if (INTENTS[i].id === id) return INTENTS[i]; return null; }

  function route(text) {
    var t = text.toLowerCase(), best = null, score = 0;
    INTENTS.forEach(function (it) {
      var s = 0;
      it.keys.forEach(function (k) { if (t.indexOf(k) >= 0) s += k.length; });
      if (s > score) { score = s; best = it; }
    });
    return best;
  }
  function stepsFor(it, question) {
    var steps = [{ verb: 'Matched', text: 'your message to “' + it.ask + '”', note: question === it.ask ? 'suggested question' : 'by keywords' }];
    it.sources.forEach(function (id) { steps.push({ verb: 'Read', text: doc(id).title, doc: id }); });
    steps.push({ verb: 'Wrote', text: 'the reply from ' + it.sources.length + (it.sources.length === 1 ? ' note' : ' notes'), note: 'nothing else' });
    return steps;
  }
  function now() { var d = new Date(); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }

  /* ---- Personal settings: replace the placeholders with your own files ---- */
  /* Avatar: a square image path such as 'assets/img/avatar.jpg'. Empty shows initials. */
  var AVATAR = 'assets/img/avatar.jpg';
  /* Photos: { src: 'assets/img/photo-1.jpg', alt: 'what is in the photo' }. Empty slots show placeholders. */
  var PHOTOS = [null, null, null, null];

  /* The agent speaks first: a short brief, each line opens a conversation. */
  var BRIEF = [
    { label: 'Now', text: 'Senior Analyst, Data and AI Ethics Research at Thomson Reuters, working on EU AI Act compliance', intent: 'tr' },
    { label: 'Research', text: 'How the architecture of an interface shapes the quality of human–AI interaction', intent: 'research' },
    { label: 'Next', text: 'PhD in Systems Design Engineering at Waterloo with Catherine Burns, from January 2027', intent: 'phd' }
  ];

  /* Big Bang keywords on the welcome screen. */
  var KEYWORDS = ['human–AI interaction', 'interface architecture', 'oversight', 'joint cognitive systems', 'Cognitive Work Analysis', 'CoCounsel', 'EU AI Act', 'Waterloo', 'Leica'];

  /* Typed messages get cheerful nonsense: there is no model here to read them. Seeded by the text, so the same words give the same nonsense. */
  var SYL = ['bla', 'zorp', 'fiz', 'quan', 'mel', 'tro', 'snick', 'wib', 'glo', 'ploo', 'vek', 'dar', 'nim', 'zu', 'kra', 'po', 'lix', 'shmo', 'tep', 'wonk', 'bri', 'ga', 'flum', 'ox'];
  function gibberish(text) {
    var seed = 7; for (var i = 0; i < text.length; i++) seed = (seed * 31 + text.charCodeAt(i)) % 2147483647;
    function rnd(n) { seed = (seed * 48271) % 2147483647; return seed % n; }
    function word() { var w = ''; for (var k = 0, m = 1 + rnd(3); k < m; k++) w += SYL[rnd(SYL.length)]; return w; }
    var longest = (text.match(/[A-Za-z]{4,}/g) || []).sort(function (a, b) { return b.length - a.length; })[0];
    var echo = longest ? longest.toLowerCase().split('').sort(function () { return rnd(3) - 1; }).join('') : null;
    var out = [];
    for (var sIdx = 0; sIdx < 2; sIdx++) {
      var ws = [];
      for (var j = 0, n = 5 + rnd(5); j < n; j++) ws.push(word());
      if (sIdx === 0 && echo) ws.splice(1 + rnd(ws.length - 1), 0, '“' + echo + '”');
      var sentence = ws.join(' ');
      out.push(sentence.charAt(0).toUpperCase() + sentence.slice(1) + (sIdx === 0 ? ', ' + word() + '?' : ['!', '.', '…'][rnd(3)]));
    }
    return out.join(' ');
  }

  var seq = 1;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }

  function Avatar(p) {
    return h('span', { className: cx('smt-msg-avatar', 'avatar', p.className), 'aria-hidden': 'true' },
      AVATAR ? h('img', { src: AVATAR, alt: '' }) : 'TC');
  }

  /* Note cloud: the agent is the hub; its notes float around it as words of different weights.
     Read notes light up and draw a line to the hub. Positions are hand-placed on a 760 x 260 field. */
  var MAP_W = 760, MAP_H = 260, HUB = { x: 380, y: 222 };
  var CLOUD = {
    focus:    { x: 222, y: 94,  w: 1.00, r: -2 },
    gulf:     { x: 566, y: 70,  w: 0.94, r: 2 },
    tr:       { x: 626, y: 160, w: 0.80, r: 0 },
    path:     { x: 120, y: 168, w: 0.72, r: 2 },
    pubs:     { x: 420, y: 134, w: 0.66, r: -2 },
    priority: { x: 330, y: 20,  w: 0.60, r: 0 },
    about:    { x: 96,  y: 46,  w: 0.55, r: -3 },
    photo:    { x: 664, y: 240, w: 0.50, r: 2 },
    contact:  { x: 86,  y: 240, w: 0.48, r: 0 }
  };
  var NODES = DOCS.map(function (d, i) {
    var c = CLOUD[d.id];
    return { id: d.id, title: d.title, x: c.x, y: c.y, w: c.w, r: c.r, i: i };
  });
  /* A hanging-thread curve from a note to the hub: drops below the note, then swings into the agent. */
  function thread(n) {
    var side = n.x < HUB.x ? 1 : -1;
    var c1x = n.x + side * 18, c1y = n.y + 70 + (n.i % 3) * 14;
    var c2x = HUB.x - side * (60 + (n.i % 4) * 12), c2y = HUB.y - 80 - (n.i % 2) * 20;
    return 'M' + n.x + ' ' + n.y + ' C' + c1x + ' ' + c1y + ' ' + c2x + ' ' + c2y + ' ' + HUB.x + ' ' + HUB.y;
  }
  function NoteMap(p) {
    var read = p.read || [];
    var hov = useState(null), hover = hov[0];
    var lit = NODES.filter(function (n) { return read.indexOf(n.id) >= 0; });
    var hinted = hover && read.indexOf(hover) < 0 ? NODES.filter(function (n) { return n.id === hover; }) : [];
    return h('div', { className: cx('map', p.compact && 'is-compact', read.length && 'has-read') },
      h('svg', { className: 'map-lines', viewBox: '0 0 ' + MAP_W + ' ' + MAP_H, preserveAspectRatio: 'none', 'aria-hidden': 'true' },
        h('defs', null, lit.map(function (n) {
          return h('linearGradient', { key: n.id, id: 'g-' + n.id, gradientUnits: 'userSpaceOnUse', x1: n.x, y1: n.y, x2: HUB.x, y2: HUB.y },
            h('stop', { offset: '0', stopColor: '#5c85e5', stopOpacity: '0.95' }),
            h('stop', { offset: '1', stopColor: '#88abf4', stopOpacity: '0.55' }));
        })),
        hinted.map(function (n) { return h('path', { key: 'h-' + n.id, className: 'map-hint', d: thread(n) }); }),
        lit.map(function (n, k) {
          var d = thread(n);
          return h('g', { key: n.id },
            h('path', { className: 'map-glow', d: d }),
            h('path', { className: 'map-line', d: d, stroke: 'url(#g-' + n.id + ')' }),
            REDUCED ? null : [0, 1, 2].map(function (j) {
              return h('circle', { key: j, className: 'map-spark', r: j === 0 ? 3.2 : 2.2 },
                h('animateMotion', { dur: '1.9s', begin: (0.75 + j * 0.6 + k * 0.25) + 's', repeatCount: 'indefinite', path: d, keyTimes: '0;1', keyPoints: '0;1', calcMode: 'spline', keySplines: '0.4 0 0.6 1' }));
            }));
        })),
      NODES.map(function (n) {
        var on = read.indexOf(n.id) >= 0;
        return h('button', { key: n.id, type: 'button', className: cx('word', on && 'is-on'),
          style: { left: (n.x / MAP_W * 100) + '%', top: (n.y / MAP_H * 100) + '%',
            '--w': n.w, '--r': n.r + 'deg', '--d': (5 + (n.i % 4) * 1.3) + 's', '--delay': (-n.i * 0.9) + 's' },
          onMouseEnter: function () { hov[1](n.id); }, onMouseLeave: function () { hov[1](null); },
          onFocus: function () { hov[1](n.id); }, onBlur: function () { hov[1](null); },
          onClick: function () { p.onOpen(n.id); }, 'aria-label': n.title + (on ? ' (read for this reply)' : '') },
          h('span', { className: 'word-text' }, n.title));
      }),
      h('div', { className: cx('map-hub', read.length && 'is-receiving'), style: { left: (HUB.x / MAP_W * 100) + '%', top: (HUB.y / MAP_H * 100) + '%' } }, p.hub));
  }

  function StepList(p) {
    var m = p.msg;
    return h('ol', { className: 'trace' },
      m.steps.slice(0, m.revealed).map(function (s, i) {
        return h('li', { key: i, className: 'trace-step' },
          h(S.Icon, { name: s.verb === 'Read' ? 'doc' : s.verb === 'Matched' ? 'search' : 'edit', size: 16 }),
          h('span', { className: 'trace-verb' }, s.verb), ' ',
          s.doc ? h('button', { type: 'button', className: 'trace-link', onClick: function () { p.onOpen(s.doc); } }, s.text) : s.text,
          s.note ? h('span', { className: 'trace-note' }, ' · ' + s.note) : null);
      }));
  }

  function Steps(p) {
    var m = p.msg, done = m.revealed >= m.steps.length;
    var reads = m.steps.filter(function (s) { return s.doc; }).map(function (s) { return s.text; });
    var open = !done || m.showSteps;
    return h('div', { className: 'steps' },
      h('button', { type: 'button', className: 'steps-toggle', 'aria-expanded': open ? 'true' : 'false', disabled: !done,
        onClick: function () { p.onPatch(m.id, { showSteps: !m.showSteps }); } },
        done ? null : h('span', { className: 'smt-spinner steps-spin', 'aria-hidden': 'true' }),
        h('span', null, done ? 'Read ' + reads.join(' and ') : 'Working…'),
        done ? h(S.Icon, { name: open ? 'chevronUp' : 'chevronDown', size: 16 }) : null),
      open ? h(StepList, { msg: m, onOpen: p.onOpen }) : null);
  }

  function Choices(p) {
    return h('div', { className: cx('choices', p.center && 'is-center'), role: 'group', 'aria-label': p.label },
      p.items.map(function (it) {
        return h('button', { key: it.id, type: 'button', className: 'choice', onClick: function () { p.onPick(it); } }, it.ask);
      }));
  }

  function AgentTurn(p) {
    var m = p.msg, body;
    if (m.kind === 'gib') {
      body = m.ready ? [
        h('p', { key: 'g', className: 'gib' }, m.text),
        h('p', { key: 'n' }, 'That was gibberish, on purpose. There’s no AI behind this box: I only recognise a few topics Theodore wrote answers for, and this wasn’t one of them. Try one of these:'),
        h(Choices, { key: 'c', label: 'Questions I can answer', items: INTENTS.slice(0, 6), onPick: function (it) { p.onAsk(it.ask, it.id); } })
      ] : [h('span', { key: 't', className: 'typing', role: 'img', 'aria-label': 'Typing' }, h('i'), h('i'), h('i'))];
      return h('div', { className: 'turn turn-agent' }, h(Avatar, { className: 'turn-avatar' }), h('div', { className: 'turn-body' }, body));
    }
    if (m.kind === 'miss') {
      body = [
        h('p', { key: 'a' }, 'I can only answer from the notes Theodore gave me, and none of them cover “' + m.question + '”. Here’s what I can answer:'),
        h(Choices, { key: 'b', label: 'Questions I can answer', items: INTENTS, onPick: function (it) { p.onAsk(it.ask, it.id); } })
      ];
    } else {
      var it = intent(m.intent), done = m.revealed >= m.steps.length;
      body = [
        h(Steps, { key: 's', msg: m, onOpen: p.onOpen, onPatch: p.onPatch }),
        done ? h('div', { key: 'a', className: 'answer' }, h('p', null, it.short), m.detail ? h('p', null, it.more) : null) : null,
        done ? h('div', { key: 'src', className: 'sources' },
          h('span', { className: 'sources-label' }, 'Sources'),
          it.sources.map(function (id) {
            return h('button', { key: id, type: 'button', className: 'source', onClick: function () { p.onOpen(id); } }, h(S.Tag, { tone: 'blue' }, doc(id).title));
          })) : null,
        done ? h('div', { key: 'st', className: 'steer', role: 'group', 'aria-label': 'Steer this reply' },
          h(S.Button, { onClick: function () { p.onPatch(m.id, { detail: !m.detail }); } }, m.detail ? 'Shorter' : 'More detail'),
          h(S.Button, { onClick: function () { p.onPatch(m.id, { clarify: !m.clarify }); } }, 'Not what I asked')) : null,
        m.clarify ? h('div', { key: 'c', className: 'clarify' },
          h('p', null, 'Which did you mean?'),
          h(Choices, { label: 'Pick the question you meant', items: INTENTS.filter(function (x) { return x.id !== it.id; }),
            onPick: function (x) { p.onPatch(m.id, { clarify: false }); p.onAsk(x.ask, x.id); } })) : null
      ];
    }
    return h('div', { className: 'turn turn-agent' },
      h(Avatar, { className: 'turn-avatar' }),
      h('div', { className: 'turn-body' }, body));
  }

  /* The usual AI disclaimer, turned around: there is no model here. */
  function Disclaimer(p) {
    return h('p', { className: 'disclaimer' },
      'No AI here. Every reply was written by Theodore, so any mistakes are his own. ',
      h('button', { type: 'button', className: 'link-btn', onClick: p.onWhy }, 'Why it looks like an agent'));
  }

  function Photos() {
    return h('section', { className: 'photos', 'aria-label': 'Photographs' },
      h('div', { className: 'photos-head' }, h('span', null, 'Through the viewfinder'), h('span', { className: 'photos-sub' }, 'Leica Q3 43 · M6 · Minilux')),
      h('div', { className: 'photos-row' },
        PHOTOS.map(function (ph, i) {
          return ph
            ? h('figure', { key: i, className: 'photo' }, h('img', { src: ph.src, alt: ph.alt || '', loading: 'lazy' }))
            : h('div', { key: i, className: 'photo is-empty' }, '[Your photo]');
        })));
  }

  function KeywordBang(p) {
    var st = useState([]), sel = st[0];
    var words = sel.map(function (i) { return KEYWORDS[i]; });
    return h('section', { className: 'bang', 'aria-label': 'Ask by keyword' },
      h(S.BigBang, { className: 'bang-chips', 'aria-label': 'Research keywords', tokens: KEYWORDS, selected: sel, onSelect: function (idx) { st[1](idx); } }),
      h('div', { className: 'bang-action' },
        sel.length
          ? h(S.Button, { variant: 'primary', icon: 'send', onClick: function () { p.onAsk('Tell me about ' + words.join(' and ')); st[1]([]); } }, 'Ask about ' + words.join(' + '))
          : h('span', { className: 'bang-hint' }, 'Tap a keyword, or a few, then ask')));
  }

  function App() {
    var msgsS = useState([]), msgs = msgsS[0], setMsgs = msgsS[1];
    var citedS = useState([]), cited = citedS[0], setCited = citedS[1];
    var sheetS = useState(null), sheet = sheetS[0], setSheet = sheetS[1];
    var textS = useState(''), text = textS[0], setText = textS[1];
    var logRef = useRef(null);

    useEffect(function () { var el = logRef.current; if (el) el.scrollTop = el.scrollHeight; }, [msgs]);

    function patch(id, p) { setMsgs(function (l) { return l.map(function (m) { return m.id === id ? Object.assign({}, m, p) : m; }); }); }
    function cite(id) { setCited(function (c) { return c.indexOf(id) >= 0 ? c : c.concat([id]); }); }
    function babble(question) {
      var q = (question || '').trim(); if (!q) return;
      var gid = seq + 1;
      setCited([]);
      setMsgs(function (l) { return l.concat([{ id: seq++, role: 'user', text: q, time: now() }, { id: seq++, role: 'agent', kind: 'gib', text: gibberish(q), ready: REDUCED, time: now() }]); });
      if (!REDUCED) setTimeout(function () { patch(gid, { ready: true }); }, 1300);
    }
    function ask(question, forced) {
      var q = (question || '').trim(); if (!q) return;
      var it = forced ? intent(forced) : route(q), t = now();
      var u = { id: seq++, role: 'user', text: q, time: t };
      setCited([]);
      if (!it) { setMsgs(function (l) { return l.concat([u, { id: seq++, role: 'agent', kind: 'miss', question: q, time: t }]); }); return; }
      var steps = stepsFor(it, q), aid = seq++;
      setMsgs(function (l) { return l.concat([u, { id: aid, role: 'agent', intent: it.id, steps: steps, revealed: REDUCED ? steps.length : 0, detail: false, clarify: false, showSteps: false, time: t }]); });
      if (REDUCED) { it.sources.forEach(cite); return; }
      steps.forEach(function (s, i) {
        setTimeout(function () { patch(aid, { revealed: i + 1 }); if (s.doc) cite(s.doc); }, 550 * (i + 1));
      });
    }
    function openDoc(id) { setSheet({ kind: 'doc', id: id }); }
    function reset() { setMsgs([]); setCited([]); setText(''); }
    var close = function () { setSheet(null); };
    var openD = sheet && sheet.kind === 'doc' ? doc(sheet.id) : null;
    var empty = msgs.length === 0;

    var more = h(S.Popover, { align: 'end', trigger: h(S.Button, { icon: 'more', 'aria-label': 'More' }),
      items: [
        { label: 'Why this site is an agent', icon: 'info', onClick: function () { setSheet({ kind: 'why' }); } },
        { label: 'Email Theodore', icon: 'send', onClick: function () { location.href = 'mailto:' + EMAIL; } },
        { label: 'Start over', icon: 'trash', onClick: reset }
      ] });

    /* What the agent is doing right now, for the title bar */
    var status = { state: 'idle', text: 'Idle · ' + DOCS.length + ' notes' };
    var lastAgent = null;
    for (var k = msgs.length - 1; k >= 0; k--) { if (msgs[k].role === 'agent') { lastAgent = msgs[k]; break; } }
    if (lastAgent && lastAgent.kind === 'gib') status = lastAgent.ready ? { state: 'done', text: 'Replied in gibberish · not an AI' } : { state: 'working', text: 'Making something up…' };
    else if (lastAgent && lastAgent.kind === 'miss') status = { state: 'done', text: 'No matching note' };
    else if (lastAgent) {
      if (lastAgent.revealed < lastAgent.steps.length) {
        var step = lastAgent.steps[lastAgent.revealed];
        status = { state: 'working', text: step.verb === 'Read' ? 'Reading ' + step.text + '…' : step.verb === 'Matched' ? 'Matching your question…' : 'Writing the reply…' };
      } else {
        var n = intent(lastAgent.intent).sources.length;
        status = { state: 'done', text: 'Replied · read ' + n + (n === 1 ? ' note' : ' notes') };
      }
    }

    var composer = h('div', { className: 'composer-card' },
      h(S.Composer, { value: text, onChange: setText, onSend: function (t) { if (route(t)) ask(t); else babble(t); setText(''); },
        placeholder: 'Ask me anything…', label: 'Your message', sendLabel: 'Send' }));

    return h('div', { className: cx('app smt-page', empty ? 'is-empty' : 'is-chat') },
      empty
        ? h('div', { className: 'float-actions' },
            h('a', { className: 'smt-btn', href: 'mailto:' + EMAIL }, 'Email'),
            more)
        : h('header', { className: 'top' },
            h('div', { className: 'top-side' }, h(S.Button, { icon: 'add', 'aria-label': 'New conversation', onClick: reset })),
            h('div', { className: 'top-id' },
              h(Avatar, { className: 'top-avatar' }),
              h('div', { className: 'top-text' },
                h('span', { className: 'top-name' }, 'Theodore Cheng'),
                h('span', { className: 'top-status', role: 'status' },
                  h('i', { className: 'status-light is-' + status.state, 'aria-hidden': 'true' }), status.text))),
            h('div', { className: 'top-side top-right' }, more)),

      empty
        ? h('main', { className: 'home' },
            h('div', { className: 'hero' },
              h(NoteMap, { read: [], onOpen: openDoc, hub: h(Avatar, { className: 'hero-avatar' }) }),
              h('p', { className: 'map-caption' }, 'Each word is a note the agent can read. Tap one to open it.'),
              h('h1', { className: 'hero-name' }, 'Theodore Cheng'),
              h('p', { className: 'hero-lead' }, 'Researcher and designer in Toronto. My agent answers from the notes around it, and shows you which ones it read.')),
            h('div', { className: 'column' },
              h(KeywordBang, { onAsk: function (q) { ask(q); } }),
              h('div', null, composer, h(Disclaimer, { onWhy: function () { setSheet({ kind: 'why' }); } })),
              h('section', { className: 'brief', 'aria-label': 'Brief from the agent' },
                h('div', { className: 'brief-head' },
                  h(Avatar, { className: 'brief-avatar' }),
                  h('span', null, 'The agent’s brief'),
                  h('span', { className: 'brief-time' }, 'Updated Dec 2026')),
                BRIEF.map(function (b) {
                  var it = intent(b.intent);
                  return h('button', { key: b.label, type: 'button', className: 'brief-row', onClick: function () { ask(it.ask, it.id); } },
                    h('span', { className: 'brief-label' }, b.label),
                    h('span', { className: 'brief-text' }, b.text),
                    h(S.Icon, { name: 'chevronRight', size: 18 }));
                })),
              h(Photos)))
        : h('main', { className: 'chat' },
            h('div', { className: 'chat-map' }, h(NoteMap, { compact: true, read: cited, onOpen: openDoc, hub: h(Avatar, { className: 'map-avatar' }) })),
            h('div', { className: 'log', ref: logRef, 'aria-live': 'polite' },
              h('div', { className: 'log-inner' },
                msgs.map(function (m) {
                  return m.role === 'user'
                    ? h(S.MessageBubble, { key: m.id, from: 'out' }, m.text)
                    : h(AgentTurn, { key: m.id, msg: m, onOpen: openDoc, onAsk: ask, onPatch: patch });
                }))),
            h('div', { className: 'dock' },
              h('div', { className: 'dock-inner' }, composer, h(Disclaimer, { onWhy: function () { setSheet({ kind: 'why' }); } })))),

      h('footer', { className: 'credit' }, 'Interface built on a Smartisan OS 3–style design system, rebuilt from SmartisanTech’s Apache-2.0 resources; not affiliated with Smartisan. ',
        h('a', { href: 'licenses/Apache-2.0-SmartisanTech.txt' }, 'License')),

      openD ? h(S.BottomSheet, { title: openD.title, onClose: close },
        h('div', { className: 'doc' },
          h('p', { className: 'doc-kicker' }, empty ? 'One of the notes the agent can read.' : cited.indexOf(openD.id) >= 0 ? 'The agent read this note for its last reply.' : 'The agent did not use this note in its last reply.'),
          openD.body.map(function (t, i) { return h('p', { key: i }, t); }))) : null,

      sheet && sheet.kind === 'why' ? h(S.BottomSheet, { title: 'Why this site is an agent', onClose: close },
        h('div', { className: 'doc' },
          h('p', null, 'Nothing here is generated. The replies were written in advance: if your words match a topic Theodore wrote about, the agent shows how it put that answer together. Anything else gets cheerful nonsense back, because nothing here can actually read it.'),
          h('p', null, 'The interface is the point. The notes the agent can read sit around it on the map, and the ones it reads light up and connect. Every reply lists its steps, each note can be opened and checked, and you can ask for more or less detail or tell it that it misunderstood.'),
          h('p', null, 'How much a person can see, check and correct is the kind of question my research asks about human–AI interaction.'))) : null);
  }

  ReactDOM.createRoot(document.getElementById('root')).render(h(App));
})();
