# Configuração do GTM, passo a passo

Os nomes dos menus podem mudar um pouco conforme a versão do Google.

## 1. Criar as contas

1. Em `analytics.google.com`, crie uma propriedade com um fluxo **Web** usando o endereço do Netlify. Copie o código que começa com `G-`.
2. Em `tagmanager.google.com`, crie um contêiner **Web**. Copie o código que começa com `GTM-`.
3. Cole o código `GTM-` em `js/config.js` e publique o site. Não é preciso colar os trechos de código que o Google mostra: o site já faz isso.

## 2. Ligar o GA4

**Tags > Nova > Tag do Google**. Informe o código `G-`. Acionador: **Initialization - All Pages**. Nome: `GA4 - Base`.

## 3. Criar as variáveis

**Variáveis > Definidas pelo usuário > Nova > Variável da camada de dados**. Crie cinco:

| Nome no GTM | Nome da variável da camada de dados |
|---|---|
| `dl - posicao` | `banner_posicao` |
| `dl - formato` | `banner_formato` |
| `dl - campanha` | `banner_campanha` |
| `dl - segundos` | `segundos_ate_ver` |
| `dl - cta` | `cta_local` |

## 4. Criar os acionadores

**Acionadores > Novo > Evento personalizado**.

`EV - Anuncios`, com a opção de correspondência de regex marcada:

```
^(banner_(carregado|visivel|clicado)|conversao_campanha)$
```

`EV - Que Onda`, sem regex: `cta_que_onda`

## 5. Criar as tags de evento

**Tags > Nova > Google Analytics: evento do GA4**.

| Tag | Nome do evento | Parâmetros | Acionador |
|---|---|---|---|
| `GA4 - Anuncios` | `{{Event}}` | `banner_posicao` = `{{dl - posicao}}`, `banner_formato` = `{{dl - formato}}`, `banner_campanha` = `{{dl - campanha}}`, `segundos_ate_ver` = `{{dl - segundos}}` | `EV - Anuncios` |
| `GA4 - Que Onda` | `cta_que_onda` | `cta_local` = `{{dl - cta}}` | `EV - Que Onda` |

Se `{{Event}}` não aparecer, ative **Event** em **Variáveis > Configurar**.

A camada de dados do GTM guarda o último valor de cada campo. Por isso, `segundos_ate_ver` pode aparecer também em um clique feito depois. Na análise, use esse campo só no evento `banner_visivel`.

## 6. Testar antes de publicar

1. Clique em **Visualizar** e informe o endereço do site.
2. No site, clique em **Permitir**. Sem isso o GTM não carrega, e o teste não conecta.
3. Role a matéria e clique em um anúncio.
4. No Tag Assistant, confira se `GA4 - Anuncios` disparou com os parâmetros preenchidos.
5. No GA4, abra **Administrador > DebugView** e veja os eventos chegando.
6. Compare com o painel **Ver bastidores**. Os dois precisam contar a mesma história.

## 7. Publicar

Clique em **Enviar**, use o nome `v1 - medição de anúncios` e publique.

## 8. Preparar os relatórios

No GA4, em **Administrador > Definições personalizadas**, crie dimensões de escopo **Evento** para `banner_posicao`, `banner_formato`, `banner_campanha` e `cta_local`. Elas valem só para dados novos e podem levar um ou dois dias para aparecer.

## 9. Guardar a prova

Em **Administrador > Exportar contêiner**, baixe o JSON e coloque em `gtm/container.json` neste repositório.
