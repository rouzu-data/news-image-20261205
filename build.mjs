// Builds page.html: an 832x832 broadsheet of exactly 20 verified 5 Dec 2026 stories.
// Layout: dark masthead, 6-KPI strip, three lead cards, a 2x4 secondary grid,
// then a label-free Natural Earth world map and the ALSO ON 5 DECEMBER (12-20) list.
import { writeFileSync } from 'node:fs';
import { WORLD_PATH, project } from './world-map.mjs';

const C = {
  ink: '#15110d', paper: '#fffaf1', sea: '#dfe9e4', land: '#efe3cb',
  red: '#b01e28', navy: '#1d2a3f', blue: '#245a86', green: '#2f6b4f',
  orange: '#bd5a18', purple: '#5f3b8f', teal: '#0e6b6b', plum: '#9c3566',
  olive: '#54731f', brown: '#7d4614', grey: '#3f4650'
};

const heroes = [
  {
    n: '01', cat: 'MIDDLE EAST · CONFLICT', c: C.red,
    head: 'CONFLICTING ACCOUNTS OF F-16 LOSS KEEP HORMUZ ON EDGE',
    sum: 'Iran said on Saturday that an American F-16 was downed near the Strait of Hormuz, with conflicting claims about how. CENTCOM says the pilot ejected and was rescued.',
    why: 'The disputed loss keeps a vital oil chokepoint at the centre of a widening confrontation.',
    src: 'AL JAZEERA 11:29 UTC', art: 'jet'
  },
  {
    n: '02', cat: 'SOUTH ASIA · SECURITY', c: C.green,
    head: 'GUNMEN STORM REKO DIQ MINE; EIGHT KILLED',
    sum: 'Baloch separatists attacked the Barrick co-owned copper-gold project in Balochistan. Eight people, including three foreigners, were killed; seven attackers died in a rescue operation.',
    why: 'The raid hits Pakistan’s biggest mining bet and exposes the security gap around a project meant to reshape its economy.',
    src: 'BBC 07:13 UTC · GUARDIAN 04:46 UTC', art: 'mine'
  },
  {
    n: '03', cat: 'EAST ASIA · DISASTER', c: C.orange,
    head: 'TUNNEL FIRE IN FUJIAN KILLS 26',
    sum: 'A lorry’s tyre caught fire inside a mountain expressway tunnel in Fujian, igniting cargo and trapping vehicles. State media said 26 people died.',
    why: 'One of China’s deadliest road accidents in years puts fresh scrutiny on the safety of its mountain expressways.',
    src: 'BBC 06:05 UTC · GUARDIAN 13:01 UTC', art: 'tunnel'
  }
];

const cards = [
  {
    n: '04', cat: 'EUROPE · SECURITY', c: C.blue, icon: 'eye',
    head: 'MI6 CHIEF WARNS OF CATASTROPHIC AI RISK',
    sum: 'MI6 says AI and Russian cognitive warfare bring war closer.',
    src: 'GUARDIAN 13:49 UTC'
  },
  {
    n: '05', cat: 'AFRICA · DEMOCRACY', c: C.green, icon: 'ballot',
    head: 'GAMBIA VOTES FOR A THIRD BARROW TERM',
    sum: 'Polls closed at 17:00 GMT after a vote shaped by jobs and prices.',
    src: 'AL JAZEERA 08:01 UTC'
  },
  {
    n: '06', cat: 'NORTH AMERICA · JUSTICE', c: C.purple, icon: 'scales',
    head: 'MANGIONE LAWYERS SEEK 25 YEARS',
    sum: 'A Saturday filing argues for 25 years, not life without parole.',
    src: 'BBC 20:46 UTC'
  },
  {
    n: '07', cat: 'SOUTH AMERICA · POLITICS', c: C.plum, icon: 'flag',
    head: 'STONES THROWN AT MACHADO’S CONVOY',
    sum: 'Stones hit Machado’s convoy; no injuries were reported.',
    src: 'AL JAZEERA 17:00 UTC'
  },
  {
    n: '08', cat: 'EUROPE · CONFLICT', c: C.orange, icon: 'drone',
    head: 'DRONE STRIKES CROWD AT ZAPORIZHZHIA TREE',
    sum: 'A drone hit people by the city’s Christmas tree, injuring five.',
    src: 'GUARDIAN 15:56 UTC'
  },
  {
    n: '09', cat: 'MIDDLE EAST · HUMANITARIAN', c: C.teal, icon: 'tent',
    head: 'FLOODS HIT 12 GAZA TENT CAMPS',
    sum: 'Twelve camps flooded, affecting over 4,000 displaced people.',
    src: 'AL JAZEERA 09:27 UTC'
  },
  {
    n: '10', cat: 'NORTH AMERICA · JUSTICE', c: C.grey, icon: 'gavel',
    head: 'FORT HOOD ATTACKER EXECUTED',
    sum: 'Nidal Hasan, who killed 13 in 2009, was executed by firing squad.',
    src: 'BBC 21:48 UTC'
  },
  {
    n: '11', cat: 'OCEANIA · SPORT', c: C.green, icon: 'cricket',
    head: 'SIXERS WIN WBBL TITLE BY ONE WICKET',
    sum: 'Ash Gardner’s all-round display sealed Sydney’s third title.',
    src: 'ABC 10:04 UTC'
  }
];

const briefs = [
  ['12', 'BITCOIN FALLS BELOW $50,000'],
  ['13', 'CAINE PRIZE WINNER CLEARED OF AI CLAIM'],
  ['14', 'KHARKIV CLEARS UP AFTER BOMBING'],
  ['15', 'RUSSIAN TANKER THREATENS JURASSIC COAST'],
  ['16', 'TWO MEN DIE IN CHANNEL CROSSING'],
  ['17', 'SUDAN’S FOOD KITCHENS KEEP MILLIONS FED'],
  ['18', 'HEZBOLLAH VOWS CAMPAIGN TO DEFEND ITSELF'],
  ['19', 'KASHMIR’S FIRST SNOW CLEARS THE SMOG'],
  ['20', 'GREECE SHUTS TAX SITE AFTER CYBER-ATTACK']
];

const kpis = [
  ['26', 'DEAD IN FUJIAN TUNNEL', C.orange],
  ['8', 'KILLED AT REKO DIQ', C.green],
  ['12', 'GAZA CAMPS FLOODED', C.teal],
  ['$48,260', 'BITCOIN’S 3-YEAR LOW', C.blue],
  ['1961', 'PREVIOUS US MILITARY EXECUTION', C.grey],
  ['6', 'CONTINENTS COVERED', C.red]
];

const pins = [
  [1, 56.28, 27.18], [2, 62.8, 28.9], [3, 120.22, 27.33],
  [4, -0.12, 51.5], [5, -15.4, 13.5], [6, -74.0, 40.71],
  [7, -69.74, 9.04], [8, 35.14, 47.84], [9, 34.6, 31.5],
  [10, -97.73, 31.13], [11, 151.21, -33.87]
];

function heroArt(kind) {
  if (kind === 'jet') return `
  <svg viewBox="0 0 260 74" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#20384a"/><stop offset="1" stop-color="#6d8d9b"/></linearGradient></defs>
    <rect width="260" height="74" fill="url(#sky1)"/>
    <circle cx="206" cy="24" r="15" fill="#e9a13b" opacity=".9"/>
    <path d="M0 52 Q40 46 80 51 T160 50 T260 54 V74 H0Z" fill="#123746"/>
    <path d="M0 60 Q50 56 100 60 T210 59 T260 62" fill="none" stroke="#3d6b78" stroke-width="1.2"/>
    <path d="M0 66 Q70 62 130 66 T260 67" fill="none" stroke="#2d5a67" stroke-width="1"/>
    <g transform="translate(62 14) rotate(16)">
      <path d="M0 18 L34 13 L52 4 L58 6 L48 15 L20 24 L8 34 L2 33 L8 23 L0 22Z" fill="#1a1714"/>
      <path d="M18 15 L26 9 L34 9 L30 15Z" fill="#c9bda8"/>
      <path d="M-30 30 Q-6 25 4 21" fill="none" stroke="#e8d6b8" stroke-width="2" stroke-dasharray="3 3" opacity=".7"/>
    </g>
    <g transform="translate(150 48)">
      <path d="M-22 8 L30 8 L37 14 L-28 14Z" fill="#d7d0c2"/>
      <path d="M-8 2 L8 2 L12 8 L-12 8Z" fill="#8c1f1a"/>
      <path d="M-4 2 L-4 -8 M4 2 L4 -8" stroke="#d7d0c2" stroke-width="1.4"/>
      <circle cx="0" cy="-11" r="2" fill="#fff3b0"/>
      <path d="M0 -11 L-40 -34 L40 -34" fill="#fff3b0" opacity=".14"/>
    </g>
    <g fill="#f4e8d0" opacity=".85"><circle cx="98" cy="30" r="1.1"/><circle cx="104" cy="34" r=".9"/><circle cx="112" cy="29" r=".8"/></g>
    <path d="M224 46 l6 -6 l6 6 l-6 6Z" fill="none" stroke="#f4e8d0" stroke-width="1.2"/>
  </svg>`;
  if (kind === 'mine') return `
  <svg viewBox="0 0 260 74" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f0cf96"/><stop offset="1" stop-color="#c98a4b"/></linearGradient></defs>
    <rect width="260" height="74" fill="url(#sky2)"/>
    <circle cx="44" cy="22" r="12" fill="#f9e7b8" opacity=".8"/>
    <path d="M0 42 L38 28 L72 40 L110 26 L148 41 L190 30 L228 42 L260 34 V74 H0Z" fill="#8a6040"/>
    <path d="M0 52 L46 44 L92 53 L140 42 L186 54 L228 46 L260 52 V74 H0Z" fill="#6f4a30"/>
    <g transform="translate(128 8)">
      <path d="M0 0 L-34 50 M0 0 L34 50 M-20 30 L20 30 M-9 13 L9 13" stroke="#1b1712" stroke-width="4" fill="none"/>
      <circle cx="0" cy="0" r="9" fill="none" stroke="#1b1712" stroke-width="3"/>
      <circle cx="0" cy="0" r="2.5" fill="#1b1712"/>
      <path d="M-9 0 L-34 50 L-24 50 L0 9 L24 50 L34 50 L9 0Z" fill="#1b1712" opacity=".18"/>
    </g>
    <g transform="translate(26 52)">
      <rect x="0" y="0" width="30" height="12" fill="#e2d3ba"/><rect x="4" y="-6" width="16" height="6" fill="#b01e28"/>
      <circle cx="7" cy="13" r="4" fill="#1b1712"/><circle cx="24" cy="13" r="4" fill="#1b1712"/>
    </g>
    <g transform="translate(204 55)">
      <rect x="0" y="0" width="28" height="11" fill="#d9c7a7"/><rect x="4" y="-5" width="14" height="5" fill="#2f6b4f"/>
      <circle cx="6" cy="12" r="3.6" fill="#1b1712"/><circle cx="22" cy="12" r="3.6" fill="#1b1712"/>
    </g>
    <g fill="#1b1712">
      <circle cx="92" cy="58" r="2.2"/><path d="M92 60 l-2 8 h4Z"/>
      <circle cx="100" cy="58" r="2.2"/><path d="M100 60 l-2 8 h4Z"/>
      <circle cx="108" cy="58" r="2.2"/><path d="M108 60 l-2 8 h4Z"/>
    </g>
    <path d="M0 66 Q60 62 120 66 T260 66" fill="none" stroke="#4f3422" stroke-width="1"/>
  </svg>`;
  return `
  <svg viewBox="0 0 260 74" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="sky3" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#43342c"/><stop offset="1" stop-color="#1b1714"/></linearGradient></defs>
    <rect width="260" height="74" fill="url(#sky3)"/>
    <path d="M0 20 L34 8 L68 18 L102 4 L140 18 L176 7 L212 17 L260 9 V74 H0Z" fill="#2e2924"/>
    <path d="M46 74 V36 Q46 18 130 18 Q214 18 214 36 V74Z" fill="#14110e"/>
    <path d="M60 74 V40 Q60 27 130 27 Q200 27 200 40 V74Z" fill="#0b0908"/>
    <g>
      <path d="M86 74 Q90 50 110 47 Q118 39 130 42 Q145 40 151 49 Q171 54 174 74Z" fill="#e2641c"/>
      <path d="M100 74 Q104 58 118 55 Q128 48 141 56 Q156 62 159 74Z" fill="#f2a51e"/>
      <path d="M112 74 Q116 64 128 62 Q140 64 145 74Z" fill="#ffe08a"/>
      <path d="M118 40 Q112 26 118 16 M132 40 Q138 28 134 18 M145 42 Q152 30 150 22" stroke="#5b5248" stroke-width="4" fill="none" opacity=".8"/>
    </g>
    <g transform="translate(150 52)">
      <rect x="0" y="0" width="26" height="12" fill="#c9b48e"/><rect x="3" y="-7" width="16" height="7" fill="#b01e28"/>
      <circle cx="6" cy="13" r="3.4" fill="#0b0908"/><circle cx="20" cy="13" r="3.4" fill="#0b0908"/>
    </g>
    <path d="M0 69 H260" stroke="#8d7a5e" stroke-width="2" stroke-dasharray="16 10"/>
    <g fill="#f2a51e"><circle cx="94" cy="26" r="1.2"/><circle cx="168" cy="30" r="1"/><circle cx="182" cy="20" r=".9"/></g>
  </svg>`;
}

function icon(name) {
  const s = 'fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  const m = {
    eye: `<path d="M3 12q9-7 18 0q-9 7-18 0Z" ${s}/><circle cx="12" cy="12" r="3.2" ${s}/>`,
    ballot: `<rect x="4" y="9" width="16" height="11" rx="1" ${s}/><path d="M8 9V6h8v3M8 14l2 2 4-4" ${s}/>`,
    scales: `<path d="M12 3v18M6 6h12M6 6l-3 7h6ZM18 6l-3 7h6ZM8 21h8" ${s}/>`,
    flag: `<path d="M6 21V4M6 5h11l-2 4 2 4H6" ${s}/>`,
    drone: `<circle cx="12" cy="12" r="3" ${s}/><path d="M9.5 9.5L5 5M14.5 9.5L19 5M9.5 14.5L5 19M14.5 14.5L19 19" ${s}/><circle cx="4" cy="4" r="1.8" ${s}/><circle cx="20" cy="4" r="1.8" ${s}/><circle cx="4" cy="20" r="1.8" ${s}/><circle cx="20" cy="20" r="1.8" ${s}/>`,
    tent: `<path d="M3 20L12 5l9 15M8 20l4-7 4 7" ${s}/>`,
    gavel: `<path d="M4 20h9M6 16l6-6M9 5l7 7M14 3l7 7M12 8l-3 3" ${s}/>`,
    cricket: `<circle cx="8" cy="7" r="3" ${s}/><path d="M14 5l7 15M11 12l3 4" ${s}/>`
  };
  return `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">${m[name]}</svg>`;
}

const pinSvg = pins.map(([n, lon, lat]) => {
  const [x, y] = project(lon, lat);
  const lead = n <= 3;
  const r = lead ? 14 : 10;
  const fs = lead ? 14 : 10;
  return `<g>
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${lead ? C.red : C.navy}" stroke="${C.paper}" stroke-width="2.4"/>
    <text x="${x.toFixed(1)}" y="${(y + fs * 0.36).toFixed(1)}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${fs}" fill="#fff">${n}</text>
  </g>`;
}).join('');

const mapSvg = `
<svg viewBox="0 0 1000 394" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
  <rect width="1000" height="394" fill="${C.sea}"/>
  <g fill="${C.land}" stroke="#8d7b5e" stroke-width="1.1" stroke-linejoin="round" fill-rule="evenodd">
    <path d="${WORLD_PATH}"/>
  </g>
  ${pinSvg}
</svg>`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>The World in One Page — 5 December 2026</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#1b1712}
body{font-family:Arial,Helvetica,sans-serif;color:${C.ink};-webkit-font-smoothing:antialiased}
.page{position:relative;width:832px;height:832px;padding:8px 12px;background:radial-gradient(circle at 16% 0%,#fffdf8 0,#f8efdd 44%,#efe2c9 100%);display:flex;flex-direction:column;gap:4px;overflow:hidden}
.topline{height:11px;flex:none;display:flex;justify-content:space-between;align-items:center;font-size:6.2px;letter-spacing:.11em;text-transform:uppercase;border-bottom:1px solid ${C.ink};padding-bottom:2px;font-weight:700;color:#3c342a}
.topline span:nth-child(2){color:${C.red}}
.masthead{height:56px;flex:none;background:linear-gradient(105deg,#1c2436 0%,#3a1620 42%,#6b1220 72%,#2a0b10 100%);border-top:3px solid ${C.red};border-bottom:2px solid ${C.ink};color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 10px;box-shadow:0 2px 0 #15110d}
.mast-side{width:112px;font-size:6.1px;line-height:1.35;letter-spacing:.09em;text-transform:uppercase;color:#e8d9c0;font-weight:700}
.mast-side.right{text-align:right}
.mast-mid{flex:1;text-align:center;line-height:1}
.eyebrow{font-size:6.6px;letter-spacing:.26em;text-transform:uppercase;font-weight:700;color:#f0c14b;margin-bottom:2px}
h1{font-family:Georgia,'Times New Roman',serif;font-size:25px;line-height:1;letter-spacing:-.015em;font-weight:700;text-shadow:0 1px 0 #000}
.tag{display:inline-block;margin-top:3px;background:${C.red};color:#fff;font-size:6.1px;letter-spacing:.11em;text-transform:uppercase;padding:2px 7px;font-weight:700;border:1px solid #e8b7b7}
.kpis{height:40px;flex:none;display:grid;grid-template-columns:repeat(6,1fr);gap:4px}
.kpi{border:1px solid ${C.ink};border-top:3px solid var(--c);background:${C.paper};padding:2px 5px;display:flex;flex-direction:column;justify-content:center;overflow:hidden}
.kpi b{font-family:Georgia,serif;font-size:15.5px;line-height:1;color:var(--c);letter-spacing:-.01em}
.kpi span{font-size:6px;letter-spacing:.045em;text-transform:uppercase;line-height:1.1;margin-top:1px;font-weight:700;color:#2f2820}
.heroes{height:214px;flex:none;display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.hero{border:1.6px solid ${C.ink};background:${C.paper};display:flex;flex-direction:column;position:relative;overflow:hidden;box-shadow:2px 2px 0 ${C.ink}}
.hero-art{height:82px;flex:none;position:relative;border-bottom:1.5px solid ${C.ink};overflow:hidden}
.hero-art svg{width:100%;height:100%;display:block}
.badge{position:absolute;top:4px;left:5px;background:${C.red};color:#fff;font-family:Georgia,serif;font-size:13px;line-height:1;padding:2px 5px;font-weight:700;z-index:2;border:1px solid ${C.ink}}
.cat{position:absolute;top:4px;right:5px;background:${C.paper};border:1px solid ${C.ink};font-size:5.8px;line-height:1;letter-spacing:.06em;padding:2px 4px;text-transform:uppercase;font-weight:700;z-index:2;max-width:64%;text-align:right}
.hero-body{padding:5px 6px;display:flex;flex-direction:column;flex:1;overflow:hidden}
.hero h2{font-family:Georgia,serif;font-size:13.2px;line-height:1.03;letter-spacing:-.01em;margin:0 0 3px}
.hero .sum{font-size:9.4px;line-height:1.22;color:#2b2620}
.why{margin-top:3px;border-top:1px solid ${C.ink};padding-top:2px;font-size:8.8px;line-height:1.2;color:#241f19}
.why b{color:var(--c);letter-spacing:.05em}
.hero .src{margin-top:auto;font-size:6.2px;letter-spacing:.05em;color:#5d5548;border-top:1px dotted #9a8b73;padding-top:2px;text-transform:uppercase;font-weight:700}
.grid{height:236px;flex:none;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(2,1fr);gap:6px}
.card{border:1.4px solid ${C.ink};background:${C.paper};padding:6px 7px;display:flex;flex-direction:column;overflow:hidden;box-shadow:1.5px 1.5px 0 ${C.ink}}
.card-top{height:20px;flex:none;display:flex;align-items:center;justify-content:space-between}
.ico{width:20px;height:20px;background:var(--c);border:1px solid ${C.ink};padding:2px;display:block}
.ico svg{width:100%;height:100%;display:block}
.num{font-family:Georgia,serif;font-size:19px;line-height:1;color:var(--c);font-weight:700}
.card .cat2{font-size:7px;letter-spacing:.07em;font-weight:700;color:var(--c);text-transform:uppercase;line-height:1.1;margin-top:1px}
.card h3{font-family:Georgia,serif;font-size:13.5px;line-height:1.04;margin:2px 0 3px;letter-spacing:-.008em}
.card p{font-size:10.5px;line-height:1.19;color:#2f2921}
.card .src{margin-top:auto;font-size:6.8px;letter-spacing:.045em;color:#6a5f4e;border-top:1px dotted #b7a78b;padding-top:2px;text-transform:uppercase;font-weight:700}
.bottom{height:222px;flex:none;display:grid;grid-template-columns:470px 1fr;gap:6px}
.map-panel,.also{border:1.4px solid ${C.ink};background:${C.paper};display:flex;flex-direction:column;overflow:hidden;box-shadow:1.5px 1.5px 0 ${C.ink}}
.panel-h{height:19px;flex:none;background:${C.navy};color:#f7efdd;display:flex;align-items:center;justify-content:space-between;padding:0 6px;font-size:6.8px;font-weight:700;letter-spacing:.09em;text-transform:uppercase}
.also .panel-h{background:${C.red}}
.key{display:flex;align-items:center;gap:4px;font-size:6.2px;letter-spacing:.05em;color:#e8d9c0}
.key i{display:inline-block;width:7px;height:7px;border-radius:50%;background:${C.red};border:1px solid #fff}
.key i.b{background:${C.navy}}
.map-wrap{flex:1;position:relative;overflow:hidden;background:${C.sea}}
.map-wrap svg{width:100%;height:100%;display:block}
.also-list{flex:1;display:flex;flex-direction:column}
.also-item{flex:1;display:flex;align-items:center;gap:7px;padding:0 8px;border-bottom:1px dotted #b7a78b;overflow:hidden}
.also-item:last-child{border-bottom:0}
.also-item .n{font-family:Georgia,serif;font-size:13px;line-height:1;color:${C.red};font-weight:700;min-width:17px}
.also-item h4{font-size:10.5px;line-height:1.35;font-weight:700;text-transform:uppercase;letter-spacing:.005em}
.footer{height:11px;flex:none;border-top:1.5px solid ${C.ink};display:flex;justify-content:space-between;align-items:center;font-size:6.2px;letter-spacing:.075em;text-transform:uppercase;color:#4a4236;font-weight:700}
.footer span:last-child{color:${C.red}}
</style></head>
<body><div class="page">
  <div class="topline"><span>GLOBAL EDITION · SATURDAY 5 DECEMBER 2026</span><span>NEWS · SPORT · CULTURE · ANALYSIS</span><span>VOL. II · NO. 5</span></div>
  <div class="masthead">
    <div class="mast-side">THE WORLD<br>IN ONE PAGE<br>GLOBAL BROADSHEET</div>
    <div class="mast-mid"><div class="eyebrow">SATURDAY · GLOBAL EDITION</div><h1>5 DECEMBER 2026</h1><div class="tag">20 DATED STORIES • 6 CONTINENTS • ALL TIMES UTC</div></div>
    <div class="mast-side right">ASIA · AFRICA · EUROPE<br>AMERICAS<br>OCEANIA</div>
  </div>
  <div class="kpis">${kpis.map(([n, l, c]) => `<div class="kpi" style="--c:${c}"><b>${n}</b><span>${l}</span></div>`).join('')}</div>
  <div class="heroes">${heroes.map(h => `
    <article class="hero" style="--c:${h.c}">
      <div class="hero-art">${heroArt(h.art)}<div class="badge">${h.n}</div><div class="cat">${h.cat}</div></div>
      <div class="hero-body"><h2>${h.head}</h2><p class="sum">${h.sum}</p><p class="why"><b>WHY IT MATTERS</b> ${h.why}</p><div class="src">${h.src}</div></div>
    </article>`).join('')}</div>
  <div class="grid">${cards.map(c => `
    <article class="card" style="--c:${c.c}">
      <div class="card-top"><span class="ico">${icon(c.icon)}</span><span class="num">${c.n}</span></div>
      <div class="cat2">${c.cat}</div><h3>${c.head}</h3><p>${c.sum}</p><div class="src">${c.src}</div>
    </article>`).join('')}</div>
  <div class="bottom">
    <section class="map-panel">
      <div class="panel-h"><span>WHERE THE DAY HAPPENED</span><span class="key"><i></i>01–03<i class="b"></i>04–11</span></div>
      <div class="map-wrap">${mapSvg}</div>
    </section>
    <section class="also">
      <div class="panel-h"><span>ALSO ON 5 DECEMBER</span><span>(12–20)</span></div>
      <div class="also-list">${briefs.map(([n, h]) => `<div class="also-item"><span class="n">${n}</span><h4>${h}</h4></div>`).join('')}</div>
    </section>
  </div>
  <div class="footer"><span>SOURCES: BBC · THE GUARDIAN · AL JAZEERA · ABC · NPR</span><span>SATURDAY 5 DECEMBER 2026 · UTC</span></div>
</div>
<script>
if (location.search.includes('diag')) {
  const out = [];
  const page = document.querySelector('.page');
  const pr = page.getBoundingClientRect();
  out.push('viewport ' + innerWidth + 'x' + innerHeight);
  out.push('doc ' + document.documentElement.scrollWidth + 'x' + document.documentElement.scrollHeight);
  out.push('page ' + page.scrollWidth + 'x' + page.scrollHeight + ' rect ' + [pr.left,pr.top,pr.right,pr.bottom].map(v=>v.toFixed(1)).join(','));
  for (const el of document.querySelectorAll('.page *')) {
    if (el.closest('svg') && el.tagName.toLowerCase() !== 'svg') continue;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const oy = el.scrollHeight - el.clientHeight, ox = el.scrollWidth - el.clientWidth;
    const txt = [...el.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ').replace(/\\s+/g,' ').trim();
    if (txt && (oy > 1 || ox > 1)) out.push('CLIP .' + el.className + ' [' + txt.slice(0,44) + '] oy' + oy + ' ox' + ox + ' ch' + el.clientHeight + ' sh' + el.scrollHeight + ' cw' + el.clientWidth + ' sw' + el.scrollWidth);
    if (txt) { const q = el.getBoundingClientRect(); if (q.left < pr.left-0.5 || q.right > pr.right+0.5 || q.top < pr.top-0.5 || q.bottom > pr.bottom+0.5) out.push('OUT .' + el.className + ' [' + txt.slice(0,34) + ']'); }
  }
  const blocks = [...document.querySelectorAll('.hero,.card,.kpi,.also-item,.map-panel,.also')];
  const rr = blocks.map(b => [b, b.getBoundingClientRect()]);
  for (let i=0;i<rr.length;i++) for (let j=i+1;j<rr.length;j++) {
    const [bi,a]=rr[i], [bj,c]=rr[j];
    if (bi.contains(bj) || bj.contains(bi)) continue;
    if (a.left < c.right-0.5 && c.left < a.right-0.5 && a.top < c.bottom-0.5 && c.top < a.bottom-0.5) {
      const ni = (bi.querySelector('.n,.num,.badge')||{}).textContent || '';
      const nj = (bj.querySelector('.n,.num,.badge')||{}).textContent || '';
      out.push('OVERLAP .' + bi.className + '#' + ni + ' / .' + bj.className + '#' + nj);
    }
  }
  for (const [b,q] of rr) if (q.left < pr.left-0.5 || q.right > pr.right+0.5 || q.top < pr.top-0.5 || q.bottom > pr.bottom+0.5) out.push('OUTBLOCK .' + b.className + ' t' + q.top.toFixed(1) + ' b' + q.bottom.toFixed(1));
  for (const el of document.querySelectorAll('.hero h2,.hero .sum,.hero .why,.card h3,.card p,.also-item h4,.kpi span')) {
    const range = document.createRange();
    range.selectNodeContents(el);
    const tops = new Set([...range.getClientRects()].filter(r => r.width > 0).map(r => Math.round(r.top)));
    const fs = getComputedStyle(el).fontSize;
    out.push('LINES .' + el.className + ' ' + tops.size + ' @' + fs + ' [' + el.textContent.replace(/\\s+/g, ' ').trim().slice(0, 38) + ']');
  }
  const nums = [...document.querySelectorAll('.badge,.num,.also-item .n')].map(e=>e.textContent.trim());
  out.push('STORY NUMBERS ' + nums.join(','));
  out.push('NUMBER COUNT ' + nums.length);
  document.body.innerHTML = '<pre id="diagout">' + out.join('\\n').replace(/</g,'&lt;') + '</pre>';
  document.title = 'DIAG';
}
</script>
</body></html>`;

writeFileSync(new URL('./page.html', import.meta.url), html);
console.log('wrote page.html', html.length, 'bytes');
