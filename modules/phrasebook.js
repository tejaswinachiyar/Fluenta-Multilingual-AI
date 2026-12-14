// modules/phrasebook.js — Offline Phrasebook
import { SANTHALI_PHRASES, getAllPhrases } from '../data/santhali_phrases.js';
import { speakSanthali } from './translator.js';
import { recordUsage } from './dashboard.js';

let allPhrases = [];
let currentCat = 'all';
let currentScript = 'olchiki';
let currentlyPlaying = null;

export function initPhrasebook(script) {
  currentScript = script || 'olchiki';
  allPhrases = getAllPhrases();
  buildCategoryFilters();
  renderPhrases(allPhrases);
  setupSearch();
}

export function setPhrasebookScript(script) {
  currentScript = script;
  const filtered = getFilteredPhrases();
  renderPhrases(filtered);
}

// ─── Category Filters ───────────────────────────────────────────
function buildCategoryFilters() {
  const container = document.getElementById('category-filters');
  if (!container) return;

  // Clear existing (keep "All")
  const allBtn = container.querySelector('[data-cat="all"]');
  container.innerHTML = '';
  if (allBtn) container.appendChild(allBtn);

  Object.entries(SANTHALI_PHRASES).forEach(([key, cat]) => {
    const chip = document.createElement('button');
    chip.className = 'filter-chip';
    chip.dataset.cat = key;
    chip.innerHTML = `${cat.icon} ${cat.label.split('|')[1]?.trim() || cat.label}`;
    chip.addEventListener('click', () => filterByCategory(key, chip));
    container.appendChild(chip);
  });

  // "All" click
  const all = container.querySelector('[data-cat="all"]');
  all?.addEventListener('click', () => filterByCategory('all', all));
}

function filterByCategory(cat, chip) {
  currentCat = cat;
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  renderPhrases(getFilteredPhrases());
}

function getFilteredPhrases() {
  const search = document.getElementById('phrase-search')?.value?.toLowerCase() || '';
  let phrases = currentCat === 'all'
    ? allPhrases
    : allPhrases.filter(p => p.category === currentCat);

  if (search) {
    phrases = phrases.filter(p =>
      p.hindi.toLowerCase().includes(search) ||
      p.roman?.toLowerCase().includes(search) ||
      p.devanagari?.toLowerCase().includes(search) ||
      p.olchiki?.includes(search)
    );
  }
  return phrases;
}

// ─── Search ─────────────────────────────────────────────────────
function setupSearch() {
  const input = document.getElementById('phrase-search');
  input?.addEventListener('input', () => renderPhrases(getFilteredPhrases()));
}

// ─── Render ─────────────────────────────────────────────────────
function renderPhrases(phrases) {
  const grid = document.getElementById('phrase-grid');
  if (!grid) return;

  if (phrases.length === 0) {
    grid.innerHTML = `<div style="color:var(--text-3);font-size:14px;padding:20px;grid-column:1/-1;text-align:center;">No phrases found. Try a different search term.</div>`;
    return;
  }

  grid.innerHTML = '';
  phrases.forEach((phrase, i) => {
    const card = createPhraseCard(phrase, i);
    grid.appendChild(card);
  });
}

function createPhraseCard(phrase, index) {
  const card = document.createElement('div');
  card.className = 'phrase-card';
  card.setAttribute('role', 'listitem');
  card.setAttribute('tabindex', '0');
  card.id = `phrase-card-${index}`;

  // Color swatch (for colors category, use actual color; else green)
  const swatchColor = phrase.color || 'var(--saffron)';

  // Text by current script mode
  let mainText, subText1, subText2;
  if (currentScript === 'olchiki') {
    mainText = phrase.olchiki;
    subText1 = phrase.devanagari ? `देवनागरी: ${phrase.devanagari}` : '';
    subText2 = phrase.roman ? `Roman: ${phrase.roman}` : '';
  } else if (currentScript === 'devanagari') {
    mainText = phrase.devanagari || phrase.olchiki;
    subText1 = phrase.olchiki ? `Ol Chiki: ${phrase.olchiki}` : '';
    subText2 = phrase.roman ? `Roman: ${phrase.roman}` : '';
  } else {
    mainText = phrase.roman || phrase.devanagari;
    subText1 = phrase.olchiki ? `ᱚᱞ ᱪᱤᱠᱤ: ${phrase.olchiki}` : '';
    subText2 = phrase.devanagari ? `देवनागरी: ${phrase.devanagari}` : '';
  }

  card.innerHTML = `
    <div class="phrase-color-swatch" style="background:${swatchColor}"></div>
    <div class="phrase-content">
      <div class="phrase-hindi">${phrase.hindi}${phrase.emoji ? ' ' + phrase.emoji : ''}</div>
      <div class="phrase-olchiki">${mainText}</div>
      ${subText1 ? `<div class="phrase-devanagari">${subText1}</div>` : ''}
      ${subText2 ? `<div class="phrase-roman">${subText2}</div>` : ''}
    </div>
    <button class="phrase-play" id="play-${index}" title="Play pronunciation" aria-label="Play ${phrase.hindi}">▶</button>
  `;

  const playBtn = card.querySelector(`#play-${index}`);
  playBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    playPhrase(phrase, playBtn);
  });

  card.addEventListener('click', () => playPhrase(phrase, playBtn));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') playPhrase(phrase, playBtn);
  });

  return card;
}

function playPhrase(phrase, btn) {
  // Reset previous
  if (currentlyPlaying && currentlyPlaying !== btn) {
    currentlyPlaying.classList.remove('playing');
    currentlyPlaying.textContent = '▶';
  }

  btn.classList.add('playing');
  btn.textContent = '⏸';
  currentlyPlaying = btn;

  recordUsage('phrasebook', { hindi: phrase.hindi, category: phrase.category });

  speakSanthali(phrase);

  // Reset button after estimated speech duration
  const duration = Math.max(1500, (phrase.audio_hint?.length || 5) * 200);
  setTimeout(() => {
    btn.classList.remove('playing');
    btn.textContent = '▶';
    if (currentlyPlaying === btn) currentlyPlaying = null;
  }, duration);
}
