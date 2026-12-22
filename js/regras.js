/* Regras da medição. São funções puras: não mexem na página, por isso dá para testar sem navegador. */
(function (raiz) {
  const POSICOES = ["capa_topo", "materia_topo", "materia_meio", "materia_fim", "prancha_topo", "prancha_meio"];
  const EVENTOS = {
    banner_carregado: ["banner_posicao", "banner_formato", "banner_campanha"],
    banner_visivel: ["banner_posicao", "banner_formato", "banner_campanha", "segundos_ate_ver"],
    banner_clicado: ["banner_posicao", "banner_formato", "banner_campanha"],
    conversao_campanha: ["banner_campanha", "banner_posicao"],
    cta_que_onda: ["cta_local"],
    consentimento_respondido: ["consentimento_medicao"],
  };
  // Nomes que o Google Analytics reserva para ele. Usar um destes faria o evento se perder.
  const RESERVADOS = ["ad_click", "ad_impression", "ad_exposure", "ad_query", "ad_reward", "ad_activeview", "click", "scroll", "page_view", "session_start"];

  /** Devolve a lista de problemas do evento. Lista vazia = evento correto. */
  function validarEvento(nome, dados = {}) {
    const erros = [];
    if (RESERVADOS.includes(nome)) erros.push(`nome reservado pelo GA4: ${nome}`);
    if (!/^[a-z][a-z0-9_]{0,39}$/.test(nome)) erros.push(`nome fora do padrão: ${nome}`);
    if (!EVENTOS[nome]) erros.push(`evento não documentado: ${nome}`);
    for (const p of EVENTOS[nome] || []) {
      if (dados[p] === undefined || dados[p] === null || dados[p] === "") erros.push(`falta o parâmetro ${p}`);
    }
    if (nome.startsWith("banner_") && dados.banner_posicao && !POSICOES.includes(dados.banner_posicao)) {
      erros.push(`posição desconhecida: ${dados.banner_posicao}`);
    }
    return erros;
  }

  /** Carregado e visto só contam uma vez por posição em cada página. Cliques contam sempre. */
  function criarFiltroDeDuplicados() {
    const vistos = new Set();
    return (nome, dados = {}) => {
      if (nome !== "banner_carregado" && nome !== "banner_visivel") return true;
      const chave = `${nome}|${dados.banner_posicao}`;
      if (vistos.has(chave)) return false;
      vistos.add(chave);
      return true;
    };
  }

  /** Resume o que aconteceu com uma posição a partir dos eventos da página. */
  function situacao(eventos, posicao) {
    const meus = eventos.filter((e) => e.dados.banner_posicao === posicao);
    const cliques = meus.filter((e) => e.nome === "banner_clicado").length;
    const visto = meus.find((e) => e.nome === "banner_visivel");
    if (cliques) return { estado: "clicado", texto: cliques === 1 ? "Clicado" : `Clicado ${cliques} vezes` };
    if (visto) return { estado: "visto", texto: `Visto aos ${visto.dados.segundos_ate_ver} s` };
    if (meus.some((e) => e.nome === "banner_carregado")) return { estado: "carregado", texto: "Carregado, ainda não visto" };
    return { estado: "vazio", texto: "Não carregou" };
  }

  /** Só aceita um contêiner de verdade, para nunca carregar um endereço errado. */
  const gtmValido = (id) => /^GTM-[A-Z0-9]{4,}$/.test(id || "");

  const api = { POSICOES, EVENTOS, RESERVADOS, validarEvento, criarFiltroDeDuplicados, situacao, gtmValido };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else raiz.Regras = api;
})(typeof window !== "undefined" ? window : globalThis);
