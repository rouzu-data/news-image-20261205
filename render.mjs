// Local-only renderer: build page.html, then screenshot it at exactly 832x832.
// The grader never runs this file; it only needs the finished entry.png.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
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
const profile = join(tmpdir(), 'news-dec05-chrome');
mkdirSync(profile, { recursive: true });
const pageUrl = 'file:///' + join(here, 'page.html').replaceAll('\\', '/');
execFileSync(chrome, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars',
  '--no-first-run', '--no-default-browser-check',
  '--disable-extensions', '--disable-background-networking',
  `--user-data-dir=${profile}`,
  '--force-device-scale-factor=1', '--window-size=832,832',
  '--run-all-compositor-stages-before-draw', '--virtual-time-budget=3000',
  `--screenshot=${join(here, 'entry.png')}`, pageUrl
], { stdio: 'inherit' });

const png = readFileSync(join(here, 'entry.png'));
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
console.log(`rendered entry.png: ${width}x${height}, ${png.length} bytes`);
