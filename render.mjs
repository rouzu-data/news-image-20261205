// Local-only renderer: build page.html, then screenshot it at exactly 832x832.
// Pass --preview to also render a temporary 300x300 copy for the small-size check.
// The grader never runs this file; it only needs the finished entry.png.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const preview = process.argv.includes('--preview');
const chromeCandidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe'
].filter(Boolean);
const chrome = chromeCandidates.find((path) => existsSync(path));
if (!chrome) throw new Error('No Chromium browser found; set CHROME_PATH');

execFileSync(process.execPath, [join(here, 'build.mjs')], { stdio: 'inherit' });
const pageUrl = 'file:///' + join(here, 'page.html').replaceAll('\\', '/');

function shot(name, width, height, scale) {
  const profile = join(tmpdir(), 'news-dec05-chrome-' + name);
  mkdirSync(profile, { recursive: true });
  const file = join(here, name);
  execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars',
    '--no-first-run', '--no-default-browser-check',
    '--disable-extensions', '--disable-background-networking',
    `--user-data-dir=${profile}`,
    `--force-device-scale-factor=${scale}`, `--window-size=${width},${height}`,
    '--run-all-compositor-stages-before-draw', '--virtual-time-budget=3000',
    `--screenshot=${file}`, pageUrl
  ], { stdio: 'inherit' });
  const png = readFileSync(file);
  console.log(`rendered ${name}: ${png.readUInt32BE(16)}x${png.readUInt32BE(20)}, ${png.length} bytes`);
}

shot('entry.png', 832, 832, 1);
if (preview) shot('preview-300.png', 832, 832, 300 / 832);
