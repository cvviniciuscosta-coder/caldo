/* Página de destino: lê o link do anúncio e registra a conversão simulada. */
const CAMPANHAS_DESTINO = {
  acai: { id: "cp_acai_mare_cheia", marca: "Açaí Maré Cheia", botao: "Simular um pedido" },
  escola: { id: "cp_escola_primeira_espuma", marca: "Escola Primeira Espuma", botao: "Simular uma reserva de aula" },
  parafina: { id: "cp_parafina_pe_firme", marca: "Parafina Pé Firme", botao: "Simular uma compra" },
};
(() => {
  const q = new URLSearchParams(location.search);
  const c = Object.hasOwn(CAMPANHAS_DESTINO, q.get("c") || "") ? CAMPANHAS_DESTINO[q.get("c")] : null;
  if (c) {
    document.getElementById("marca").textContent = c.marca;
    document.getElementById("botao").textContent = c.botao;
    document.title = `${c.marca}, anúncio fictício`;
  }
  const botao = document.getElementById("botao");
  botao.addEventListener("click", () => {
    Medicao.registrar("conversao_campanha", {
      banner_campanha: c ? c.id : "sem_campanha",
      banner_posicao: Regras.POSICOES.includes(q.get("utm_content")) ? q.get("utm_content") : "acesso_direto",
    });
    botao.disabled = true;
    document.getElementById("resposta").textContent = "Pedido simulado registrado. Nada foi cobrado e ninguém vai te ligar.";
  });
})();
