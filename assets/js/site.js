/* Theodore Cheng — personal site as a scripted research agent, on the Smartisan OS 3 design system (window.Smt).
   The agent is not a model: every answer below was written by hand. It shows each step and source so a visitor can check it. */
(function () {
  var React = window.React, h = React.createElement, S = window.Smt;
  var useState = React.useState, useEffect = React.useEffect, useRef = React.useRef;
  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* What the agent can read. Each entry is shown in full in the side panel. */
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
      'Email: theodore.hc@outlook.com',
      'LinkedIn: [your profile URL]',
      'Google Scholar: [your profile URL]'
    ] }
  ];
  function doc(id) { for (var i = 0; i < DOCS.length; i++) if (DOCS[i].id === id) return DOCS[i]; return null; }

  /* What the agent can answer. keys: words that route a typed question here. */
  var INTENTS = [
    { id: 'research', ask: 'What do you research?', keys: ['research', 'study', 'studies', 'hci', 'interaction', 'interface', 'focus', 'topic', 'work on'],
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
      more: 'Each step moved him closer to the same question from a different side: first the formal tools, then design research, then building and governing AI products in practice.' },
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
      short: 'Email is the quickest way: theodore.hc@outlook.com.',
      more: 'He is also on LinkedIn ([your profile URL]) and Google Scholar ([your profile URL]).' }
  ];
  function intent(id) { for (var i = 0; i < INTENTS.length; i++) if (INTENTS[i].id === id) return INTENTS[i]; return null; }
  var SUGGEST = ['research', 'gulf', 'phd', 'tr', 'path', 'contact'];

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
    var steps = [{ verb: 'Matched', text: 'your question to “' + it.ask + '”', note: question === it.ask ? 'suggested question' : 'by keywords' }];
    it.sources.forEach(function (id) { steps.push({ verb: 'Read', text: doc(id).title, doc: id }); });
    steps.push({ verb: 'Wrote', text: 'the answer from ' + it.sources.length + (it.sources.length === 1 ? ' note' : ' notes'), note: 'no other sources' });
    return steps;
  }

  var nextId = 1;

  function Trace(p) {
    var m = p.msg, shown = m.steps.slice(0, m.revealed);
    return h('ol', { className: 'trace', 'aria-label': 'Steps the agent took' },
      shown.map(function (s, i) {
        var label = s.doc
          ? h('button', { type: 'button', className: 'trace-link', onClick: function () { p.onOpen(s.doc); } }, s.text)
          : s.text;
        return h('li', { key: i, className: 'trace-step' },
          h('span', { className: 'trace-dot', 'aria-hidden': 'true' }),
          h('span', { className: 'trace-verb' }, s.verb), ' ', label,
          s.note ? h('span', { className: 'trace-note' }, ' · ' + s.note) : null);
      }),
      m.revealed < m.steps.length ? h('li', { className: 'trace-step is-working' }, h('span', { className: 'smt-spinner trace-spin', 'aria-hidden': 'true' }), 'Working…') : null);
  }

  function AgentMessage(p) {
    var m = p.msg;
    if (m.kind === 'miss') {
      return h('div', { className: 'msg msg-agent' },
        h('div', { className: 'bubble' },
          h('p', null, 'I can only answer from the notes under “What the agent can read”, and none of them match “' + m.question + '”. Here is what I can answer:'),
          h(S.BigBang, { className: 'chips', 'aria-label': 'Questions I can answer', tokens: INTENTS.map(function (i) { return i.ask; }), selected: [],
            onSelect: function (idx) { if (idx.length) p.onAsk(INTENTS[idx[idx.length - 1]].ask, INTENTS[idx[idx.length - 1]].id); } })));
    }
    var it = intent(m.intent), done = m.revealed >= m.steps.length;
    return h('div', { className: 'msg msg-agent' },
      h('div', { className: 'bubble' },
        p.showSteps ? h(Trace, { msg: m, onOpen: p.onOpen }) : null,
        done ? h('div', { className: 'answer' },
          h('p', null, it.short),
          m.detail ? h('p', null, it.more) : null) : (p.showSteps ? null : h('p', { className: 'answer-wait' }, h('span', { className: 'smt-spinner trace-spin', 'aria-hidden': 'true' }), 'Working…')),
        done ? h('div', { className: 'sources' },
          h('span', { className: 'sources-label' }, 'Sources'),
          it.sources.map(function (id) {
            return h('button', { key: id, type: 'button', className: 'source-chip', onClick: function () { p.onOpen(id); } }, doc(id).title);
          })) : null,
        done ? h('div', { className: 'steer', role: 'group', 'aria-label': 'Steer this answer' },
          h(S.Button, { onClick: function () { p.onDetail(m.id, !m.detail); } }, m.detail ? 'Shorter' : 'More detail'),
          h(S.Button, { onClick: function () { p.onClarify(m.id, !m.clarify); } }, 'Not what I asked')) : null,
        m.clarify ? h('div', { className: 'clarify' },
          h('p', null, 'Which did you mean?'),
          h(S.BigBang, { className: 'chips', 'aria-label': 'Pick the question you meant',
            tokens: INTENTS.filter(function (x) { return x.id !== it.id; }).map(function (x) { return x.ask; }), selected: [],
            onSelect: function (idx) {
              if (!idx.length) return;
              var others = INTENTS.filter(function (x) { return x.id !== it.id; });
              var pick = others[idx[idx.length - 1]];
              p.onAsk(pick.ask, pick.id);
            } })) : null));
  }

  function Agent(p) {
    var st = useState([]), msgs = st[0], setMsgs = st[1];
    var input = useState(''), text = input[0], setText = input[1];
    var showSteps = useState(true);
    var logRef = useRef(null);

    useEffect(function () {
      var el = logRef.current; if (el) el.scrollTop = el.scrollHeight;
    }, [msgs]);

    function update(id, patch) {
      setMsgs(function (list) { return list.map(function (m) { return m.id === id ? Object.assign({}, m, patch) : m; }); });
    }

    function ask(question, forced) {
      var q = (question || '').trim(); if (!q) return;
      var it = forced ? intent(forced) : route(q);
      var u = { id: nextId++, role: 'user', text: q };
      if (!it) { setMsgs(function (l) { return l.concat([u, { id: nextId++, role: 'agent', kind: 'miss', question: q }]); }); p.onCite([]); return; }
      var steps = stepsFor(it, q), aid = nextId++;
      var a = { id: aid, role: 'agent', intent: it.id, steps: steps, revealed: REDUCED ? steps.length : 0, detail: false, clarify: false };
      setMsgs(function (l) { return l.concat([u, a]); });
      p.onCite([]);
      if (REDUCED) { p.onCite(it.sources); return; }
      steps.forEach(function (s, i) {
        setTimeout(function () {
          update(aid, { revealed: i + 1 });
          if (s.doc) p.onCite(function (prev) { return prev.concat([s.doc]); });
        }, 450 * (i + 1));
      });
    }

    return h('section', { className: 'smt-group agent', 'aria-label': 'Ask the research agent' },
      h('div', { className: 'agent-head' },
        h('div', null,
          h('h2', { className: 'agent-title' }, 'Ask about my research'),
          h('p', { className: 'agent-sub' }, 'Scripted agent · answers written by Theodore')),
        h('label', { className: 'agent-toggle' },
          h('span', null, 'Show steps'),
          h(S.Switch, { checked: showSteps[0], onChange: showSteps[1], 'aria-label': 'Show steps' }))),
      h('div', { className: 'agent-log smt-page', ref: logRef, 'aria-live': 'polite' },
        h('div', { className: 'msg msg-agent' },
          h('div', { className: 'bubble' },
            h('p', null, 'Hi. I answer questions about Theodore’s research and work. I only use the notes under “What the agent can read”, I show each step I take, and you can open any source to check me.'),
            h(S.BigBang, { className: 'chips', 'aria-label': 'Suggested questions', tokens: SUGGEST.map(function (id) { return intent(id).ask; }), selected: [],
              onSelect: function (idx) { if (idx.length) { var id = SUGGEST[idx[idx.length - 1]]; ask(intent(id).ask, id); } } }))),
        msgs.map(function (m) {
          return m.role === 'user'
            ? h('div', { key: m.id, className: 'msg msg-user' }, h('div', { className: 'bubble' }, m.text))
            : h(AgentMessage, { key: m.id, msg: m, showSteps: showSteps[0], onOpen: p.onOpen, onAsk: ask,
                onDetail: function (id, v) { update(id, { detail: v }); },
                onClarify: function (id, v) { update(id, { clarify: v }); } });
        })),
      h('form', { className: 'agent-input', onSubmit: function (e) { e.preventDefault(); ask(text); setText(''); } },
        h('label', { className: 'smt-search-field' },
          h('span', { className: 'sr-only' }, 'Your question'),
          h('input', { type: 'text', value: text, placeholder: 'Ask a question, e.g. “What is the Gulf of Oversight?”', onChange: function (e) { setText(e.target.value); } })),
        h(S.Button, { variant: 'primary', type: 'submit', disabled: !text.trim() }, 'Ask')));
  }

  function Context(p) {
    var open = p.open ? doc(p.open) : null;
    return h('aside', { className: 'context', 'aria-label': 'What the agent can read' },
      h(S.ListGroup, { header: 'What the agent can read · ' + DOCS.length + ' notes' },
        DOCS.map(function (d) {
          var cited = p.cited.indexOf(d.id) >= 0;
          return h(S.ListRow, { key: d.id, title: d.title, summary: d.summary, summaryBelow: true,
            value: cited ? 'read' : null, pressed: cited, arrow: true,
            onClick: function () { p.onOpen(d.id); } });
        })),
      open ? h('div', { className: 'smt-section' },
        h('article', { className: 'smt-group doc', id: 'doc-' + open.id },
          h('div', { className: 'doc-head' },
            h('h3', { className: 'doc-title' }, open.title),
            h(S.Button, { onClick: function () { p.onOpen(null); } }, 'Close')),
          open.body.map(function (t, i) { return h('p', { key: i }, t); }))) : null);
  }

  function App() {
    var cite = useState([]), open = useState(null);
    function openDoc(id) {
      open[1](id);
      if (id) setTimeout(function () { var el = document.getElementById('doc-' + id); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'nearest' }); }, 0);
    }
    return h('div', { className: 'smt-page site' },
      h('header', { className: 'topbar' },
        h('div', { className: 'topbar-inner' },
          h('a', { className: 'brand', href: '#top' }, 'Theodore Cheng'),
          h('nav', { className: 'topnav', 'aria-label': 'Links' },
            h('a', { className: 'smt-btn', href: '#why' }, 'Why an agent'),
            h('a', { className: 'smt-btn smt-btn-primary', href: 'mailto:theodore.hc@outlook.com' }, 'Email')))),
      h('main', { id: 'top', className: 'site-main' },
        h('div', { className: 'intro' },
          h('h1', { className: 'intro-title' }, 'Theodore Cheng'),
          h('p', { className: 'intro-lead' }, 'Researcher and designer in Toronto, studying how interface architecture shapes the quality of human–AI interaction. Senior Analyst in Data and AI Ethics Research at Thomson Reuters; PhD in Systems Design Engineering at the University of Waterloo from January 2027.')),
        h('div', { className: 'workspace' },
          h(Agent, { onCite: cite[1], onOpen: openDoc }),
          h(Context, { cited: cite[0], open: open[0], onOpen: openDoc })),
        h('section', { id: 'why', className: 'why' },
          h('h2', { className: 'why-title' }, 'Why this site is an agent'),
          h('div', { className: 'why-grid' },
            h('div', { className: 'smt-group why-card' }, h('h3', null, 'You can see what it did'), h('p', null, 'Every answer lists the steps the agent took and the notes it read. Each note lights up in the list as the agent reads it.')),
            h('div', { className: 'smt-group why-card' }, h('h3', null, 'You can check its sources'), h('p', null, 'Each source opens in full, so an answer can be compared with what it was built from.')),
            h('div', { className: 'smt-group why-card' }, h('h3', null, 'You can steer it'), h('p', null, 'Ask for more or less detail, or tell it that it misunderstood and pick what you meant.'))),
          h('p', { className: 'why-note' }, 'Nothing here is generated: the answers were written in advance, and the agent picks one by matching your words. The interface is the point. How much a person can see, check and correct is the kind of question my research asks about human–AI interaction.'))),
      h('footer', { className: 'site-footer' },
        h('p', null, '© 2026 Theodore Cheng. Interface built on a Smartisan OS 3–style design system, rebuilt from SmartisanTech’s Apache-2.0 resources; not affiliated with Smartisan. ',
          h('a', { href: 'licenses/Apache-2.0-SmartisanTech.txt' }, 'License'))));
  }

  ReactDOM.createRoot(document.getElementById('root')).render(h(App));
})();
