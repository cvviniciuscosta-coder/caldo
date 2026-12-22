# Casos de teste

"Automatizado" quer dizer verificado em um navegador Chrome controlado por script, em 22/12/2026, antes da publicação. Os casos marcados como "a fazer" dependem do site no ar ou de um aparelho real.

| # | Cenário | Resultado esperado | Situação |
|---|---|---|---|
| 1 | Abrir a matéria | Três `banner_carregado`, um por posição | Passou, automatizado |
| 2 | Não rolar a página | `materia_fim` não conta como visto | Passou, automatizado |
| 3 | Passar pelo anúncio por meio segundo | Não conta como visto | Passou, automatizado |
| 4 | Ficar 1,5 segundo em cada anúncio | Um `banner_visivel` por posição | Passou, automatizado |
| 5 | Clicar no anúncio da escola | O destino recebe a posição no link (UTM) | Passou, automatizado |
| 6 | Clicar no botão do destino | Uma `conversao_campanha` | Passou, automatizado |
| 7 | Não responder ao aviso | O GTM não carrega | Passou, automatizado |
| 8 | Recusar a medição | O GTM não carrega | Passou, automatizado |
| 9 | Recusar e depois permitir | O GTM carrega uma vez | Passou, automatizado |
| 10 | Telas de 320, 390 e 820 px | Sem rolagem lateral | Passou, automatizado |
| 11 | CLS da matéria no computador | Até 0,1 | Passou, automatizado (0,001 no teste local) |
| 12 | Trocar de aba antes de 1 segundo | A contagem volta a zero | A fazer |
| 13 | Clicar em "Abrir o Que Onda?" | Um `cta_que_onda` com o local certo | Passou na capa, automatizado |
| 14 | Permitir e depois recusar | A página recarrega sem o GTM | Passou, automatizado |
| 15 | iPhone e Android reais | Leitura, menu e bastidores funcionam | A fazer |
| 16 | Bloqueador de anúncios ligado | A revista abre e os bastidores avisam se o GTM foi bloqueado | A fazer |
| 17 | Eventos no GA4 | Mesmos eventos e parâmetros dos bastidores | A fazer |
| 18 | Janela diminuída com a página aberta | A faixa troca de 728x90 para 320x100, sem corte e sem contar outro carregamento | Passou |

As regras puras têm mais dez testes em `testes/regras.test.js`.
