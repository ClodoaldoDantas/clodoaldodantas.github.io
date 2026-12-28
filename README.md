# Clodoaldo Dantas

Site pessoal desenvolvido com **Astro 7** e **TypeScript**. A interface é inspirada em um editor de código, onde o conteúdo em Markdown é organizado em um explorador lateral e exibido com realce de sintaxe.

## Destaques

- **Conteúdo com Astro Content Collections**: documentos Markdown em `src/content/docs/` validados com Zod (`src/content.config.ts`) e pré-renderizados estaticamente em `/docs/[slug]`.
- **Realce de sintaxe nativo**: renderização do Markdown bruto com o componente `<Code />` do Astro usando os temas `github-light` e `github-dark`.
- **Tema claro e escuro automático**: 100% CSS com `color-scheme: light dark` e tokens `light-dark()` em `src/styles/globals.css`, acompanhando a preferência `prefers-color-scheme` do sistema sem JavaScript.
- **Transições suaves**: navegação com `ClientRouter` (`astro:transitions`) e persistência do `Explorer` (`transition:persist="explorer"`), sincronizando o item ativo no evento `astro:page-load`.

## Tecnologias

- **Framework**: Astro 7 (`astro`)
- **Linguagem**: TypeScript (`astro/tsconfigs/strict`)
- **Estilização**: CSS puro escopado, nesting nativo e variáveis CSS (`src/styles/globals.css`), sem Tailwind
- **Ícones**: `@lucide/astro` e SVGs locais (`src/assets/`) importados como componentes Astro
- **Qualidade de código**: ESLint 10 (`typescript-eslint`, `eslint-plugin-astro`, `eslint-config-prettier`), Prettier (`prettier-plugin-astro`) e Lefthook
- **Gerenciador de pacotes**: `pnpm`

## Pré-requisitos

- **Node.js** `>= 22.23.4` (definido em `engines.node` no `package.json`)
- **pnpm**

## Como executar localmente

1. Clone o repositório e acesse a pasta do projeto:

```sh
git clone https://github.com/ClodoaldoDantas/clodoaldo-dev-astro.git
cd clodoaldo-dev-astro
```

2. Instale as dependências (isso também configura os hooks Git via script `prepare`):

```sh
pnpm install
```

3. Inicie o servidor de desenvolvimento (disponível em `http://localhost:4321`):

```sh
pnpm dev
```

4. Opcionalmente, gere e pré-visualize a build de produção:

```sh
pnpm build
pnpm preview
```

## Scripts disponíveis

| Comando             | Descrição                                                           |
| :------------------ | :------------------------------------------------------------------ |
| `pnpm dev`          | Inicia o servidor de desenvolvimento do Astro (`astro dev`)         |
| `pnpm build`        | Gera a build estática de produção em `dist/` (`astro build`)        |
| `pnpm preview`      | Serve localmente a build gerada para pré-visualização               |
| `pnpm astro`        | Executa comandos da CLI do Astro (ex.: `pnpm astro check`)          |
| `pnpm lint`         | Analisa o projeto com ESLint (`eslint .`)                           |
| `pnpm lint:fix`     | Executa o ESLint aplicando correções automáticas (`eslint . --fix`) |
| `pnpm format`       | Formata os arquivos do projeto com Prettier (`prettier --write .`)  |
| `pnpm format:check` | Verifica se os arquivos seguem a formatação (`prettier --check .`)  |
| `pnpm prepare`      | Instala os hooks Git gerenciados pelo Lefthook (`lefthook install`) |

## Como adicionar ou editar conteúdo

Os documentos ficam em `src/content/docs/`. Cada arquivo `.md` gera automaticamente a rota `/docs/<nome-do-arquivo>` e aparece no `Explorer` dentro da pasta informada no frontmatter.

### Campos do frontmatter

Conforme o schema definido em `src/content.config.ts`:

| Campo         | Tipo                                 | Obrigatório | Descrição                                     |
| :------------ | :----------------------------------- | :---------- | :-------------------------------------------- |
| `folder`      | `'profile' \| 'work' \| 'education'` | Sim         | Pasta onde o arquivo será exibido no Explorer |
| `title`       | `string`                             | Sim         | Título da página e metadados de SEO           |
| `description` | `string`                             | Sim         | Descrição da página e metadados de SEO        |
| `keywords`    | `string[]`                           | Não         | Palavras-chave adicionais para SEO            |

### Exemplo

```markdown
---
folder: profile
title: Projetos | Clodoaldo Dantas
description: Seleção de projetos desenvolvidos com foco em desempenho.
keywords:
  - projetos
  - front-end
---

## Projetos

- Projeto A
- Projeto B
```

Para adicionar uma nova pasta ao `Explorer`, atualize `DOC_FOLDERS` e `DOC_FOLDER_IDS` em `src/lib/docs.ts`.

## Qualidade de código e padronização

- **ESLint**: configurado em `eslint.config.mjs` com regras recomendadas para JavaScript, TypeScript e Astro, integrado ao `eslint-config-prettier`.
- **Prettier**: configurado em `.prettierrc.mjs` com aspas simples (`singleQuote: true`), sem ponto e vírgula (`semi: false`), sem vírgula final (`trailingComma: 'none'`) e suporte a arquivos `.astro` via `prettier-plugin-astro`.
- **Lefthook**: configurado em `lefthook.yml` com um hook `pre-commit` encadeado (`piped: true`) que executa `eslint --fix` e `prettier --write --ignore-unknown` nos arquivos em stage e re-adiciona as correções automaticamente.

## Autor

**Clodoaldo Dantas**

- GitHub: [github.com/clodoaldodantas](https://github.com/clodoaldodantas)
- LinkedIn: [linkedin.com/in/clodoaldodantas](https://www.linkedin.com/in/clodoaldodantas)
