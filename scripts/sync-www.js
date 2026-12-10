// Copies the game file from the repo root into www/ — the directory
// Capacitor syncs into the Android APK (webDir in capacitor.config.json).
// www/ is generated (gitignored): the repo root stays the single source of
// truth, and the GitHub Actions build regenerates www/ on every run.
// The game itself (index.html) is copied VERBATIM — never edit the game
// file here; changes come from the web artifact (sbq-rbyt-mr-wysyn).
// Usage: node scripts/sync-www.js
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const www = path.join(root, 'www');

fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(www, { recursive: true });
const src = path.join(root, 'index.html');
if (!fs.existsSync(src)) {
  throw new Error('sync-www: missing expected file: index.html');
}
fs.cpSync(src, path.join(www, 'index.html'));
const vox = (fs.readFileSync(path.join(www, 'index.html'), 'utf8').match(/data:audio\/mpeg;base64/g) || []).length;
console.log('sync-www: copied index.html into www/ (' + vox + ' embedded voice clips)');
