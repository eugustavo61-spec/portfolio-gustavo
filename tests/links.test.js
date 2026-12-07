const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const RAIZ = path.join(__dirname, '..');
const IGNORAR = new Set(['node_modules', '.git', '.superpowers', 'docs', 'tools', 'tests']);

function htmls(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    if (IGNORAR.has(e.name)) return [];
    const p = path.join(dir, e.name);
    return e.isDirectory() ? htmls(p) : e.name.endsWith('.html') ? [p] : [];
  });
}

function refs(html) {
  return [...html.matchAll(/\s(?:href|src)="([^"]*)"/g)].map(m => m[1]);
}

const externo = r => /^(https?:|mailto:|tel:|#|data:)/.test(r);

test('existe index.html na raiz', () => {
  assert.ok(fs.existsSync(path.join(RAIZ, 'index.html')));
});

test('nenhum href/src começa com "/" (site roda em subpasta)', () => {
  for (const f of htmls(RAIZ)) {
    for (const r of refs(fs.readFileSync(f, 'utf8'))) {
      assert.ok(!r.startsWith('/'), `${path.relative(RAIZ, f)}: caminho absoluto "${r}"`);
    }
  }
});

test('links locais apontam para arquivo (funciona abrindo do computador)', () => {
  for (const f of htmls(RAIZ)) {
    for (const r of refs(fs.readFileSync(f, 'utf8'))) {
      if (externo(r) || r === '') continue;
      const limpo = r.split(/[?#]/)[0];
      assert.ok(limpo !== '' ? !(limpo.endsWith('/') || limpo === '.' || limpo === '..') : true,
        `${path.relative(RAIZ, f)}: "${r}" aponta para pasta; use .../index.html`);
    }
  }
});

test('todo caminho relativo local existe no disco', () => {
  for (const f of htmls(RAIZ)) {
    for (const r of refs(fs.readFileSync(f, 'utf8'))) {
      if (externo(r) || r === '') continue;
      const limpo = r.split(/[?#]/)[0];
      let alvo = path.resolve(path.dirname(f), limpo);
      if (limpo.endsWith('/') || limpo === '.' || limpo === '..') alvo = path.join(alvo, 'index.html');
      assert.ok(fs.existsSync(alvo), `${path.relative(RAIZ, f)}: "${r}" não existe`);
    }
  }
});
