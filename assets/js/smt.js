/* @ds-bundle: {"format":4,"namespace":"Smt","components":[{"name":"TitleBar"},{"name":"Button"},{"name":"ListGroup"},{"name":"ListRow"},{"name":"Switch"},{"name":"MenuDialog"},{"name":"SearchBar"},{"name":"BigBang"},{"name":"ProgressDialog"},{"name":"Icon"},{"name":"Checkbox"},{"name":"TextField"},{"name":"BottomSheet"},{"name":"Tag"},{"name":"Badge"},{"name":"Popover"},{"name":"Tabs"},{"name":"EmptyState"},{"name":"FindBar"},{"name":"MessageBubble"},{"name":"Composer"},{"name":"Avatar"},{"name":"StatusLine"},{"name":"Spinner"},{"name":"Disclosure"},{"name":"SourceList"},{"name":"FloatingButton"},{"name":"PhotoStrip"},{"name":"AlertDialog"},{"name":"Toast"},{"name":"Slider"},{"name":"ProgressBar"},{"name":"Picker"},{"name":"Select"},{"name":"Tooltip"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }

  function Button(p) {
    var variant = p.variant || 'plain', block = p.block, back = p.back, icon = p.icon;
    var rest = Object.assign({}, p);
    ['variant', 'block', 'back', 'icon', 'className', 'children'].forEach(function (k) { delete rest[k]; });
    var iconOnly = icon && (p.children == null || p.children === false);
    return h('button', Object.assign({ type: 'button' }, rest, {
      className: cx('smt-btn', variant !== 'plain' && 'smt-btn-' + variant, block && 'smt-btn-block', back && 'smt-btn-back', iconOnly && 'smt-btn-icon', p.className)
    }), icon ? h(Icon, { name: icon, size: 20 }) : null, p.children);
  }

  function TitleBar(p) {
    var left = p.left, right = p.right;
    if (p.backLabel != null) left = h(Button, { back: true, onClick: p.onBack }, p.backLabel);
    return h('div', { className: cx('smt-titlebar', p.className), role: 'banner' },
      h('div', { className: 'smt-titlebar-side' }, left),
      h('div', { className: 'smt-titlebar-title' }, p.title),
      h('div', { className: 'smt-titlebar-side' }, right));
  }

  function ListGroup(p) {
    return h('div', { className: cx('smt-section', p.className) },
      p.header ? h('div', { className: 'smt-section-header' }, p.header) : null,
      h('div', { className: 'smt-group', role: 'list' }, p.children));
  }

  function Switch(p) {
    var controlled = p.checked != null;
    var st = React.useState(!!p.defaultChecked);
    var on = controlled ? !!p.checked : st[0];
    function toggle(e) {
      if (e) e.stopPropagation();
      if (p.disabled) return;
      if (!controlled) st[1](!on);
      if (p.onChange) p.onChange(!on);
    }
    return h('button', {
      type: 'button', role: 'switch', 'aria-checked': on ? 'true' : 'false', 'aria-label': p['aria-label'],
      disabled: p.disabled, className: cx('smt-switch', p.className), onClick: toggle
    }, h('span', { className: 'smt-switch-knob', 'aria-hidden': 'true' }));
  }

  function ListRow(p) {
    var pressable = !!(p.onClick || p.arrow || p.checked != null) && !p.disabled;
    var text = h('div', { className: 'smt-row-text' },
      h('span', { className: 'smt-row-title' }, p.title),
      p.summary ? h('span', { className: cx('smt-row-summary', p.summaryBelow && 'below') }, p.summary) : null);
    return h('div', {
      role: 'listitem', tabIndex: pressable ? 0 : undefined,
      className: cx('smt-row', pressable && 'smt-row-pressable', p.pressed && 'is-pressed', p.disabled && 'is-disabled', p.className),
      onClick: pressable ? p.onClick : undefined,
      onKeyDown: pressable && p.onClick ? function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); p.onClick(e); } } : undefined
    },
      p.icon ? h('span', { className: 'smt-row-icon', 'aria-hidden': 'true' }, p.icon) : null,
      text,
      p.value != null ? h('span', { className: 'smt-row-value' }, p.value) : null,
      p.widget ? h('span', { className: 'smt-row-widget' }, p.widget) : null,
      p.checked ? h('span', { className: 'smt-row-check', role: 'img', 'aria-label': '已选' }) : null,
      p.arrow ? h('span', { className: 'smt-row-arrow', 'aria-hidden': 'true' }) : null);
  }

  function MenuDialog(p) {
    var actions = p.actions || [];
    var sheet = h('div', { className: cx('smt-sheet', p.className), role: 'dialog', 'aria-label': p.title || '菜单' },
      p.title ? h('div', { className: 'smt-sheet-head' }, p.title) : null,
      h('div', { className: 'smt-sheet-body' },
        actions.map(function (a, i) {
          return h(Button, { key: i, block: true, variant: a.variant || 'primary', disabled: a.disabled, onClick: a.onClick }, a.label);
        }),
        p.cancelLabel === null ? null : h(Button, { block: true, onClick: p.onCancel }, p.cancelLabel || '取消')));
    if (p.inline) return sheet;
    return h('div', { className: 'smt-scrim', onClick: function (e) { if (e.target === e.currentTarget && p.onCancel) p.onCancel(); } }, sheet);
  }

  function SearchBar(p) {
    return h('div', { className: cx('smt-search', p.className), role: 'search' },
      h('label', { className: 'smt-search-field' },
        h('span', { className: 'smt-search-glass', 'aria-hidden': 'true' }),
        h('input', { type: 'search', placeholder: p.placeholder || '搜索', value: p.value, defaultValue: p.defaultValue, onChange: p.onChange, 'aria-label': p.placeholder || '搜索' })),
      p.actionLabel === null ? null : h(Button, { onClick: p.onAction }, p.actionLabel || '取消'));
  }

  var PUNCT = /^[\s，。、；：？！“”‘’（）《》【】…—,.;:?!"'()\[\]-]+$/;
  function BigBang(p) {
    var tokens = p.tokens || [];
    var controlled = p.selected != null;
    var st = React.useState(p.defaultSelected || []);
    var sel = controlled ? p.selected : st[0];
    function flip(i) {
      var next = sel.indexOf(i) >= 0 ? sel.filter(function (x) { return x !== i; }) : sel.concat([i]).sort(function (a, b) { return a - b; });
      if (!controlled) st[1](next);
      if (p.onSelect) p.onSelect(next, next.map(function (k) { return tokens[k]; }).join(''));
    }
    return h('div', { className: cx('smt-bigbang', p.className), role: 'group', 'aria-label': p['aria-label'] || '大爆炸' },
      tokens.map(function (t, i) {
        var on = sel.indexOf(i) >= 0;
        var prevOn = sel.indexOf(i - 1) >= 0, nextOn = sel.indexOf(i + 1) >= 0;
        var punct = PUNCT.test(t);
        return h('button', {
          key: i, type: 'button', 'aria-pressed': on ? 'true' : 'false',
          className: cx('smt-chip', punct && 'smt-chip-punct', on && !prevOn && 'is-start', on && !nextOn && 'is-end', !on && 'is-alone', on && !prevOn && !nextOn && 'is-alone'),
          onClick: function () { flip(i); }
        }, t);
      }));
  }

  function ProgressDialog(p) {
    return h('div', { className: cx('smt-hud', p.className), role: 'status', 'aria-live': 'polite' },
      h('span', { className: 'smt-spinner', 'aria-hidden': 'true' }),
      p.label ? h('span', null, p.label) : null);
  }


  /* ---------- Additions: later-version components, redrawn ---------- */
  var ICONS = {
    back: 'M15 5l-7 7 7 7',
    close: 'M6 6l12 12M18 6L6 18',
    check: 'M5 12.5l5 5L19 7',
    add: 'M12 5v14M5 12h14',
    edit: 'M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4',
    share: 'M12 3v12M7.5 7.5L12 3l4.5 4.5M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7',
    sort: 'M4 6h9M4 12h6M4 18h4M17 5v14M14 16l3 3 3-3',
    filter: 'M4 5h16l-6 7.5V19l-4-2v-4.5L4 5z',
    multiselect: 'M4 7l2 2 3.5-3.5M12 7h8M4 17l2 2 3.5-3.5M12 17h8',
    settings: 'M4 7h10M18 7h2M16 5v4M4 17h4M12 17h8M10 15v4',
    trash: 'M5 7h14M10 4h4M7 7l1 13h8l1-13M10 11v6M14 11v6',
    info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7.5v.5',
    search: 'M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM15.5 15.5L20 20',
    send: 'M5 12h12M12 6l6 6-6 6',
    link: 'M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1',
    more: 'M6 12h.01M12 12h.01M18 12h.01',
    chevronRight: 'M9 5l7 7-7 7',
    chevronUp: 'M6 15l6-6 6 6',
    chevronDown: 'M6 9l6 6 6-6',
    doc: 'M6 3h9l4 4v14H6V3zM14 3v5h5M9 13h7M9 17h5',
    steps: 'M5 5h.01M5 12h.01M5 19h.01M9 5h10M9 12h10M9 19h10',
    mail: 'M4 6h16v12H4V6zM4.5 6.5L12 13l7.5-6.5',
    external: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
    copy: 'M9 8h10v12H9V8zM15 8V4H5v12h4',
    download: 'M12 4v11M7.5 10.5L12 15l4.5-4.5M5 20h14',
    photo: 'M4 5h16v14H4V5zM4 16l4.5-4.5L12 15l3-3 5 5M8.5 9h.01',
    calendar: 'M4 6h16v14H4V6zM4 10.5h16M8 3.5v4M16 3.5v4',
    person: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4.5 20c.9-3.4 3.8-5.4 7.5-5.4s6.6 2 7.5 5.4',
    clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3.5 2',
    refresh: 'M19 12a7 7 0 1 1-2.05-4.95M19 4v4h-4',
    thumbUp: 'M4 11h3v9H4v-9zM7 11l4-7c1.4 0 2.5 1.1 2.5 2.5V10h4.7a1.5 1.5 0 0 1 1.5 1.8l-1.3 6.9a1.6 1.6 0 0 1-1.6 1.3H7',
    thumbDown: 'M4 13h3V4H4v9zM7 13l4 7c1.4 0 2.5-1.1 2.5-2.5V14h4.7a1.5 1.5 0 0 0 1.5-1.8l-1.3-6.9A1.6 1.6 0 0 0 16.8 4H7'
  };
  function Icon(p) {
    var d = ICONS[p.name] || '';
    var size = p.size || 24;
    var wide = p.name === 'more' ? 3 : 1.75;
    return h('svg', {
      className: cx('smt-icon', p.className), width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
      stroke: 'currentColor', strokeWidth: wide, strokeLinecap: 'round', strokeLinejoin: 'round',
      role: p.label ? 'img' : undefined, 'aria-label': p.label, 'aria-hidden': p.label ? undefined : 'true', focusable: 'false'
    }, h('path', { d: d }));
  }
  Icon.names = Object.keys(ICONS);

  function Checkbox(p) {
    var controlled = p.checked != null;
    var st = React.useState(!!p.defaultChecked);
    var on = controlled ? !!p.checked : st[0];
    return h('label', { className: cx('smt-check', p.disabled && 'is-disabled', p.className) },
      h('input', { type: 'checkbox', className: 'smt-check-input', checked: on, disabled: p.disabled,
        onChange: function (e) { if (!controlled) st[1](e.target.checked); if (p.onChange) p.onChange(e.target.checked); } }),
      h('span', { className: 'smt-check-box', 'aria-hidden': 'true' }, h(Icon, { name: 'check', size: 14 })),
      p.label ? h('span', { className: 'smt-check-label' }, p.label) : null);
  }

  var fieldSeq = 0;
  function TextField(p) {
    var idRef = React.useRef(null);
    if (!idRef.current) idRef.current = p.id || 'smt-field-' + (++fieldSeq);
    var common = { id: idRef.current, className: 'smt-field-input', value: p.value, defaultValue: p.defaultValue, placeholder: p.placeholder,
      onChange: p.onChange, onKeyDown: p.onKeyDown, disabled: p.disabled, autoFocus: p.autoFocus, name: p.name, ref: p.inputRef };
    return h('div', { className: cx('smt-field', p.multiline && 'is-multiline', p.className) },
      p.label ? h('label', { className: 'smt-field-label', htmlFor: idRef.current }, p.label) : null,
      p.multiline ? h('textarea', Object.assign({ rows: p.rows || 3 }, common)) : h('input', Object.assign({ type: p.type || 'text' }, common)),
      p.hint ? h('p', { className: 'smt-field-hint' }, p.hint) : null);
  }

  function BottomSheet(p) {
    if (p.open === false) return null;
    var sheet = h('div', { className: cx('smt-bsheet', p.className), role: 'dialog', 'aria-modal': p.inline ? undefined : 'true', 'aria-label': typeof p.title === 'string' ? p.title : 'Sheet' },
      h('div', { className: 'smt-bsheet-head' },
        h('span', { className: 'smt-bsheet-side' }, p.headLeft || null),
        h('div', { className: 'smt-bsheet-title' }, p.title),
        h('span', { className: 'smt-bsheet-side' }, p.onClose ? h(Button, { icon: 'close', 'aria-label': p.closeLabel || 'Close', onClick: p.onClose }) : null)),
      h('div', { className: 'smt-bsheet-body' }, p.children));
    if (p.inline) return sheet;
    return h('div', { className: 'smt-bsheet-scrim', onClick: function (e) { if (e.target === e.currentTarget && p.onClose) p.onClose(); },
      onKeyDown: function (e) { if (e.key === 'Escape' && p.onClose) p.onClose(); } }, sheet);
  }

  function Tag(p) {
    return h('span', { className: cx('smt-tag', 'smt-tag-' + (p.tone || 'neutral'), p.className) }, p.children);
  }

  function Badge(p) {
    var n = p.count;
    if (n == null || n === 0) return p.children || null;
    var text = typeof n === 'number' && n > (p.max || 99) ? (p.max || 99) + '+' : String(n);
    var b = h('span', { className: 'smt-badge', 'aria-label': p['aria-label'] || text + ' new' }, text);
    if (!p.children) return b;
    return h('span', { className: 'smt-badge-wrap' }, p.children, b);
  }

  function Popover(p) {
    var controlled = p.open != null;
    var st = React.useState(false);
    var open = controlled ? p.open : st[0];
    var wrap = React.useRef(null);
    function set(v) { if (!controlled) st[1](v); if (p.onOpenChange) p.onOpenChange(v); }
    React.useEffect(function () {
      if (!open) return;
      function away(e) { if (wrap.current && !wrap.current.contains(e.target)) set(false); }
      function esc(e) { if (e.key === 'Escape') set(false); }
      document.addEventListener('mousedown', away); document.addEventListener('keydown', esc);
      return function () { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc); };
    }, [open]);
    var trigger = p.trigger ? React.cloneElement(p.trigger, { onClick: function () { set(!open); }, 'aria-expanded': open ? 'true' : 'false', 'aria-haspopup': 'menu' }) : null;
    return h('span', { className: cx('smt-pop-wrap', p.className), ref: wrap },
      trigger,
      open ? h('div', { className: cx('smt-pop', 'smt-pop-' + (p.align || 'start')), role: p.items ? 'menu' : 'dialog' },
        p.items ? p.items.map(function (it, i) {
          return h('button', { key: i, type: 'button', role: 'menuitem', className: 'smt-pop-item', disabled: it.disabled,
            onClick: function () { set(false); if (it.onClick) it.onClick(); } },
            it.icon ? h(Icon, { name: it.icon, size: 20 }) : null, h('span', null, it.label));
        }) : p.children) : null);
  }

  function Tabs(p) {
    var controlled = p.value != null;
    var st = React.useState(p.defaultValue || (p.items[0] && p.items[0].id));
    var val = controlled ? p.value : st[0];
    return h('div', { className: cx('smt-tabs', p.className), role: 'tablist', 'aria-label': p['aria-label'] },
      p.items.map(function (it) {
        var on = it.id === val;
        return h('button', { key: it.id, type: 'button', role: 'tab', 'aria-selected': on ? 'true' : 'false', className: cx('smt-tab', on && 'is-on'),
          onClick: function () { if (!controlled) st[1](it.id); if (p.onChange) p.onChange(it.id); } },
          it.icon ? h(Icon, { name: it.icon, size: 18 }) : null, it.label,
          it.count != null ? h('span', { className: 'smt-tab-count' }, it.count) : null);
      }));
  }

  function EmptyState(p) {
    return h('div', { className: cx('smt-empty', p.className) },
      h('span', { className: 'smt-empty-icon' }, h(Icon, { name: p.icon || 'doc', size: 40 })),
      p.title ? h('p', { className: 'smt-empty-title' }, p.title) : null,
      p.children ? h('div', { className: 'smt-empty-body' }, p.children) : null);
  }

  function FindBar(p) {
    var has = p.total > 0;
    return h('div', { className: cx('smt-find', p.className), role: 'search' },
      h('label', { className: 'smt-search-field' },
        h(Icon, { name: 'search', size: 16 }),
        h('input', { type: 'search', placeholder: p.placeholder || '在页面中查找', value: p.value, onChange: p.onChange, 'aria-label': p.placeholder || '在页面中查找' }),
        p.value ? h('span', { className: 'smt-find-count' }, has ? (p.index + 1) + '/' + p.total : '0/0') : null),
      h(Button, { icon: 'chevronUp', 'aria-label': p.prevLabel || '上一个', disabled: !has, onClick: p.onPrev }),
      h(Button, { icon: 'chevronDown', 'aria-label': p.nextLabel || '下一个', disabled: !has, onClick: p.onNext }),
      p.onClose ? h(Button, { onClick: p.onClose }, p.closeLabel || '完成') : null);
  }

  function MessageBubble(p) {
    var out = p.from === 'out';
    return h('div', { className: cx('smt-msg', out ? 'smt-msg-out' : 'smt-msg-in', p.className) },
      p.avatar ? h('span', { className: 'smt-msg-avatar', 'aria-hidden': 'true' }, p.avatar) : null,
      h('div', { className: 'smt-msg-col' },
        h('div', { className: cx('smt-bubble', p.pressed && 'is-pressed', p.wide && 'is-wide') }, p.children),
        p.meta ? h('div', { className: 'smt-msg-meta' }, p.meta) : null));
  }

  function Composer(p) {
    var controlled = p.value != null;
    var st = React.useState('');
    var val = controlled ? p.value : st[0];
    var ta = React.useRef(null);
    React.useEffect(function () {
      var el = ta.current; if (!el) return;
      el.style.height = 'auto'; el.style.height = Math.min(el.scrollHeight, 132) + 'px';
    }, [val]);
    function change(e) { if (!controlled) st[1](e.target.value); if (p.onChange) p.onChange(e.target.value); }
    function send() { var t = val.trim(); if (!t || p.disabled) return; if (p.onSend) p.onSend(t); if (!controlled) st[1](''); }
    return h('form', { className: cx('smt-composer', p.className), onSubmit: function (e) { e.preventDefault(); send(); } },
      p.leading || null,
      h('label', { className: 'smt-composer-field' },
        h('span', { className: 'smt-sr' }, p.label || p.placeholder || 'Message'),
        h('textarea', { ref: ta, rows: 1, value: val, placeholder: p.placeholder, onChange: change,
          onKeyDown: function (e) { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); } } })),
      h(Button, { type: 'submit', variant: 'primary', icon: 'send', 'aria-label': p.sendLabel || 'Send', disabled: p.disabled || !val.trim() }));
  }


  /* ---------- Additions, December 2026: site pieces and the remaining base controls ---------- */
  var uidSeq = 0;
  function useId(prefix) {
    var r = React.useRef(null);
    if (!r.current) r.current = prefix + (++uidSeq);
    return r.current;
  }

  function Avatar(p) {
    var size = p.size || 'md';
    var inner = p.src ? h('img', { src: p.src, alt: '' })
      : p.initials ? p.initials
      : h('span', { className: 'smt-avatar-default' });
    return h('span', {
      className: cx('smt-avatar', size !== 'md' && 'smt-avatar-' + size, p.ring && 'has-ring', p.pinging && 'is-pinging', p.className),
      role: p.name ? 'img' : undefined, 'aria-label': p.name, 'aria-hidden': p.name ? undefined : 'true'
    }, inner);
  }

  function StatusLine(p) {
    var state = p.state || 'idle';
    return h('span', { className: cx('smt-status', 'is-' + state, p.tone === 'yellow' && 'smt-status-yellow', p.className), role: 'status' },
      h('i', { className: 'smt-status-light', 'aria-hidden': 'true' }),
      h('span', { className: 'smt-status-text' }, p.children));
  }

  function Spinner(p) {
    var size = p.size || 'md';
    var ring = h('span', { className: cx('smt-ring', size !== 'md' && 'smt-ring-' + size, !p.children && p.className), 'aria-hidden': 'true' });
    if (!p.children) return ring;
    return h('span', { className: cx('smt-ring-wrap', p.className), role: 'status' }, ring, h('span', null, p.children));
  }

  function Disclosure(p) {
    var controlled = p.open != null;
    var st = React.useState(!!p.defaultOpen);
    var open = p.busy ? true : (controlled ? !!p.open : st[0]);
    var id = useId('smt-disc-');
    function toggle() { if (!controlled) st[1](!open); if (p.onToggle) p.onToggle(!open); }
    return h('div', { className: cx('smt-disc', p.className) },
      h('button', { type: 'button', className: 'smt-disc-toggle', 'aria-expanded': open ? 'true' : 'false', 'aria-controls': id, disabled: !!p.busy, onClick: toggle },
        p.busy ? h('span', { className: 'smt-ring smt-ring-sm', 'aria-hidden': 'true' }) : null,
        h('span', { className: 'smt-disc-label' }, p.label),
        p.busy ? null : h(Icon, { name: open ? 'chevronUp' : 'chevronDown', size: 16 })),
      open ? h('div', { className: 'smt-disc-panel', id: id }, p.children) : null);
  }

  function SourceList(p) {
    var items = p.items || [];
    return h('div', { className: cx('smt-sources', p.className) },
      p.label === null ? null : h('span', { className: 'smt-sources-label' }, p.label || '来源'),
      items.map(function (it) {
        return h('button', { key: it.id, type: 'button', className: 'smt-source', onClick: function () { if (p.onOpen) p.onOpen(it.id); } },
          h(Tag, { tone: 'blue' }, it.icon ? h(Icon, { name: it.icon, size: 14 }) : null, it.label));
      }));
  }

  function FloatingButton(p) {
    var tone = p.tone || 'light', size = p.size || 'md';
    var rest = Object.assign({}, p);
    ['tone', 'size', 'icon', 'className', 'children', 'href'].forEach(function (k) { delete rest[k]; });
    var hasLabel = p.children != null && p.children !== false;
    var cls = cx('smt-fab', tone === 'slate' && 'smt-fab-slate', size !== 'md' && 'smt-fab-' + size, hasLabel && 'has-label', p.icon && 'has-icon', p.className);
    var kids = [p.icon ? h(Icon, { key: 'i', name: p.icon, size: size === 'sm' ? 16 : 20 }) : null, hasLabel ? h('span', { key: 't' }, p.children) : null];
    if (p.href) return h('a', Object.assign({ href: p.href }, rest, { className: cls }), kids);
    return h('button', Object.assign({ type: 'button' }, rest, { className: cls }), kids);
  }

  function PhotoStrip(p) {
    var photos = p.photos || [];
    var cols = p.columns || photos.length || 4;
    return h('section', { className: cx('smt-photos', p.className), 'aria-label': p['aria-label'] || (typeof p.title === 'string' ? p.title : undefined) },
      p.title || p.subtitle ? h('div', { className: 'smt-photos-head' },
        h('span', null, p.title), p.subtitle ? h('span', { className: 'smt-photos-sub' }, p.subtitle) : null) : null,
      h('div', { className: 'smt-photos-row', style: { '--smt-photo-cols': cols } },
        photos.map(function (ph, i) {
          return ph && ph.src
            ? h('figure', { key: i, className: 'smt-photo' }, h('img', { src: ph.src, alt: ph.alt || '', loading: 'lazy' }))
            : h('figure', { key: i, className: 'smt-photo is-empty' }, h(Icon, { name: 'photo', size: 24 }), p.emptyLabel ? h('span', null, p.emptyLabel) : null);
        })));
  }

  function AlertDialog(p) {
    var tid = useId('smt-alert-t-'), bid = useId('smt-alert-b-');
    if (p.open === false) return null;
    var box = h('div', { className: cx('smt-alert', p.className), role: 'alertdialog', 'aria-modal': p.inline ? undefined : 'true', 'aria-labelledby': p.title ? tid : undefined, 'aria-describedby': p.children ? bid : undefined },
      h('div', { className: 'smt-alert-inner' },
        p.title ? h('h2', { className: 'smt-alert-title', id: tid }, p.title) : null,
        p.children ? h('div', { className: 'smt-alert-body', id: bid }, p.children) : null,
        h('div', { className: 'smt-alert-actions' },
          p.cancelLabel === null ? null : h(Button, { block: true, onClick: p.onCancel, autoFocus: !p.inline && !!p.danger }, p.cancelLabel || '取消'),
          h(Button, { block: true, variant: p.danger ? 'danger' : 'primary', onClick: p.onConfirm, autoFocus: !p.inline && !(p.danger && p.cancelLabel !== null) }, p.confirmLabel || '确定'))));
    if (p.inline) return box;
    return h('div', { className: 'smt-alert-scrim', onKeyDown: function (e) { if (e.key === 'Escape' && p.onCancel) p.onCancel(); } }, box);
  }

  function Toast(p) {
    var tone = p.tone || 'note';
    React.useEffect(function () {
      if (p.open === false || !p.duration || !p.onClose) return;
      var t = setTimeout(p.onClose, p.duration);
      return function () { clearTimeout(t); };
    }, [p.open, p.duration, p.children]);
    if (p.open === false) return null;
    var toast = h('div', { className: cx('smt-toast', tone !== 'note' && 'smt-toast-' + tone, p.className), role: 'status', 'aria-live': 'polite' },
      h('span', null, p.children),
      p.onClose && p.closable ? h('button', { type: 'button', className: 'smt-toast-close', 'aria-label': p.closeLabel || '关闭', onClick: p.onClose }, h(Icon, { name: 'close', size: 14 })) : null);
    if (p.inline) return toast;
    return h('div', { className: 'smt-toast-host' }, toast);
  }

  function Slider(p) {
    var min = p.min != null ? p.min : 0, max = p.max != null ? p.max : 100;
    var controlled = p.value != null;
    var st = React.useState(p.defaultValue != null ? p.defaultValue : min);
    var val = controlled ? p.value : st[0];
    var pct = max > min ? Math.max(0, Math.min(100, (val - min) / (max - min) * 100)) : 0;
    /* The fill ends under the centre of the 18px thumb */
    var fill = 'calc(' + pct + '% + ' + ((50 - pct) * 0.18).toFixed(2) + 'px)';
    return h('span', { className: cx('smt-slider', p.className), style: { '--smt-fill': fill } },
      h('input', { type: 'range', min: min, max: max, step: p.step || 1, value: val, disabled: p.disabled, 'aria-label': p['aria-label'], 'aria-valuetext': p.valueText,
        onChange: function (e) { var v = Number(e.target.value); if (!controlled) st[1](v); if (p.onChange) p.onChange(v); } }));
  }

  function ProgressBar(p) {
    var indeterminate = p.value == null;
    var max = p.max || 100;
    var pct = indeterminate ? 0 : Math.max(0, Math.min(100, p.value / max * 100));
    var bar = h('div', { className: cx('smt-progress', indeterminate && 'is-indeterminate', !p.showValue && p.className), role: 'progressbar', 'aria-label': p['aria-label'],
      'aria-valuemin': indeterminate ? undefined : 0, 'aria-valuemax': indeterminate ? undefined : max, 'aria-valuenow': indeterminate ? undefined : p.value },
      h('div', { className: 'smt-progress-fill', style: indeterminate ? undefined : { width: pct + '%' } }));
    if (!p.showValue || indeterminate) return bar;
    return h('div', { className: cx('smt-progress-wrap', p.className) }, bar, h('span', { className: 'smt-progress-value' }, Math.round(pct) + '%'));
  }

  var WHEEL_ROW = 47;
  function PickerColumn(p) {
    var ref = React.useRef(null), timer = React.useRef(null);
    var opts = p.options, base = useId('smt-wheel-');
    var idx = 0;
    for (var i = 0; i < opts.length; i++) if (opts[i].value === p.value) { idx = i; break; }
    React.useEffect(function () {
      var el = ref.current;
      if (el && Math.abs(el.scrollTop - idx * WHEEL_ROW) > 1) el.scrollTop = idx * WHEEL_ROW;
    }, [idx]);
    React.useEffect(function () { return function () { clearTimeout(timer.current); }; }, []);
    function pick(i) { i = Math.max(0, Math.min(opts.length - 1, i)); if (i !== idx && p.onChange) p.onChange(opts[i].value); }
    function onScroll() {
      clearTimeout(timer.current);
      timer.current = setTimeout(function () { var el = ref.current; if (el) pick(Math.round(el.scrollTop / WHEEL_ROW)); }, 120);
    }
    function onKey(e) {
      var to = e.key === 'ArrowDown' ? idx + 1 : e.key === 'ArrowUp' ? idx - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? opts.length - 1 : null;
      if (to != null) { e.preventDefault(); pick(to); }
    }
    return h('div', { ref: ref, className: 'smt-picker-col', role: 'listbox', tabIndex: 0, 'aria-label': p.label, 'aria-activedescendant': base + '-' + idx, onScroll: onScroll, onKeyDown: onKey },
      opts.map(function (o, i) {
        return h('div', { key: i, id: base + '-' + i, role: 'option', 'aria-selected': i === idx ? 'true' : 'false', className: 'smt-picker-item', onClick: function () { pick(i); } }, o.label);
      }));
  }
  function normOptions(list) {
    return (list || []).map(function (o) { return o != null && typeof o === 'object' ? o : { value: o, label: String(o) }; });
  }
  function Picker(p) {
    var cols = p.columns || [];
    var controlled = p.value != null;
    var st = React.useState(p.defaultValue || {});
    var val = controlled ? p.value : st[0];
    return h('div', { className: cx('smt-picker', p.className), role: 'group', 'aria-label': p['aria-label'] },
      cols.map(function (c) {
        var opts = normOptions(c.options);
        return h(PickerColumn, { key: c.id, label: c.label, options: opts, value: val[c.id] != null ? val[c.id] : (opts[0] && opts[0].value),
          onChange: function (v) {
            var next = Object.assign({}, val); next[c.id] = v;
            if (!controlled) st[1](next);
            if (p.onChange) p.onChange(next, c.id);
          } });
      }));
  }

  function Select(p) {
    var opts = normOptions(p.options);
    var controlled = p.value !== undefined;
    var st = React.useState(p.defaultValue);
    var val = controlled ? p.value : st[0];
    var os = React.useState(false), open = os[0], setOpen = os[1];
    var wrap = React.useRef(null), trig = React.useRef(null), menu = React.useRef(null);
    var id = useId('smt-select-');
    var cur = null;
    opts.forEach(function (o) { if (o.value === val) cur = o; });
    React.useEffect(function () {
      if (!open) return;
      function away(e) { if (wrap.current && !wrap.current.contains(e.target)) setOpen(false); }
      document.addEventListener('mousedown', away);
      var el = menu.current && (menu.current.querySelector('[aria-selected="true"]') || menu.current.querySelector('button:not(:disabled)'));
      if (el) el.focus();
      return function () { document.removeEventListener('mousedown', away); };
    }, [open]);
    function close(refocus) { setOpen(false); if (refocus && trig.current) trig.current.focus(); }
    function choose(o) { if (!controlled) st[1](o.value); if (p.onChange) p.onChange(o.value); close(true); }
    function onMenuKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(true); return; }
      if (e.key === 'Tab') { setOpen(false); return; }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'Home' && e.key !== 'End') return;
      e.preventDefault();
      var list = Array.prototype.slice.call(menu.current.querySelectorAll('button:not(:disabled)'));
      var at = list.indexOf(document.activeElement);
      var to = e.key === 'Home' ? 0 : e.key === 'End' ? list.length - 1 : e.key === 'ArrowDown' ? Math.min(list.length - 1, at + 1) : Math.max(0, at - 1);
      if (list[to]) list[to].focus();
    }
    return h('div', { className: cx('smt-select', p.className), ref: wrap },
      p.label ? h('span', { className: 'smt-select-label', id: id + '-l' }, p.label) : null,
      h('button', { type: 'button', ref: trig, className: cx('smt-select-trigger', !cur && 'is-empty'), disabled: p.disabled, 'aria-haspopup': 'listbox', 'aria-expanded': open ? 'true' : 'false',
        'aria-labelledby': p.label ? id + '-l ' + id + '-v' : undefined, 'aria-label': p.label ? undefined : p['aria-label'],
        onClick: function () { setOpen(!open); },
        onKeyDown: function (e) { if (e.key === 'ArrowDown' && !open) { e.preventDefault(); setOpen(true); } } },
        h('span', { className: 'smt-select-value', id: id + '-v' }, cur ? cur.label : (p.placeholder || '请选择')),
        h(Icon, { name: 'chevronDown', size: 16 })),
      open ? h('div', { className: 'smt-select-menu', role: 'listbox', ref: menu, onKeyDown: onMenuKey },
        opts.map(function (o, i) {
          return h('button', { key: i, type: 'button', role: 'option', 'aria-selected': o.value === val ? 'true' : 'false', className: 'smt-select-option', disabled: o.disabled, onClick: function () { choose(o); } },
            h('span', null, o.label), h(Icon, { name: 'check', size: 18 }));
        })) : null);
  }

  function Tooltip(p) {
    var id = useId('smt-tip-');
    var child = p.children && React.isValidElement(p.children) ? React.cloneElement(p.children, { 'aria-describedby': id }) : p.children;
    return h('span', { className: cx('smt-tip-wrap', p.className) },
      child,
      h('span', { id: id, role: 'tooltip', className: cx('smt-tip', p.placement === 'bottom' && 'smt-tip-bottom', p.tone === 'dark' && 'smt-tip-dark', p.open && 'is-open') }, p.content));
  }

  window.Smt = Object.assign(window.Smt || {}, {
    TitleBar: TitleBar, Button: Button, ListGroup: ListGroup, ListRow: ListRow, Switch: Switch,
    MenuDialog: MenuDialog, SearchBar: SearchBar, BigBang: BigBang, ProgressDialog: ProgressDialog,
    Icon: Icon, Checkbox: Checkbox, TextField: TextField, BottomSheet: BottomSheet, Tag: Tag, Badge: Badge,
    Popover: Popover, Tabs: Tabs, EmptyState: EmptyState, FindBar: FindBar, MessageBubble: MessageBubble, Composer: Composer,
    Avatar: Avatar, StatusLine: StatusLine, Spinner: Spinner, Disclosure: Disclosure, SourceList: SourceList, FloatingButton: FloatingButton,
    PhotoStrip: PhotoStrip, AlertDialog: AlertDialog, Toast: Toast, Slider: Slider, ProgressBar: ProgressBar, Picker: Picker, Select: Select, Tooltip: Tooltip
  });
})();
