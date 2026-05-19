# Requisite Ativos Judiciais — Front-end React

Arquitetura front-end da landing page da Requisite, desenvolvida com React 18 e CSS Modules, fiel ao Manual de Identidade Visual (MIV) 2026.

## Tecnologias

- **React 18** + React DOM
- **CSS Modules** (escopo local por componente)
- **Cairo** (Google Fonts) — tipografia oficial do MIV
- **Create React App** (toolchain)

## Estrutura do Projeto

```
src/
├── assets/
│   └── constants.js        # Links WhatsApp, dados de conteúdo, constantes
├── components/
│   ├── DiffIcon.jsx         # Ícones SVG inline
│   ├── Logo.jsx             # Logotipo vetorial SVG
│   ├── Navbar.jsx           # Navegação fixa com scroll spy
│   ├── Navbar.module.css
│   ├── SectionLabel.jsx     # Label de seção padrão do MIV
│   ├── WhatsAppFloat.jsx    # Botão flutuante do WhatsApp
│   └── WhatsAppFloat.module.css
├── sections/
│   ├── Hero.jsx / .module.css
│   ├── HowItWorks.jsx / .module.css
│   ├── Diferenciais.jsx / .module.css
│   ├── Sobre.jsx / .module.css
│   ├── Broker.jsx / .module.css
│   ├── Depoimentos.jsx / .module.css
│   ├── CtaFinal.jsx / .module.css
│   ├── Faq.jsx / .module.css
│   └── Footer.jsx / .module.css
├── styles/
│   └── global.css           # Tokens de design, reset, utilitários
├── App.jsx
└── index.js
```

## Design Tokens (global.css)

| Token             | Valor     | Uso                         |
|-------------------|-----------|-----------------------------|
| `--green-dark`    | `#323A2B` | Fundos de cards, seções     |
| `--green-mid`     | `#7A8469` | Labels, textos secundários  |
| `--green-accent`  | `#95B75B` | CTAs, destaques, ícones     |
| `--black-deep`    | `#1D1D1B` | Fundo hero, textos          |
| `--white`         | `#FCFAFC` | Fundo claro, textos claros  |

## Instalação e Uso

```bash
# 1. Instale as dependências
npm install

# 2. Rode em modo desenvolvimento
npm start

# 3. Build de produção
npm run build
```

## Seções Implementadas

| Seção         | ID anchor         | Descrição                              |
|---------------|-------------------|-----------------------------------------|
| Hero          | `#hero`           | Headline + cards visuais               |
| Como Funciona | `#como-funciona`  | Timeline 4 passos + stats              |
| Diferenciais  | `#diferenciais`   | Grid 6 cards com hover                 |
| Sobre         | `#sobre`          | About + estatísticas                   |
| Broker        | `#broker`         | Programa de parceiros                  |
| Depoimentos   | `#depoimentos`    | 6 depoimentos reais de clientes        |
| CTA Final     | `#investir`       | Seção de conversão                     |
| FAQ           | `#faq`            | Accordion com 6 perguntas              |
| Footer        | —                 | Rodapé com links e info legal          |

## Componentes Reutilizáveis

- **`<Logo />`** — aceita `size`, `color`, `dark` como props
- **`<DiffIcon name="..." size={n} />`** — ícones: `online`, `money`, `ai`, `shield`, `clock`, `legal`, `chart`
- **`<SectionLabel light?>`** — label de seção conforme MIV
- **`<WhatsAppFloat />`** — aparece com delay de 1.2s após load

## Links de Contato

Configurados em `src/assets/constants.js`:
- **Vendedor RPV**: WhatsApp `+55 84 99830-3940`
- **Broker / Parceiro**: WhatsApp `+55 84 99679-7879`
