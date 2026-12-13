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

  var seq = 1;

  function Trace(p) {
    var m = p.msg;
    return h('ol', { className: 'trace', 'aria-label': 'Steps the agent took' },
      m.steps.slice(0, m.revealed).map(function (s, i) {
        return h('li', { key: i, className: 'trace-step' },
          h(S.Icon, { name: s.verb === 'Read' ? 'doc' : s.verb === 'Matched' ? 'search' : 'edit', size: 16 }),
          h('span', { className: 'trace-verb' }, s.verb), ' ',
          s.doc ? h('button', { type: 'button', className: 'trace-link', onClick: function () { p.onOpen(s.doc); } }, s.text) : s.text,
          s.note ? h('span', { className: 'trace-note' }, ' · ' + s.note) : null);
      }));
  }

  function Choices(p) {
    return h('div', { className: 'choices', role: 'group', 'aria-label': p.label },
      p.items.map(function (it) {
        return h('button', { key: it.id, type: 'button', className: 'choice', onClick: function () { p.onPick(it); } }, it.ask);
      }));
  }

  function AgentReply(p) {
    var m = p.msg;
    if (m.kind === 'miss') {
      return h(S.MessageBubble, { from: 'in', avatar: 'TC', meta: 'No matching note · ' + m.time },
        h('p', null, 'I can only answer from the notes Theodore gave me, and none of them cover “' + m.question + '”. Here’s what I can answer:'),
        h(Choices, { label: 'Questions I can answer', items: INTENTS, onPick: function (it) { p.onAsk(it.ask, it.id); } }));
    }
    var it = intent(m.intent), done = m.revealed >= m.steps.length;
    if (!done && !p.showSteps) {
      return h(S.MessageBubble, { from: 'in', avatar: 'TC' }, h('span', { className: 'typing', role: 'img', 'aria-label': 'Working' }, h('i'), h('i'), h('i')));
    }
    return h(S.MessageBubble, { from: 'in', avatar: 'TC', wide: p.showSteps || m.clarify,
        meta: done ? 'Read ' + it.sources.length + (it.sources.length === 1 ? ' note' : ' notes') + ' · ' + m.time : 'Working…' },
      p.showSteps ? h(Trace, { msg: m, onOpen: p.onOpen }) : null,
      done ? h('div', { className: 'answer' }, h('p', null, it.short), m.detail ? h('p', null, it.more) : null) : null,
      done ? h('div', { className: 'sources' },
        h('span', { className: 'sources-label' }, 'Sources'),
        it.sources.map(function (id) {
          return h('button', { key: id, type: 'button', className: 'source', onClick: function () { p.onOpen(id); } }, h(S.Tag, { tone: 'blue' }, doc(id).title));
        })) : null,
      done ? h('div', { className: 'steer', role: 'group', 'aria-label': 'Steer this reply' },
        h(S.Button, { onClick: function () { p.onPatch(m.id, { detail: !m.detail }); } }, m.detail ? 'Shorter' : 'More detail'),
        h(S.Button, { onClick: function () { p.onPatch(m.id, { clarify: !m.clarify }); } }, 'Not what I asked')) : null,
      m.clarify ? h('div', { className: 'clarify' },
        h('p', null, 'Which did you mean?'),
        h(Choices, { label: 'Pick the question you meant', items: INTENTS.filter(function (x) { return x.id !== it.id; }),
          onPick: function (x) { p.onPatch(m.id, { clarify: false }); p.onAsk(x.ask, x.id); } })) : null);
  }

  function NotesList(p) {
    return h(S.ListGroup, { header: p.header },
      DOCS.map(function (d) {
        var read = p.cited.indexOf(d.id) >= 0;
        return h(S.ListRow, { key: d.id, title: d.title, summary: d.summary, summaryBelow: true, value: read ? 'read' : null,
          pressed: read, arrow: true, onClick: function () { p.onOpen(d.id); } });
      }));
  }

  function App() {
    var msgsS = useState([]), msgs = msgsS[0], setMsgs = msgsS[1];
    var citedS = useState([]), cited = citedS[0], setCited = citedS[1];
    var stepsS = useState(true), showSteps = stepsS[0];
    var sheetS = useState(null), sheet = sheetS[0], setSheet = sheetS[1];
    var textS = useState(''), text = textS[0], setText = textS[1];
    var logRef = useRef(null);

    useEffect(function () { var el = logRef.current; if (el) el.scrollTop = el.scrollHeight; }, [msgs]);

    function patch(id, p) { setMsgs(function (l) { return l.map(function (m) { return m.id === id ? Object.assign({}, m, p) : m; }); }); }
    function cite(id) { setCited(function (c) { return c.indexOf(id) >= 0 ? c : c.concat([id]); }); }
    function ask(question, forced) {
      var q = (question || '').trim(); if (!q) return;
      var it = forced ? intent(forced) : route(q), t = now();
      var u = { id: seq++, role: 'user', text: q, time: t };
      setCited([]);
      if (!it) { setMsgs(function (l) { return l.concat([u, { id: seq++, role: 'agent', kind: 'miss', question: q, time: t }]); }); return; }
      var steps = stepsFor(it, q), aid = seq++;
      setMsgs(function (l) { return l.concat([u, { id: aid, role: 'agent', intent: it.id, steps: steps, revealed: REDUCED ? steps.length : 0, detail: false, clarify: false, time: t }]); });
      if (REDUCED) { it.sources.forEach(cite); return; }
      steps.forEach(function (s, i) {
        setTimeout(function () { patch(aid, { revealed: i + 1 }); if (s.doc) cite(s.doc); }, 500 * (i + 1));
      });
    }
    function openDoc(id) { setSheet({ kind: 'doc', id: id }); }
    function reset() { setMsgs([]); setCited([]); }

    var openD = sheet && sheet.kind === 'doc' ? doc(sheet.id) : null;
    var close = function () { setSheet(null); };

    return h('div', { className: 'app' },
      h('header', { className: 'bar' },
        h('div', { className: 'bar-id' },
          h('span', { className: 'smt-msg-avatar bar-avatar', 'aria-hidden': 'true' }, 'TC'),
          h('div', null,
            h('h1', { className: 'bar-name' }, 'Theodore Cheng'),
            h('p', { className: 'bar-sub' }, 'Research agent · scripted, answers written by Theodore'))),
        h('div', { className: 'bar-actions' },
          h('span', { className: 'notes-btn' },
            h(S.Badge, { count: cited.length || null, 'aria-label': cited.length + ' notes read' },
              h(S.Button, { icon: 'doc', 'aria-label': 'What the agent can read', onClick: function () { setSheet({ kind: 'notes' }); } }))),
          h(S.Popover, { align: 'end', trigger: h(S.Button, { icon: 'more', 'aria-label': 'More' }),
            items: [
              { label: showSteps ? 'Hide steps' : 'Show steps', icon: 'steps', onClick: function () { stepsS[1](!showSteps); } },
              { label: 'Why this site is an agent', icon: 'info', onClick: function () { setSheet({ kind: 'why' }); } },
              { label: 'Email Theodore', icon: 'send', onClick: function () { location.href = 'mailto:' + EMAIL; } },
              { label: 'Start over', icon: 'trash', onClick: reset }
            ] }),
          h('a', { className: 'smt-btn smt-btn-primary bar-email', href: 'mailto:' + EMAIL }, 'Email'))),

      h('div', { className: 'body' },
        h('main', { className: 'chat smt-page is-flat' },
          h('div', { className: 'log', ref: logRef, 'aria-live': 'polite' },
            h('div', { className: 'log-inner' },
              h('p', { className: 'day' }, 'Today'),
              h(S.MessageBubble, { from: 'in', avatar: 'TC', meta: 'Scripted agent' },
                h('p', null, 'Hi. I answer questions about Theodore Cheng’s research and work. He studies how the architecture of an interface shapes the quality of human–AI interaction.'),
                h('p', null, 'I only use the notes he gave me. I show each step I take, the notes I read light up, and you can open any of them to check me.')),
              msgs.map(function (m) {
                return m.role === 'user'
                  ? h(S.MessageBubble, { key: m.id, from: 'out', meta: m.time }, m.text)
                  : h(AgentReply, { key: m.id, msg: m, showSteps: showSteps, onOpen: openDoc, onAsk: ask, onPatch: patch });
              }))),
          h('div', { className: 'dock' },
            h('div', { className: 'dock-inner' },
              h('div', { className: 'quick', role: 'group', 'aria-label': 'Suggested questions' },
                INTENTS.slice(0, 6).map(function (it) {
                  return h('button', { key: it.id, type: 'button', className: 'choice', onClick: function () { ask(it.ask, it.id); } }, it.ask);
                })),
              h(S.Composer, { value: text, onChange: setText, onSend: function (t) { ask(t); setText(''); },
                placeholder: 'Ask about Theodore’s research…', label: 'Your question', sendLabel: 'Send' })))),

        h('aside', { className: 'side', 'aria-label': 'What the agent can read' },
          h(NotesList, { header: 'What the agent can read · ' + DOCS.length + ' notes', cited: cited, onOpen: openDoc }),
          h('p', { className: 'side-note' }, 'Notes turn blue as the agent reads them for the current reply.'),
          h('p', { className: 'side-credit' }, 'Interface built on a Smartisan OS 3–style design system, rebuilt from SmartisanTech’s Apache-2.0 resources; not affiliated with Smartisan. ',
            h('a', { href: 'licenses/Apache-2.0-SmartisanTech.txt' }, 'License')))),

      sheet && sheet.kind === 'notes' ? h(S.BottomSheet, { title: 'What the agent can read', onClose: close },
        h(NotesList, { header: DOCS.length + ' notes · blue ones were read for the last reply', cited: cited, onOpen: openDoc })) : null,

      openD ? h(S.BottomSheet, { title: openD.title, onClose: close },
        h('div', { className: 'doc' },
          h('p', { className: 'doc-kicker' }, cited.indexOf(openD.id) >= 0 ? 'Read for the last reply' : 'Not used in the last reply'),
          openD.body.map(function (t, i) { return h('p', { key: i }, t); }))) : null,

      sheet && sheet.kind === 'why' ? h(S.BottomSheet, { title: 'Why this site is an agent', onClose: close },
        h('div', { className: 'doc' },
          h('p', null, 'Nothing here is generated. The replies were written in advance, and the agent picks one by matching your words.'),
          h('p', null, 'The interface is the point. Every reply lists the steps the agent took and the notes it read, each note can be opened and checked, and you can ask for more or less detail or tell it that it misunderstood.'),
          h('p', null, 'How much a person can see, check and correct is the kind of question my research asks about human–AI interaction.'),
          h('p', { className: 'doc-kicker' }, 'Interface built on a Smartisan OS 3–style design system, rebuilt from SmartisanTech’s Apache-2.0 resources; not affiliated with Smartisan.'))) : null);
  }

  ReactDOM.createRoot(document.getElementById('root')).render(h(App));
})();
