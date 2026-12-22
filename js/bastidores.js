/* Modo bastidores: mostra ao vivo o que a medição registrou nesta página. */
(() => {
  const botao = document.getElementById("botao-bastidores");
  const painel = document.getElementById("bastidores");
  const memoria = {
    ler() { try { return sessionStorage.getItem("caldo_bastidores") === "1"; } catch { return false; } },
    gravar(v) { try { sessionStorage.setItem("caldo_bastidores", v ? "1" : "0"); } catch { /* sem armazenamento */ } },
  };
  let aberto = memoria.ler() || new URLSearchParams(location.search).get("bastidores") === "1";

  // CLS: quanto a página "pula" enquanto carrega. Medido pelo próprio navegador, quando ele oferece.
  let cls = null;
  if (window.PerformanceObserver && PerformanceObserver.supportedEntryTypes?.includes("layout-shift")) {
    cls = 0;
    let janela = 0, primeira = 0, ultima = 0;
    new PerformanceObserver((lista) => {
      for (const e of lista.getEntries()) {
        if (e.hadRecentInput) continue;
        // Soma por janelas: até 1 s entre saltos e no máximo 5 s no total. Vale a pior janela.
        if (janela && e.startTime - ultima < 1000 && e.startTime - primeira < 5000) janela += e.value;
        else { janela = e.value; primeira = e.startTime; }
        ultima = e.startTime;
        cls = Math.max(cls, janela);
      }
      desenhar();
    }).observe({ type: "layout-shift", buffered: true });
  }

  const el = (tag, texto, classe) => {
    const e = document.createElement(tag);
    if (texto !== undefined) e.textContent = texto;
    if (classe) e.className = classe;
    return e;
  };
  const SINAIS = { clicado: "●", visto: "✓", carregado: "○", vazio: "✕" };
  const GTM = {
    ativo: "GTM ativo", carregando: "GTM carregando", bloqueado: "GTM bloqueado pelo navegador ou pela rede",
    desligado: () => Regras.gtmValido(window.CONFIG?.GTM_ID) ? "GTM desligado: falta permitir a medição" : "GTM ainda não configurado",
  };

  function desenhar() {
    if (!aberto) return;
    const gtm = GTM[Medicao.gtm];
    const saltos = cls === null ? "Saltos de layout: este navegador não mede" : `Saltos de layout (CLS): ${cls.toFixed(3).replace(".", ",")}, ${cls <= 0.1 ? "dentro" : "acima"} do limite de 0,1`;
    painel.querySelector("#resumo").replaceChildren(el("span", typeof gtm === "function" ? gtm() : gtm), el("span", saltos));

    painel.querySelector("tbody").replaceChildren(...[...document.querySelectorAll(".vaga")].map((vaga) => {
      const s = Regras.situacao(Medicao.eventos, vaga.dataset.posicao);
      const caixa = vaga.querySelector(".banner").getBoundingClientRect();
      const tr = el("tr");
      const th = el("th", vaga.dataset.posicao); th.scope = "row";
      const td = el("td");
      const sinal = el("span", SINAIS[s.estado] + " "); sinal.setAttribute("aria-hidden", "true");
      td.append(sinal, s.texto);
      tr.append(th, el("td", `${Math.round(caixa.width)}x${Math.round(caixa.height)}`), el("td", CAMPANHAS[vaga.dataset.campanha].marca), td);
      return tr;
    }));

    painel.querySelector("ol").replaceChildren(...[...Medicao.eventos].reverse().map((e) => {
      const li = el("li");
      li.append(el("time", e.quando.toLocaleTimeString("pt-BR")), el("strong", e.nome),
        el("span", Object.entries(e.dados).map(([k, v]) => `${k}: ${v}`).join(", ")));
      if (e.erros.length) li.append(el("em", "Problema: " + e.erros.join("; ")));
      return li;
    }));
  }

  function mudar(novo) {
    aberto = novo;
    memoria.gravar(aberto);
    painel.hidden = !aberto;
    document.body.classList.toggle("com-bastidores", aberto);
    botao.setAttribute("aria-expanded", aberto);
    botao.textContent = aberto ? "Fechar bastidores" : "Ver bastidores";
    desenhar();
  }

  botao.addEventListener("click", () => mudar(!aberto));
  painel.querySelector("#fechar-bastidores").addEventListener("click", () => { mudar(false); botao.focus(); });
  document.addEventListener("caldo:medicao", desenhar);
  addEventListener("resize", desenhar);
  mudar(aberto);
})();
