// modules/lessons.js — FLN Lesson Library Module
import { LESSONS } from '../data/lessons.js';
import { speakSanthali } from './translator.js';
import { recordUsage } from './dashboard.js';

let currentLesson = null;
let currentScript = 'olchiki';

export function initLessons(script) {
  currentScript = script || 'olchiki';
  renderLessonGrid();
}

export function setLessonsScript(script) {
  currentScript = script;
}

// ─── Lesson Grid ─────────────────────────────────────────────────
function renderLessonGrid() {
  const grid = document.getElementById('lesson-grid');
  if (!grid) return;

  grid.innerHTML = '';
  LESSONS.forEach(lesson => {
    const card = createLessonCard(lesson);
    grid.appendChild(card);
  });
}

function createLessonCard(lesson) {
  const card = document.createElement('div');
  card.className = 'lesson-card';
  card.id = `lesson-card-${lesson.id}`;
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'article');

  const vocabChips = lesson.vocabulary.slice(0, 4).map(v =>
    `<span class="vocab-chip">${v.olchiki}</span>`
  ).join('');

  const actTypes = {
    teacher_action: '👩‍🏫 Teacher',
    student_activity: '👦 Student',
    group_activity: '👫 Group',
    game: '🎮 Game',
    song: '🎵 Song',
    hands_on: '🪨 Hands-on',
    pair_work: '👥 Pair',
    outdoor: '🌿 Outdoor',
    art_activity: '🎨 Art',
    storytelling: '📖 Story',
    classification: '📊 Sort'
  };

  card.innerHTML = `
    <div class="lesson-card-top">
      <div class="lesson-emoji">${lesson.icon}</div>
      <div class="lesson-card-info">
        <div class="lesson-level">${lesson.level}</div>
        <div class="lesson-card-title">${lesson.title_hindi}</div>
        <div class="lesson-card-title-sant">${lesson.title_santhali}</div>
      </div>
    </div>
    <div class="lesson-card-body">
      <div class="lesson-meta">
        <span class="lesson-meta-item">⏱️ ${lesson.duration}</span>
        <span class="lesson-meta-item">📐 ${lesson.fln_skill}</span>
        <span class="lesson-meta-item">📍 ${lesson.activities.length} activities</span>
      </div>
      <div class="lesson-objective">${lesson.objective_hindi}</div>
      <div class="lesson-vocab-chips">${vocabChips}</div>
    </div>
  `;

  card.addEventListener('click', () => openLessonDetail(lesson));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') openLessonDetail(lesson);
  });

  return card;
}

// ─── Lesson Detail ────────────────────────────────────────────────
function openLessonDetail(lesson) {
  currentLesson = lesson;
  recordUsage('lesson', { title: lesson.title_hindi, id: lesson.id });

  const listEl = document.getElementById('lessons-list');
  const detailEl = document.getElementById('lesson-detail');
  const titleEl = document.getElementById('lessons-title');

  listEl.style.display = 'none';
  detailEl.classList.add('open');
  titleEl.textContent = `🎓 ${lesson.title_hindi}`;

  detailEl.innerHTML = buildLessonDetail(lesson);

  // Play vocab button
  document.getElementById(`play-vocab-${lesson.id}`)?.addEventListener('click', () => {
    playVocabSequence(lesson.vocabulary);
  });

  // Back button
  document.getElementById('lesson-back-btn')?.addEventListener('click', () => {
    closeLessonDetail();
  });
}

function buildLessonDetail(lesson) {
  const actTypeLabel = {
    teacher_action: '👩‍🏫 Teacher Action',
    student_activity: '👦 Student Activity',
    group_activity: '👫 Group Activity',
    game: '🎮 Game',
    song: '🎵 Song',
    hands_on: '🪨 Hands-on',
    pair_work: '👥 Pair Work',
    outdoor: '🌿 Outdoor',
    art_activity: '🎨 Art Activity',
    storytelling: '📖 Storytelling',
    classification: '📊 Classification'
  };

  const activitiesHTML = lesson.activities.map(act => `
    <div class="activity-step">
      <div class="step-dot">${act.icon}</div>
      <div class="step-content">
        <div class="step-num">Step ${act.step} — ${actTypeLabel[act.type] || act.type}</div>
        <div class="step-hindi">${act.hindi}</div>
        <div class="step-santhali">${act.santhali}</div>
      </div>
    </div>
  `).join('');

  const vocabHTML = lesson.vocabulary.map(v => `
    <div class="phrase-card" style="cursor:default">
      <div class="phrase-color-swatch"></div>
      <div class="phrase-content">
        <div class="phrase-hindi">${v.hindi}</div>
        <div class="phrase-olchiki">${v.olchiki}</div>
        <div class="phrase-roman">${v.roman}</div>
      </div>
      <button class="phrase-play" onclick="(function(){
        const ut=new SpeechSynthesisUtterance('${v.roman || v.hindi}');
        ut.rate=0.85;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(ut);
      })()" aria-label="Play ${v.hindi}">▶</button>
    </div>
  `).join('');

  return `
    <button class="back-btn" id="lesson-back-btn">← Back to Lessons</button>

    <!-- Lesson Header Card -->
    <div class="card mb-24" style="background:var(--grad-forest);">
      <div class="card-body" style="display:flex;gap:20px;align-items:flex-start;">
        <div style="font-size:56px;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.4))">${lesson.icon}</div>
        <div>
          <div style="font-size:11px;text-transform:uppercase;letter-spacing:1px;color:var(--green-lt);margin-bottom:4px;">${lesson.level} · ${lesson.fln_skill}</div>
          <div style="font-size:22px;font-weight:800;color:var(--text);margin-bottom:4px;">${lesson.title_hindi}</div>
          <div style="font-family:var(--font-ol);font-size:16px;color:var(--amber);margin-bottom:8px;">${lesson.title_santhali}</div>
          <div style="font-size:14px;color:var(--text-2);line-height:1.6;">${lesson.objective_hindi}</div>
        </div>
        <div style="margin-left:auto;text-align:right;flex-shrink:0;">
          <div style="font-size:13px;color:var(--text-3);">⏱️ ${lesson.duration}</div>
          <div style="font-size:13px;color:var(--text-3);">📍 ${lesson.activities.length} activities</div>
        </div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 340px;gap:24px;">
      <!-- Activities Timeline -->
      <div>
        <div class="section-title mb-16">📋 Activities / गतिविधियाँ</div>
        <div class="activity-timeline">
          ${activitiesHTML}
        </div>

        <!-- Assessment -->
        <div class="card card-sm" style="margin-top:20px;border-color:rgba(232,160,32,0.3);">
          <div style="font-size:12px;text-transform:uppercase;letter-spacing:0.5px;color:var(--amber);margin-bottom:8px;font-weight:600;">✅ Assessment Criterion</div>
          <div style="font-size:14px;color:var(--text-2);">${lesson.assessment}</div>
        </div>
      </div>

      <!-- Vocabulary Panel -->
      <div>
        <div class="flex-between mb-16">
          <div class="section-title" style="margin-bottom:0">📚 Vocabulary</div>
          <button class="btn btn-green btn-sm" id="play-vocab-${lesson.id}">🔊 Play All</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${vocabHTML}
        </div>
      </div>
    </div>
  `;
}

function closeLessonDetail() {
  const listEl = document.getElementById('lessons-list');
  const detailEl = document.getElementById('lesson-detail');
  const titleEl = document.getElementById('lessons-title');

  listEl.style.display = 'block';
  detailEl.classList.remove('open');
  detailEl.innerHTML = '';
  titleEl.textContent = '🎓 FLN Lesson Library';
  currentLesson = null;
}

// ─── Vocab Sequence Playback ──────────────────────────────────────
function playVocabSequence(vocabulary) {
  let i = 0;
  function playNext() {
    if (i >= vocabulary.length) return;
    const v = vocabulary[i++];
    const ut = new SpeechSynthesisUtterance(v.roman || v.hindi);
    ut.rate = 0.8;
    ut.onend = () => setTimeout(playNext, 700);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(ut);
  }
  playNext();
}
