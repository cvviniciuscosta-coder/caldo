/* Monta os anúncios e mede se cada um carregou, foi visto e foi clicado. */
const CAMPANHAS = {
  acai: { id: "cp_acai_mare_cheia", marca: "Açaí Maré Cheia", frase: "A fome chega antes de você", acao: "Pedir uma tigela" },
  escola: { id: "cp_escola_primeira_espuma", marca: "Escola Primeira Espuma", frase: "Sua primeira aula, sem plateia", acao: "Quero uma aula" },
  parafina: { id: "cp_parafina_pe_firme", marca: "Parafina Pé Firme", frase: "Escorregar é com a concorrência", acao: "Ver as parafinas" },
};

// Critério mais usado no mercado para display: metade do anúncio na tela por 1 segundo seguido.
const PARTE_VISIVEL = 0.5;
const TEMPO_VISIVEL = 1000;

const telaEstreita = matchMedia("(max-width: 800px)");

function montar(vaga) {
  const c = CAMPANHAS[vaga.dataset.campanha];
  const formatoCerto = () => vaga.dataset.formato === "faixa" ? (telaEstreita.matches ? "320x100" : "728x90") : "300x250";
  const formato = formatoCerto();
  const dados = { banner_posicao: vaga.dataset.posicao, banner_formato: formato, banner_campanha: c.id };
  const utm = new URLSearchParams({
    c: vaga.dataset.campanha, utm_source: "caldo", utm_medium: "banner", utm_campaign: c.id, utm_content: dados.banner_posicao,
  });
  vaga.innerHTML = `<p class="rotulo">Publicidade</p>
    <a class="banner ${vaga.dataset.campanha} f${formato}" href="anuncio.html?${utm}">
      <span class="marca-anuncio">${c.marca}</span><strong>${c.frase}</strong><span class="acao">${c.acao}</span></a>
    <p class="legenda-anuncio">Anúncio fictício</p>`;
  Medicao.registrar("banner_carregado", dados);
  const banner = vaga.querySelector(".banner");
  banner.addEventListener("click", () => Medicao.registrar("banner_clicado", dados));
  // Girou o celular ou mudou a janela: troca o tamanho sem contar um carregamento novo.
  telaEstreita.addEventListener("change", () => {
    banner.classList.remove(`f${dados.banner_formato}`);
    dados.banner_formato = formatoCerto();
    banner.classList.add(`f${dados.banner_formato}`);
  });
  medirVisao(banner, dados);
}

function medirVisao(banner, dados) {
  const inicio = performance.now();
  let relogio = null;
  let naTela = false;
  const parar = () => { clearTimeout(relogio); relogio = null; };
  const avaliar = () => {
    // Saiu da tela ou trocou de aba: a contagem volta para zero.
    if (!naTela || document.visibilityState !== "visible") return parar();
    if (relogio) return;
    relogio = setTimeout(() => {
      observador.disconnect();
      document.removeEventListener("visibilitychange", avaliar);
      Medicao.registrar("banner_visivel", { ...dados, segundos_ate_ver: Math.round((performance.now() - inicio) / 1000) });
    }, TEMPO_VISIVEL);
  };
  const observador = new IntersectionObserver((entradas) => {
    naTela = entradas[entradas.length - 1].intersectionRatio >= PARTE_VISIVEL;
    avaliar();
  }, { threshold: [0, PARTE_VISIVEL] });
  observador.observe(banner);
  document.addEventListener("visibilitychange", avaliar);
}

document.querySelectorAll(".vaga").forEach(montar);
