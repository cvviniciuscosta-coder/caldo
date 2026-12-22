# Caldo

**A revista de quem ainda toma caldo.** Uma revista digital de surf para iniciantes em Fortaleza que também funciona como laboratório de publicidade digital: mede se cada anúncio carregou, foi visto e foi clicado.

**Site:** _cole aqui o link do Netlify_
**Ver a medição ao vivo:** abra a matéria e clique em **Ver bastidores**, ou acesse `materia.html?bastidores=1`

![Capa da Caldo](docs/imagens/capa.png)

## A pergunta de negócio

> Qual posição de anúncio faz um leitor procurar uma aula de surf?

Saber que um banner carregou não diz se alguém o viu. Sem essa diferença, uma posição ruim parece boa.

## O que está pronto

- Capa, matéria e guia responsivos, com três marcas fictícias em seis posições.
- Eventos separados para **carregado**, **visto** e **clicado**.
- Um anúncio só conta como visto com metade dele na tela por 1 segundo seguido.
- Consentimento antes da medição: sem o "Permitir", o Google Tag Manager nem carrega.
- Modo bastidores com eventos, tamanho real dos anúncios e saltos de layout (CLS).
- Regras testadas com Node.js e casos de teste documentados.

![Modo bastidores aberto](docs/imagens/bastidores.png)

## Decisões

| Decisão | Motivo |
|---|---|
| Não usar `ad_click` como nome de evento | É um [nome reservado pelo GA4](https://support.google.com/analytics/answer/13316687) |
| A contagem volta a zero se a pessoa troca de aba | Aba escondida não é visualização |
| Um único ponto do código registra eventos | Evita evento duplicado e facilita a conferência |
| Fontes guardadas no próprio site | Menos uma empresa recebendo dados de quem lê |

## Como rodar

Abra `index.html` no navegador. Não há instalação.

Para ligar o Google Tag Manager, coloque o código do contêiner em `js/config.js`.

Testes: `node --test testes/regras.test.js`

## Documentação

- [Plano de medição](docs/PLANO-DE-MEDICAO.md)
- [Configuração do GTM](docs/GUIA-GTM.md)
- [Casos de teste](docs/CASOS-DE-TESTE.md)

## Próximas etapas

1. Configurar GTM e GA4 e conferir os eventos.
2. Montar o vídeo da capa no Rebobina, com estética de videocassete.
3. Entregar os anúncios pelo Google Ad Manager.

## Limites

Os anunciantes e os textos de humor são fictícios, e o projeto não usa dados de nenhuma empresa. A matéria e as fotos contam uma experiência real; em algumas fotos, outras pessoas foram removidas com IA. O site foi construído com apoio de IA, com conceito, conteúdo, decisões e testes de uso de Vinicius Costa.

As fotos não podem ser reutilizadas sem autorização. As fontes Londrina Solid, Karla e Permanent Marker têm licença aberta, incluída na pasta `fontes`.
