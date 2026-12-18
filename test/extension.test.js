'use strict';

const test = require('node:test');
const assert = require('node:assert');
const Module = require('node:module');

// A minimal stand-in for the `vscode` module, recording what the extension registers.
function fakeVscode() {
  const calls = { providers: [], commands: {}, opened: [] };
  class McpHttpServerDefinition {
    constructor(label, uri, headers, version) {
      Object.assign(this, { label, uri, headers, version });
    }
  }
  return {
    calls,
    api: {
      McpHttpServerDefinition,
      Uri: { parse: (value) => ({ toString: () => value }) },
      lm: { registerMcpServerDefinitionProvider: (id, provider) => calls.providers.push({ id, provider }) },
      commands: { registerCommand: (id, fn) => (calls.commands[id] = fn) },
      env: { uriScheme: 'vscode', openExternal: async (uri) => calls.opened.push(uri.toString()) || true },
      window: { showInformationMessage: () => {} },
    },
  };
}

function loadExtension(api) {
  const original = Module._load;
  Module._load = function (request, ...rest) {
    return request === 'vscode' ? api : original.call(this, request, ...rest);
  };
  try {
    delete require.cache[require.resolve('../src/extension')];
    return require('../src/extension');
  } finally {
    Module._load = original;
  }
}

test('activate registers the Sprites http server and the fallback command', async () => {
  const { calls, api } = fakeVscode();
  const ext = loadExtension(api);
  const context = { subscriptions: [], extension: { packageJSON: { version: '0.1.0' } } };
  ext.activate(context);

  assert.strictEqual(calls.providers.length, 1);
  assert.strictEqual(calls.providers[0].id, 'sprites');
  const [def] = await calls.providers[0].provider.provideMcpServerDefinitions();
  assert.strictEqual(def.label, 'Sprites');
  assert.strictEqual(def.uri.toString(), 'https://mcp.sprites.ai/mcp');
  assert.strictEqual(def.version, '0.1.0');

  await calls.commands['sprites.addMcpServer']();
  assert.ok(calls.opened[0].startsWith('vscode:mcp/install?'));
  assert.ok(calls.commands['sprites.openDocs']);
});
