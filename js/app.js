/* ==========================================================================
   INTERACTIVE PORTFOLIO LOGIC — Ruan Deivisson (RedSun Format)
   ========================================================================== */

import { initRedSunLighting } from './lighting.js';

const CLI_LINES = [
  { cls: 'cli-muted', text: 'WinAudit v1.0 :: Windows Security Auditor (Somente Leitura)' },
  { cls: 'cli-ok', text: '[SEC] Trava _FORBIDDEN ativa — verbos de modificação bloqueados' },
  { cls: 'cli-head-line', text: '▸ Windows Defender' },
  { cls: 'cli-ok', text: '  [ OK ] Antivírus ativo · Proteção em tempo real · Tamper Protection' },
  { cls: 'cli-head-line', text: '▸ Firewall (Domínio / Privado / Público)' },
  { cls: 'cli-ok', text: '  [ OK ] Perfis ativados com bloqueio padrão de entrada' },
  { cls: 'cli-head-line', text: '▸ Usuários, Administradores (SID) & Senhas' },
  { cls: 'cli-ok', text: '  [ OK ] Conta Guest desativada (SID S-1-5-*-501)' },
  { cls: 'cli-fail', text: '  [FAIL] Comprimento mínimo da senha < 12 caracteres (Risco Médio)' },
  { cls: 'cli-head-line', text: '▸ Rede (Portas LISTENING)' },
  { cls: 'cli-warn', text: '  [WARN] Portas 135 (RPC), 139 (NetBIOS) e 445 (SMB) expostas' },
  { cls: 'cli-head-line', text: '▸ Relatório HTML gerado (XSS-safe via html.escape)' },
  { cls: 'cli-ok', text: '  ✔ Score final: 79/100 (RISCO MÉDIO) -> reports/relatorio.html' },
];

const API_MOCK = {
  list: `{
  "status": 200,
  "chamados": [
    {
      "id": 104,
      "titulo": "Revisão porta 445 detectada pelo WinAudit",
      "prioridade": "ALTA",
      "status": "EM_ANDAMENTO"
    },
    {
      "id": 105,
      "titulo": "Falha de conectividade em estação Windows",
      "prioridade": "MEDIA",
      "status": "ABERTO"
    }
  ]
}`,
  create: `{
  "status": 201,
  "validacao": "Pydantic Schema OK",
  "chamado": {
    "id": 106,
    "titulo": "Verificação CFTV / DVR acesso remoto",
    "prioridade": "ALTA",
    "status": "ABERTO"
  }
}`,
  patch: `{
  "status": 200,
  "id": 104,
  "status_anterior": "EM_ANDAMENTO",
  "status_atual": "RESOLVIDO",
  "banco": "SQLite persistido"
}`,
};

document.addEventListener('DOMContentLoaded', () => {
  initRedSunLighting();
  initDashboardTabs();
  initCliSim();
  initApiPreview();
  initSplitPreviewRows();
  initCertFilters();
  initLightbox();
  initCopyAndDrawer();
});

function initDashboardTabs() {
  const tabs = document.querySelectorAll('.dash-tab');
  const panels = document.querySelectorAll('.dash-panel');

  function activate(key) {
    tabs.forEach((t) => {
      const on = t.dataset.dashTab === key;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
    panels.forEach((p) => {
      p.classList.toggle('is-active', p.dataset.dashPanel === key);
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => activate(tab.dataset.dashTab));
  });

  // Shortcuts inside Dashboard Overview rows
  document.querySelectorAll('[data-jump-dash]').forEach((btn) => {
    btn.addEventListener('click', () => activate(btn.dataset.jumpDash));
  });
}

function initCliSim() {
  const out = document.getElementById('cli-out');
  const btn = document.getElementById('run-cli-btn');
  if (!out || !btn) return;

  let timers = [];

  function populateInstant() {
    out.innerHTML = '';
    CLI_LINES.forEach((line) => {
      const d = document.createElement('div');
      d.className = line.cls;
      d.textContent = line.text;
      out.appendChild(d);
    });
  }

  function runAnimated() {
    timers.forEach((t) => clearTimeout(t));
    timers = [];
    out.innerHTML = '';
    btn.disabled = true;
    btn.textContent = 'Auditando...';

    CLI_LINES.forEach((line, i) => {
      const id = setTimeout(() => {
        const d = document.createElement('div');
        d.className = line.cls;
        d.textContent = line.text;
        out.appendChild(d);
        out.scrollTop = out.scrollHeight;
        if (i === CLI_LINES.length - 1) {
          btn.disabled = false;
          btn.textContent = 'Simular novamente';
        }
      }, i * 85);
      timers.push(id);
    });
  }

  populateInstant();
  btn.addEventListener('click', runAnimated);
}

function initApiPreview() {
  const btns = document.querySelectorAll('.ep-btn');
  const code = document.getElementById('api-preview-code');
  if (!btns.length || !code) return;

  function show(k) {
    code.textContent = API_MOCK[k] || API_MOCK.list;
  }

  btns.forEach((b) => {
    b.addEventListener('click', () => {
      btns.forEach((x) => x.classList.remove('is-active'));
      b.classList.add('is-active');
      show(b.dataset.ep);
    });
  });

  show('list');
}

function initSplitPreviewRows() {
  const rows = document.querySelectorAll('.feature-row-card');
  rows.forEach((row) => {
    row.addEventListener('click', () => {
      rows.forEach((r) => r.classList.remove('is-active'));
      row.classList.add('is-active');
    });
  });
}

function initCertFilters() {
  const btns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.cert-item');

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.certFilter;
      btns.forEach((b) => b.classList.toggle('is-active', b === btn));
      items.forEach((item) => {
        const match = f === 'all' || item.dataset.certCat === f;
        item.hidden = !match;
      });
    });
  });
}

function initLightbox() {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  if (!lb || !img) return;

  function open(src, caption) {
    img.src = src;
    img.alt = caption || 'Imagem ampliada';
    cap.textContent = caption || '';
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox-src]').forEach((el) => {
    el.addEventListener('click', () => open(el.dataset.lightboxSrc, el.dataset.lightboxCaption));
  });

  closeBtn?.addEventListener('click', close);
  lb.addEventListener('click', (e) => {
    if (e.target === lb) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lb.classList.contains('is-open')) close();
  });
}

function initCopyAndDrawer() {
  const toast = document.getElementById('toast');
  let timer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('is-visible'), 2400);
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
        showToast(`Copiado: ${val}`);
      } catch {
        showToast(val);
      }
    });
  });

  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        drawer.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}
