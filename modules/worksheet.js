// modules/worksheet.js — FLN Bilingual Worksheet Generator
import { SANTHALI_PHRASES } from '../data/santhali_phrases.js';
import { recordUsage } from './dashboard.js';

let selectedTopic = 'numbers';
let selectedGrade = 'grade1';
let selectedActivity = 'match';

export function initWorksheet() {
  setupOptionSelectors();
  setupGenerateButton();
  setupPrintButton();
}

// ─── Option Selectors ────────────────────────────────────────────
function setupOptionSelectors() {
  // Topics
  document.querySelectorAll('#ws-topic-options .ws-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('#ws-topic-options .ws-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      selectedTopic = opt.dataset.topic;
    });
  });

  // Grades
  document.querySelectorAll('#ws-grade-options .ws-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('#ws-grade-options .ws-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      selectedGrade = opt.dataset.grade;
    });
  });

  // Activity types
  document.querySelectorAll('#ws-activity-options .ws-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('#ws-activity-options .ws-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      selectedActivity = opt.dataset.activity;
    });
  });
}

function setupGenerateButton() {
  document.getElementById('generate-ws-btn')?.addEventListener('click', generateWorksheet);
}

function setupPrintButton() {
  document.getElementById('print-ws-btn')?.addEventListener('click', () => {
    const preview = document.getElementById('ws-preview');
    if (!preview || preview.querySelector('.ws-preview-header') === null) {
      showToast('Please generate a worksheet first!', 'info');
      return;
    }
    window.print();
  });
}

// ─── Generate ────────────────────────────────────────────────────
function generateWorksheet() {
  const topicData = SANTHALI_PHRASES[selectedTopic];
  if (!topicData) return;

  const phrases = topicData.phrases.slice(0, 10);
  const preview = document.getElementById('ws-preview');
  if (!preview) return;

  const gradeLabels = { balvatika: 'Balvatika', grade1: 'Grade 1 / कक्षा 1', grade2: 'Grade 2 / कक्षा 2' };
  const activityMap = {
    match: buildMatchActivity,
    trace: buildTraceActivity,
    fill: buildFillActivity
  };

  const activityHTML = (activityMap[selectedActivity] || buildMatchActivity)(phrases, topicData);
  const today = new Date().toLocaleDateString('hi-IN');

  preview.innerHTML = `
    <div class="ws-preview-header">
      <div class="ws-school-info">
        <div class="ws-title">📚 ${topicData.label.split('|')[0].trim()}</div>
        <div class="ws-subtitle">${topicData.label.split('|')[1]?.trim() || ''} — ᱥᱟᱱᱛᱟᱞᱤ ᱚᱞ</div>
        <div class="ws-meta">${gradeLabels[selectedGrade]} &nbsp;|&nbsp; दिनांक: ${today}</div>
      </div>
      <div class="ws-logo-area">
        <span>🌿</span>
        Fluenta AI<br/>SIH 26042<br/>
        <span style="color:#2d7a45;font-weight:700;">Jharkhand MTB-MLE</span>
      </div>
    </div>

    <!-- Student Info -->
    <div class="ws-student-info">
      <div>
        <div class="ws-field-label">Student Name / विद्यार्थी का नाम</div>
        <div class="ws-field-line"></div>
      </div>
      <div>
        <div class="ws-field-label">Class / कक्षा</div>
        <div class="ws-field-line"></div>
      </div>
      <div>
        <div class="ws-field-label">Date / तारीख</div>
        <div class="ws-field-line"></div>
      </div>
    </div>

    ${activityHTML}

    <!-- Footer -->
    <div style="margin-top:20px;padding-top:12px;border-top:1px solid #c0a870;display:flex;justify-content:space-between;font-size:11px;color:#888;">
      <span>🌿 Fluenta AI — AI-Powered Fluenta Pedagogy | SIH 2024 Problem 26042</span>
      <span>ᱥᱟᱱᱛᱟᱞᱤ — Hindi MTB-MLE Worksheet</span>
    </div>
  `;

  recordUsage('worksheet', { topic: selectedTopic, grade: selectedGrade, activity: selectedActivity });
  showToast('✅ Worksheet generated! Click Print to download.', 'success');
}

// ─── Activity Builders ────────────────────────────────────────────
function buildMatchActivity(phrases, topicData) {
  const rows = phrases.slice(0, 8).map(p => `
    <div class="ws-bilingual-row">
      <div class="ws-bilingual-col">
        <div class="ws-col-label">हिंदी</div>
        <div class="ws-hindi-text">${p.hindi}</div>
      </div>
      <div class="ws-bilingual-col">
        <div class="ws-col-label">सांताली (Ol Chiki)</div>
        <div class="ws-santhali-text">${p.olchiki}</div>
        <div class="ws-roman-text">${p.roman || ''}</div>
      </div>
    </div>
  `).join('');

  return `
    <div class="ws-activity-title">✏️ Activity 1 — Match & Read / पढ़ो और मिलाओ</div>
    <p style="font-size:12px;color:#666;margin-bottom:14px;">
      Read the Hindi word and its Santhali equivalent. Repeat each word aloud. 
      <br/><span style="font-family:'Noto Sans Ol Chiki',sans-serif;color:#1a3d28;">ᱦᱤᱱᱫᱤ ᱯᱚᱲᱦᱟᱣ ᱟᱨ ᱥᱟᱱᱛᱟᱞᱤ ᱯᱚᱲᱦᱟᱣ᱾</span>
    </p>
    ${rows}
    <div class="ws-activity-title" style="margin-top:20px;">⭕ Activity 2 — Circle the Correct Word / सही शब्द पर गोला लगाओ</div>
    <p style="font-size:12px;color:#666;margin-bottom:10px;">Circle the correct Santhali word for each Hindi word.</p>
    ${buildQuizRows(phrases)}
  `;
}

function buildTraceActivity(phrases, topicData) {
  const items = phrases.slice(0, 6).map(p => `
    <div style="margin-bottom:18px;padding:12px;border:1.5px dashed #c0a870;border-radius:6px;background:#fdf4e7;">
      <div style="font-size:14px;font-weight:700;color:#1a3d28;margin-bottom:8px;">${p.hindi}</div>
      <div style="font-family:'Noto Sans Ol Chiki',sans-serif;font-size:22px;color:#c0a870;letter-spacing:4px;margin-bottom:6px;">
        ${p.olchiki}
      </div>
      <div style="border-bottom:1px solid #bbb;margin-top:8px;height:28px;"></div>
      <div style="font-size:11px;color:#999;margin-top:4px;">Trace above / ऊपर trace करें</div>
    </div>
  `).join('');

  return `
    <div class="ws-activity-title">✏️ Activity — Trace & Write / देखो और लिखो</div>
    <p style="font-size:12px;color:#666;margin-bottom:14px;">Look at the Ol Chiki word, then trace it on the line below.</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
      ${items}
    </div>
  `;
}

function buildFillActivity(phrases, topicData) {
  const blanks = phrases.slice(0, 6).map((p, i) => {
    // Show Hindi, blank for Santhali
    return `
      <div style="display:flex;align-items:center;gap:12px;padding:10px;border-bottom:1px solid #e8d5aa;">
        <span style="font-size:18px;font-weight:700;color:#666;min-width:20px;">${i+1}.</span>
        <span style="font-size:16px;font-weight:600;color:#222;min-width:100px;">${p.hindi}</span>
        <span style="color:#666;margin:0 8px;">→</span>
        <span style="border-bottom:2px solid #333;min-width:150px;display:inline-block;height:26px;font-family:'Noto Sans Ol Chiki';font-size:18px;color:#1a3d28;padding:2px 4px;">
          ${Math.random() > 0.5 ? p.olchiki : '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'}
        </span>
      </div>
    `;
  }).join('');

  const wordBank = phrases.slice(0, 6).map(p =>
    `<span style="font-family:'Noto Sans Ol Chiki';font-size:16px;padding:4px 10px;border:1px solid #c0a870;border-radius:4px;background:#f9f5ed;">${p.olchiki}</span>`
  ).join('  ');

  return `
    <div class="ws-activity-title">📝 Fill in the Blank / रिक्त स्थान भरो</div>
    <p style="font-size:12px;color:#666;margin-bottom:10px;">Fill in the missing Santhali words using the word bank below.</p>
    <div style="padding:10px 14px;background:#f0f7f1;border-radius:6px;margin-bottom:16px;border:1px solid #b0d8b8;">
      <span style="font-size:11px;font-weight:700;color:#1a3d28;text-transform:uppercase;letter-spacing:0.5px;">Word Bank: </span>
      ${wordBank}
    </div>
    ${blanks}
  `;
}

function buildQuizRows(phrases) {
  return phrases.slice(0, 4).map(p => {
    // Pick 2 wrong answers
    const wrong = phrases.filter(x => x.hindi !== p.hindi).slice(0, 2);
    const options = [p, ...wrong].sort(() => Math.random() - 0.5);
    const optionsHTML = options.map(o => `
      <span style="font-family:'Noto Sans Ol Chiki';padding:4px 10px;border:1.5px solid #c0a870;border-radius:4px;background:#fdf4e7;font-size:15px;margin:3px;">${o.olchiki}</span>
    `).join('');

    return `
      <div style="margin-bottom:12px;padding:10px;background:#fdf4e7;border-radius:6px;border:1px solid #e0d5bc;">
        <span style="font-size:15px;font-weight:600;color:#222;">${p.hindi} → </span>
        ${optionsHTML}
      </div>
    `;
  }).join('');
}

// local toast (avoids circular import)
function showToast(message, type) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const icons = { success: '✅', info: 'ℹ️', error: '❌' };
  toast.innerHTML = `<span>${icons[type]||'ℹ️'}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity='0'; toast.style.transition='all 0.3s'; setTimeout(()=>toast.remove(),300); }, 3000);
}
