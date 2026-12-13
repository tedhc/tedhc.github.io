/* @ds-bundle: {"format":4,"namespace":"Smt","components":[{"name":"TitleBar"},{"name":"Button"},{"name":"ListGroup"},{"name":"ListRow"},{"name":"Switch"},{"name":"MenuDialog"},{"name":"SearchBar"},{"name":"BigBang"},{"name":"ProgressDialog"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }

  function Button(p) {
    var variant = p.variant || 'plain', block = p.block, back = p.back;
    var rest = Object.assign({}, p);
    ['variant', 'block', 'back', 'className', 'children'].forEach(function (k) { delete rest[k]; });
    return h('button', Object.assign({ type: 'button' }, rest, {
      className: cx('smt-btn', variant !== 'plain' && 'smt-btn-' + variant, block && 'smt-btn-block', back && 'smt-btn-back', p.className)
    }), p.children);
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

  window.Smt = Object.assign(window.Smt || {}, {
    TitleBar: TitleBar, Button: Button, ListGroup: ListGroup, ListRow: ListRow, Switch: Switch,
    MenuDialog: MenuDialog, SearchBar: SearchBar, BigBang: BigBang, ProgressDialog: ProgressDialog
  });
})();
