// app.js — Main Application Router & Controller
// SIH 26042 — Fluenta AI: AI-Powered Fluenta Pedagogy Tool

import { initTranslator, setTranslatorScript } from './modules/translator.js';
import { initPhrasebook, setPhrasebookScript } from './modules/phrasebook.js';
import { initWorksheet } from './modules/worksheet.js';
import { initLessons, setLessonsScript } from './modules/lessons.js';
import { initContribute } from './modules/contribute.js';
import { initDashboard } from './modules/dashboard.js';

// ─── App State ────────────────────────────────────────────────────
const state = {
  currentPage: 'home',
  script: localStorage.getItem('fluenta_ai_script') || 'olchiki',
  highContrast: localStorage.getItem('fluenta_ai_contrast') === 'true',
  largeText: localStorage.getItem('fluenta_ai_largetext') === 'true',
  initializedPages: new Set()
};

// Page config
const PAGES = {
  home:       { id: 'page-home',        title: 'Home',              breadcrumb: 'Dashboard Overview' },
  translator: { id: 'page-translator',  title: '🎙️ Translator',    breadcrumb: 'Hindi ↔ Santhali Real-Time' },
  phrasebook: { id: 'page-phrasebook',  title: '📖 Phrasebook',    breadcrumb: 'Offline Classroom Phrases' },
  worksheets: { id: 'page-worksheets',  title: '📋 Worksheets',    breadcrumb: 'FLN Bilingual Worksheet Generator' },
  lessons:    { id: 'page-lessons',     title: '🎓 Lessons',       breadcrumb: 'NIPUN Bharat Aligned Lessons' },
  contribute: { id: 'page-contribute',  title: '🤝 Contribute',    breadcrumb: 'Teach the App — Community Data' },
  dashboard:  { id: 'page-dashboard',   title: '📊 Dashboard',     breadcrumb: 'Teacher Progress & Analytics' },
};

// ─── Boot ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  applyPersistedSettings();
  setupNavigation();
  setupScriptToggle();
  setupAccessibilityButtons();
  setupHeroButtons();

  // Navigate to initial page
  const hash = location.hash.replace('#', '') || 'home';
  navigateTo(PAGES[hash] ? hash : 'home');
});

// ─── Navigation ───────────────────────────────────────────────────
function setupNavigation() {
  // Nav links
  document.querySelectorAll('.nav-item a, .quick-tile, .hero-actions a').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href?.startsWith('#')) {
        e.preventDefault();
        const page = href.replace('#', '');
        if (PAGES[page]) navigateTo(page);
      }
    });
  });

  // Browser back/forward
  window.addEventListener('popstate', () => {
    const hash = location.hash.replace('#', '') || 'home';
    if (PAGES[hash]) navigateTo(hash, false);
  });
}

function navigateTo(page, pushHistory = true) {
  if (!PAGES[page]) return;

  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target page
  const targetEl = document.getElementById(PAGES[page].id);
  if (targetEl) targetEl.classList.add('active');

  // Update nav active state
  document.querySelectorAll('.nav-item a').forEach(a => {
    a.classList.remove('active');
    if (a.id === `nav-${page}`) a.classList.add('active');
  });

  // Update header
  const titleEl = document.getElementById('page-title');
  const crumbEl = document.getElementById('page-breadcrumb');
  if (titleEl) titleEl.textContent = PAGES[page].title;
  if (crumbEl) crumbEl.textContent = PAGES[page].breadcrumb;

  // History
  if (pushHistory) history.pushState({}, '', `#${page}`);

  // Initialize module (once per page)
  if (!state.initializedPages.has(page)) {
    initPage(page);
    state.initializedPages.add(page);
  } else {
    // Re-run lightweight refresh (e.g., dashboard always refreshes)
    if (page === 'dashboard') initDashboard();
  }

  state.currentPage = page;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initPage(page) {
  switch (page) {
    case 'translator':
      initTranslator(state.script);
      break;
    case 'phrasebook':
      initPhrasebook(state.script);
      break;
    case 'worksheets':
      initWorksheet();
      break;
    case 'lessons':
      initLessons(state.script);
      break;
    case 'contribute':
      initContribute();
      break;
    case 'dashboard':
      initDashboard();
      break;
    case 'home':
      // Home is static, nothing to init
      break;
  }
}

// ─── Script Toggle ────────────────────────────────────────────────
function setupScriptToggle() {
  document.querySelectorAll('.script-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.script-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.script = btn.dataset.script;
      localStorage.setItem('fluenta_ai_script', state.script);
      applyScriptChange(state.script);
    });
  });

  // Restore active button
  document.querySelectorAll('.script-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.script === state.script);
  });
}

function applyScriptChange(script) {
  // Propagate to initialized modules
  if (state.initializedPages.has('translator')) setTranslatorScript(script);
  if (state.initializedPages.has('phrasebook'))  setPhrasebookScript(script);
  if (state.initializedPages.has('lessons'))     setLessonsScript(script);
  showToast(`Script switched to: ${script === 'olchiki' ? 'Ol Chiki (ᱚᱞ ᱪᱤᱠᱤ)' : script === 'devanagari' ? 'Devanagari (देवनागरी)' : 'Roman'}`, 'info');
}

// ─── Accessibility ────────────────────────────────────────────────
function setupAccessibilityButtons() {
  // High contrast
  document.getElementById('btn-contrast')?.addEventListener('click', () => {
    state.highContrast = !state.highContrast;
    document.body.classList.toggle('high-contrast', state.highContrast);
    localStorage.setItem('fluenta_ai_contrast', state.highContrast);
    document.getElementById('btn-contrast').textContent = state.highContrast ? '☀️' : '🌙';
    showToast(state.highContrast ? 'High contrast mode ON' : 'High contrast mode OFF', 'info');
  });

  // Large text
  document.getElementById('btn-fontsize')?.addEventListener('click', () => {
    state.largeText = !state.largeText;
    document.body.classList.toggle('large-text', state.largeText);
    localStorage.setItem('fluenta_ai_largetext', state.largeText);
    document.getElementById('btn-fontsize').textContent = state.largeText ? 'A' : 'Aa';
    showToast(state.largeText ? 'Large text mode ON' : 'Large text mode OFF', 'info');
  });
}

function setupHeroButtons() {
  document.getElementById('hero-start-btn')?.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('translator');
  });
  document.getElementById('hero-lessons-btn')?.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('lessons');
  });
}

function applyPersistedSettings() {
  if (state.highContrast) {
    document.body.classList.add('high-contrast');
    const btn = document.getElementById('btn-contrast');
    if (btn) btn.textContent = '☀️';
  }
  if (state.largeText) {
    document.body.classList.add('large-text');
    const btn = document.getElementById('btn-fontsize');
    if (btn) btn.textContent = 'A';
  }
}

// ─── Global Toast ─────────────────────────────────────────────────
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const icons = { success: '✅', info: 'ℹ️', error: '❌' };
  toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Make showToast globally available for inline handlers
window.showToast = showToast;

// ─── Service Worker (offline support hint) ───────────────────────
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Minimal SW registration — full SW would be added for production
    console.log('[Fluenta AI] App loaded. Offline phrasebook data is embedded.');
  });
}

console.log('%c🌿 Fluenta AI — SIH 26042', 'color:#e8a020;font-size:16px;font-weight:bold;');
console.log('%cAI-Powered Fluenta Pedagogy Tool | Santhali · Mundari · Ho', 'color:#3a9e5a;font-size:12px;');
