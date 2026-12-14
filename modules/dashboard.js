// modules/dashboard.js — Teacher Usage Dashboard
// Tracks and visualizes usage statistics stored in localStorage

const STORAGE_KEY = 'fluenta_ai_stats';

function getStats() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || createEmptyStats();
  } catch {
    return createEmptyStats();
  }
}

function saveStats(stats) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
}

function createEmptyStats() {
  return {
    translations: 0,
    phrasebook: 0,
    worksheets: 0,
    contributions: 0,
    topics: {
      greetings: 0, numbers: 0, colors: 0,
      classroom: 0, animals: 0, body_parts: 0
    },
    recentActivity: []
  };
}

// ─── Record Usage (called from other modules) ────────────────────
export function recordUsage(type, data = {}) {
  const stats = getStats();
  const now = new Date();

  if (type === 'translation') {
    stats.translations++;
    updateTopicCount(stats, data.category || guessCategory(data.hindi));
  } else if (type === 'phrasebook') {
    stats.phrasebook++;
    updateTopicCount(stats, data.category);
  } else if (type === 'worksheet') {
    stats.worksheets++;
    updateTopicCount(stats, data.topic);
  } else if (type === 'contribution') {
    stats.contributions++;
  }

  // Add to recent activity
  const actEntry = buildActivityEntry(type, data, now);
  stats.recentActivity.unshift(actEntry);
  if (stats.recentActivity.length > 20) stats.recentActivity.pop();

  saveStats(stats);

  // Update UI if dashboard is visible
  updateDashboardUI(stats);
}

function guessCategory(text) {
  if (!text) return 'greetings';
  const lower = text.toLowerCase();
  if (['नमस्ते', 'जोहार', 'धन्यवाद', 'हाँ', 'नहीं'].some(w => lower.includes(w))) return 'greetings';
  if (['एक', 'दो', 'तीन', 'चार', 'पाँच', '1', '2', '3'].some(w => lower.includes(w))) return 'numbers';
  if (['लाल', 'नीला', 'हरा', 'पीला', 'सफेद', 'काला'].some(w => lower.includes(w))) return 'colors';
  if (['बैठो', 'खड़े', 'सुनो', 'पढ़ो', 'लिखो'].some(w => lower.includes(w))) return 'classroom';
  if (['गाय', 'बकरी', 'हाथी', 'मछली', 'कुत्ता'].some(w => lower.includes(w))) return 'animals';
  if (['सिर', 'आँख', 'कान', 'नाक', 'हाथ', 'पैर'].some(w => lower.includes(w))) return 'body_parts';
  return 'greetings';
}

function updateTopicCount(stats, topic) {
  if (topic && stats.topics[topic] !== undefined) {
    stats.topics[topic]++;
  }
}

function buildActivityEntry(type, data, date) {
  const timeStr = date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  const icons = { translation: '🎙️', phrasebook: '📖', worksheet: '📋', contribution: '🤝', lesson: '🎓' };
  const icon = icons[type] || '📌';
  const typeClass = { translation: 'ai-amber', phrasebook: 'ai-green', worksheet: 'ai-tribal', contribution: 'ai-green', lesson: 'ai-green' };
  const cls = typeClass[type] || 'ai-amber';

  let desc = '';
  if (type === 'translation' && data.hindi) {
    desc = `Translated "<strong>${data.hindi}</strong>" → <span style="font-family:var(--font-ol);color:var(--amber)">${data.olchiki || '...'}</span>`;
  } else if (type === 'phrasebook' && data.hindi) {
    desc = `Played phrase: <strong>${data.hindi}</strong>`;
  } else if (type === 'worksheet') {
    desc = `Generated worksheet: <strong>${data.topic || 'Unknown'} (${data.grade || ''})</strong>`;
  } else if (type === 'contribution' && data.hindi) {
    desc = `Contributed: <strong>${data.hindi}</strong>`;
  } else if (type === 'lesson' && data.title) {
    desc = `Opened lesson: <strong>${data.title}</strong>`;
  } else {
    desc = `Used <strong>${type}</strong> module`;
  }

  return { icon, cls, desc, time: timeStr };
}

// ─── Init Dashboard UI ───────────────────────────────────────────
export function initDashboard() {
  const stats = getStats();
  updateDashboardUI(stats);

  // Set date
  const dateEl = document.getElementById('dashboard-date');
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString('hi-IN', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
  }

  // Clear history button
  document.getElementById('clear-history-btn')?.addEventListener('click', () => {
    const stats = getStats();
    stats.recentActivity = [];
    saveStats(stats);
    renderActivity([]);
  });
}

function updateDashboardUI(stats) {
  // Stat counters
  animateCounter('stat-translations', stats.translations);
  animateCounter('stat-phrasebook',   stats.phrasebook);
  animateCounter('stat-worksheets',   stats.worksheets);
  animateCounter('stat-contribs',     stats.contributions);

  // Topic confidence bars
  const maxTopic = Math.max(...Object.values(stats.topics), 1);
  updateProgressBar('greetings', stats.topics.greetings, maxTopic);
  updateProgressBar('numbers',   stats.topics.numbers,   maxTopic);
  updateProgressBar('colors',    stats.topics.colors,    maxTopic);
  updateProgressBar('classroom', stats.topics.classroom, maxTopic);
  updateProgressBar('animals',   stats.topics.animals,   maxTopic);
  updateProgressBar('body',      stats.topics.body_parts,maxTopic);

  // Recent activity
  renderActivity(stats.recentActivity);
}

function updateProgressBar(id, val, max) {
  const pct = Math.round((val / max) * 100);
  const barEl = document.getElementById(`bar-${id}`);
  const pctEl = document.getElementById(`prog-${id}`);
  if (barEl) barEl.style.width = `${pct}%`;
  if (pctEl) pctEl.textContent = `${pct}%`;
}

function animateCounter(id, target) {
  const el = document.getElementById(id);
  if (!el) return;
  const current = parseInt(el.textContent) || 0;
  if (current === target) return;

  const step = target > current ? 1 : -1;
  const duration = 400;
  const steps = Math.abs(target - current);
  const interval = Math.max(10, duration / steps);

  let cur = current;
  const timer = setInterval(() => {
    cur += step;
    el.textContent = cur;
    if (cur === target) clearInterval(timer);
  }, interval);
}

function renderActivity(activities) {
  const list = document.getElementById('activity-list');
  if (!list) return;

  if (activities.length === 0) {
    list.innerHTML = `<div style="color:var(--text-3);font-size:14px;text-align:center;padding:20px;">No activity yet. Start translating!</div>`;
    return;
  }

  list.innerHTML = activities.slice(0, 8).map(a => `
    <div class="activity-item">
      <div class="activity-icon-wrap ${a.cls}">${a.icon}</div>
      <div class="activity-desc">${a.desc}</div>
      <div class="activity-time">${a.time}</div>
    </div>
  `).join('');
}

// ─── Get contribution count (for contribute module) ──────────────
export function getContribCount() {
  return getStats().contributions;
}

export function incrementContrib() {
  recordUsage('contribution', {});
}
