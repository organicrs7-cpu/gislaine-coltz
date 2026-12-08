const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

const source = ts.transpileModule(fs.readFileSync('components/CouponPopup.tsx', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React, esModuleInterop: true },
}).outputText;

function harness({ stored = false } = {}) {
  let now = 0, cursor = 0, id = 0, tree;
  const hooks = [], pending = [], timers = new Map(), storage = new Map();
  if (stored) storage.set('gc_discount_popup_shown', '1');
  const modal = { open: false, showModal() { this.open = true; }, close() { this.open = false; } };
  const react = {
    createElement(type, props, ...children) { return { type, props: props || {}, children }; },
    useState(value) { const i = cursor++; hooks[i] ??= { value }; return [hooks[i].value, v => { hooks[i].value = v; }]; },
    useRef() { const i = cursor++; hooks[i] ??= { current: i === 0 ? modal : { focus() {}, select() {} } }; return hooks[i]; },
    useEffect(fn, deps) {
      const i = cursor++, old = hooks[i];
      if (!old || deps.some((d, j) => d !== old.deps[j])) {
        old?.cleanup?.(); hooks[i] = { deps };
        pending.push(() => { hooks[i].cleanup = fn(); });
      }
    },
  };
  const schedule = (fn, ms, repeat) => { timers.set(++id, { fn, at: now + ms, ms, repeat }); return id; };
  const context = {
    exports: {}, require: name => name === 'react' ? react : { ArrowRight() {}, Ticket() {}, X() {} },
    Date: { now: () => now },
    sessionStorage: { getItem: k => storage.get(k), setItem: (k, v) => storage.set(k, v) },
    document: { hidden: false, body: { style: { overflow: '' } }, addEventListener() {}, removeEventListener() {}, execCommand: () => false },
    window: { setTimeout: (f, ms) => schedule(f, ms, false), setInterval: (f, ms) => schedule(f, ms, true) },
    clearTimeout: key => timers.delete(key), clearInterval: key => timers.delete(key),
  };
  vm.runInNewContext(source, context);
  const render = () => { cursor = 0; tree = context.exports.CouponPopup(); while (pending.length) pending.shift()(); };
  const advance = ms => {
    const end = now + ms;
    while (true) {
      const next = [...timers].filter(([, t]) => t.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
      if (!next) break;
      const [key, timer] = next; now = timer.at;
      if (timer.repeat) timer.at += timer.ms; else timers.delete(key);
      timer.fn(); render();
    }
    now = end;
  };
  const find = (node, match) => node && typeof node === 'object' && (match(node) ? node : node.children?.flat(Infinity).map(child => find(child, match)).find(Boolean));
  render();
  return { modal, advance, render, context, storage, get tree() { return tree; }, cta: () => find(tree, n => n.type === 'a') };
}

(async () => {
  const timer = harness();
  timer.advance(19_999); assert.equal(timer.modal.open, false);
  timer.advance(1); assert.equal(timer.modal.open, true);
  assert.equal(timer.storage.get('gc_discount_popup_shown'), '1');
  timer.advance(59_000); assert.equal(timer.modal.open, true);
  timer.advance(1_000); assert.equal(timer.modal.open, false);
  assert.equal(timer.context.document.body.style.overflow, '');
  const seen = harness({ stored: true }); seen.advance(120_000); assert.equal(seen.modal.open, false);
  const cancel = harness(); cancel.advance(20_000); cancel.tree.props.onCancel(); cancel.render(); assert.equal(cancel.modal.open, false);
  const direct = harness(); direct.advance(20_000);
  assert.equal(direct.cta().props.href, 'https://pay.cakto.com.br/32gibnw');
  assert.equal(direct.cta().props.onClick, undefined);
  assert.match(JSON.stringify(direct.tree), /237,45/);
  assert.doesNotMatch(JSON.stringify(direct.tree), /ALUNOGI|Copiar/);
  console.log('PASS: 20s delay, 60s auto-close, session suppression, Escape and direct discount checkout');
})().catch(error => { console.error(error); process.exitCode = 1; });
