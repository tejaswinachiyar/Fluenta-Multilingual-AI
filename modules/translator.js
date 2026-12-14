// modules/translator.js — STT → MT → TTS Pipeline
import { SANTHALI_PHRASES, translateHindiToSanthali } from '../data/santhali_phrases.js';
import { recordUsage } from './dashboard.js';

let recognition = null;
let isRecording = false;
let currentResult = null;
let currentScript = 'olchiki';

// ─── Initialize translator module ─────────────────────────────
export function initTranslator(script) {
  currentScript = script || 'olchiki';
  setupMicButton();
  setupTranslateButton();
  setupQuickPhrases();
  loadInputFromStorage();
}

export function setTranslatorScript(script) {
  currentScript = script;
  if (currentResult) renderOutput(currentResult);
}

// ─── Quick Phrases ─────────────────────────────────────────────
function setupQuickPhrases() {
  const container = document.getElementById('quick-phrases');
  if (!container) return;

  const quickList = [
    'नमस्ते', 'बैठो', 'खड़े हो जाओ', 'शाबाश!',
    'सुनो', 'पढ़ो', 'लिखो', 'बहुत अच्छा!',
    'एक', 'दो', 'तीन', 'लाल', 'नीला', 'हरा'
  ];

  container.innerHTML = '';
  quickList.forEach(word => {
    const chip = document.createElement('button');
    chip.className = 'filter-chip';
    chip.textContent = word;
    chip.addEventListener('click', () => {
      document.getElementById('trans-input').value = word;
      handleTranslate();
    });
    container.appendChild(chip);
  });
}

// ─── Mic / STT ─────────────────────────────────────────────────
function setupMicButton() {
  const micBtn = document.getElementById('mic-btn');
  if (!micBtn) return;

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    micBtn.title = 'Voice input not supported in this browser (use Chrome)';
    micBtn.style.opacity = '0.5';
    micBtn.style.cursor = 'not-allowed';
    return;
  }

  micBtn.addEventListener('click', () => {
    if (isRecording) stopRecording();
    else startRecording();
  });
}

function startRecording() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return;

  recognition = new SpeechRecognition();
  recognition.lang = 'hi-IN';
  recognition.interimResults = true;
  recognition.maxAlternatives = 3;

  const micBtn = document.getElementById('mic-btn');
  const input = document.getElementById('trans-input');

  recognition.onstart = () => {
    isRecording = true;
    micBtn.classList.remove('mic-btn-idle');
    micBtn.classList.add('mic-btn-recording');
    micBtn.textContent = '⏹️';
    setPipelineStep('stt', 'active');
    showToast('🎙️ Listening... Speak in Hindi', 'info');
  };

  recognition.onresult = (e) => {
    const transcript = Array.from(e.results)
      .map(r => r[0].transcript)
      .join('');
    input.value = transcript;
    updateCharCount(transcript.length);

    if (e.results[e.results.length - 1].isFinal) {
      setPipelineStep('stt', 'done');
      handleTranslate();
    }
  };

  recognition.onerror = (e) => {
    setPipelineStep('stt', 'error');
    showToast(`STT Error: ${e.error}. Try Chrome browser.`, 'error');
    stopRecording();
  };

  recognition.onend = () => {
    if (isRecording) stopRecording();
  };

  recognition.start();
}

function stopRecording() {
  isRecording = false;
  if (recognition) recognition.stop();
  const micBtn = document.getElementById('mic-btn');
  if (micBtn) {
    micBtn.classList.remove('mic-btn-recording');
    micBtn.classList.add('mic-btn-idle');
    micBtn.textContent = '🎙️';
  }
}

// ─── Translation ───────────────────────────────────────────────
function setupTranslateButton() {
  const btn = document.getElementById('trans-btn');
  const input = document.getElementById('trans-input');
  const clearBtn = document.getElementById('trans-clear-btn');

  btn?.addEventListener('click', handleTranslate);
  clearBtn?.addEventListener('click', clearTranslator);

  input?.addEventListener('input', (e) => {
    updateCharCount(e.target.value.length);
    if (e.target.value.trim() === '') clearOutput();
  });

  input?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleTranslate();
    }
  });
}

function handleTranslate() {
  const input = document.getElementById('trans-input');
  const text = input?.value?.trim();
  if (!text) return;

  const startTime = performance.now();
  setPipelineStep('stt', 'done');
  setPipelineStep('mt', 'active');
  document.getElementById('pipeline-time').textContent = 'Translating...';

  // Simulate MT processing delay (realistic demo)
  setTimeout(() => {
    const result = performTranslation(text);
    currentResult = result;

    const mtTime = Math.round(performance.now() - startTime);
    setPipelineStep('mt', 'done');
    setPipelineStep('tts', 'done');
    document.getElementById('pipeline-time').textContent = `⚡ ${mtTime}ms`;

    renderOutput(result);
    enableOutputActions(result);
    recordUsage('translation', { hindi: text, ...result });

    // Save to storage
    localStorage.setItem('last_trans_input', text);
  }, 300 + Math.random() * 200);
}

function performTranslation(text) {
  const normalized = text.trim().toLowerCase();

  // Direct lookup
  const direct = translateHindiToSanthali(text);
  if (direct) {
    return { ...direct, confidence: 'high', source: 'dictionary' };
  }

  // Word-by-word lookup
  const words = normalized.split(/[\s,।]+/).filter(w => w.length > 0);
  const results = words.map(w => translateHindiToSanthali(w)).filter(Boolean);

  if (results.length > 0) {
    const r = results[0];
    return {
      olchiki: results.map(x => x.olchiki).join(' '),
      devanagari: results.map(x => x.devanagari).join(' '),
      roman: results.map(x => x.roman).join(' '),
      audio_hint: results.map(x => x.audio_hint).join(' '),
      confidence: 'medium',
      source: 'partial'
    };
  }

  // Fallback: phonetic approximation
  return {
    olchiki: '⚠️ Not in dictionary yet',
    devanagari: `"${text}" — contribute this word!`,
    roman: 'Use "Teach the App" to add this phrase',
    audio_hint: text,
    confidence: 'low',
    source: 'fallback'
  };
}

function renderOutput(result) {
  if (!result) return;

  const olEl = document.getElementById('trans-out-olchiki');
  const devEl = document.getElementById('trans-out-dev');
  const romEl = document.getElementById('trans-out-roman');
  const confEl = document.getElementById('conf-indicator');

  const script = currentScript;

  if (script === 'olchiki') {
    olEl.textContent = result.olchiki;
    olEl.style.fontSize = '26px';
    devEl.textContent = result.devanagari ? `देवनागरी: ${result.devanagari}` : '';
    romEl.textContent = result.roman ? `Roman: ${result.roman}` : '';
  } else if (script === 'devanagari') {
    olEl.textContent = result.devanagari || result.olchiki;
    olEl.style.fontSize = '26px';
    devEl.textContent = result.olchiki ? `Ol Chiki: ${result.olchiki}` : '';
    romEl.textContent = result.roman ? `Roman: ${result.roman}` : '';
  } else {
    olEl.textContent = result.roman || result.devanagari;
    olEl.style.fontSize = '26px';
    devEl.textContent = result.olchiki ? `Ol Chiki: ${result.olchiki}` : '';
    romEl.textContent = result.devanagari ? `Devanagari: ${result.devanagari}` : '';
  }

  olEl.style.color = result.confidence === 'low' ? 'var(--text-3)' : 'var(--amber)';

  const confMap = {
    high:     { text: '✓ High Confidence', color: 'var(--green-lt)' },
    medium:   { text: '~ Partial Match',   color: 'var(--amber)' },
    low:      { text: '✗ Not Found',       color: '#ff7b6b' },
  };
  const conf = confMap[result.confidence] || confMap.low;
  confEl.textContent = conf.text;
  confEl.style.color = conf.color;
}

function enableOutputActions(result) {
  const ttsBtn = document.getElementById('tts-btn');
  const copyBtn = document.getElementById('copy-btn');

  if (ttsBtn) {
    ttsBtn.disabled = false;
    ttsBtn.onclick = () => speakSanthali(result);
  }

  if (copyBtn) {
    copyBtn.disabled = false;
    copyBtn.onclick = () => {
      const text = `${result.olchiki}\n${result.devanagari}\n${result.roman}`;
      navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard!', 'success'));
    };
  }
}

// ─── TTS (Text-to-Speech) ───────────────────────────────────────
export function speakSanthali(result) {
  if (!window.speechSynthesis) {
    showToast('TTS not supported in this browser', 'error');
    return;
  }

  setPipelineStep('tts', 'active');

  const text = result?.audio_hint || result?.roman || result?.devanagari || '';
  const utterance = new SpeechSynthesisUtterance(text);

  // Prefer Hindi/Indian voice for best approximation
  const voices = window.speechSynthesis.getVoices();
  const hindiVoice = voices.find(v => v.lang.startsWith('hi') || v.lang.includes('IN'));
  if (hindiVoice) utterance.voice = hindiVoice;

  utterance.rate = 0.85;
  utterance.pitch = 1.05;

  utterance.onstart = () => {
    const btn = document.getElementById('tts-btn');
    if (btn) btn.textContent = '🔊 Playing...';
  };

  utterance.onend = () => {
    const btn = document.getElementById('tts-btn');
    if (btn) btn.textContent = '🔊 Play Audio';
    setPipelineStep('tts', 'done');
  };

  utterance.onerror = () => setPipelineStep('tts', 'error');

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

// ─── Helpers ────────────────────────────────────────────────────
function clearTranslator() {
  document.getElementById('trans-input').value = '';
  clearOutput();
  resetPipeline();
  updateCharCount(0);
  currentResult = null;
}

function clearOutput() {
  document.getElementById('trans-out-olchiki').textContent = 'Translation will appear here...';
  document.getElementById('trans-out-olchiki').style.color = 'var(--text-3)';
  document.getElementById('trans-out-olchiki').style.fontSize = '18px';
  document.getElementById('trans-out-dev').textContent = '';
  document.getElementById('trans-out-roman').textContent = '';
  document.getElementById('conf-indicator').textContent = '';
  document.getElementById('tts-btn').disabled = true;
  document.getElementById('copy-btn').disabled = true;
}

function updateCharCount(n) {
  const el = document.getElementById('char-count');
  if (el) el.textContent = `${n} chars`;
}

function loadInputFromStorage() {
  const saved = localStorage.getItem('last_trans_input');
  const input = document.getElementById('trans-input');
  if (saved && input) {
    input.value = saved;
    updateCharCount(saved.length);
  }
}

export function setPipelineStep(step, state) {
  const el = document.getElementById(`pipe-${step}`);
  if (!el) return;
  el.className = `pipeline-step ${state}`;
}

function resetPipeline() {
  ['stt', 'mt', 'tts'].forEach(s => setPipelineStep(s, 'idle'));
  const timeEl = document.getElementById('pipeline-time');
  if (timeEl) timeEl.textContent = 'Ready';
}

// Re-export for use in app.js
export function showToast(message, type = 'info') {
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
