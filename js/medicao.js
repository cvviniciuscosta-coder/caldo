/* Consentimento, camada de dados e carregamento do Google Tag Manager. */
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }

const Medicao = (() => {
  const CHAVE = "caldo_consentimento";
  const ler = () => { try { return localStorage.getItem(CHAVE); } catch { return null; } };
  const gravar = (v) => { try { localStorage.setItem(CHAVE, v); } catch { /* navegador bloqueou: vale só nesta página */ } };

  const permissoes = (resposta) => ({
    analytics_storage: resposta === "aceito" ? "granted" : "denied",
    // A Caldo só mede audiência. Anúncio personalizado fica sempre negado.
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
  });

  let resposta = ler(); // "aceito", "recusado" ou null (ainda não respondeu)
  let gtm = "desligado";
  const eventos = [];
  const pendentes = []; // eventos que esperam a resposta da pessoa
  const podeEnviar = Regras.criarFiltroDeDuplicados();

  // 1) A regra padrão de consentimento precisa vir antes de o GTM carregar.
  gtag("consent", "default", permissoes(resposta));

  // 2) O GTM só carrega depois do "sim". Sem resposta ou com "não", nada vai para o Google.
  function ligarGTM() {
    const id = window.CONFIG && CONFIG.GTM_ID;
    if (!Regras.gtmValido(id) || resposta !== "aceito" || gtm !== "desligado") return;
    gtm = "carregando";
    dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    pendentes.splice(0).forEach((e) => dataLayer.push(e));
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + id;
    s.onload = () => { gtm = "ativo"; avisar(); };
    s.onerror = () => { gtm = "bloqueado"; avisar(); };
    document.head.appendChild(s);
  }

  const avisar = () => document.dispatchEvent(new CustomEvent("caldo:medicao"));

  /** Único ponto do site que registra eventos. */
  function registrar(nome, dados = {}) {
    if (!podeEnviar(nome, dados)) return false;
    const erros = Regras.validarEvento(nome, dados);
    if (erros.length) console.warn(`[Caldo] ${nome}:`, erros.join("; "));
    eventos.push({ nome, dados, erros, quando: new Date() });
    const esperando = gtm === "desligado" && Regras.gtmValido(window.CONFIG && CONFIG.GTM_ID);
    (esperando ? pendentes : dataLayer).push({ event: nome, ...dados });
    avisar();
    return true;
  }

  function responder(nova) {
    const mudouParaNao = resposta === "aceito" && nova === "recusado";
    resposta = nova;
    gravar(nova);
    gtag("consent", "update", permissoes(nova));
    registrar("consentimento_respondido", { consentimento_medicao: nova });
    ligarGTM();
    if (mudouParaNao && gtm !== "desligado") location.reload(); // recomeça a página já sem o GTM
  }

  ligarGTM();
  return { registrar, responder, eventos, get resposta() { return resposta; }, get gtm() { return gtm; } };
})();

document.addEventListener("DOMContentLoaded", () => {
  const aviso = document.getElementById("aviso");
  aviso.hidden = Medicao.resposta !== null;
  aviso.addEventListener("click", (e) => {
    const b = e.target.closest("[data-resposta]");
    if (!b) return;
    aviso.hidden = true;
    Medicao.responder(b.dataset.resposta);
  });
  document.querySelectorAll("[data-rever]").forEach((b) => b.addEventListener("click", () => {
    aviso.hidden = false;
    aviso.querySelector("button").focus();
  }));
  document.querySelectorAll("[data-cta]").forEach((a) =>
    a.addEventListener("click", () => Medicao.registrar("cta_que_onda", { cta_local: a.dataset.cta })));
});
