# Matamura Idiomas — Landing page

Landing page estática da **Matamura Ensino de Idiomas** (Piedade-SP): inglês e japonês para brasileiros.
Slogan: **"Aqui você é VIP!"**

## Stack

| Camada | Tecnologia |
| --- | --- |
| Linguagem | TypeScript 7 |
| Framework | React 19 + Vite 8 |
| UI | shadcn/ui (Radix) + Tailwind CSS 4 |
| Pacotes | Yarn 4 (Corepack, `nodeLinker: node-modules`) |
| Deploy | Azure Static Web Apps |

Não há API: todo o conteúdo é estático.

## Rodando localmente

Requer Node 22.12+ (o Corepack vem junto com o Node 22).

```bash
corepack enable        # uma vez por máquina; ativa o Yarn 4 definido em package.json
yarn install
yarn dev               # http://localhost:5173
```

Outros scripts:

```bash
yarn typecheck         # tsc -b
yarn build             # typecheck + build de produção em dist/
yarn preview           # serve o dist/ localmente
```

> Sem permissão para `corepack enable` (Windows sem admin)? Use `corepack yarn <comando>`.

## Onde editar o conteúdo

Quase todo o texto, links e fotos estão em **[src/content/site.ts](src/content/site.ts)**: WhatsApp, redes sociais, cursos, diferenciais, FAQ e galeria.
Os itens marcados com `TODO` precisam ser confirmados com a escola.

```
src/
├─ content/site.ts          # textos, links e fotos (fonte única de conteúdo)
├─ assets/photos/           # fotos vindas do Instagram da escola
├─ components/
│  ├─ brand/logo.tsx        # logo (três pontos + MATAMURA) recriado em HTML/CSS
│  ├─ icons/                # WhatsApp, Instagram, Facebook e bandeiras em SVG
│  ├─ layout/               # header, footer e botão flutuante do WhatsApp
│  ├─ sections/             # hero, cursos, diferenciais, passos, galeria, FAQ, contato
│  └─ ui/                   # componentes shadcn/ui (gerados pelo CLI)
└─ index.css                # tema Tailwind 4 + tokens da marca
```

### Identidade visual

Cores tiradas das artes do Instagram da escola. Os tokens ficam em `src/index.css`:

| Token | Cor | Uso |
| --- | --- | --- |
| `brand-purple` | `#4B0B6E` | wordmark, botões, fundos |
| `brand-purple-deep` | quase preto arroxeado | títulos, seções escuras |
| `brand-green` | `#6BB41C` | pontos do logo |
| `brand-lime` | `#C2EE1E` | destaques em "pincelada" (`.brush`) |

Fonte: Montserrat (variável, self-hosted via `@fontsource-variable`). Os caracteres japoneses usam a fonte do sistema (Hiragino, Yu Gothic ou Noto CJK), o que mantém a página leve.

### Adicionando componentes shadcn

```bash
yarn dlx shadcn@4 add dialog
```

Os componentes gerados importam `cn` do pacote `cn`, que é o utilitário oficial do shadcn e substitui `clsx` + `tailwind-merge`.

## Deploy — Azure Static Web Apps

O build roda no CI e só a pasta `dist/` é enviada (`skip_app_build: true`).
Assim evitamos o Oryx tentando instalar o Yarn 4.

1. Crie o recurso **Static Web App** no Azure Portal. Em *Deployment details*, escolha **Other**.
2. Copie o token em *Manage deployment token*.
3. Escolha **um** dos pipelines abaixo e apague o outro:
   - **GitHub Actions**: [.github/workflows/azure-static-web-apps.yml](.github/workflows/azure-static-web-apps.yml). Crie o secret `AZURE_STATIC_WEB_APPS_API_TOKEN` no repositório. PRs ganham ambiente de preview automaticamente.
   - **Azure DevOps**: [azure-pipelines.yml](azure-pipelines.yml). Crie o variable group `matamura-swa` com a variável secreta `AZURE_STATIC_WEB_APPS_API_TOKEN`.

Deploy manual, sem CI:

```bash
yarn build
yarn dlx @azure/static-web-apps-cli deploy ./dist --deployment-token <TOKEN> --env production
```

A configuração do SWA fica em [public/staticwebapp.config.json](public/staticwebapp.config.json) e é copiada para `dist/` no build:

- fallback de navegação para `index.html`;
- cache imutável de 1 ano em `/assets/*` (arquivos com hash) e `no-cache` no HTML;
- headers de segurança (CSP, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

> A CSP só permite recursos do próprio domínio. Se adicionar Google Analytics, Maps, um embed do Instagram etc., libere os domínios em `Content-Security-Policy`.

## Pendências de conteúdo

- [ ] Endereço completo e horário de atendimento (`site.address` em `site.ts`)
- [ ] Confirmar o público das turmas de **Português** (a bio do Instagram lista o idioma)
- [ ] Imagem de compartilhamento `og:image` (1200×630) e `og:url` com o domínio final (`index.html`)
- [ ] Autorização de uso de imagem das pessoas que aparecem nas fotos da galeria
- [ ] Revisar os textos de cursos, diferenciais e FAQ com a escola
