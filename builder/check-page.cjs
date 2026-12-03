// Exercise the page's actual script across terminal engine failures. These
// minimal DOM objects complement, rather than replace, the browser download.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const script = fs.readFileSync(path.join(__dirname, 'web/builder.html'), 'utf8').match(/<script>\s*([\s\S]+?)<\/script>/)[1];

for (const mode of ['constructor', 'fatal', 'healthy']) {
  const nodes = new Map();
  const radio = [{checked: true, value: 'standard'}, {checked: false, value: 'diagnostics'}];
  const element = id => {
    if (!nodes.has(id)) nodes.set(id, {files: [], style: {}, classList: {toggle() {}}});
    return nodes.get(id);
  };
  let marker = mode === 'healthy' ? null : 'Compressing the personal MCU image...';
  let worker;
  vm.runInNewContext(script, {
    URL,
    document: {querySelector: element, querySelectorAll: () => radio},
    sessionStorage: {getItem: () => marker, removeItem: () => { marker = null; }, setItem: (_, value) => { marker = value; }},
    Worker: class {
      constructor() {
        if (mode === 'constructor') throw Error('Worker unavailable');
        worker = this;
      }
      terminate() {}
    },
  });
  if (mode === 'fatal') worker.onmessage({data: {type: 'fatal', message: 'The image engine stopped (code 2).'}});
  if (mode === 'healthy') worker.onmessage({data: {type: 'ready'}});
  for (const [id, name] of [['#picker', 'stock.img'], ['#keyPicker', 'owner.pub']]) {
    element(id).files = [{name, size: 81}];
    element(id).onchange();
    if (mode !== 'healthy') {
      assert.match(element('#error').textContent, /Reload this page to retry/);
      assert.match(element('#error').textContent, /previous build was interrupted/);
      assert.equal(element('#error').style.display, 'block');
    }
    assert.equal(element('#create').disabled, mode !== 'healthy');
  }
  console.log(mode, 'PASS');
}
