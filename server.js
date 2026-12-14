import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { SANTHALI_PHRASES, translateHindiToSanthali } from './data/santhali_phrases.js';
import { LESSONS } from './data/lessons.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend assets
app.use(express.static(__dirname));

// Ensure directories exist
const UPLOADS_DIR = path.join(__dirname, 'contributions');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const META_FILE = path.join(UPLOADS_DIR, 'metadata.json');
if (!fs.existsSync(META_FILE)) {
  fs.writeFileSync(META_FILE, JSON.stringify([]));
}

// Multer storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '.webm');
  }
});

const upload = multer({ storage });

// ─── API ENDPOINTS ──────────────────────────────────────────────

// GET /api/phrases - Serves all phrasebook categories
app.get('/api/phrases', (req, res) => {
  res.json(SANTHALI_PHRASES);
});

// GET /api/lessons - Serves lessons list
app.get('/api/lessons', (req, res) => {
  res.json(LESSONS);
});

// POST /api/translate - Performs lookup translation on the server
app.post('/api/translate', (req, res) => {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: 'Text parameter is required' });
  }

  const n = text.trim().toLowerCase();
  
  // Direct translation lookup
  const match = translateHindiToSanthali(text);
  if (match) {
    // Find the category key
    let matchedCat = 'greetings';
    for (const [k, cat] of Object.entries(SANTHALI_PHRASES)) {
      if (cat.phrases.some(p => p.hindi.toLowerCase() === match.hindi.toLowerCase())) {
        matchedCat = k;
        break;
      }
    }
    return res.json({
      o: match.olchiki,
      d: match.devanagari,
      r: match.roman,
      a: match.audio_hint,
      conf: 'high',
      cat: matchedCat
    });
  }

  // Word-by-word partial lookup
  const words = n.split(/[\s,।]+/).filter(w => w.length > 1);
  for (const w of words) {
    for (const [k, cat] of Object.entries(SANTHALI_PHRASES)) {
      const found = cat.phrases.find(p => p.hindi.toLowerCase().includes(w) || w.includes(p.hindi.toLowerCase()));
      if (found) {
        return res.json({
          o: found.olchiki,
          d: found.devanagari,
          r: found.roman,
          a: found.audio_hint,
          conf: 'medium',
          cat: k
        });
      }
    }
  }

  // Fallback if not found
  res.json({
    o: '⚠️ ᱚᱞ ᱪᱤᱠᱤ ᱵᱟᱹᱱᱩᱜᱼᱟ',
    d: `"${text}" — contribute this word!`,
    r: 'Use "Teach the App" to add this phrase.',
    a: text,
    conf: 'low',
    cat: 'greetings'
  });
});

// POST /api/contribute - Save audio contribution to disk
app.post('/api/contribute', upload.single('audio'), (req, res) => {
  const { hindi } = req.body;
  const file = req.file;

  if (!hindi || !file) {
    return res.status(400).json({ error: 'Hindi text and audio file are required' });
  }

  try {
    const metadata = JSON.parse(fs.readFileSync(META_FILE, 'utf-8'));
    const entry = {
      id: metadata.length + 1,
      hindi,
      filename: file.filename,
      timestamp: Date.now()
    };
    metadata.push(entry);
    fs.writeFileSync(META_FILE, JSON.stringify(metadata, null, 2));

    res.status(201).json({ success: true, entry });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save contribution metadata' });
  }
});

// GET /api/contributions - Returns all community contributions
app.get('/api/contributions', (req, res) => {
  try {
    const metadata = JSON.parse(fs.readFileSync(META_FILE, 'utf-8'));
    res.json(metadata);
  } catch (err) {
    res.status(500).json({ error: 'Failed to read contributions' });
  }
});

// Serve audio files from contributions directory
app.use('/contributions', express.static(UPLOADS_DIR));

// Fallback to serving index.html for frontend routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n🌿 Fluenta AI Backend Server running at http://localhost:${PORT}\n`);
});
