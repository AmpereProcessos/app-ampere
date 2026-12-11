const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const { ObjectId } = require('mongodb');

// Load the TypeScript modules with isolated integration fakes; no database or messages are sent.
function loadAutomations({ crmResult = { acknowledged: true, matchedCount: 1 }, crmError } = {}) {
  const calls = { projects: [], orders: [], crm: [], emails: [], tracking: [] };
  const cache = new Map();
  const stubs = {
    '@/lib/integrations/resend': { emails: { send: async (email) => { calls.emails.push(email); return {}; } } },
    '@/utils/services/mongodb/crm/main': async () => ({ collection: () => ({ updateOne: async (...args) => {
      calls.crm.push(args);
      if (crmError) throw crmError;
      return crmResult;
    } }) }),
    '@/utils/methods/util/projects': { getContractValue: () => 100 },
    '@/lib/project-journeys/tracking': { handleProjectUpdateJourneyStepsTracking: async (input) => {
      await new Promise(resolve => setImmediate(resolve));
      calls.tracking.push(input);
    } },
  };
  // Resolves extensionless imports the same way the app bundler does (.ts, .tsx or a folder index).
  function resolveSource(base) {
    const candidate = ['.ts', '.tsx', '/index.ts', '/index.tsx'].map((suffix) => `${base}${suffix}`).find((file) => fs.existsSync(file));
    if (!candidate) throw new Error(`Cannot resolve ${base}`);
    return candidate;
  }
  function load(filename) {
    if (cache.has(filename)) return cache.get(filename).exports;
    const module = { exports: {} };
    cache.set(filename, module);
    const code = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
      fileName: filename,
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true, jsx: ts.JsxEmit.ReactJSX },
    }).outputText;
    new Function('require', 'module', 'exports', code)((id) => {
      if (id in stubs) return stubs[id];
      if (id.startsWith('.')) return load(resolveSource(path.resolve(path.dirname(filename), id)));
      if (id.startsWith('@/')) return load(resolveSource(path.resolve(__dirname, '../../..', id.slice(2))));
      return require(id);
    }, module, module.exports);
    return module.exports;
  }
  const project = {
    _id: new ObjectId(), tipoDeServico: 'SISTEMA FOTOVOLTAICO', nomeDoContrato: 'Test',
    contrato: { status: 'PENDENTE', dataAssinatura: '2026-09-01T00:00:00.000Z' },
    compra: { dataPagamento: '2026-09-02T00:00:00.000Z' },
    obra: { observacoes: 'Roof / Access' }, vendedor: { nome: 'Test seller' },
    homologacao: { acesso: {}, vistoria: {} }, pagamento: {},
  };
  const context = {
    project, previous: structuredClone(project), updateKeys: [], author: { id: 'test', nome: 'Test' },
    projectsCollection: { updateOne: async (...args) => calls.projects.push(args) },
    serviceOrdersCollection: {
      updateOne: async (...args) => calls.orders.push(['update', ...args]),
      updateMany: async (...args) => calls.orders.push(['updateMany', ...args]),
      findOne: async () => null,
      insertOne: async (order) => { calls.orders.push(['insert', order]); return { insertedId: new ObjectId() }; },
    },
  };
  return { calls, context, ...load(path.join(__dirname, 'index.ts')) };
}

test('unrelated updates only run tracking, and wait for it', async () => {
  const { calls, context, runProjectUpdateAutomations: run } = loadAutomations();
  context.updateKeys = ['nomeDoContrato'];
  await run(context);
  assert.equal(calls.tracking.length, 1);
  for (const key of ['projects', 'orders', 'crm', 'emails']) assert.equal(calls[key].length, 0);
});

test('signature date creates and links an assembly order without status notifications', async () => {
  const { calls, context, runProjectUpdateAutomations: run } = loadAutomations();
  context.updateKeys = ['contrato.dataAssinatura'];
  context.project.compra.dataPagamento = '2026-01-02T12:00:00.000Z';
  await run(context);
  assert.equal(calls.orders[0][0], 'insert');
  assert.equal(calls.orders[0][1].projeto.compraDataPagamento, context.project.compra.dataPagamento);
  assert.equal(calls.orders[0][1].projeto.id, context.project._id.toString());
  assert.equal(calls.orders[0][1].autor.nome, 'Test');
  assert.equal(calls.orders[0][1].dataLiberacao, null);
  assert.ok(calls.projects[0][1].$set.idOrdemServico);
  assert.equal(calls.emails.length, 0);
});

test('saving a signature again syncs the linked order without replacing it', async () => {
  const { calls, context, runProjectUpdateAutomations: run } = loadAutomations();
  context.project.idOrdemServico = new ObjectId().toString();
  context.updateKeys = ['contrato.dataAssinatura'];
  await run(context);
  assert.equal(calls.orders.length, 1);
  assert.equal(calls.orders[0][0], 'update');
  assert.equal(calls.projects.length, 0);
});

test('commission uses payment for assembly types and signature for other types, including clearing dates', async () => {
  for (const type of ['SISTEMA FOTOVOLTAICO', 'AUMENTO DE SISTEMA FOTOVOLTAICO', 'PRODUTOS E SERVIÇOS AVULSOS', 'MONTAGEM E DESMONTAGEM', 'MONITORAMENTO']) {
    const { calls, context, runProjectUpdateAutomations: run } = loadAutomations();
    context.project.tipoDeServico = type;
    context.project.idOrdemServico = new ObjectId().toString();
    context.updateKeys = ['compra.dataPagamento', 'contrato.dataAssinatura'];
    context.project.compra.dataPagamento = null;
    await run(context);
    assert.equal(calls.projects[0][1].$set['comissoes.dataReferencia'], type === 'MONITORAMENTO' ? context.project.contrato.dataAssinatura : null);
  }
});

test('signing notifies finance, marks CRM won, and sets coverage for eligible services', async () => {
  for (const type of ['SEGURO DE SISTEMA FOTOVOLTAICO', 'OPERAÇÃO E MANUTENÇÃO', 'MONITORAMENTO']) {
    const { calls, context, runProjectUpdateAutomations: run } = loadAutomations();
    context.project.tipoDeServico = type;
    context.project.contrato.status = 'ASSINADO';
    context.project.idProjetoCRM = new ObjectId().toString();
    await run(context);
    assert.equal(calls.emails.length, 1);
    assert.equal(calls.emails[0].subject, 'Novo contrato assinado · Test');
    assert.match(calls.emails[0].html, /Novo contrato assinado/);
    assert.match(calls.emails[0].text, /Test seller/);
    assert.equal(calls.crm[0][1].$set.ganho.idProjeto, context.project._id.toString());
    const prefix = type.startsWith('SEGURO') ? 'seguro' : 'oem';
    assert.equal(calls.projects[0][1].$set[`${prefix}.dataFim`], '2027-09-01T00:00:00.000Z');
  }
});

test('rescission and unsigning have distinct CRM and notification effects', async () => {
  for (const status of ['RESCISÃO DE CONTRATO', 'PENDENTE', 'ASSINADO']) {
    const { calls, context, runProjectUpdateAutomations: run } = loadAutomations();
    context.previous.contrato.status = 'ASSINADO';
    context.project.contrato.status = status;
    context.project.idProjetoCRM = new ObjectId().toString();
    await run(context);
    assert.equal(calls.emails.length, status === 'RESCISÃO DE CONTRATO' ? 1 : 0);
    if (status === 'RESCISÃO DE CONTRATO') assert.equal(calls.emails[0].subject, 'Rescisão de contrato · Test');
    assert.equal(calls.crm.length, status === 'ASSINADO' ? 0 : 1);
    if (status !== 'ASSINADO') assert.equal(calls.crm[0][1].$set.ganho.data, null);
    if (status === 'PENDENTE') assert.equal(calls.crm[0][1].$set.perda.data, null);
  }
});

test('cleared signature dates and whole-object updates do not create orders', async () => {
  for (const updateKeys of [['contrato.dataAssinatura'], ['contrato']]) {
    const { calls, context, runProjectUpdateAutomations: run } = loadAutomations();
    context.updateKeys = updateKeys;
    if (updateKeys[0].includes('.')) context.project.contrato.dataAssinatura = null;
    await run(context);
    assert.equal(calls.orders.length, 0);
    assert.equal(calls.projects.length, 0);
  }
});

test('a failed order insert stops later side effects and does not link a nonexistent order', async () => {
  const { calls, context, runProjectUpdateAutomations: run } = loadAutomations();
  context.updateKeys = ['contrato.dataAssinatura', 'compra.dataPagamento'];
  context.project.contrato.status = 'ASSINADO';
  context.serviceOrdersCollection.insertOne = async () => { throw new Error('insert failed'); };
  await assert.rejects(run(context), /insert failed/);
  for (const key of ['projects', 'emails', 'crm', 'tracking']) assert.equal(calls[key].length, 0);
});

test('delivery set, correction and clearing synchronize every associated order without changing completion', async () => {
  for (const key of ['compra.dataEntrega', 'compra']) {
    for (const date of ['2026-10-01T03:00:00.000Z', '2026-10-02T03:00:00.000Z', null]) {
      const { calls, context, runProjectUpdateAutomations: run } = loadAutomations();
      context.project.compra.dataEntrega = date;
      context.updateKeys = [key];
      await run(context);
      const updates = calls.orders.filter(call => call[0] === 'updateMany');
      assert.equal(updates.length, 1);
      assert.deepEqual(updates[0][1], { 'projeto.id': context.project._id.toString() });
      assert.deepEqual(updates[0][2].$set, { dataLiberacao: date, 'projeto.compraEntregaDataEfetivacao': date });
      assert.equal(calls.orders.filter(call => call[0] === 'insert').length, 0);
    }
  }
});

test('signing after delivery initializes the order with the delivery date', async () => {
  const { calls, context, runProjectUpdateAutomations: run } = loadAutomations();
  context.project.compra.dataEntrega = '2026-10-01T03:00:00.000Z';
  context.updateKeys = ['contrato.dataAssinatura'];
  await run(context);
  assert.equal(calls.orders[0][1].dataLiberacao, context.project.compra.dataEntrega);
});

test('signing recovers an existing associated assembly order without creating a duplicate', async () => {
  const { calls, context, runProjectUpdateAutomations: run } = loadAutomations();
  const orderId = new ObjectId();
  context.serviceOrdersCollection.findOne = async () => ({ _id: orderId });
  context.updateKeys = ['contrato.dataAssinatura'];
  await run(context);
  assert.equal(calls.orders.length, 0);
  assert.equal(calls.projects[0][1].$set.idOrdemServico, orderId.toString());
});

test('signed project signature corrections, clearing and retries sync only the CRM win date', async () => {
  for (const updateKey of ['contrato.dataAssinatura', 'contrato']) {
    for (const date of ['2026-10-03T03:00:00.000Z', null, '2026-09-01T00:00:00.000Z']) {
      const { calls, context, runProjectUpdateAutomations: run } = loadAutomations();
      context.previous.contrato.status = context.project.contrato.status = 'ASSINADO';
      context.project.tipoDeServico = 'MONITORAMENTO';
      context.project.idProjetoCRM = new ObjectId().toString();
      context.project.contrato.dataAssinatura = date;
      context.updateKeys = [updateKey];
      await run(context);
      assert.equal(calls.crm.length, 1);
      assert.equal(calls.crm[0][0]._id.toString(), context.project.idProjetoCRM);
      assert.deepEqual(calls.crm[0][1].$set, { 'ganho.data': date });
      assert.equal(calls.emails.length, 0);
      assert.ok(calls.projects.every(([, update]) => !('oem.dataInicio' in update.$set)));
    }
  }
});

test('signature edits do not mark unsigned or terminated projects won or require an unlinked opportunity', async () => {
  for (const status of ['PENDENTE', 'RESCISÃO DE CONTRATO', 'ASSINADO']) {
    const { calls, context, runProjectUpdateAutomations: run } = loadAutomations();
    context.previous.contrato.status = context.project.contrato.status = status;
    if (status !== 'ASSINADO') context.project.idProjetoCRM = new ObjectId().toString();
    context.project.idOrdemServico = new ObjectId().toString();
    context.updateKeys = ['contrato.dataAssinatura'];
    context.project.contrato.dataAssinatura = '2026-10-03T03:00:00.000Z';
    await run(context);
    assert.equal(calls.crm.length, 0);
    assert.equal(calls.emails.length, 0);
  }
});

test('date synchronization failures surface instead of reporting success', async () => {
  for (const options of [
    { crmResult: { acknowledged: false, matchedCount: 0 } },
    { crmResult: { acknowledged: true, matchedCount: 0 } },
    { crmError: new Error('CRM unavailable') },
  ]) {
    const { context, runProjectUpdateAutomations: run } = loadAutomations(options);
    context.previous.contrato.status = context.project.contrato.status = 'ASSINADO';
    context.project.idProjetoCRM = new ObjectId().toString();
    context.project.idOrdemServico = new ObjectId().toString();
    context.updateKeys = ['contrato.dataAssinatura'];
    await assert.rejects(run(context), /sincronizar|CRM unavailable/);
  }
});
