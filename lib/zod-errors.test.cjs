const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const { z } = require('zod');

const code = ts.transpileModule(fs.readFileSync(path.join(__dirname, 'zod-errors.ts'), 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const loaded = { exports: {} };
new Function('module', 'exports', code)(loaded, loaded.exports);
const { zodTypeError } = loaded.exports;

const Schema = z.object({
  nome: z.string({ error: zodTypeError({ required: 'Nome não informado.', invalidType: 'Tipo não válido para o nome.' }) }).min(3, 'Nome muito curto.'),
  idade: z.number({ error: zodTypeError({ invalidType: 'Tipo não válido para a idade.' }) }),
  ativo: z.boolean({ error: zodTypeError({ required: 'Status não informado.' }) }).optional(),
  status: z.enum(['A', 'B'], { error: zodTypeError({ required: 'Status obrigatório.', invalidType: 'Status inválido.' }) }),
});
const messages = (input) => Object.fromEntries(Schema.safeParse(input).error.issues.map((i) => [i.path.join('.'), i.message]));

test('missing values use the required message, like Zod 3 required_error', () => {
  const m = messages({ idade: 1 });
  assert.equal(m.nome, 'Nome não informado.');
  assert.equal(m.status, 'Status obrigatório.');
});

test('wrong types use the invalid-type message, like Zod 3 invalid_type_error', () => {
  const m = messages({ nome: 10, idade: 'x', ativo: 'sim', status: 5 });
  assert.equal(m.nome, 'Tipo não válido para o nome.');
  assert.equal(m.idade, 'Tipo não válido para a idade.');
  assert.match(m.ativo, /expected boolean/i);
});

test('other issues keep their own messages or the Zod default', () => {
  const m = messages({ nome: 'ab', idade: 1, status: 'C' });
  assert.equal(m.nome, 'Nome muito curto.');
  assert.notEqual(m.status, 'Status inválido.');
});
