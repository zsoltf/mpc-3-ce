// Full worker regression using a local static build and operator-supplied stock
// firmware. No firmware or keys are checked in, uploaded or printed.
// node --wasm-max-mem-pages=24576 check-wasm.cjs DIST INPUT EXPECTED_SHA [KEY|--diagnostics]
// The V8 limit is 1.5 GiB of WASM memory, not total process memory.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {createHash} = require('node:crypto');

const [dist, inputPath, expected, choice] = process.argv.slice(2);
if (!dist || !inputPath || !/^[a-f0-9]{64}$/.test(expected || '')) {
  console.error('Usage: node --wasm-max-mem-pages=24576 check-wasm.cjs DIST INPUT EXPECTED_SHA [KEY|--diagnostics]');
  process.exit(2);
}
const diagnostics = choice === '--diagnostics';
const started = Date.now();
let instance, peakWasmBytes = 0, lastProgress = -5;
const timeout = setTimeout(() => fail('worker timed out'), 15 * 60 * 1000);
function fail(message) {
  console.error(JSON.stringify({status: 'FAIL', message, peakWasmBytes}));
  process.exit(1);
}
function observeMemory() {
  peakWasmBytes = Math.max(peakWasmBytes, instance?.exports.mem.buffer.byteLength || 0);
}
globalThis.self = globalThis;
globalThis.importScripts = name => {
  if (name !== 'wasm_exec.js') throw new Error('unexpected worker import');
  vm.runInThisContext(fs.readFileSync(path.join(dist, name), 'utf8'), {filename: name});
};
globalThis.fetch = async name => {
  if (name !== 'mpclearn-installer.wasm') throw new Error('unexpected worker fetch');
  return new Response(fs.readFileSync(path.join(dist, name)), {
    headers: {'Content-Type': 'application/wasm'},
  });
};
const instantiate = WebAssembly.instantiateStreaming;
WebAssembly.instantiateStreaming = async (...args) => {
  const result = await instantiate(...args);
  instance = result.instance;
  return result;
};
globalThis.postMessage = data => {
  observeMemory();
  if (data.type === 'ready') {
    setImmediate(() => {
      const image = fs.readFileSync(inputPath);
      const ownerKey = choice && !diagnostics ? fs.readFileSync(choice) : new Uint8Array(0);
      globalThis.onmessage({data: {type: 'build', image, ownerKey, diagnostics}});
    });
  } else if (data.type === 'error' || data.type === 'fatal') {
    fail(data.message);
  } else if (data.type === 'progress' && data.progress >= lastProgress + 5) {
    lastProgress = data.progress;
    console.log(JSON.stringify({progress: data.progress, peakWasmBytes}));
  } else if (data.type === 'complete') {
    const actual = createHash('sha256').update(data.image).digest('hex');
    if (actual !== expected || data.imageSHA256 !== actual) fail('output checksum differs');
    if (data.diagnostics !== diagnostics || data.sshEnabled !== !!(choice && !diagnostics)) fail('wrong image variant');
    clearTimeout(timeout);
    console.log(JSON.stringify({status: 'PASS', sha256: actual, peakWasmBytes, seconds: (Date.now() - started) / 1000}));
    process.exit(0);
  }
};
process.on('uncaughtException', error => fail(error.message));
process.on('unhandledRejection', error => fail(String(error)));
vm.runInThisContext(fs.readFileSync(path.join(dist, 'worker.js'), 'utf8'), {filename: 'worker.js'});
