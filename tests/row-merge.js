// Exercise the standalone example's playback and reduced-motion behavior without a browser.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('skills/visual-explain/reference/example-row-merge.html', 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
function setup(reduced) {
  const elements = {};
  for (const id of ['animation','play','reset','status','left-a','left-b','right-a','right-b','left-c','right-d','result-a','result-b','removed']) {
    elements[id] = { hidden: id === 'animation', textContent: '', attrs: {}, handlers: {},
      setAttribute(k,v) { this.attrs[k] = String(v); },
      addEventListener(k,fn) { this.handlers[k] = fn; },
      click() { this.handlers.click(); } };
  }
  let callback, next = 0;
  const media = { matches: reduced, addEventListener() {} };
  vm.runInNewContext(script, { document: { getElementById: id => elements[id] },
    matchMedia: () => media,
    requestAnimationFrame: fn => { callback = fn; return ++next; },
    cancelAnimationFrame: () => { callback = null; } });
  return { elements, frame(time) { assert.ok(callback); const fn = callback; callback = null; fn(time); } };
}
const x = setup(false), e = x.elements;
assert.equal(e.animation.hidden, false);
e.play.click(); x.frame(0); x.frame(1500);
assert.notEqual(e['left-a'].attrs.transform, 'translate(0 0)');
e.play.click(); assert.equal(e.status.textContent, 'Paused.');
e.play.click(); x.frame(1600); x.frame(4700);
assert.equal(e['result-a'].attrs.opacity, '1');
assert.equal(e['result-b'].attrs.opacity, '1');
assert.equal(e['left-c'].attrs.opacity, '0');
assert.equal(e['right-d'].attrs.opacity, '0');
assert.equal(e.play.textContent, 'Replay');
e.play.click(); x.frame(5000); assert.equal(e['result-a'].attrs.opacity, '0');
e.reset.click(); assert.equal(e.status.textContent, 'Ready to play.');
assert.equal(setup(true).elements.animation.hidden, true);
assert.match(html, /A · 10 · X<br>B · 20 · Y/);
console.log('row merge playback: OK');
