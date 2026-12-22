# Plano de medição

**Pergunta:** qual posição de anúncio faz um leitor procurar uma aula de surf?

## Eventos

| Evento | Quando acontece | Parâmetros |
|---|---|---|
| `banner_carregado` | O anúncio entrou na página, uma vez por posição | posição, formato, campanha |
| `banner_visivel` | Metade dele ficou na tela por 1 segundo seguido, uma vez por posição | os mesmos, mais `segundos_ate_ver` |
| `banner_clicado` | A pessoa clicou no anúncio, a cada clique | posição, formato, campanha |
| `conversao_campanha` | Clicou no botão da página do anúncio | campanha, posição |
| `cta_que_onda` | Clicou para abrir o Que Onda? | `cta_local` |
| `consentimento_respondido` | Permitiu ou recusou a medição | `consentimento_medicao` |

## Parâmetros

| Parâmetro | Valores |
|---|---|
| `banner_posicao` | `capa_topo`, `materia_topo`, `materia_meio`, `materia_fim`, `prancha_topo`, `prancha_meio` |
| `banner_formato` | `728x90`, `320x100` (telas de até 800 px), `300x250` |
| `banner_campanha` | `cp_acai_mare_cheia`, `cp_escola_primeira_espuma`, `cp_parafina_pe_firme` |
| `cta_local` | `capa_mar_hoje`, `capa_app_mar`, `capa_app_prancha`, `capa_app_escola`, `capa_app_seguranca`, `capa_video_seguranca`, `capa_surfes`, `materia_final`, `guia_prancha` |

## Contas

- **Visibilidade** = vistos ÷ carregados
- **CTR** = cliques ÷ carregados
- **CTR de quem viu** = cliques ÷ vistos

## Cuidados na análise

- No computador, `materia_meio` e `prancha_meio` acompanham a rolagem ao lado do texto. No celular, ficam no meio dele. Compare os dois separadamente.
- Só entram na conta as pessoas que permitiram a medição.
- As posições têm campanhas diferentes. Para comparar só a posição, é preciso rodar a mesma campanha em todas.
- O navegador não percebe se algo cobre o anúncio. Com o aviso ou os bastidores abertos, um anúncio atrás deles ainda pode contar como visto.
- Visitas de teste devem ficar fora dos resultados.
