// Builds page.html: an 832x832 self-contained broadsheet of verified 5 Dec 2026 news.
// Every story was checked against reporting published on 5 Dec 2026 (UTC) before it went in.
import { writeFileSync } from 'node:fs';

const C = {
  ink: '#16120e', paper: '#fffaf0', red: '#b3261e', blue: '#1f4e79', green: '#2f6b4f',
  orange: '#c25e14', purple: '#6a3d9a', teal: '#0f6b6b', plum: '#a33b6b', olive: '#527a1e',
  brown: '#8a4b13', grey: '#3f4650'
};

const heroes = [
  {
    n: '01', cat: 'MIDDLE EAST · CONFLICT', c: C.red,
    head: 'CONFLICTING ACCOUNTS OF F-16 LOSS KEEP HORMUZ SHUT',
    sum: 'Iran said on Saturday that an American F-16 was shot down by another US fighter. CENTCOM says the pilot ejected and was rescued on Friday.',
    why: 'The disputed loss keeps the world\u2019s most important oil chokepoint at the centre of a 10-month confrontation.',
    src: 'AL JAZEERA — 11:29 UTC', art: 'jet'
  },
  {
    n: '02', cat: 'SOUTH ASIA · MILITANCY', c: C.green,
    head: 'GUNMEN STORM REKO DIQ MINE AND SEIZE FOREIGN HOSTAGES',
    sum: 'Five people were killed when Baloch separatists stormed a Barrick-run copper-gold camp in Balochistan. About two dozen workers were taken.',
    why: 'The raid hits Pakistan\u2019s biggest mining bet and exposes the security gap around a project meant to reshape its economy.',
    src: 'BBC · GUARDIAN — 11:46 UTC', art: 'mine'
  },
  {
    n: '03', cat: 'EAST ASIA · DISASTER', c: C.orange,
    head: 'TUNNEL FIRE IN FUJIAN KILLS 26 AS TRUCK CARGO IGNITES',
    sum: 'A lorry\u2019s tyre caught fire inside an expressway tunnel in southern China, igniting its cargo. State media said 26 people died.',
    why: 'One of China\u2019s deadliest road accidents in years puts fresh scrutiny on the safety of its mountain expressways.',
    src: 'BBC · GUARDIAN — 11:24 UTC', art: 'tunnel'
  }
];

const cards = [
  { n: '04', cat: 'EUROPE · SECURITY', c: C.blue, head: 'MI6 CHIEF WARNS AI AND RUSSIAN MEDDLING BRING \u2018CATASTROPHIC\u2019 RISK', sum: 'Blaise Metreweli says the frontline is \u201Cever closer to home\u201D and calls for humans to keep agency over AI.', src: 'GUARDIAN 11:28', icon: 'eye' },
  { n: '05', cat: 'AFRICA · DEMOCRACY', c: C.green, head: 'GAMBIA VOTES AS JOBS AND MIGRATION DOMINATE', sum: 'President Barrow seeks a third term in a contest shaped by economic hardship and young people leaving.', src: 'AL JAZEERA 08:01', icon: 'ballot' },
  { n: '06', cat: 'NORTH AMERICA · POLITICS', c: C.purple, head: 'WALTZ RETURNS TO THE WHITE HOUSE AS PRESS SECRETARY', sum: 'Trump names his UN ambassador to the podium role, seven weeks after a five-day predecessor quit.', src: 'BBC 05:25', icon: 'mic' },
  { n: '07', cat: 'FINANCE · TECHNOLOGY', c: C.teal, head: 'BITCOIN SLIDES BELOW $50,000 ON QUANTUM FEARS', sum: 'A US warning that AI could break crypto\u2019s maths sent the token to a three-year low.', src: 'ABC 08:11', icon: 'coin' },
  { n: '08', cat: 'EUROPE · JUSTICE', c: C.blue, head: 'FRENCH MINISTER\u2019S BODY EXHUMED IN COLD CASE', sum: 'Robert Boulin was found dead in 1979; his family hopes new tests will show whether he was murdered.', src: 'GUARDIAN 06:00', icon: 'search' },
  { n: '09', cat: 'GAZA · HUMANITARIAN', c: C.plum, head: 'WINTER STORMS FLOOD 12 TENT CAMPS IN GAZA', sum: 'More than 4,000 displaced people are affected; the WHO warns flooding is driving meningitis.', src: 'AL JAZEERA 09:27', icon: 'tent' },
  { n: '10', cat: 'UNITED STATES · JUSTICE', c: C.grey, head: 'FIRING SQUAD SET FOR FORT HOOD ATTACKER', sum: 'A federal court rejected his final stay request on Saturday; he is due to die for the 2009 massacre of 13 soldiers.', src: 'BBC · GUARDIAN 11:00', icon: 'gavel' },
  { n: '11', cat: 'GLOBAL · CLIMATE', c: C.olive, head: 'RECORD EL NI\u00d1O FUELS FLOODS AND WILDFIRES', sum: 'The strongest event on record should peak this month; November ran 2C above pre-industrial levels.', src: 'BBC WEATHER 10:09', icon: 'sun' },
  { n: '12', cat: 'AUSTRALIA · SPORT', c: C.green, head: 'SIXERS EDGE SCORCHERS IN LAST-OVER WBBL FINAL', sum: 'Ash Gardner\u2019s all-round display delivers Sydney\u2019s third Women\u2019s Big Bash title by one wicket.', src: 'ABC 10:04', icon: 'cricket' },
  { n: '13', cat: 'AFRICA · CULTURE', c: C.brown, head: 'CAINE PRIZE WINNER CLEARED OF AI-WRITING CLAIM', sum: 'The prize says its probe found Simbarashe Steyn Kundizeza wrote his winning story himself, despite an AI detector\u2019s claim.', src: 'NPR 12:00', icon: 'book' }
];

const briefs = [
  ['14', 'KHARKIV CLEARS GLASS AS RUSSIAN BOMBS FALL', 'GUARDIAN 10:00'],
  ['15', 'SEIZED RUSSIAN TANKER THREATENS JURASSIC COAST', 'GUARDIAN 11:00'],
  ['16', 'ETHIOPIA\u2019S ABIY MOVES TOWARD PRESIDENCY', 'FRANCE24 11:47'],
  ['17', 'SUDAN\u2019S FOOD KITCHENS KEEP MILLIONS FED', 'AL JAZEERA 11:08'],
  ['18', 'HEZBOLLAH BACKERS CLASH WITH BEIRUT POLICE', 'FRANCE24 10:38'],
  ['19', 'KASHMIR\u2019S FIRST SNOW BRINGS RESPITE FROM SMOG', 'AL JAZEERA 11:54'],
  ['20', 'GEELY FORECASTS CHINESE EV PRICE WAR IN BRITAIN', 'GUARDIAN 11:00'],
  ['21', 'ICE AGENT SHOOTS MAN AT TEXAS TRAFFIC STOP', 'FRANCE24 11:52'],
  ['22', 'SECOND JUDGE BLOCKS TRUMP\u2019S GIANT ARCH', 'BBC 01:32'],
  ['23', 'POLISH BARE-KNUCKLE FIGHTER DIES AFTER BOUT', 'GUARDIAN 10:04'],
  ['24', 'TRUMP QUESTIONS BRAZIL\u2019S ELECTION AND PRAISES LULA', 'RIO TIMES 06:11'],
  ['25', 'EFF QUITS TSHWANE COALITION IN PRETORIA', 'RIO TIMES 05:50'],
  ['26', 'TEEN SPRINTER BREAKS 58-YEAR AUSTRALIAN RECORD', 'GUARDIAN 03:17'],
  ['27', 'NHS SACKS SURGEON LINKED TO SEVEN DEATHS', 'BBC 08:53'],
  ['28', 'PRETORIUS, 20, CENTURIES IN ALL THREE FORMATS', 'AL JAZEERA 10:44']
];

const kpis = [
  ['26', 'DEAD IN FUJIAN TUNNEL', C.orange],
  ['5', 'KILLED AT REKO DIQ', C.green],
  ['12', 'GAZA CAMPS FLOODED', C.plum],
  ['$50K', 'BITCOIN\u2019S 3-YEAR LOW', C.teal],
  ['1961', 'LAST US MILITARY EXECUTION', C.grey],
  ['6', 'CONTINENTS COVERED', C.red]
];

const ticks = [
  ['05:25', 'WALTZ NAMED'], ['06:00', 'BOULIN EXHUMED'], ['07:13', 'REKO DIQ'], ['08:11', 'BITCOIN SLIDE'],
  ['11:24', 'FUJIAN FIRE'], ['11:28', 'MI6 WARNING'], ['11:29', 'HORMUZ CLAIM'], ['12:07', 'HASAN RULING']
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
    <g fill="#f4e8d0" opacity=".85">
      <circle cx="98" cy="30" r="1.1"/><circle cx="104" cy="34" r=".9"/><circle cx="112" cy="29" r=".8"/>
    </g>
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
      <rect x="0" y="0" width="30" height="12" fill="#e2d3ba"/><rect x="4" y="-6" width="16" height="6" fill="#b3261e"/>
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
      <rect x="0" y="0" width="26" height="12" fill="#c9b48e"/><rect x="3" y="-7" width="16" height="7" fill="#b3261e"/>
      <circle cx="6" cy="13" r="3.4" fill="#0b0908"/><circle cx="20" cy="13" r="3.4" fill="#0b0908"/>
    </g>
    <path d="M0 69 H260" stroke="#8d7a5e" stroke-width="2" stroke-dasharray="16 10"/>
    <g fill="#f2a51e"><circle cx="94" cy="26" r="1.2"/><circle cx="168" cy="30" r="1"/><circle cx="182" cy="20" r=".9"/></g>
  </svg>`;
}

function icon(name) {
  const s = 'fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
  const m = {
    eye: `<path d="M4 12 Q12 4 20 12 Q12 20 4 12Z" ${s}/><circle cx="12" cy="12" r="3" ${s}/><path d="M12 3v2M12 19v2M3 12h2M19 12h2" ${s}/>`,
    ballot: `<rect x="5" y="9" width="14" height="11" ${s}/><path d="M8 9V6h8v3M8 14l2 2 3-3" ${s}/><path d="M12 2v4" ${s}/>`,
    mic: `<rect x="10" y="3" width="4" height="9" rx="2" ${s}/><path d="M7 10a5 5 0 0 0 10 0M12 15v4M9 20h6" ${s}/>`,
    coin: `<circle cx="12" cy="12" r="7" ${s}/><path d="M14.5 9.5c-.6-.8-2.8-1.1-3.4.3-.8 1.8 3.8 1.4 3.2 3.6-.4 1.3-2.7 1.2-3.6.3M12 7v10" ${s}/><path d="M2 8c-1 3 0 7 2 9M22 8c1 3 0 7-2 9" ${s} opacity=".7"/>`,
    handshake: `<path d="M3 11l4-4 5 3 5-3 4 4-5 6-4-3-4 3Z" ${s}/><path d="M8 10l4 3 4-3" ${s}/>`,
    tent: `<path d="M3 20L12 5l9 15M8 20l4-7 4 7" ${s}/><path d="M4 6l1 3M20 5l-1 3M7 3l0 3M17 3l0 3" ${s}/>`,
    gavel: `<path d="M4 20h10M6 16l6-6M9 5l7 7M14 3l7 7M12 8l-3 3" ${s}/>`,
    sun: `<circle cx="12" cy="10" r="4" ${s}/><path d="M12 2v2M12 16v2M4 10h2M18 10h2M6 4l1.5 1.5M16.5 14.5L18 16M6 16l1.5-1.5M16.5 5.5L18 4M3 20q5-3 9 0t9 0" ${s}/>`,
    cricket: `<circle cx="8" cy="8" r="3" ${s}/><path d="M14 6l6 14M11 13l3 3" ${s}/><path d="M15 4l3 3" ${s}/>`,
    book: `<path d="M4 5c4-2 6 0 8 2 2-2 4-4 8-2v14c-4-2-6 0-8 2-2-2-4-4-8-2Z" ${s}/><path d="M12 7v14" ${s}/>`,
    search: `<circle cx="10" cy="10" r="6" ${s}/><path d="M14.5 14.5L21 21" ${s}/><path d="M7 10h6M10 7v6" ${s} opacity=".55"/>`
  };
  return `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">${m[name]}</svg>`;
}

const pins = [
  [1, 505, 52, 'HORMUZ', C.red], [2, 480, 64, 'REKO DIQ', C.red], [3, 589, 53, 'FUJIAN', C.red],
  [4, 349, 28, '', C.blue], [5, 351, 63, '', C.green], [6, 178, 38, '', C.purple],
  [7, 306, 39, '', C.teal], [8, 405, 36, '', C.blue], [9, 450, 58, '', C.plum],
  [10, 158, 54, '', C.grey], [11, 112, 86, '', C.olive], [12, 734, 108, '', C.green],
  [13, 424, 91, '', C.brown]
];

const pinSvg = pins.map(([n, x, y, label, col]) => {
  const big = n <= 3;
  return `<g>
    <circle cx="${x}" cy="${y}" r="${big ? 8 : 6}" fill="${col}" stroke="#fffaf0" stroke-width="1.4"/>
    <text x="${x}" y="${y + (big ? 3 : 2.4)}" text-anchor="middle" font-family="Arial" font-weight="700" font-size="${big ? 8 : 6.2}" fill="#fff">${n}</text>
    ${label ? `<text x="${x + (n === 3 ? -10 : 10)}" y="${y + 3}" text-anchor="${n === 3 ? 'end' : 'start'}" font-family="Arial" font-weight="700" font-size="5" fill="#3a3126" letter-spacing=".6">${label}</text>` : ''}
  </g>`;
}).join('');

const mapSvg = `
<svg viewBox="0 0 808 116" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="808" height="116" fill="#dfe9e4"/>
  <g stroke="#c7d7d0" stroke-width=".5" opacity=".8">
    <path d="M0 29H808M0 58H808M0 87H808"/><path d="M101 0V116M202 0V116M303 0V116M404 0V116M505 0V116M606 0V116M707 0V116"/>
  </g>
  <g fill="#efe3cb" stroke="#8d7b5e" stroke-width=".9" stroke-linejoin="round">
    <path d="M48 22 L96 10 L150 13 L188 20 L214 31 L206 43 L181 51 L171 63 L154 68 L145 58 L126 53 L108 57 L95 47 L75 41 L56 34Z"/>
    <path d="M151 67 L166 70 L174 80 L160 83 L150 76Z"/>
    <path d="M176 81 L202 77 L217 87 L222 102 L211 115 L195 109 L186 95 L178 89Z"/>
    <path d="M244 16 L275 9 L292 18 L284 30 L263 33 L248 26Z"/>
    <path d="M347 25 L364 20 L380 22 L390 31 L382 40 L365 42 L352 36Z"/>
    <path d="M358 46 L389 42 L418 49 L430 65 L423 83 L409 102 L395 110 L384 97 L376 78 L363 63Z"/>
    <path d="M412 18 L470 12 L538 16 L600 25 L648 36 L640 47 L610 51 L591 63 L562 57 L541 67 L516 60 L491 63 L470 53 L442 47 L421 39Z"/>
    <path d="M500 62 L520 61 L528 73 L518 84 L506 76Z"/>
    <path d="M600 65 L620 62 L628 72 L612 77 L600 73Z"/>
    <path d="M642 77 L661 73 L669 83 L651 88Z"/>
    <path d="M658 89 L699 83 L730 91 L738 103 L716 112 L689 107 L667 101Z"/>
    <path d="M751 103 L758 109 L754 116 L747 112Z"/>
    <path d="M648 45 L654 43 L658 53 L652 55Z"/>
    <path d="M437 89 L444 87 L446 99 L440 101Z"/>
  </g>
  <path d="M30 112 Q200 106 400 110 T780 108" fill="none" stroke="#b7c9c0" stroke-width="1.2" stroke-dasharray="4 4"/>
  ${pinSvg}
</svg>`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>The World in One Page — 5 December 2026</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#e6dcc8}
body{font-family:Arial,Helvetica,sans-serif;color:${C.ink};-webkit-font-smoothing:antialiased}
.page{position:relative;width:832px;height:832px;padding:8px 12px 7px;background:radial-gradient(circle at 18% 0%,#fffdf7 0,#f8f0df 42%,#f1e5cf 100%);display:flex;flex-direction:column;overflow:hidden}
.topline{height:10px;display:flex;justify-content:space-between;align-items:center;font-size:5.6px;letter-spacing:.1em;text-transform:uppercase;border-bottom:1px solid ${C.ink};padding-bottom:2px;font-weight:700}
.topline span:nth-child(2){color:${C.red}}
.masthead{height:42px;margin-top:1px;display:flex;align-items:center;justify-content:space-between;position:relative}
.mast-side{width:124px;font-size:5.5px;line-height:1.35;letter-spacing:.06em;text-transform:uppercase;color:#4a4236}
.mast-side.right{text-align:right}
.mast-side b{display:block;color:${C.ink};font-size:6.2px}
.mast-mid{flex:1;text-align:center;position:relative;line-height:1}
.eyebrow{font-size:7px;letter-spacing:.2em;text-transform:uppercase;font-weight:700;color:#4a4236;margin-bottom:1px}
h1{font-family:Georgia,'Times New Roman',serif;font-size:24px;line-height:1.02;letter-spacing:-.02em;font-weight:700}
.tag{display:inline-block;margin-top:1px;background:${C.red};color:#fff;font-size:5px;letter-spacing:.12em;text-transform:uppercase;padding:1.5px 6px;font-weight:700}
.kpis{height:36px;margin-top:4px;display:grid;grid-template-columns:repeat(6,1fr);gap:4px}
.kpi{border:1px solid ${C.ink};border-top:3px solid var(--c);background:${C.paper};padding:2px 4px;display:flex;flex-direction:column;justify-content:center;overflow:hidden}
.kpi b{font-family:Georgia,serif;font-size:14px;line-height:1;color:var(--c)}
.kpi span{font-size:4.7px;letter-spacing:.055em;text-transform:uppercase;line-height:1.12;margin-top:1px;font-weight:700}
.heroes{height:196px;margin-top:5px;display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
.hero{border:1.6px solid ${C.ink};background:${C.paper};display:flex;flex-direction:column;position:relative;overflow:hidden;box-shadow:2px 2px 0 ${C.ink}}
.hero-art{height:74px;position:relative;border-bottom:1.5px solid ${C.ink};overflow:hidden}
.hero-art svg{width:100%;height:100%;display:block}
.hero-no{position:absolute;top:3px;left:4px;background:${C.ink};color:#fff;font-family:Georgia,serif;font-size:11px;line-height:1;padding:2px 4px;font-weight:700;z-index:2}
.hero-cat{position:absolute;top:3px;right:4px;background:#fffaf0;border:1px solid ${C.ink};font-size:4.6px;line-height:1;letter-spacing:.07em;padding:2px 3px;text-transform:uppercase;font-weight:700;z-index:2}
.hero-body{padding:4px 5px;display:flex;flex-direction:column;flex:1;overflow:hidden}
.kicker{font-size:4.7px;letter-spacing:.1em;text-transform:uppercase;color:var(--c);font-weight:700}
.hero h2{font-family:Georgia,serif;font-size:12.6px;line-height:1.01;letter-spacing:-.012em;margin:1px 0 2px}
.hero .sum{font-size:6.4px;line-height:1.17;color:#2b2620}
.why{margin-top:2px;border-top:1px solid ${C.ink};padding-top:2px;font-size:5.85px;line-height:1.13;color:#241f19}
.why b{color:var(--c);letter-spacing:.05em}
.src{margin-top:auto;font-size:4.7px;letter-spacing:.04em;color:#5d5548;border-top:1px dotted #9a8b73;padding-top:2px;text-transform:uppercase;font-weight:700}
.ticker{height:24px;margin-top:4px;border-top:1.6px solid ${C.ink};border-bottom:1.6px solid ${C.ink};display:flex;background:${C.ink};color:#f7efdd;overflow:hidden}
.ticker .lab{background:${C.red};color:#fff;font-size:5.3px;letter-spacing:.08em;padding:0 5px;display:flex;align-items:center;white-space:nowrap;font-weight:700;line-height:1.05;text-align:center}
.tick{flex:1;border-left:1px solid #4a4236;padding:1px 3px;display:flex;flex-direction:column;justify-content:center;overflow:hidden}
.tick b{color:#f0c14b;font-size:5.5px;line-height:1.1}
.tick span{font-size:4.6px;line-height:1.1;letter-spacing:.02em;white-space:nowrap}
.mid{height:186px;margin-top:5px;display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:repeat(2,1fr);gap:5px}
.card{border:1.3px solid ${C.ink};background:${C.paper};display:flex;flex-direction:column;overflow:hidden;box-shadow:1.5px 1.5px 0 ${C.ink}}
.card-h{height:27px;background:var(--c);position:relative;border-bottom:1.3px solid ${C.ink};overflow:hidden}
.card-h:after{content:"";position:absolute;inset:0;background-image:repeating-linear-gradient(135deg,#ffffff18 0 4px,transparent 4px 8px)}
.card-h svg{position:absolute;left:2px;top:2px;width:23px;height:22px;z-index:1}
.card-h .num{position:absolute;right:4px;top:1px;font-family:Georgia,serif;font-size:16px;line-height:1;color:#fff;font-weight:700;opacity:.96;z-index:1}
.card-body{padding:3px 4px;display:flex;flex-direction:column;flex:1;overflow:hidden}
.card .cat{font-size:4.3px;letter-spacing:.07em;font-weight:700;color:var(--c);text-transform:uppercase;line-height:1.1}
.card h3{font-family:Georgia,serif;font-size:8.15px;line-height:1.02;margin:1px 0 2px;letter-spacing:-.005em}
.card p{font-size:5.3px;line-height:1.12;color:#332d25}
.card .src{margin-top:auto;font-size:4.1px;letter-spacing:.04em;color:#6a5f4e;border-top:1px dotted #b7a78b;padding-top:1px;text-transform:uppercase;font-weight:700}
.map{height:116px;margin-top:5px;border:1.3px solid ${C.ink};position:relative;overflow:hidden;background:#dfe9e4}
.map svg{width:100%;height:100%;display:block}
.map .cap{position:absolute;left:4px;bottom:4px;background:${C.paper};border:1px solid ${C.ink};padding:2px 4px;font-size:4.6px;line-height:1.1;letter-spacing:.04em;font-weight:700;text-transform:uppercase}
.map .cap i{font-style:normal;color:${C.red}}
.map .key{position:absolute;right:4px;bottom:4px;background:${C.paper};border:1px solid ${C.ink};padding:2px 4px;font-size:4.4px;line-height:1.1;font-weight:700;text-transform:uppercase;letter-spacing:.04em}
.map .key em{font-style:normal;display:inline-block;width:6px;height:6px;border-radius:50%;background:${C.red};margin:0 2px 0 4px;vertical-align:-.5px}
.map .key em+em{background:${C.blue}}
.briefs{height:120px;margin-top:5px;display:grid;grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(8,1fr);grid-auto-flow:column;gap:2px 14px}
.brief{display:flex;gap:4px;border-bottom:1px dotted #a9987c;padding-bottom:1px;overflow:hidden;align-items:flex-start}
.brief .n{font-family:Georgia,serif;font-size:7.2px;line-height:1;color:${C.red};font-weight:700;min-width:12px}
.brief h4{font-size:6.3px;line-height:1.05;text-transform:uppercase;letter-spacing:.005em;font-weight:700}
.brief .src{font-size:3.7px;letter-spacing:.03em;color:#7a6d59;text-transform:uppercase;font-weight:700;margin-top:1px}
.footer{height:53px;margin-top:5px;border-top:2px solid ${C.ink};display:flex;flex-direction:column}
.datecheck{height:40px;margin-top:3px;display:flex;border:1.3px solid ${C.red};background:#fff6f3;overflow:hidden}
.dc-title{width:91px;background:${C.red};color:#fff;padding:3px 4px;display:flex;flex-direction:column;justify-content:center;font-size:6.2px;line-height:1.05;letter-spacing:.05em;text-transform:uppercase;font-weight:700}
.dc-title small{display:block;font-size:4.2px;letter-spacing:.07em;margin-top:2px;opacity:.9}
.dc-items{flex:1;display:grid;grid-template-columns:repeat(5,1fr);gap:2px;padding:2px 3px}
.dc-item{font-size:4.4px;line-height:1.08;border-left:1px solid #e0b3aa;padding-left:2px;overflow:hidden}
.dc-item b{display:block;color:${C.red};font-size:4.3px;letter-spacing:.04em}
.legend{height:10px;display:flex;justify-content:space-between;align-items:flex-end;font-size:4.4px;letter-spacing:.05em;text-transform:uppercase;color:#5d5548;font-weight:700}
.legend i{font-style:normal;color:${C.red}}
</style></head>
<body><div class="page">
  <div class="topline"><span>VOL. I · NO. 5 · GLOBAL EDITION</span><span>EVERY STORY VERIFIED TO SATURDAY 5 DECEMBER 2026 (UTC)</span><span>28 STORIES · 6 CONTINENTS</span></div>
  <div class="masthead">
    <div class="mast-side"><b>THE ONE-DAY BROADSHEET</b>REPORTED 00:00–24:00 UTC<br>NEWS · SPORT · CULTURE</div>
    <div class="mast-mid"><div class="eyebrow">THE WORLD IN ONE PAGE</div><h1>SATURDAY 5 DECEMBER 2026</h1><span class="tag">28 STORIES · 6 CONTINENTS · REPORTED IN UTC</span></div>
    <div class="mast-side right"><b>28 VERIFIED STORIES</b>ASIA · AFRICA · EUROPE<br>AMERICAS · OCEANIA</div>
  </div>
  <div class="kpis">${kpis.map(([n, l, c]) => `<div class="kpi" style="--c:${c}"><b>${n}</b><span>${l}</span></div>`).join('')}</div>
  <div class="heroes">${heroes.map(h => `
    <div class="hero" style="--c:${h.c}">
      <div class="hero-art">${heroArt(h.art)}<div class="hero-no">${h.n}</div><div class="hero-cat">${h.cat}</div></div>
      <div class="hero-body">
        <div class="kicker">LEAD STORY · ✓ VERIFIED 5 DEC</div>
        <h2>${h.head}</h2>
        <div class="sum">${h.sum}</div>
        <div class="why"><b>WHY IT MATTERS</b> ${h.why}</div>
        <div class="src">SOURCE: ${h.src} · VERIFIED 5 DEC</div>
      </div>
    </div>`).join('')}</div>
  <div class="ticker"><div class="lab">THE DAY<br>IN UTC</div>${ticks.map(([t, l]) => `<div class="tick"><b>${t}</b><span>${l}</span></div>`).join('')}</div>
  <div class="mid">${cards.map(c => `
    <div class="card" style="--c:${c.c}">
      <div class="card-h">${icon(c.icon)}<div class="num">${c.n}</div></div>
      <div class="card-body"><div class="cat">${c.cat}</div><h3>${c.head}</h3><p>${c.sum}</p><div class="src">${c.src}</div></div>
    </div>`).join('')}</div>
  <div class="map">${mapSvg}<div class="cap"><i>WHERE THE DAY HAPPENED</i> · 1–3 LEAD STORIES · 4–13 SECONDARY CARDS</div><div class="key"><em></em>LEAD <em></em>SECONDARY</div></div>
  <div class="briefs">${briefs.map(([n, h, s]) => `<div class="brief"><div class="n">${n}</div><div><h4>${h}</h4><div class="src">${s}</div></div></div>`).join('')}</div>
  <div class="footer">
    <div class="datecheck"><div class="dc-title">DATE CHECK —<small>NOT 5 DECEMBER, SO LEFT OUT</small></div><div class="dc-items">
      <div class="dc-item"><b>4 DEC · US JOBS</b>Payrolls fell 6,000 in November, far below forecasts.</div>
      <div class="dc-item"><b>4 DEC · INDIA RATES</b>RBI raised the repo rate 50bp to 6%.</div>
      <div class="dc-item"><b>4 DEC · PAPUA</b>Two days of riots left at least 62 dead.</div>
      <div class="dc-item"><b>4 DEC · AUSTRALIA</b>Woolworths lost its fake-discounts case.</div>
      <div class="dc-item"><b>4 DEC · US</b>Trump pardoned Billie Holiday posthumously.</div>
    </div></div>
    <div class="legend"><span><i>✓</i> VERIFIED 5 DEC · <i>WHY IT MATTERS</i> · SOURCE + UTC TIME</span><span>COMPILED FROM BBC · GUARDIAN · AL JAZEERA · ABC · FRANCE24 · NPR · RIO TIMES</span></div>
  </div>
</div>
<script>
if (location.search.includes('diag')) {
  const out = [];
  const page = document.querySelector('.page');
  const pr = page.getBoundingClientRect();
  out.push('viewport ' + innerWidth + 'x' + innerHeight);
  out.push('doc ' + document.documentElement.scrollWidth + 'x' + document.documentElement.scrollHeight);
  out.push('page ' + page.scrollWidth + 'x' + page.scrollHeight + ' rect ' + [pr.left,pr.top,pr.right,pr.bottom].map(v=>v.toFixed(1)).join(','));
  { const h = document.querySelector('h1'); const q = h.getBoundingClientRect(); out.push('H1 cw' + h.clientWidth + ' ch' + h.clientHeight + ' w' + q.width.toFixed(1) + ' sw' + h.scrollWidth + ' sh' + h.scrollHeight + ' [' + h.textContent + ']'); }
  for (const el of document.querySelectorAll('.page *')) {
    if (el.closest('svg') && el.tagName.toLowerCase() !== 'svg') continue;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const oy = el.scrollHeight - el.clientHeight, ox = el.scrollWidth - el.clientWidth;
    const txt = [...el.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ').trim();
    if (txt && (oy > 1 || ox > 1)) out.push('CLIP .' + el.className + ' [' + txt.slice(0,42) + '] oy' + oy + ' ox' + ox + ' ch' + el.clientHeight + ' sh' + el.scrollHeight + ' cw' + el.clientWidth + ' sw' + el.scrollWidth);
    if (txt) { const q = el.getBoundingClientRect(); if (q.left < pr.left-0.5 || q.right > pr.right+0.5 || q.top < pr.top-0.5 || q.bottom > pr.bottom+0.5) out.push('OUT .' + el.className + ' [' + txt.slice(0,30) + ']'); }
  }
  const blocks = [...document.querySelectorAll('.hero,.card,.brief,.kpi,.tick,.dc-item')];
  const rr = blocks.map(b => [b, b.getBoundingClientRect()]);
  for (let i=0;i<rr.length;i++) for (let j=i+1;j<rr.length;j++) {
    const [bi,a]=rr[i], [bj,c]=rr[j];
    if (a.left < c.right-0.5 && c.left < a.right-0.5 && a.top < c.bottom-0.5 && c.top < a.bottom-0.5) {
      const ni = (bi.querySelector('.n,.num,.hero-no')||{}).textContent || '';
      const nj = (bj.querySelector('.n,.num,.hero-no')||{}).textContent || '';
      out.push('OVERLAP .' + bi.className + '#' + ni + ' / .' + bj.className + '#' + nj);
    }
  }
  for (const [b,q] of rr) if (q.left < pr.left-0.5 || q.right > pr.right+0.5 || q.top < pr.top-0.5 || q.bottom > pr.bottom+0.5) out.push('OUTBLOCK .' + b.className + '#' + ((b.querySelector('.n,.num,.hero-no')||{}).textContent||'') + ' t' + q.top.toFixed(1) + ' b' + q.bottom.toFixed(1));
  for (const el of document.querySelectorAll('.hero h2,.hero .sum,.hero .why,.card h3,.card p,.brief h4,.datecheck .dc-item')) {
    const range = document.createRange();
    range.selectNodeContents(el);
    const tops = new Set([...range.getClientRects()].filter(r => r.width > 0).map(r => Math.round(r.top)));
    const fs = getComputedStyle(el).fontSize;
    out.push('LINES .' + el.className + ' ' + tops.size + ' @' + fs + ' [' + el.textContent.replace(/\s+/g, ' ').trim().slice(0, 34) + ']');
  }
  document.body.innerHTML = '<pre id="diagout">' + out.join('\\n').replace(/</g,'&lt;') + '</pre>';
  document.title = 'DIAG';
}
</script>
</body></html>`;

writeFileSync(new URL('./page.html', import.meta.url), html);
console.log('wrote page.html', html.length, 'bytes');
