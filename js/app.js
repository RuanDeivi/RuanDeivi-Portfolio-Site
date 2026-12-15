/* ==========================================================================
   INTERACTIVE PORTFOLIO APP — Ruan Deivisson
   ========================================================================== */

import { initLightingEngine } from './lighting.js';

/* ---------- 1. Role Switcher Data ("Por que me contratar?") ---------- */
const ROLE_DATA = {
  soc: {
    title: 'Pronto para somar na linha de frente como Analista SOC Jr',
    subtitle:
      'Mesmo buscando minha primeira vaga formal em SOC, não chego do zero: combinei formação Cisco em Hacker Ético e Cibersegurança com a criação do WinAudit — ferramenta própria de auditoria defensiva Windows em Python.',
    ctaText: 'Falar sobre vaga SOC Jr',
    ctaHref:
      'https://wa.me/5511913596201?text=Ol%C3%A1%20Ruan!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20uma%20vaga%20de%20Analista%20SOC%20Jr.',
    cards: [
      {
        kicker: 'Base Teórica Aplicada',
        title: 'Formação Cisco + Segurança Defensiva',
        items: [
          'Cursos de Hacker Ético e Introdução a Cyber Segurança (Cisco Networking Academy) + Segurança da Informação (Bradesco).',
          'Domínio de fundamentos de redes (TCP/IP, portas sensíveis RDP/SMB/Telnet) e noções de firewall.',
          'Compreensão prática de vetores de risco em endpoints Windows: políticas de senha, privilégios administrativos e processos atípicos.',
        ],
      },
      {
        kicker: 'Evidência Prática Comprovada',
        title: 'Construí meu próprio auditor: WinAudit',
        items: [
          'Auditoria somente leitura em Python + PowerShell cobrindo Defender, Firewall, contas/SIDs, portas LISTENING, processos e updates.',
          'Segurança by Design no código: bloqueio regex de verbos destrutivos, zero shell=True e escape HTML contra XSS.',
          'Classificação automática de severidade (PASS/WARN/FAIL) com score de risco e recomendações acionáveis.',
        ],
      },
      {
        kicker: 'Impacto nos Primeiros 90 Dias',
        title: 'Valor imediato para a operação N1',
        items: [
          'Triagem estruturada de alertas com documentação clara de evidências e escalonamento assertivo para N2/N3.',
          'Automação de checagens repetitivas em Python/PowerShell reduzindo trabalho manual.',
          'Maturidade operacional trazida da liderança de equipe: calma sob pressão, foco em SLA e comunicação objetiva.',
        ],
      },
    ],
  },
  infra: {
    title: 'Mão na massa real em Redes, CFTV, Hardware & Suporte N1/N2',
    subtitle:
      'Já atuei na prática com infraestrutura física e lógica como Técnico Eletrônico — instalando redes locais, roteadores, switches, cabeamento estruturado, CFTV IP e atendendo usuários em Windows e Linux.',
    ctaText: 'Falar sobre vaga Infra Jr',
    ctaHref:
      'https://wa.me/5511913596201?text=Ol%C3%A1%20Ruan!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20uma%20vaga%20de%20Infraestrutura%20%2F%20Suporte%20Jr.',
    cards: [
      {
        kicker: 'Vivência Prática de Campo',
        title: 'Redes, Cabeamento & CFTV em produção',
        items: [
          'Instalação, conectorização e configuração de redes locais com roteadores, switches e cabeamento estruturado.',
          'Implantação e manutenção de câmeras IP/analógicas, DVR/NVR e acesso remoto seguro.',
          'Manutenção preventiva e corretiva de desktops, troca de componentes e formatação Windows/Linux.',
        ],
      },
      {
        kicker: 'Atendimento & Service Desk',
        title: 'Diagnóstico ágil N1/N2 orientado a SLA',
        items: [
          'Suporte direto a usuários finais em falhas de conectividade, acessos e e-mails corporativos.',
          'Formação Cisco em Suporte ao Cliente de TI, Suporte e Atualização de Hardware e Conceitos Básicos de Redes.',
          'Criei a Help Desk API (FastAPI + SQLite) modelando fluxos reais de chamados, status e prioridade.',
        ],
      },
      {
        kicker: 'Diferencial Competitivo',
        title: 'Infraestrutura com mentalidade de Segurança',
        items: [
          'Visão dupla: mantenho o ambiente disponível enquanto identifico portas abertas e falhas de hardening.',
          'Capacidade de automatizar inventários e verificações com Python e PowerShell.',
          'CNH A e B + disponibilidade presencial, híbrida ou remota em São Bernardo do Campo / Grande SP.',
        ],
      },
    ],
  },
  estagio: {
    title: 'Estagiário em T.I. com ritmo de júnior e sede real de evolução',
    subtitle:
      'Cursando Análise e Desenvolvimento de Sistemas (Universidade Cruzeiro do Sul, 2026–2028) com 12 cursos concluídos, 2 projetos publicados no GitHub e histórico comprovado de liderança e atendimento corporativo.',
    ctaText: 'Falar sobre Estágio em T.I.',
    ctaHref:
      'https://wa.me/5511913596201?text=Ol%C3%A1%20Ruan!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20uma%20vaga%20de%20Est%C3%A1gio%20em%20T.I.',
    cards: [
      {
        kicker: 'Formação & Disciplina',
        title: 'ADS + 12 Certificações em trilha coerente',
        items: [
          'Tecnólogo em Análise e Desenvolvimento de Sistemas (2026–2028) em andamento.',
          '5 certificações Cisco Networking Academy + 4 Fundação Bradesco + IA com Gemini (Santander) e Prompt Engineering.',
          'Aprendizado orientado a prática: cada curso vira código versionado no GitHub ou melhoria operacional.',
        ],
      },
      {
        kicker: 'Código & Ferramentas',
        title: 'Python, APIs REST, Git e IA aplicada',
        items: [
          'Projetos reais documentados: WinAudit (Python + PowerShell + HTML/CSS) e Help Desk API (FastAPI + SQLite + Swagger).',
          'Uso produtivo de Excel Intermediário, Git/GitHub e Engenharia de Prompt para acelerar entregas.',
          'Facilidade para transitar entre Suporte, Infraestrutura, Cibersegurança e Automação.',
        ],
      },
      {
        kicker: 'Soft Skills que Aceleram o Time',
        title: 'Maturidade profissional desde o Dia 1',
        items: [
          'Experiência prévia como Líder de Produção (Hiper Holding) liderando equipe, qualidade e metas.',
          'Histórico em Analista Operacional (Triggy) com suporte a PDV/faturamento, OS e atendimento ao cliente.',
          'Disponibilidade imediata para atuar presencial, híbrido ou remoto.',
        ],
      },
    ],
  },
};

/* ---------- 2. WinAudit Interactive CLI Stream ---------- */
const CLI_LINES = [
  { cls: 'cli-line--muted', text: 'WinAudit v1.0 :: Windows Security Auditor (Somente Leitura)' },
  { cls: 'cli-line--ok', text: '[SEC] Verificador _FORBIDDEN ativo — verbos destrutivos bloqueados' },
  { cls: 'cli-line--head', text: '▸ Windows Defender' },
  { cls: 'cli-line--ok', text: '  [ OK ] Antivírus ativo :: Defender habilitado' },
  { cls: 'cli-line--ok', text: '  [ OK ] Proteção em tempo real :: Ligada' },
  { cls: 'cli-line--ok', text: '  [ OK ] Proteção contra adulteração :: Tamper Protection ativa' },
  { cls: 'cli-line--ok', text: '  [ OK ] Assinaturas atualizadas :: 0 dia(s) de idade' },
  { cls: 'cli-line--head', text: '▸ Firewall (Domínio / Privado / Público)' },
  { cls: 'cli-line--ok', text: '  [ OK ] Todos os 3 perfis ativados com bloqueio padrão de entrada' },
  { cls: 'cli-line--head', text: '▸ Usuários, Administradores (via SID) & Política de Senhas' },
  { cls: 'cli-line--ok', text: '  [ OK ] Conta Guest desativada (SID S-1-5-*-501)' },
  { cls: 'cli-line--fail', text: '  [FAIL] Comprimento mínimo da senha :: Menor que 12 caracteres (Média)' },
  { cls: 'cli-line--head', text: '▸ Rede (Portas LISTENING)' },
  { cls: 'cli-line--warn', text: '  [WARN] Porta 135 (RPC) exposta :: Revisar regras de firewall' },
  { cls: 'cli-line--warn', text: '  [WARN] Porta 139 (NetBIOS) exposta :: Desativar se não utilizada' },
  { cls: 'cli-line--warn', text: '  [WARN] Porta 445 (SMB) exposta :: Restringir escopo de rede' },
  { cls: 'cli-line--head', text: '▸ Relatório HTML gerado com html.escape()' },
  { cls: 'cli-line--ok', text: '  ✔ Score final: 79/100 (RISCO MÉDIO) -> reports/winaudit_report.html' },
];

/* ---------- 3. Help Desk API Endpoints Preview ---------- */
const API_RESPONSES = {
  list: {
    status: '200 OK · application/json',
    body: `[
  {
    "id": 104,
    "titulo": "Falha de conectividade VLAN Financeiro",
    "prioridade": "ALTA",
    "status": "EM_ANDAMENTO",
    "categoria": "Infraestrutura & Redes",
    "solicitante": "operacoes@empresa.com"
  },
  {
    "id": 105,
    "titulo": "Revisão porta 445 detectada pelo WinAudit",
    "prioridade": "MEDIA",
    "status": "ABERTO",
    "categoria": "Cibersegurança / Hardening",
    "solicitante": "soc-n1@empresa.com"
  }
]`,
  },
  create: {
    status: '201 Created · Validado via Pydantic',
    body: `{
  "id": 106,
  "titulo": "Acesso câmera IP NVR Portaria 02",
  "descricao": "Sem resposta no ping local após queda de energia",
  "prioridade": "ALTA",
  "status": "ABERTO",
  "criado_em": "2026-12-15T09:15:00Z"
}`,
  },
  get: {
    status: '200 OK · SQLite Persistido',
    body: `{
  "id": 104,
  "titulo": "Falha de conectividade VLAN Financeiro",
  "prioridade": "ALTA",
  "status": "EM_ANDAMENTO",
  "diagnostico": "Switch porta Gi0/12 sem link — cabo crimpado e testado",
  "sla_horas": 4
}`,
  },
  patch: {
    status: '200 OK · Status Atualizado',
    body: `{
  "id": 104,
  "status_anterior": "EM_ANDAMENTO",
  "status_atual": "RESOLVIDO",
  "resolucao": "Patch cord substituído, conectividade e ping estáveis (<1ms)."
}`,
  },
};

/* ---------- 4. Mini SOC N1 & Infra Triage Playbook ---------- */
const TRIAGE_DATA = {
  smb: {
    badge: 'SEVERIDADE MÉDIA · SOC N1 / HARDENING',
    title: 'WinAudit detectou portas 135, 139 e 445 (SMB) em LISTENING',
    steps: [
      {
        title: '1. Validação do Contexto & Processo Dono',
        desc: 'Identifico se o host precisa compartilhar arquivos em rede (servidor/estação) e cruzo o PID com o processo legítimo do sistema (System / svchost) para descartar binários anômalos.',
      },
      {
        title: '2. Contenção & Restrição de Superfície',
        desc: 'Se o compartilhamento SMB não for necessário, desativo o serviço ou aplico regra no Windows Defender Firewall bloqueando entrada nas portas 135/139/445 para perfis Público e redes não confiáveis.',
      },
      {
        title: '3. Evidência & Reauditoria',
        desc: 'Rodo novamente o módulo network.py do WinAudit, confirmo o aumento do score de segurança e registro a mitigação no chamado/SIEM.',
      },
    ],
  },
  network: {
    badge: 'PRIORIDADE ALTA · INFRAESTRUTURA / N1-N2',
    title: 'Estação corporativa perdeu conectividade com rede e e-mail',
    steps: [
      {
        title: '1. Diagnóstico Camada Física → Lógica (OSI)',
        desc: 'Verifico link LED na placa de rede/switch e integridade do cabo estruturado; em seguida testo IP via ipconfig/ip a, gateway padrão (ping) e resolução DNS (nslookup).',
      },
      {
        title: '2. Isolamento da Causa Raiz',
        desc: 'Valido se o problema é isolado na estação (DHCP, placa, proxy, credencial) ou abrangente na porta do switch/roteador, evitando escalonamentos desnecessários.',
      },
      {
        title: '3. Resolução & Registro de SLA',
        desc: 'Restauro a conectividade, valido acesso a e-mail corporativo e sistemas internos, e documento causa raiz e solução definitiva no Service Desk.',
      },
    ],
  },
  process: {
    badge: 'ALERTA SUSPEITO · SOC N1 TRIAGEM',
    title: 'Executável desconhecido rodando em C:\\Users\\Public\\',
    steps: [
      {
        title: '1. Coleta Não-Destrutiva de Evidências',
        desc: 'Coletar caminho completo, processo pai, hash SHA-256, conexões de rede ativas e usuário associado — sem encerrar precipitadamente antes de preservar indícios.',
      },
      {
        title: '2. Enriquecimento & Classificação',
        desc: 'Verificar assinatura digital do binário, reputação do hash e comportamento anômalo (persistência em tarefas agendadas ou chaves Run).',
      },
      {
        title: '3. Escalonamento Claro para N2/IR',
        desc: 'Caso confirmado como malicioso ou não autorizado, isolar o endpoint conforme playbook do SOC e escalonar com dossiê estruturado (IOCs, timeline e impacto).',
      },
    ],
  },
};

/* ---------- Initialize All Modules ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initLightingEngine();
  initShowcaseTabs();
  initCliSimulator();
  initApiPreview();
  initRoleSwitcher();
  initStickyWinAudit();
  initCertFilters();
  initTriagePlaybook();
  initLightbox();
  initCopyAndMobile();
});

function initShowcaseTabs() {
  const tabs = document.querySelectorAll('.window-tab');
  const panels = document.querySelectorAll('.stage-panel');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.stageTab;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panels.forEach((p) => {
        p.classList.toggle('is-active', p.dataset.stagePanel === target);
      });
    });
  });

  // Finding highlight click inside WinAudit dashboard
  const findings = document.querySelectorAll('.wa-finding');
  const noteEl = document.getElementById('wa-finding-note');
  findings.forEach((btn) => {
    btn.addEventListener('click', () => {
      findings.forEach((f) => f.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      if (noteEl && btn.dataset.note) {
        noteEl.textContent = btn.dataset.note;
      }
    });
  });
}

function initCliSimulator() {
  const runBtn = document.getElementById('run-cli-sim');
  const output = document.getElementById('cli-output');
  if (!runBtn || !output) return;

  let timerIds = [];

  function runSimulation() {
    timerIds.forEach((id) => clearTimeout(id));
    timerIds = [];
    output.innerHTML = '';
    runBtn.disabled = true;
    runBtn.textContent = 'Auditando...';

    CLI_LINES.forEach((line, idx) => {
      const id = setTimeout(() => {
        const div = document.createElement('div');
        div.className = line.cls;
        div.textContent = line.text;
        output.appendChild(div);
        output.scrollTop = output.scrollHeight;

        if (idx === CLI_LINES.length - 1) {
          runBtn.disabled = false;
          runBtn.textContent = 'Executar novamente';
        }
      }, idx * 95);
      timerIds.push(id);
    });
  }

  // Render initial populated snapshot so it looks rich right away
  CLI_LINES.slice(0, 12).forEach((line) => {
    const div = document.createElement('div');
    div.className = line.cls;
    div.textContent = line.text;
    output.appendChild(div);
  });

  runBtn.addEventListener('click', runSimulation);
}

function initApiPreview() {
  const eps = document.querySelectorAll('.api-ep');
  const statusEl = document.getElementById('api-json-status');
  const codeEl = document.getElementById('api-json-code');
  if (!eps.length || !statusEl || !codeEl) return;

  function render(key) {
    const data = API_RESPONSES[key];
    if (!data) return;
    statusEl.textContent = data.status;
    codeEl.textContent = data.body;
  }

  eps.forEach((ep) => {
    ep.addEventListener('click', () => {
      eps.forEach((item) => item.classList.remove('is-selected'));
      ep.classList.add('is-selected');
      render(ep.dataset.apiKey);
    });
  });

  render('list');
}

function initRoleSwitcher() {
  const buttons = document.querySelectorAll('.role-tab');
  const titleEl = document.getElementById('role-title');
  const subEl = document.getElementById('role-subtitle');
  const ctaEl = document.getElementById('role-cta');
  const gridEl = document.getElementById('role-grid');
  if (!buttons.length || !gridEl) return;

  const icons = [
    `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
  ];

  function renderRole(roleKey) {
    const data = ROLE_DATA[roleKey];
    if (!data) return;

    document.documentElement.setAttribute('data-active-role', roleKey);
    titleEl.textContent = data.title;
    subEl.textContent = data.subtitle;
    ctaEl.textContent = data.ctaText;
    ctaEl.href = data.ctaHref;

    gridEl.innerHTML = data.cards
      .map(
        (card, i) => `
      <article class="spotlight-card role-card">
        <div class="role-card-icon" aria-hidden="true">${icons[i]}</div>
        <span class="role-card-kicker">${card.kicker}</span>
        <h4>${card.title}</h4>
        <ul class="role-list">
          ${card.items.map((item) => `<li><span>${item}</span></li>`).join('')}
        </ul>
      </article>`
      )
      .join('');

    // Re-bind spotlight cursor tracking to newly created cards
    gridEl.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener(
        'pointermove',
        (e) => {
          const rect = card.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          card.style.setProperty('--mx', `${x.toFixed(1)}%`);
          card.style.setProperty('--my', `${y.toFixed(1)}%`);
        },
        { passive: true }
      );
    });
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const roleKey = btn.dataset.role;
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderRole(roleKey);
    });
  });

  renderRole('soc');
}

function initStickyWinAudit() {
  const steps = Array.from(document.querySelectorAll('.story-step'));
  const views = Array.from(document.querySelectorAll('.sticky-view'));
  const labelEl = document.getElementById('sticky-frame-label');
  if (!steps.length || !views.length) return;

  const labels = {
    report: 'winaudit/reports/relatorio_risco.html',
    terminal: 'powershell.exe :: python main.py',
    security: 'winaudit/core.py :: Security by Design',
  };

  function activate(stepKey) {
    steps.forEach((s) => s.classList.toggle('is-active', s.dataset.story === stepKey));
    views.forEach((v) => v.classList.toggle('is-active', v.dataset.storyView === stepKey));
    if (labelEl && labels[stepKey]) {
      labelEl.textContent = labels[stepKey];
    }
  }

  steps.forEach((step) => {
    step.addEventListener('click', () => activate(step.dataset.story));
  });

  // Scroll-sync on desktop
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            activate(entry.target.dataset.story);
          }
        }
      },
      { threshold: 0.65, rootMargin: '-12% 0px -32% 0px' }
    );
    steps.forEach((s) => obs.observe(s));
  }
}

function initCertFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.cert-card');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.certFilter;
      buttons.forEach((b) => b.classList.toggle('is-active', b === btn));

      cards.forEach((card) => {
        const cats = (card.dataset.certCat || '').split(' ');
        const match = filter === 'all' || cats.includes(filter);
        card.hidden = !match;
      });
    });
  });
}

function initTriagePlaybook() {
  const buttons = document.querySelectorAll('.triage-btn');
  const badgeEl = document.getElementById('triage-badge');
  const titleEl = document.getElementById('triage-title');
  const stepsEl = document.getElementById('triage-steps');
  if (!buttons.length || !stepsEl) return;

  function render(key) {
    const item = TRIAGE_DATA[key];
    if (!item) return;
    badgeEl.textContent = item.badge;
    titleEl.textContent = item.title;
    stepsEl.innerHTML = item.steps
      .map(
        (st, idx) => `
      <li>
        <span class="triage-step-num">0${idx + 1}</span>
        <div>
          <strong>${st.title}</strong>
          <span>${st.desc}</span>
        </div>
      </li>`
      )
      .join('');
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
      render(btn.dataset.triage);
    });
  });

  render('smb');
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const imgEl = document.getElementById('lightbox-img');
  const captionEl = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  if (!lightbox || !imgEl) return;

  function open(src, caption) {
    imgEl.src = src;
    imgEl.alt = caption || 'Imagem ampliada';
    captionEl.textContent = caption || '';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      open(trigger.dataset.lightboxSrc, trigger.dataset.lightboxCaption);
    });
  });

  closeBtn?.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) close();
  });
}

function initCopyAndMobile() {
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copiado: ${value}`);
      } catch {
        showToast(value);
      }
    });
  });

  // Mobile menu drawer
  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}
