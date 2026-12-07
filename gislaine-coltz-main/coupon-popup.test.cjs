const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

const source = ts.transpileModule(fs.readFileSync('components/CouponPopup.tsx', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React, esModuleInterop: true },
}).outputText;

function harness({ stored = false, clipboardFails = false } = {}) {
  let now = 0, cursor = 0, id = 0, tree, navigated;
  const hooks = [], pending = [], timers = new Map(), storage = new Map();
  if (stored) storage.set('gc_coupon_alunogi_shown', '1');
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
    exports: {}, require: name => name === 'react' ? react : { Copy() {}, Ticket() {}, X() {} },
    Date: { now: () => now },
    sessionStorage: { getItem: k => storage.get(k), setItem: (k, v) => storage.set(k, v) },
    document: { hidden: false, body: { style: { overflow: '' } }, addEventListener() {}, removeEventListener() {}, execCommand: () => false },
    navigator: { clipboard: { async writeText(value) { assert.equal(value, 'ALUNOGI'); if (clipboardFails) throw Error('denied'); } } },
    window: { setTimeout: (f, ms) => schedule(f, ms, false), setInterval: (f, ms) => schedule(f, ms, true), location: { assign: url => { navigated = url; } } },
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
  return { modal, advance, render, context, storage, get tree() { return tree; }, get navigated() { return navigated; }, cta: () => find(tree, n => n.type === 'a' && n.props.onClick) };
}

(async () => {
  const timer = harness();
  timer.advance(29_999); assert.equal(timer.modal.open, false);
  timer.advance(1); assert.equal(timer.modal.open, true);
  assert.equal(timer.storage.get('gc_coupon_alunogi_shown'), '1');
  timer.advance(59_000); assert.equal(timer.modal.open, true);
  timer.advance(1_000); assert.equal(timer.modal.open, false);
  assert.equal(timer.context.document.body.style.overflow, '');
  const seen = harness({ stored: true }); seen.advance(120_000); assert.equal(seen.modal.open, false);
  const cancel = harness(); cancel.advance(30_000); cancel.tree.props.onCancel(); cancel.render(); assert.equal(cancel.modal.open, false);
  const copy = harness(); copy.advance(30_000);
  const destination = 'https://pay.cakto.com.br/a4ocx66?utm_source=instagram';
  await copy.cta().props.onClick({ preventDefault() {}, currentTarget: { href: destination } });
  assert.equal(copy.navigated, destination);
  const fail = harness({ clipboardFails: true }); fail.advance(30_000);
  await fail.cta().props.onClick({ preventDefault() {}, currentTarget: { href: destination } }); fail.render();
  assert.equal(fail.navigated, undefined);
  assert.match(JSON.stringify(fail.tree), /Continuar para o checkout/);
  console.log('PASS: 30s delay, 60s auto-close, session suppression, Escape, clipboard, UTMs and manual fallback');
})().catch(error => { console.error(error); process.exitCode = 1; });
