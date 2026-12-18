'use strict';

const test = require('node:test');
const assert = require('node:assert');
const pkg = require('../package.json');
const { SPRITES_MCP_URL, serverConfig, installUri } = require('../src/server');

test('server is the hosted Sprites MCP endpoint over http', () => {
  assert.deepStrictEqual(serverConfig(), { name: 'sprites', type: 'http', url: 'https://mcp.sprites.ai/mcp' });
});

test('install link decodes to the server config', () => {
  const uri = installUri();
  assert.ok(uri.startsWith('vscode:mcp/install?'));
  assert.deepStrictEqual(JSON.parse(decodeURIComponent(uri.split('?')[1])), serverConfig());
  assert.ok(installUri('vscode-insiders').startsWith('vscode-insiders:mcp/install?'));
});

test('manifest contributes the provider id the code registers', () => {
  assert.deepStrictEqual(pkg.contributes.mcpServerDefinitionProviders, [{ id: 'sprites', label: 'Sprites' }]);
  assert.ok(pkg.engines.vscode.includes('1.101'));
  assert.strictEqual(SPRITES_MCP_URL, 'https://mcp.sprites.ai/mcp');
});
