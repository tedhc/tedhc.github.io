/* @ds-bundle: {"format":4,"namespace":"Smt","components":[{"name":"TitleBar"},{"name":"Button"},{"name":"ListGroup"},{"name":"ListRow"},{"name":"Switch"},{"name":"MenuDialog"},{"name":"SearchBar"},{"name":"BigBang"},{"name":"ProgressDialog"},{"name":"Icon"},{"name":"Checkbox"},{"name":"TextField"},{"name":"BottomSheet"},{"name":"Tag"},{"name":"Badge"},{"name":"Popover"},{"name":"Tabs"},{"name":"EmptyState"},{"name":"FindBar"},{"name":"MessageBubble"},{"name":"Composer"}]} */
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
    steps: 'M5 5h.01M5 12h.01M5 19h.01M9 5h10M9 12h10M9 19h10'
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

  window.Smt = Object.assign(window.Smt || {}, {
    TitleBar: TitleBar, Button: Button, ListGroup: ListGroup, ListRow: ListRow, Switch: Switch,
    MenuDialog: MenuDialog, SearchBar: SearchBar, BigBang: BigBang, ProgressDialog: ProgressDialog,
    Icon: Icon, Checkbox: Checkbox, TextField: TextField, BottomSheet: BottomSheet, Tag: Tag, Badge: Badge,
    Popover: Popover, Tabs: Tabs, EmptyState: EmptyState, FindBar: FindBar, MessageBubble: MessageBubble, Composer: Composer
  });
})();
