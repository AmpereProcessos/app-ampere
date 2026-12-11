const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const { createElement } = require('react');
const { render } = require('react-email');

const root = path.resolve(__dirname, '../..');
const cache = new Map();
function resolveSource(base) {
  const file = ['.ts', '.tsx', '/index.ts', '/index.tsx'].map((suffix) => `${base}${suffix}`).find((candidate) => fs.existsSync(candidate));
  if (!file) throw new Error(`Cannot resolve ${base}`);
  return file;
}
function load(filename) {
  if (cache.has(filename)) return cache.get(filename).exports;
  const loadedModule = { exports: {} };
  cache.set(filename, loadedModule);
  const code = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    fileName: filename,
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  new Function('require', 'module', 'exports', code)((id) => {
    if (id.startsWith('.')) return load(resolveSource(path.resolve(path.dirname(filename), id)));
    if (id.startsWith('@/')) return load(resolveSource(path.join(root, id.slice(2))));
    return require(id);
  }, loadedModule, loadedModule.exports);
  return loadedModule.exports;
}
const template = (name) => load(resolveSource(path.join(root, 'lib/emails/templates', name)));

const cases = [
  ['contract-signed', 'getContractSignedEmailSubject', 'Novo contrato assinado', ['R$\u00a038.750,90', 'Uberlândia/MG', '10/12/2026']],
  ['contract-rescinded', 'getContractRescindedEmailSubject', 'Rescisão de contrato', ['Rescindido', '1842']],
  ['meter-change', 'getMeterChangeEmailSubject', 'Troca de medidor notificada', ['09/12/2026']],
  ['maintenance-executed', 'getMaintenanceExecutedEmailSubject', 'Manutenção executada', ['08/12/2026', 'MANUTENÇÃO SIMPLES']],
  ['contract-request-approved', 'getContractRequestApprovedEmailSubject', 'Solicitação de contrato aprovada', ['/comercial/publicoFormulario/', 'Ana Beatriz Costa']],
  ['vehicle-review-alert', 'getVehicleReviewAlertEmailSubject', 'Revisão iminente: RTQ-4B21', ['49.920 km', '80 km']],
];

for (const [name, subjectFn, title, snippets] of cases) {
  test(`${name} renders the branded layout with its data`, async () => {
    const mod = template(name);
    const Email = mod.default;
    const html = await render(createElement(Email, Email.PreviewProps));
    const text = await render(createElement(Email, Email.PreviewProps), { plainText: true });
    assert.match(html, /lang="pt-BR"/);
    assert.ok(html.includes(title), `missing title "${title}"`);
    for (const snippet of snippets) assert.ok(html.includes(snippet), `missing "${snippet}"`);
    assert.match(html, /src="https:\/\/[^"]+\/emails\/ampere-logo-branco\.png"/, 'logo must be an absolute public URL');
    assert.doesNotMatch(html, />(undefined|null)</);
    assert.ok(text.toLowerCase().includes(title.toLowerCase()), 'plain-text version must carry the content');
    assert.ok(mod[subjectFn](Email.PreviewProps).length > 0);
  });
}

test('vehicle alert switches to the overdue message after the review mileage', async () => {
  const mod = template('vehicle-review-alert');
  const props = { ...mod.default.PreviewProps, kmAtual: 50_340 };
  const html = await render(createElement(mod.default, props));
  assert.ok(html.includes('Revisão em atraso: RTQ-4B21'));
  assert.ok(html.includes('A revisão passou do limite em 340 km.'));
  assert.equal(mod.getVehicleReviewAlertEmailSubject(props), 'Revisão em atraso · RTQ-4B21');
});

test('optional rows without a value are omitted instead of printing empty labels', async () => {
  const mod = template('maintenance-executed');
  const html = await render(createElement(mod.default, { nomeContrato: 'Cliente', dataManutencao: '2026-12-08T00:00:00.000Z', plano: null }));
  assert.ok(!html.includes('Plano de O&amp;M'));
});
