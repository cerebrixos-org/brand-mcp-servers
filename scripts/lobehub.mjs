// Node 22+. Preview with node scripts/lobehub.mjs. To publish missing entries,
// run node scripts/lobehub.mjs --publish on the computer with your browser.
// Requires @lobehub/market-cli 0.0.51 (lhm). Its localhost login stays on device.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('../', import.meta.url));
const repo = 'https://github.com/cerebrixos-org/brand-mcp-servers';
const products = ['hyperlake','pulselake','trazio','watchtower','expert-desk','cerebrixos'];
const entries = products.map(folder => {
  const spec = JSON.parse(readFileSync(join(root,folder,'server.json'),'utf8'));
  assert.equal(spec.repository.url,repo);
  assert.equal(spec.repository.subfolder,folder);
  assert.equal(spec.remotes.length,1);
  const [{url,type}] = spec.remotes;
  const endpoint = new URL(url);
  assert.equal(type,'streamable-http');
  assert.equal(endpoint.protocol,'https:');
  assert(!endpoint.search && !endpoint.hash && !endpoint.username && !endpoint.password);
  const id = folder === 'cerebrixos' ? 'forward-deployed' : folder;
  return {
    identifier: 'cerebrixos-' + id,
    name: folder === 'pulselake' ? 'PulseLake Experience Ops' : spec.title,
    version: spec.version, description: spec.description, cloudEndpoint: url,
    homepage: spec.websiteUrl, author: 'Ockham Labs Inc.', authorUrl:'https://cerebrixos.com',
    tags:['mcp','oauth','streamable-http']
  };
});
for (const field of ['identifier','cloudEndpoint']) {
  assert.equal(new Set(entries.map(x=>x[field])).size,entries.length);
}
console.table(entries.map(({identifier,version,cloudEndpoint})=>({identifier,version,cloudEndpoint})));
if (process.argv.length === 2) process.exit(0);
assert.deepEqual(process.argv.slice(2),['--publish']);
// Resolve the official CLI inside the npm execution environment on Windows too.
const launcher = process.platform === 'win32'
  ? [process.execPath,join(process.env.APPDATA,'npm','node_modules','@lobehub','market-cli','dist','cli.js')]
  : ['lhm'];
const cli = (args, interactive=false) => execFileSync(launcher[0], [...launcher.slice(1),...args], {
  encoding:'utf8', stdio:interactive?'inherit':['ignore','pipe','pipe']
});
const list = () => {
  const data = JSON.parse(cli(['plugin','list','--output','json']));
  if (!Array.isArray(data.data) || data.total > data.data.length || data.hasMore) {
    throw Error('Incomplete owned plugin list. No further publications.');
  }
  return data.data;
};
assert.equal(cli(['--version']).trim(),'0.0.51','Install @lobehub/market-cli@0.0.51');
let owned;
try { owned = list(); } catch (error) {
  if (!String(error.stderr).includes('Not logged in')) throw error;
  cli(['login'],true);
  owned = list();
}
const directory = mkdtempSync(join(tmpdir(),'lobehub-mcp-'));
try {
  for (const entry of entries) {
    if (owned.some(x=>x.identifier===entry.identifier ||
        x.name?.toLowerCase()===entry.name.toLowerCase() || x.cloudEndpoint===entry.cloudEndpoint)) {
      console.log('Skipped existing listing:',entry.identifier);
      continue;
    }
    writeFileSync(join(directory,'lhm.plugin.json'),JSON.stringify(entry,null,2));
    const result = JSON.parse(cli(['plugin','publish',repo,'--dir',directory,'--output','json']));
    assert.equal(result.identifier,entry.identifier);
    owned = list();
    assert(owned.some(x=>x.identifier===entry.identifier),'Publication needs manual verification');
    console.log('Confirmed in owned plugins:',result.identifier,result.version);
  }
} finally {
  rmSync(directory,{recursive:true,force:true});
}
