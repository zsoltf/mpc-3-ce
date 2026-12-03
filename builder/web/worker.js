importScripts('wasm_exec.js');

const go = new Go();
// A fatal Go exit resolves go.run(), so a promise catch alone misses it.
go.exit = code => postMessage({type: 'fatal', message: 'The image engine stopped (code ' + code + '). Close other memory-heavy tabs, then try again.'});
WebAssembly.instantiateStreaming(fetch('mpclearn-installer.wasm'), go.importObject)
  .then(({instance}) => go.run(instance))
  .catch(error => postMessage({type: 'fatal', message: 'Could not start the local image engine: ' + error.message}));

onmessage = event => {
  if (event.data.type === 'build') {
    if (typeof self.mpclearnBuild !== 'function') {
      postMessage({type: 'error', message: 'The image engine is still loading. Try again in a moment.'});
      return;
    }
    self.mpclearnBuild(new Uint8Array(event.data.image), new Uint8Array(event.data.ownerKey), !!event.data.diagnostics);
  }
};
