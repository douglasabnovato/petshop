# Petshop Dev

Landing page de um pet shop (projeto de estudo baseado no canal Sujeito Programador): apresentação, serviços com contato direto pelo WhatsApp, depoimentos, marcas e contatos.

**No ar:** https://douglasabnovato.github.io/petshop/

> **Site de demonstração.** A loja não existe: telefone, e-mail, endereço, preços e depoimentos são exemplos. O botão do WhatsApp abre sem número.

![Cartão do Pet Shop Dev: banho e tosa, veterinário, táxi pet e hotel](public/cartao.jpg)

## Telas

<img src="docs/imagens/inicio-1366.jpg" width="640" alt="Início no computador, a 1366 px: aviso de site de demonstração, menu com Sobre, Serviços e Contato, o título Seu pet merece cuidado, carinho e atenção especial, o botão Contato via WhatsApp e a foto de um corgi">
<img src="docs/imagens/inicio-375.jpg" width="200" alt="Início no celular, a 375 px: o mesmo aviso e menu, o título, o botão Contato via WhatsApp e a foto inteira do corgi">

*Capturas de 26/12/2026, da versão deste README rodando no computador.*

Estado e critérios: [docs/MVP.md](docs/MVP.md). O que falta: [issues abertas](https://github.com/douglasabnovato/petshop/issues). Ciclos anteriores: [docs/HISTORICO.md](docs/HISTORICO.md).

## 🧠 O que aprendi

> Proposta de 01/11/2026, escrita a partir do código e das dependências. Ajuste com a sua experiência.

- Construir uma landing page com Next.js e Tailwind CSS.
- Criar carrosséis com Embla e animações com AOS.
- Tornar um carrossel acessível por teclado (`inert`, botões nas pontas e `aria-live`).
- Isolar a geração do link do WhatsApp e testá-la com Vitest.

## Publicação

- Hospedagem: GitHub Pages (gratuito), publicado pelo GitHub Actions a cada push na `main`, com o Pages ligado e a variável `PAGES_VIA_ACTIONS=true` (#11)
- Passo a passo: [docs/DEPLOY.md](docs/DEPLOY.md)

## Stack

Next.js 16 (App Router) · React 19 · Tailwind CSS 3 · Embla Carousel · AOS · fonte Geist local

## Como executar

```bash
npm ci
npm run dev     # http://localhost:3000, só neste computador
npm run lint    # ESLint (regras do Next e de acessibilidade)
npm test        # testes com Vitest
npm run build   # gera out/ (site estático servido em /petshop)
npx playwright install chromium   # uma vez
npx playwright test               # fluxo, 404, foco, carrosséis, axe, FAQ e JSON-LD no navegador (usa o out/; porta em PORT, padrão 4174)
BASE_URL=https://douglasabnovato.github.io/petshop/ npx playwright test   # os mesmos testes contra o site publicado, sem servidor local
```

## Como personalizar

Todos os dados do negócio ficam em `src/config/site.ts`: nome, WhatsApp (com DDI 55), telefone, e-mail, endereço, link do mapa, horário e redes sociais (redes sem URL não aparecem). Enquanto `isDemo` for `true`, a página mostra o aviso de demonstração, os depoimentos aparecem como ilustrativos e o link do WhatsApp vai sem número. Com `false`, o link leva o número do site.

## Publicação gratuita

O site é exportado como HTML estático (`output: 'export'` em `next.config.ts`), pronto para o GitHub Pages. O workflow `CI` roda lint, testes, build e Playwright em todo PR. O job `deploy` publica no Pages só na `main` e só com a variável `PAGES_VIA_ACTIONS=true`; sem ela, fica pulado. O Pages e a variável foram ligados pelo responsável em 16/11/2026 (#11). O Dependabot propõe atualizações toda semana (`.github/dependabot.yml`). Se o nome do repositório ou o endereço mudar, ajuste `repoBasePath` em `next.config.ts` e `site.url` em `src/config/site.ts`. Detalhes em [docs/DEPLOY.md](docs/DEPLOY.md).

## Qualidade

A avaliação atual, com comando, data e resultado de cada critério, está em [docs/MVP.md](docs/MVP.md). A medição da versão 1.0 (Lighthouse e axe, sem data) ficou em [docs/ANALISE.md](docs/ANALISE.md).

Detalhes em [docs/ANALISE.md](docs/ANALISE.md), [docs/ARQUITETURA.md](docs/ARQUITETURA.md) e [docs/PLANO-DE-ACAO.md](docs/PLANO-DE-ACAO.md).

## Licença

Sem licença definida: o código pode ser lido, e o uso depende de autorização do autor.

## Fonte

Conteúdo inspirado no canal [Sujeito Programador](https://www.youtube.com/@sujeitoprogramador).
