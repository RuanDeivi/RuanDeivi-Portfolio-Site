# Ruan Deivisson — Portfólio Interativo (Cyber Segurança · SOC Jr · Infraestrutura Jr · Estágio T.I.)

Portfólio profissional construído com estética **Dark Obsidian + Scroll Animation Lighting Effect** (feixe volumétrico de luz no topo, iluminação progressiva guiada por rolagem, showcase 3D interativo estilo SaaS e cards com spotlight dinâmico).

## Destaques do Portfólio

- **Scroll Animation Lighting Engine (`css/lighting.css` + `js/lighting.js`)**:
  - Feixe volumétrico cônico no topo (*Lamp Effect*) que reage dinamicamente ao scroll.
  - Janela de showcase em perspectiva 3D (`rotateX(14deg) -> 0deg`) que se ilumina e nivela conforme a rolagem.
  - Linhas de horizonte luminosas por seção e cards Bento com spotlight que acompanha o cursor.
  - Suporte completo a `prefers-reduced-motion` e acessibilidade por teclado.
- **Showcase Interativo do [WinAudit](https://github.com/RuanDeivi/WinAudit)**:
  - Prévia interativa do relatório real (score **79/100**, 20 aprovadas, 4 alertas, 1 falha), simulador de execução CLI em tempo real e seção sticky destacando a arquitetura *Security by Design* (`_FORBIDDEN`, sem `shell=True`, `html.escape` e identificação por SID).
- **Seletor Estratégico por Vaga (*Por que me contratar?*)**:
  - Alternância dinâmica entre **Analista SOC Jr**, **Infraestrutura Jr** e **Estágio em T.I.** com iluminação adaptativa e argumentos objetivos conectando cursos, prática de campo e projetos reais.
- **Outros Projetos & Recursos**:
  - Prévia interativa da **[Help Desk API](https://github.com/RuanDeivi/helpdesk-api)** (FastAPI + SQLite + Pydantic + Swagger).
  - Mini **Playbook Interativo de Triagem SOC N1 / Infra** (3 cenários práticos).
  - Grade filtrável com todas as **12 certificações** (Cisco Networking Academy, Fundação Bradesco, Santander Open Academy, Cruzeiro do Sul e S.O.S. Tecnologia).
  - **Currículo pronto para PDF (`cv.html`)** e contato direto com WhatsApp segmentado por vaga.

## Estrutura

```text
RuanDeivi-Portfolio-Site/
├── index.html          # Página principal
├── cv.html             # Currículo otimizado para impressão/PDF
├── css/
│   ├── tokens.css      # Tokens de cor, tipografia e iluminação dinâmica
│   ├── lighting.css    # Feixe volumétrico, horizon glows e spotlight cards
│   └── styles.css      # Layout responsivo e componentes interativos
├── js/
│   ├── lighting.js     # Motor 60fps de iluminação e partículas guiadas por scroll
│   └── app.js          # Abas interativas, simulador WinAudit, filtros e playbook
└── assets/
    ├── icons/          # Favicon e Apple Touch Icon
    └── images/         # Foto, capturas reais do WinAudit e Help Desk API
```

## Como executar localmente

Como o projeto utiliza apenas **HTML5, CSS3 e ES Modules nativos** (sem necessidade de build), basta abrir com qualquer servidor estático ou publicar diretamente no **GitHub Pages** / **Netlify** / **Vercel**:

```bash
npx serve .
```

## Contato

- **LinkedIn:** [linkedin.com/in/ruan-batista-0547a6367](https://www.linkedin.com/in/ruan-batista-0547a6367/)
- **GitHub:** [github.com/RuanDeivi](https://github.com/RuanDeivi)
- **E-mail:** ruandeivisson13@outlook.com
