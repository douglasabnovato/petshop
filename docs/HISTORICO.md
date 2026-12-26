# Histórico do README

Trechos que saíram do README em 25/12/2026, sem mudança no texto. O estado atual está no README e no MVP.md.

> **Projeto de estudo (N1).** Publicado em https://douglasabnovato.github.io/petshop/ (200 nas 3 páginas em 24/11/2026). Estado e critérios em [docs/MVP.md](MVP.md).

## Estado e próximos passos (conferido em 24/11/2026)

Projeto de estudo (N1). Critérios: 9 de 10 aplicáveis atendidos em 21/12/2026 (os outros critérios, conferidos em 24/11/2026 contra a `main`, commit `122ba4a`, CI run [44526764344](https://github.com/douglasabnovato/petshop/actions/runs/44526764344) verde em 19/11/2026). Finalizado: não. Em 21/12/2026, o critério 9 voltou a Parcial: 4 alertas abertos do Dependabot sem decisão (4 de desenvolvimento; 1 crítico). O site está no GitHub Pages desde 16/11/2026, publicado pelo workflow `CI` na `main`. A `main` está protegida e só recebe mudanças por PR com o check `raiz` verde.

**O que foi feito**

- Ciclo de 18/11/2026 ([#25](https://github.com/douglasabnovato/petshop/pull/25), na `main` desde 19/11/2026 pelo [#26](https://github.com/douglasabnovato/petshop/pull/26)): carrosséis acessíveis por teclado (#14), ESLint no CI e Dependabot semanal (#15), código do template sem uso removido (#22)
- Ciclo de 16/11/2026 ([#20](https://github.com/douglasabnovato/petshop/pull/20), entra na `main` pelo [#19](https://github.com/douglasabnovato/petshop/pull/19)): teste de ponta a ponta do fluxo principal no navegador (WhatsApp em 1 clique e pelo teclado, navegação, celular 375 px, axe), página 404 em português, blocos animados visíveis sem JavaScript, nome acessível do "Entrar em contato" (WCAG 2.5.3), publicação no Pages só com a variável `PAGES_VIA_ACTIONS=true` e dependências atualizadas
- `main` protegida pelo ruleset `principal-protegida` e workflow único com publicação no Pages só na `main` ([#18](https://github.com/douglasabnovato/petshop/pull/18), 10/11/2026)
- Foco visível em duas cores, perguntas frequentes e dados estruturados PetStore, com testes ([#16](https://github.com/douglasabnovato/petshop/pull/16), fecha #8 e #9)
- Versão 1.0: Next 16, links reais de contato, depoimentos marcados como ilustrativos (#6, #7)

**O que queremos fazer**

- [#35](https://github.com/douglasabnovato/petshop/issues/35) Testar o site publicado com o Playwright e o axe
- [#33](https://github.com/douglasabnovato/petshop/issues/33) Triar os PRs da primeira rodada do Dependabot
- [#37](https://github.com/douglasabnovato/petshop/issues/37) Baixar o LCP móvel de 4,2 s para até 2,5 s e [#39](https://github.com/douglasabnovato/petshop/issues/39) Migrar para o TypeScript 7 e o lucide-react 1.x
- [#11](https://github.com/douglasabnovato/petshop/issues/11) Publicar no GitHub Pages e [#21](https://github.com/douglasabnovato/petshop/issues/21) Ligar os alertas do Dependabot: cumpridas em 16/11/2026; ficam para o responsável fechar

**Onde está a documentação**

- Estado e critérios: [docs/MVP.md](MVP.md)
- Plano do ciclo, pesquisa e engenharia: [docs/PLANO-DE-ACAO.md](PLANO-DE-ACAO.md#ciclo-de-16112026)
- Publicação passo a passo: [docs/DEPLOY.md](DEPLOY.md)

