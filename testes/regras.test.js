// Rodar com: node --test testes/regras.test.js
const test = require("node:test");
const assert = require("node:assert/strict");
const R = require("../js/regras.js");
const base = { banner_posicao: "materia_meio", banner_formato: "300x250", banner_campanha: "cp_x" };
const ev = (nome, dados = {}) => ({ nome, dados: { ...base, ...dados } });

test("evento completo não tem erros", () => assert.deepEqual(R.validarEvento("banner_carregado", base), []));
test("evento sem campanha é apontado", () => {
  assert.match(R.validarEvento("banner_clicado", { ...base, banner_campanha: "" }).join(), /banner_campanha/);
});
test("zero segundos é um valor válido", () => {
  assert.deepEqual(R.validarEvento("banner_visivel", { ...base, segundos_ate_ver: 0 }), []);
});
test("posição desconhecida é apontada", () => {
  assert.match(R.validarEvento("banner_clicado", { ...base, banner_posicao: "lateral" }).join(), /posição desconhecida/);
});
test("nenhum evento da Caldo usa nome reservado pelo GA4", () => {
  for (const nome of Object.keys(R.EVENTOS)) assert.ok(!R.RESERVADOS.includes(nome), nome);
});
test("ad_click é recusado por ser nome reservado", () => assert.match(R.validarEvento("ad_click").join(), /reservado/));
test("carregado e visto contam uma vez por posição; clique conta sempre", () => {
  const pode = R.criarFiltroDeDuplicados();
  assert.equal(pode("banner_visivel", base), true);
  assert.equal(pode("banner_visivel", base), false);
  assert.equal(pode("banner_visivel", { ...base, banner_posicao: "materia_fim" }), true);
  assert.equal(pode("banner_clicado", base), true);
  assert.equal(pode("banner_clicado", base), true);
});
test("carregado não é o mesmo que visto", () => {
  assert.equal(R.situacao([ev("banner_carregado")], "materia_meio").estado, "carregado");
  assert.equal(R.situacao([ev("banner_carregado"), ev("banner_visivel", { segundos_ate_ver: 4 })], "materia_meio").texto, "Visto aos 4 s");
});
test("posição sem eventos aparece como não carregada", () => {
  assert.equal(R.situacao([ev("banner_carregado")], "materia_fim").estado, "vazio");
});
test("só aceita código de GTM com formato certo", () => {
  assert.ok(R.gtmValido("GTM-ABC1234"));
  for (const ruim of ["", undefined, "G-ABC1234", "GTM-", "GTM-abc1234", "GTM-ABC&x=1"]) assert.ok(!R.gtmValido(ruim), String(ruim));
});
