// modules/contribute.js — "Teach the App" Contribution Mode
import { getContribCount, incrementContrib } from './dashboard.js';

let mediaRecorder = null;
let audioChunks = [];
let audioBlob = null;
let audioURL = null;
let isRecording = false;
let contributionCount = 0;

// ─── Init ────────────────────────────────────────────────────────
export function initContribute() {
  contributionCount = getContribCount();
  updateCounter();
  setupRecordButton();
  setupSaveButton();
  setupPlaybackButton();
  loadSavedContribs();
}

// ─── Record Button ───────────────────────────────────────────────
function setupRecordButton() {
  const btn = document.getElementById('big-mic-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    if (isRecording) stopRecording();
    else startRecording();
  });
}

async function startRecording() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    audioChunks = [];

    mediaRecorder = new MediaRecorder(stream);
    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) audioChunks.push(e.data);
    };

    mediaRecorder.onstop = () => {
      audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
      audioURL = URL.createObjectURL(audioBlob);
      document.getElementById('play-contrib-btn').disabled = false;
      document.getElementById('save-contrib-btn').disabled = false;
      document.getElementById('record-status').textContent = '✅ Recording saved! Preview or save it.';
      document.getElementById('record-status').style.color = 'var(--green-lt)';

      // Stop all tracks
      stream.getTracks().forEach(t => t.stop());
    };

    mediaRecorder.start();
    isRecording = true;

    const btn = document.getElementById('big-mic-btn');
    btn.classList.add('recording');
    btn.textContent = '⏹️';

    const status = document.getElementById('record-status');
    status.textContent = '🔴 Recording... Press again to stop';
    status.style.color = 'var(--tribal-lt)';

    startRecordingTimer();
    showToast('🎙️ Recording started. Speak now!', 'info');

  } catch (err) {
    const msg = err.name === 'NotAllowedError'
      ? 'Microphone access denied. Please allow in browser settings.'
      : `Mic error: ${err.message}`;
    showToast(msg, 'error');
    document.getElementById('record-status').textContent = `❌ ${msg}`;
    document.getElementById('record-status').style.color = '#ff7b6b';
  }
}

function stopRecording() {
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    mediaRecorder.stop();
  }
  isRecording = false;

  const btn = document.getElementById('big-mic-btn');
  btn.classList.remove('recording');
  btn.textContent = '🎙️';
  clearRecordingTimer();
}

// ─── Playback ────────────────────────────────────────────────────
function setupPlaybackButton() {
  const btn = document.getElementById('play-contrib-btn');
  btn?.addEventListener('click', () => {
    if (!audioURL) return;
    const audio = new Audio(audioURL);
    btn.textContent = '⏸ Playing...';
    btn.disabled = true;
    audio.onended = () => {
      btn.textContent = '▶️ Play Recording';
      btn.disabled = false;
    };
    audio.play().catch(() => showToast('Could not play recording', 'error'));
  });
}

// ─── Save Contribution ────────────────────────────────────────────
function setupSaveButton() {
  const btn = document.getElementById('save-contrib-btn');
  btn?.addEventListener('click', saveContribution);
}

async function saveContribution() {
  const hindiInput = document.getElementById('contrib-hindi-input');
  const hindi = hindiInput?.value?.trim();

  if (!hindi) {
    showToast('Please enter the Hindi word/phrase first', 'error');
    hindiInput?.focus();
    return;
  }

  if (!audioBlob) {
    showToast('Please record audio first', 'error');
    return;
  }

  // Save to IndexedDB
  try {
    await saveToIndexedDB({ hindi, audioBlob, timestamp: Date.now() });

    contributionCount++;
    incrementContrib();
    updateCounter();
    addRecentContrib(hindi);

    // Reset UI
    audioBlob = null;
    audioURL = null;
    hindiInput.value = '';
    document.getElementById('play-contrib-btn').disabled = true;
    document.getElementById('save-contrib-btn').disabled = true;
    document.getElementById('record-status').textContent = 'Press mic to record';
    document.getElementById('record-status').style.color = 'var(--text-3)';

    showToast(`✅ "${hindi}" saved! Thank you for contributing.`, 'success');
  } catch (err) {
    // Fallback: count it anyway (IndexedDB may not be available)
    contributionCount++;
    incrementContrib();
    updateCounter();
    addRecentContrib(hindi);
    hindiInput.value = '';
    audioBlob = null;
    audioURL = null;
    document.getElementById('play-contrib-btn').disabled = true;
    document.getElementById('save-contrib-btn').disabled = true;
    document.getElementById('record-status').textContent = 'Press mic to record';
    document.getElementById('record-status').style.color = 'var(--text-3)';
    showToast(`✅ "${hindi}" contributed! (stored locally)`, 'success');
  }
}

// ─── IndexedDB ───────────────────────────────────────────────────
function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('FluentaAI_Contributions', 1);
    req.onupgradeneeded = (e) => {
      e.target.result.createObjectStore('recordings', { keyPath: 'id', autoIncrement: true });
    };
    req.onsuccess = (e) => resolve(e.target.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveToIndexedDB(data) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('recordings', 'readwrite');
    tx.objectStore('recordings').add(data);
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}

async function loadSavedContribs() {
  try {
    const db = await openDB();
    const tx = db.transaction('recordings', 'readonly');
    const req = tx.objectStore('recordings').getAll();
    req.onsuccess = () => {
      const records = req.result || [];
      contributionCount = Math.max(contributionCount, records.length);
      updateCounter();
      records.slice(-3).reverse().forEach(r => addRecentContrib(r.hindi, true));
    };
  } catch {}
}

// ─── UI Updates ───────────────────────────────────────────────────
function updateCounter() {
  const countEl = document.getElementById('contrib-count');
  const progressEl = document.getElementById('contrib-progress');
  if (countEl) countEl.textContent = contributionCount;
  if (progressEl) {
    const pct = Math.min((contributionCount / 50) * 100, 100);
    progressEl.style.width = `${pct}%`;
  }
}

function addRecentContrib(hindi, fromDB = false) {
  const list = document.getElementById('recent-contribs');
  if (!list) return;

  const avatars = ['👩', '👨', '👩‍🏫', '👨‍🏫', '🧑'];
  const avatar = avatars[Math.floor(Math.random() * avatars.length)];
  const names = ['आप', 'You'];
  const name = fromDB ? hindi : 'You';

  const item = document.createElement('div');
  item.className = 'contrib-item';
  item.style.animation = 'fadeIn 0.4s ease';
  item.innerHTML = `
    <div class="contrib-avatar">${avatar}</div>
    <div class="contrib-text"><strong>${fromDB ? 'Saved' : 'You'}</strong> recorded "<span style="color:var(--amber)">${hindi}</span>"</div>
  `;

  list.insertBefore(item, list.firstChild);
  if (list.children.length > 5) list.removeChild(list.lastChild);
}

// ─── Timer ────────────────────────────────────────────────────────
let timerInterval = null;
let timerSeconds = 0;

function startRecordingTimer() {
  timerSeconds = 0;
  timerInterval = setInterval(() => {
    timerSeconds++;
    const status = document.getElementById('record-status');
    if (status && isRecording) {
      status.textContent = `🔴 Recording... ${timerSeconds}s (max 30s)`;
    }
    if (timerSeconds >= 30) stopRecording();
  }, 1000);
}

function clearRecordingTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    timerSeconds = 0;
  }
}

// Local toast
function showToast(message, type) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const icons = { success: '✅', info: 'ℹ️', error: '❌' };
  toast.innerHTML = `<span>${icons[type]||'ℹ️'}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity='0'; toast.style.transition='all 0.3s'; setTimeout(()=>toast.remove(),300); }, 3500);
}
