// Nursing 2nd Year Lab — textbook-মানের লেবেলযুক্ত 2D SVG মেডিকেল ইলাস্ট্রেশন
// Nervous / Endocrine / Lymphatic / Eye-Ear — সব কোডে আঁকা SVG, কোনো বাইরের ছবি নয়।
// বিন্যাস: বড় স্পষ্ট আকৃতি, ডানদিকে সাদা লেবেল-চিপ, মোটা leader line, কম anno।
(function(){
'use strict';
const F = "font-family:'Hind Siliguri','Noto Sans Bengali',sans-serif";
const HALO = "paint-order:stroke;stroke:#fffdf6;stroke-width:3.5px;stroke-linejoin:round";

/* ---------- shared helpers ---------- */
// নম্বর badge (r=15)
const badge = (x,y,n)=>`<g class="svgBadge"><circle cx="${x}" cy="${y}" r="15" fill="#0f766e" stroke="#fff" stroke-width="3.5"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" style="${F}">${n}</text></g>`;

// দুই লাইনের প্রধান লেবেল: বাংলা 16px bold গাঢ় + English 12.5px
const lab = (x,y,bn,en,anchor='start')=>
 `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="16" font-weight="800" fill="#17252b" style="${F}">${bn}</text>`+
 `<text x="${x}" y="${y+17}" text-anchor="${anchor}" font-size="12.5" font-weight="700" fill="#546e7a" style="${F}">${en}</text>`;

// সাদা লেবেল-চিপ: badge + বাংলা/English (ডান কলামে ব্যবহারের জন্য)
const chip = (x,y,w,n,bn,en,c='#0f766e',h=52)=>
 `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#ffffff" fill-opacity="0.96" stroke="${c}" stroke-width="2.2"/>`+
 badge(x+21,y+h/2,n)+lab(x+43,y+h/2-3,bn,en);

// সহায়ক লেবেল — কমপক্ষে 12px, সাদা halo যাতে আকৃতির ওপরেও পড়া যায়
const anno = (x,y,t,anchor='start',size=12.5)=>
 `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${Math.max(12,size)}" font-weight="700" fill="#455a64" style="${F};${HALO}">${t}</text>`;

// মোটা স্পষ্ট leader line: অঙ্গের গায়ে সাদা-ঘেরা বিন্দু
const leader = (x1,y1,x2,y2,c='#607d8b')=>
 `<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="#fffdf6" stroke-width="5" stroke-linecap="round"/>`+
 `<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`+
 `<circle cx="${x1}" cy="${y1}" r="4.2" fill="${c}" stroke="#fff" stroke-width="2"/>`;

// সূক্ষ্ম stipple টেক্সচার (নির্ধারিত seed — প্রতিবার একই ছবি)
function stipple(cx,cy,rx,ry,n,color,r=1.2,op=0.35,seed=7){
  let s=seed*9973+11, out='';
  const rnd=()=>{ s=(s*1103515245+12345)%2147483648; return s/2147483648; };
  for(let i=0;i<n;i++){
    const a=rnd()*Math.PI*2, d=Math.sqrt(rnd())*0.92;
    out+=`<circle cx="${(cx+Math.cos(a)*rx*d).toFixed(1)}" cy="${(cy+Math.sin(a)*ry*d).toFixed(1)}" r="${r}" fill="${color}" opacity="${op}"/>`;
  }
  return out;
}

// শিম/বিন আকৃতি (lymph node, kidney, spleen)
const bean = (x,y,w,h,rot,fill,stroke,sw=2)=>
 `<path transform="translate(${x} ${y}) rotate(${rot})" d="M0 ${-h/2} C ${w*0.62} ${-h/2} ${w*0.58} ${h*0.28} ${w*0.18} ${h/2} C ${-w*0.05} ${h*0.58} ${-w*0.34} ${h*0.42} ${-w*0.3} ${h*0.12} C ${-w*0.27} ${-h*0.05} ${-w*0.44} ${-h*0.16} ${-w*0.4} ${-h*0.34} C ${-w*0.34} ${-h*0.52} ${-w*0.12} ${-h/2} 0 ${-h/2} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;

// প্রবাহের তীর
const arrow = (x,y,rot,c='#2e7d32',s=1.15)=>
 `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="M0 -8 L6 5 L0 1.5 L-6 5 Z" fill="${c}" stroke="#fff" stroke-width="1"/>`;

// সামনের দিকের বড় শরীরের সিলুয়েট (কেন্দ্র cx, মাথা ওপর থেকে পা পর্যন্ত)
function body(cx,p,face=true){
  return `<g>
    <ellipse cx="${cx}" cy="510" rx="92" ry="7" fill="#e8dcc4" opacity="0.75"/>
    <rect x="${cx-15}" y="82" width="30" height="42" rx="9" fill="url(#${p}-body)" stroke="#c9a68a" stroke-width="1.6"/>
    <path d="M${cx-22} 108 C ${cx-52} 112 ${cx-72} 126 ${cx-80} 150 C ${cx-88} 190 ${cx-90} 244 ${cx-88} 286
             C ${cx-87} 304 ${cx-72} 306 ${cx-68} 290 C ${cx-64} 258 ${cx-62} 216 ${cx-58} 188
             C ${cx-56} 232 ${cx-55} 282 ${cx-54} 326 C ${cx-53} 386 ${cx-50} 452 ${cx-46} 500
             C ${cx-34} 505 ${cx-16} 505 ${cx-15} 496 C ${cx-14} 446 ${cx-10} 396 ${cx-4} 360
             L${cx} 350 L${cx+4} 360 C ${cx+10} 396 ${cx+14} 446 ${cx+15} 496
             C ${cx+16} 505 ${cx+34} 505 ${cx+46} 500 C ${cx+50} 452 ${cx+53} 386 ${cx+54} 326
             C ${cx+55} 282 ${cx+56} 232 ${cx+58} 188 C ${cx+62} 216 ${cx+64} 258 ${cx+68} 290
             C ${cx+72} 306 ${cx+87} 304 ${cx+88} 286 C ${cx+90} 244 ${cx+88} 190 ${cx+80} 150
             C ${cx+72} 126 ${cx+52} 112 ${cx+22} 108 C ${cx+14} 118 ${cx-14} 118 ${cx-22} 108 Z"
          fill="url(#${p}-body)" stroke="#c9a68a" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="${cx-43}" cy="60" rx="8" ry="13" fill="url(#${p}-body)" stroke="#c9a68a" stroke-width="1.5"/>
    <ellipse cx="${cx+43}" cy="60" rx="8" ry="13" fill="url(#${p}-body)" stroke="#c9a68a" stroke-width="1.5"/>
    <ellipse cx="${cx}" cy="56" rx="42" ry="50" fill="url(#${p}-body)" stroke="#c9a68a" stroke-width="2"/>
    ${face?`<path d="M${cx-24} 62 q8 -5 16 0 M${cx+8} 62 q8 -5 16 0" fill="none" stroke="#b98a68" stroke-width="2" stroke-linecap="round"/>
    <path d="M${cx} 66 q4 9 -1 14 M${cx-10} 90 q10 5 20 0" fill="none" stroke="#b98a68" stroke-width="1.8" stroke-linecap="round"/>`:''}
    <path d="M${cx-38} 128 q18 8 34 6 M${cx+38} 128 q-18 8 -34 6" fill="none" stroke="#dcc0a4" stroke-width="2"/>
    <circle cx="${cx}" cy="292" r="3" fill="#dcc0a4"/>
  </g>`;
}
const bodyGrad = p=>`<linearGradient id="${p}-body" x1="0" y1="0" x2="1" y2="0">
  <stop offset="0" stop-color="#f0d7bd"/><stop offset="0.5" stop-color="#faecdc"/><stop offset="1" stop-color="#eccfae"/></linearGradient>`;
const bgGrad = p=>`<radialGradient id="${p}-bg" cx="0.5" cy="0.4" r="0.9">
  <stop offset="0" stop-color="#fffefa"/><stop offset="1" stop-color="#faf3e6"/></radialGradient>`;
const softShadow = p=>`<filter id="${p}-sh" x="-30%" y="-30%" width="160%" height="160%">
  <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#8d6e63" flood-opacity="0.3"/></filter>`;

function wrap(p,aria,defs,inner){
  return `<svg viewBox="0 0 400 520" style="width:100%;height:auto;display:block" role="img" aria-label="${aria}">
  <defs>${bgGrad(p)}${defs}</defs>
  <rect x="0" y="0" width="400" height="520" fill="url(#${p}-bg)"/>
  ${inner}
  <rect x="1" y="1" width="398" height="518" fill="none" stroke="#e7dcc8" stroke-width="2"/>
</svg>`;
}
// ইনসেট প্যানেল (বড় করে দেখানো অংশ)
const panel = (x,y,w,h,c='#d8c9a8')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="#fffdf8" stroke="${c}" stroke-width="2.2"/>`;

/* ================================================================
   1) NERVOUS SYSTEM — স্নায়ুতন্ত্র
   0 Neuron, 1 Cerebrum, 2 Cerebellum, 3 Spinal Cord, 4 Autonomic
   ================================================================ */
function nervousSVG(){
  const p='nv', cx=126;
  // পেরিফেরাল স্নায়ুজাল — মোটা সোনালি রেখা, হাত-পা জুড়ে
  const nerve=(d,w=3.4)=>`<path d="${d}" fill="none" stroke="#a86e12" stroke-width="${w+2.6}" stroke-linecap="round"/>
                         <path d="${d}" fill="none" stroke="#f7cf5a" stroke-width="${w}" stroke-linecap="round"/>`;
  let nerves='';
  for(const s of [-1,1]){
    nerves+=nerve(`M${cx+s*7} 132 C ${cx+s*38} 134 ${cx+s*60} 148 ${cx+s*68} 178 C ${cx+s*73} 220 ${cx+s*76} 256 ${cx+s*78} 288`,4);
    nerves+=nerve(`M${cx+s*7} 148 C ${cx+s*34} 156 ${cx+s*52} 174 ${cx+s*56} 206 C ${cx+s*59} 240 ${cx+s*62} 268 ${cx+s*66} 292`,2.6);
    nerves+=nerve(`M${cx+s*78} 288 q ${s*5} 12 ${s*2} 20 M${cx+s*70} 292 q ${s*1} 12 ${-s*4} 18`,2);
    for(let i=0;i<4;i++){ const y=172+i*28;
      nerves+=nerve(`M${cx+s*8} ${y} C ${cx+s*32} ${y+2} ${cx+s*48} ${y+11} ${cx+s*52} ${y+26}`,2.2);
    }
    nerves+=nerve(`M${cx+s*8} 306 C ${cx+s*34} 318 ${cx+s*46} 342 ${cx+s*44} 380 C ${cx+s*42} 424 ${cx+s*40} 464 ${cx+s*38} 494`,3);
    nerves+=nerve(`M${cx+s*6} 332 C ${cx+s*26} 350 ${cx+s*33} 380 ${cx+s*30} 420 C ${cx+s*27} 458 ${cx+s*25} 482 ${cx+s*24} 500`,5); // sciatic
    nerves+=nerve(`M${cx+s*28} 452 C ${cx+s*40} 468 ${cx+s*44} 486 ${cx+s*42} 500`,2.2);
  }
  // সুষুম্নাকাণ্ডের জোড়া শিকড় + গ্যাংলিয়ন
  let roots='';
  for(let i=0;i<8;i++){ const y=146+i*26;
    roots+=`<path d="M${cx-7} ${y} q-16 3 -25 13 M${cx+7} ${y} q16 3 25 13" fill="none" stroke="#e9b949" stroke-width="2.6" stroke-linecap="round"/>
            <circle cx="${cx-17}" cy="${y+6}" r="4.2" fill="#f2c94c" stroke="#a86e12" stroke-width="1.3"/>
            <circle cx="${cx+17}" cy="${y+6}" r="4.2" fill="#f2c94c" stroke="#a86e12" stroke-width="1.3"/>`;
  }
  let cauda='';
  for(let i=-4;i<=4;i++){
    cauda+=`<path d="M${cx+i*1.8} 352 C ${cx+i*4.5} 378 ${cx+i*7} 402 ${cx+i*9} 432" fill="none" stroke="#e9b949" stroke-width="2.4" stroke-linecap="round"/>`;
  }
  // সেরিব্রামের ভাঁজ (gyri) — বড় ও স্পষ্ট
  const gyri=`
    <path d="M${cx-30} 36 q10 -11 20 -4 q11 7 4 16 q-7 8 -17 3 M${cx+2} 26 q12 -7 20 2 q8 9 -2 17 q-10 6 -18 -2
             M${cx-32} 60 q11 -7 19 1 q8 8 -1 14 M${cx+6} 58 q12 -6 19 3 q6 9 -5 14
             M${cx-16} 46 q8 -9 18 -5 M${cx+18} 42 q9 2 10 12" fill="none" stroke="#a83e2c" stroke-width="3" stroke-linecap="round" opacity="0.8"/>`;
  const folia=(x,y)=>`<path d="M${x-19} ${y-5} q19 8 38 0 M${x-20} ${y+1} q20 8 40 0 M${x-17} ${y+7} q17 7 34 0" fill="none" stroke="#9c4f3e" stroke-width="2.1" stroke-linecap="round"/>`;
  // অটোনমিক: সিমপ্যাথেটিক চেইন (কমলা গিঁট) + ভেগাস (বেগুনি)
  let chain='';
  for(const s of [-1,1]){
    chain+=`<path d="M${cx+s*29} 128 C ${cx+s*33} 196 ${cx+s*33} 272 ${cx+s*27} 340" fill="none" stroke="#e65100" stroke-width="2.8"/>`;
    for(let i=0;i<9;i++){ const y=138+i*25, x=cx+s*(30-Math.max(0,i-6)*2);
      chain+=`<ellipse cx="${x}" cy="${y}" rx="6.4" ry="8.6" fill="#fb8c00" stroke="#bf360c" stroke-width="1.7"/>`;
    }
    chain+=`<path d="M${cx+s*8} 104 C ${cx+s*16} 140 ${cx+s*15} 172 ${cx+s*10} 202 C ${cx+s*6} 238 ${cx+s*7} 272 ${cx+s*5} 302" fill="none" stroke="#7b1fa2" stroke-width="3" stroke-linecap="round"/>`;
  }
  // নিউরন প্যানেলের মায়েলিন খণ্ড (উল্লম্ব অ্যাক্সন)
  let myelin='';
  for(const y of [420,448]){
    myelin+=`<rect x="288" y="${y}" width="54" height="26" rx="13" fill="url(#${p}-myelin)" stroke="#c98a2d" stroke-width="1.8"/>
             <path d="M300 ${y+4} q6 9 0 18 M315 ${y+3} q6 10 0 20 M330 ${y+4} q6 9 0 18" fill="none" stroke="#e0aa4e" stroke-width="1.6"/>`;
  }

  const inner = `
  ${body(cx,p,false)}
  <g>${nerves}${roots}</g>

  <!-- 3: Spinal Cord -->
  <g class="svgPart" data-part="3">
    <path d="M${cx-9} 104 L${cx+9} 104 C ${cx+10} 180 ${cx+10} 268 ${cx+7} 332 C ${cx+6} 346 ${cx+3} 354 ${cx} 358
             C ${cx-3} 354 ${cx-6} 346 ${cx-7} 332 C ${cx-10} 268 ${cx-10} 180 ${cx-9} 104 Z"
          fill="url(#${p}-cord)" stroke="#c98a2d" stroke-width="2.2" filter="url(#${p}-sh)"/>
    <path d="M${cx} 110 L${cx} 350" stroke="#d9a441" stroke-width="2" stroke-dasharray="6 5"/>
    ${cauda}
    ${leader(cx+10,232,238,172,'#c98a2d')}${chip(238,146,154,4,'সুষুম্নাকাণ্ড','Spinal Cord','#c98a2d')}
    ${anno(196,428,'কডা ইকুইনা','end')}
  </g>

  <!-- 4: Autonomic System -->
  <g class="svgPart" data-part="4">
    <path d="M${cx} 212 C ${cx-19} 196 ${cx-31} 179 ${cx-24} 163 C ${cx-18} 150 ${cx-5} 150 ${cx} 161
             C ${cx+5} 150 ${cx+18} 150 ${cx+24} 163 C ${cx+31} 179 ${cx+19} 196 ${cx} 212 Z"
          fill="#e57373" stroke="#b71c1c" stroke-width="2.2"/>
    <path d="M${cx-28} 248 q14 -10 28 0 q14 10 28 0 M${cx-30} 266 q15 -10 30 0 q15 10 30 0
             M${cx-26} 284 q13 -9 26 0 q13 9 26 0"
          fill="none" stroke="#d9778f" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
    ${chain}
    ${leader(cx+31,286,238,244,'#e65100')}
    <rect x="238" y="210" width="154" height="68" rx="14" fill="#ffffff" fill-opacity="0.96" stroke="#e65100" stroke-width="2.2"/>
    ${badge(259,244,5)}
    <text x="281" y="234" font-size="16" font-weight="800" fill="#17252b" style="${F}">স্বয়ংক্রিয়</text>
    <text x="281" y="253" font-size="16" font-weight="800" fill="#17252b" style="${F}">স্নায়ুতন্ত্র</text>
    <text x="281" y="270" font-size="12.5" font-weight="700" fill="#546e7a" style="${F}">Autonomic</text>
  </g>
  <g class="anno">
    ${anno(232,300,'কমলা: সিমপ্যাথেটিক','start',12)}
    ${anno(232,320,'বেগুনি: প্যারাসিমপ্যাথেটিক','start',12)}
  </g>

  <!-- 2: Cerebellum + brainstem -->
  <g class="svgPart" data-part="2">
    <path d="M${cx-7} 76 L${cx+7} 76 C ${cx+8} 92 ${cx+7} 104 ${cx+6} 116 L${cx-6} 116 C ${cx-7} 104 ${cx-8} 92 ${cx-7} 76 Z"
          fill="#f3cf9e" stroke="#c98a2d" stroke-width="1.8"/>
    <ellipse cx="${cx-22}" cy="90" rx="22" ry="14" fill="url(#${p}-cereb)" stroke="#9c4f3e" stroke-width="2" filter="url(#${p}-sh)"/>
    <ellipse cx="${cx+22}" cy="90" rx="22" ry="14" fill="url(#${p}-cereb)" stroke="#9c4f3e" stroke-width="2" filter="url(#${p}-sh)"/>
    ${folia(cx-22,90)}${folia(cx+22,90)}
    ${leader(cx+42,92,238,104,'#9c4f3e')}${chip(238,78,154,3,'সেরিবেলাম','Cerebellum','#9c4f3e')}
  </g>

  <!-- 1: Cerebrum -->
  <g class="svgPart" data-part="1">
    <clipPath id="${p}-brainclip"><path d="M${cx-41} 52 C ${cx-43} 26 ${cx-24} 9 ${cx} 8 C ${cx+25} 9 ${cx+43} 26 ${cx+41} 52 C ${cx+39} 70 ${cx+27} 80 ${cx+13} 81 L${cx-13} 81 C ${cx-27} 80 ${cx-39} 70 ${cx-41} 52 Z"/></clipPath>
    <path d="M${cx-41} 52 C ${cx-43} 26 ${cx-24} 9 ${cx} 8 C ${cx+25} 9 ${cx+43} 26 ${cx+41} 52 C ${cx+39} 70 ${cx+27} 80 ${cx+13} 81 L${cx-13} 81 C ${cx-27} 80 ${cx-39} 70 ${cx-41} 52 Z"
          fill="url(#${p}-brain)" stroke="#a34a3a" stroke-width="2.4" filter="url(#${p}-sh)"/>
    <g clip-path="url(#${p}-brainclip)">${gyri}
      <ellipse cx="${cx-17}" cy="30" rx="20" ry="12" fill="#fff" opacity="0.3"/>
    </g>
    <path d="M${cx} 9 C ${cx-2} 32 ${cx+2} 58 ${cx} 80" fill="none" stroke="#9c4234" stroke-width="2.8"/>
    ${leader(cx+36,38,238,36,'#a34a3a')}${chip(238,10,154,2,'সেরিব্রাম','Cerebrum','#a34a3a')}
  </g>

  <g class="anno">
    ${anno(10,452,'সায়াটিক স্নায়ু')}
    ${leader(cx-27,462,96,448,'#a86e12')}
  </g>

  <!-- 0: Neuron — বড় প্যানেল (ডান-নিচে, উল্লম্ব) -->
  <g class="svgPart" data-part="0">
    ${panel(232,332,162,180,'#b39ddb')}
    ${badge(254,356,1)}${lab(274,352,'নিউরন','Neuron')}
    <!-- ডেনড্রাইট -->
    <path d="M300 392 C 288 382 280 374 274 362 M288 384 C 280 380 274 374 271 366
             M306 386 C 302 374 302 364 306 354 M322 388 C 328 376 334 368 342 362
             M330 396 C 340 390 348 386 356 386 M292 400 C 282 400 274 402 267 406"
          fill="none" stroke="#8e6cc8" stroke-width="3.2" stroke-linecap="round"/>
    <!-- কোষদেহ -->
    <circle cx="315" cy="402" r="27" fill="url(#${p}-soma)" stroke="#6a4c9e" stroke-width="2.2" filter="url(#${p}-sh)"/>
    <circle cx="315" cy="402" r="11" fill="#5e35b1"/><circle cx="315" cy="402" r="4.4" fill="#311b92"/>
    ${stipple(315,402,21,21,18,'#7e57c2',1.3,0.5,5)}
    <!-- অ্যাক্সন + মায়েলিন -->
    <path d="M315 428 L315 482" stroke="#8e6cc8" stroke-width="6" stroke-linecap="round"/>
    ${myelin}
    <!-- টার্মিনাল -->
    <path d="M315 482 C 306 490 298 494 290 496 M315 482 L315 498 M315 482 C 324 490 332 494 340 496"
          fill="none" stroke="#8e6cc8" stroke-width="3" stroke-linecap="round"/>
    <circle cx="288" cy="497" r="5.4" fill="#7e57c2" stroke="#4527a0" stroke-width="1.5"/>
    <circle cx="315" cy="501" r="5.4" fill="#7e57c2" stroke="#4527a0" stroke-width="1.5"/>
    <circle cx="342" cy="497" r="5.4" fill="#7e57c2" stroke="#4527a0" stroke-width="1.5"/>
    ${anno(240,394,'ডেনড্রাইট')}
    ${anno(240,432,'কোষদেহ')}
    ${anno(388,438,'মায়েলিন','end')}
    ${anno(388,486,'টার্মিনাল','end')}
  </g>`;

  const defs = `${bodyGrad(p)}${softShadow(p)}
    <radialGradient id="${p}-brain" cx="0.38" cy="0.3" r="0.95">
      <stop offset="0" stop-color="#f8c8b4"/><stop offset="0.55" stop-color="#ee9678"/><stop offset="1" stop-color="#d96a4e"/></radialGradient>
    <radialGradient id="${p}-cereb" cx="0.4" cy="0.32" r="0.95">
      <stop offset="0" stop-color="#f6cdb4"/><stop offset="1" stop-color="#d98a6e"/></radialGradient>
    <linearGradient id="${p}-cord" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#eebd5e"/><stop offset="0.5" stop-color="#fbe3a1"/><stop offset="1" stop-color="#e0a83e"/></linearGradient>
    <radialGradient id="${p}-soma" cx="0.4" cy="0.35" r="0.95">
      <stop offset="0" stop-color="#d9c8f5"/><stop offset="1" stop-color="#a685e0"/></radialGradient>
    <linearGradient id="${p}-myelin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fbe3ae"/><stop offset="0.5" stop-color="#f5c96b"/><stop offset="1" stop-color="#e3a83e"/></linearGradient>`;
  return wrap(p,'স্নায়ুতন্ত্রের লেবেলযুক্ত ডায়াগ্রাম',defs,inner);
}

/* ================================================================
   2) ENDOCRINE SYSTEM — অন্তঃক্ষরা তন্ত্র
   0 Pituitary, 1 Thyroid, 2 Pancreas, 3 Adrenal, 4 Parathyroid
   ================================================================ */
function endocrineSVG(){
  const p='en', cx=130;
  let trachea='';
  for(let i=0;i<6;i++){ const y=104+i*10;
    trachea+=`<path d="M${cx-11} ${y} q11 5 22 0" fill="none" stroke="#90a4ae" stroke-width="3"/>`;
  }
  const thyStip = stipple(cx-23,132,15,24,40,'#8e1414',1.3,0.45,11)+stipple(cx+23,132,15,24,40,'#8e1414',1.3,0.45,13);
  let islets='';
  [[cx-42,258],[cx-16,266],[cx+10,258],[cx+36,250],[cx+58,244]].forEach(([x,y])=>{
    islets+=`<circle cx="${x}" cy="${y}" r="4.6" fill="#e91e63" stroke="#ad1457" stroke-width="1.4"/>`;
  });

  const inner = `
  ${body(cx,p)}
  <g>
    <!-- মস্তিষ্কের আভাস -->
    <path d="M${cx-34} 54 C ${cx-36} 30 ${cx-19} 15 ${cx} 14 C ${cx+20} 15 ${cx+36} 30 ${cx+34} 54 C ${cx+32} 68 ${cx+22} 75 ${cx+10} 76 L${cx-10} 76 C ${cx-22} 75 ${cx-32} 68 ${cx-34} 54 Z"
          fill="#f3c6b3" stroke="#d99a83" stroke-width="1.8" opacity="0.9"/>
    <path d="M${cx-22} 40 q9 -8 17 -2 M${cx+5} 35 q10 -6 17 2 M${cx-17} 62 q10 5 20 0" fill="none" stroke="#d99a83" stroke-width="2.2" stroke-linecap="round"/>
    <!-- ট্রাকিয়া -->
    <path d="M${cx-11} 98 L${cx-11} 166 M${cx+11} 98 L${cx+11} 166" stroke="#b0bec5" stroke-width="3"/>${trachea}
    <!-- থাইমাসের আভাস (বুকে) -->
    <path d="M${cx-17} 168 C ${cx-21} 190 ${cx-18} 212 ${cx-9} 226 C ${cx-4} 210 ${cx-4} 186 ${cx-7} 170 Z" fill="#f2c4ce" stroke="#c48b9a" stroke-width="1.7" opacity="0.85"/>
    <path d="M${cx+17} 168 C ${cx+21} 190 ${cx+18} 212 ${cx+9} 226 C ${cx+4} 210 ${cx+4} 186 ${cx+7} 170 Z" fill="#f2c4ce" stroke="#c48b9a" stroke-width="1.7" opacity="0.85"/>
    <!-- পাকস্থলীর আভাস -->
    <path d="M${cx-48} 222 C ${cx-56} 244 ${cx-44} 264 ${cx-20} 267 C ${cx+2} 270 ${cx+20} 260 ${cx+23} 244
             C ${cx+10} 252 ${cx-8} 252 ${cx-22} 244 C ${cx-36} 236 ${cx-42} 226 ${cx-39} 212 Z"
          fill="#f8bbd0" stroke="#d48aa6" stroke-width="1.8" opacity="0.7"/>
    <!-- কিডনি (বড়) -->
    ${bean(cx-40,338,48,84,-10,'url(#'+p+'-kidney)','#8e3b46',2.2)}
    ${bean(cx+40,338,48,84,10,'url(#'+p+'-kidney)','#8e3b46',2.2)}
    ${stipple(cx-43,338,15,32,34,'#6d2430',1.3,0.4,17)}${stipple(cx+43,338,15,32,34,'#6d2430',1.3,0.4,19)}
    <!-- ডিম্বাশয় / শুক্রাশয়ের আভাস -->
    <ellipse cx="${cx-27}" cy="404" rx="12" ry="9" fill="#f48fb1" stroke="#c2185b" stroke-width="1.7"/>
    <ellipse cx="${cx+27}" cy="404" rx="12" ry="9" fill="#f48fb1" stroke="#c2185b" stroke-width="1.7"/>
    <path d="M${cx-27} 404 q13 -15 27 -12 q14 -3 27 12" fill="none" stroke="#e5989b" stroke-width="3"/>
  </g>

  <!-- 1: Thyroid (বড় প্রজাপতি আকৃতি) -->
  <g class="svgPart" data-part="1">
    <ellipse cx="${cx-24}" cy="134" rx="22" ry="35" transform="rotate(9 ${cx-24} 134)" fill="url(#${p}-thyroid)" stroke="#8e1414" stroke-width="2.4" filter="url(#${p}-sh)"/>
    <ellipse cx="${cx+24}" cy="134" rx="22" ry="35" transform="rotate(-9 ${cx+24} 134)" fill="url(#${p}-thyroid)" stroke="#8e1414" stroke-width="2.4" filter="url(#${p}-sh)"/>
    <path d="M${cx-16} 140 Q ${cx} 149 ${cx+16} 140 L${cx+16} 153 Q ${cx} 162 ${cx-16} 153 Z" fill="#d84315" stroke="#8e1414" stroke-width="1.8"/>
    ${thyStip}
    ${leader(cx+40,124,244,112,'#b71c1c')}${chip(244,86,148,2,'থাইরয়েড','Thyroid','#b71c1c')}
  </g>

  <!-- 4: Parathyroid — থাইরয়েডের গায়ে ৪টি হলুদ দানা -->
  <g class="svgPart" data-part="4">
    ${[[cx-40,112],[cx-38,156],[cx+40,112],[cx+38,156]].map(([x,y])=>
      `<circle cx="${x}" cy="${y}" r="9" fill="url(#${p}-para)" stroke="#9e7d00" stroke-width="2.2" filter="url(#${p}-sh)"/>
       <circle cx="${x-3}" cy="${y-3}" r="2.6" fill="#fff8e1"/>`).join('')}
    ${leader(cx+38,156,244,180,'#9e7d00')}${chip(244,154,148,5,'প্যারাথাইরয়েড','Parathyroid','#9e7d00')}
  </g>
  <g class="anno">${anno(244,226,'হলুদ ৪টি দানা')}</g>

  <!-- 2: Pancreas (বড়, পেট জুড়ে) -->
  <g class="svgPart" data-part="2">
    <path d="M${cx-58} 252 C ${cx-66} 268 ${cx-58} 284 ${cx-42} 285 C ${cx-16} 286 ${cx+22} 276 ${cx+50} 262
             C ${cx+64} 255 ${cx+67} 243 ${cx+56} 239 C ${cx+34} 246 ${cx-2} 251 ${cx-32} 249 C ${cx-46} 248 ${cx-54} 247 ${cx-58} 252 Z"
          fill="url(#${p}-pancreas)" stroke="#9c4406" stroke-width="3.4" filter="url(#${p}-sh)"/>
    <path d="M${cx-46} 266 C ${cx-16} 267 ${cx+24} 259 ${cx+54} 248" fill="none" stroke="#e08a3c" stroke-width="2.6"/>
    ${islets}
    ${leader(cx+58,256,244,262,'#c96a1e')}${chip(244,236,148,3,'অগ্ন্যাশয়','Pancreas','#c96a1e')}
  </g>
  <g class="anno">${anno(244,308,'গোলাপি বিন্দু = আইলেটস')}</g>

  <!-- 3: Adrenal — কিডনির ওপরে সোনালি টুপি -->
  <g class="svgPart" data-part="3">
    <path d="M${cx-66} 304 C ${cx-63} 282 ${cx-46} 271 ${cx-32} 278 C ${cx-20} 284 ${cx-19} 297 ${cx-26} 305
             C ${cx-40} 298 ${cx-54} 298 ${cx-66} 304 Z" fill="url(#${p}-adrenal)" stroke="#8d5a00" stroke-width="3.4" filter="url(#${p}-sh)"/>
    <path d="M${cx+66} 304 C ${cx+63} 282 ${cx+46} 271 ${cx+32} 278 C ${cx+20} 284 ${cx+19} 297 ${cx+26} 305
             C ${cx+40} 298 ${cx+54} 298 ${cx+66} 304 Z" fill="url(#${p}-adrenal)" stroke="#8d5a00" stroke-width="3.4" filter="url(#${p}-sh)"/>
    ${stipple(cx-44,290,16,9,18,'#b8860b',1.2,0.55,23)}${stipple(cx+44,290,16,9,18,'#b8860b',1.2,0.55,29)}
    ${leader(cx+62,292,244,348,'#b8860b')}${chip(244,322,148,4,'অ্যাড্রিনাল','Adrenal Gland','#b8860b')}
  </g>
  <g class="anno">
    ${anno(244,394,'কিডনির ওপরে টুপির মতো')}
    ${anno(10,240,'থাইমাস')}
    ${leader(cx-18,200,58,234,'#c48b9a')}
    ${anno(244,436,'ডিম্বাশয় / শুক্রাশয়')}
    ${anno(244,456,'(Ovary / Testis)')}
    ${leader(cx+36,404,240,440,'#c2185b')}
    ${anno(10,470,'হরমোন সরাসরি')}
    ${anno(10,490,'রক্তে মেশে')}
  </g>

  <!-- 0: Pituitary — মস্তিষ্কের নিচে বেগুনি মটরদানা -->
  <g class="svgPart" data-part="0">
    <path d="M${cx} 74 L${cx} 84" stroke="#7b1fa2" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="${cx}" cy="93" rx="11" ry="9.5" fill="url(#${p}-pit)" stroke="#4a148c" stroke-width="2.2" filter="url(#${p}-sh)"/>
    <circle cx="${cx-3.5}" cy="89.5" r="2.8" fill="#e1bee7"/>
    ${leader(cx+11,90,244,42,'#7b1fa2')}${chip(244,16,148,1,'পিটুইটারি','Pituitary','#7b1fa2')}
  </g>`;

  const defs = `${bodyGrad(p)}${softShadow(p)}
    <radialGradient id="${p}-thyroid" cx="0.4" cy="0.3" r="0.95">
      <stop offset="0" stop-color="#ff8a65"/><stop offset="0.6" stop-color="#e64a19"/><stop offset="1" stop-color="#bf360c"/></radialGradient>
    <radialGradient id="${p}-pit" cx="0.38" cy="0.3" r="0.95">
      <stop offset="0" stop-color="#ce93d8"/><stop offset="1" stop-color="#7b1fa2"/></radialGradient>
    <radialGradient id="${p}-para" cx="0.38" cy="0.3" r="0.95">
      <stop offset="0" stop-color="#fff59d"/><stop offset="1" stop-color="#f9a825"/></radialGradient>
    <linearGradient id="${p}-pancreas" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f6a83c"/><stop offset="0.55" stop-color="#ee7f1f"/><stop offset="1" stop-color="#cf5a0e"/></linearGradient>
    <radialGradient id="${p}-adrenal" cx="0.42" cy="0.28" r="0.95">
      <stop offset="0" stop-color="#ffca28"/><stop offset="1" stop-color="#e65100"/></radialGradient>
    <radialGradient id="${p}-kidney" cx="0.42" cy="0.32" r="0.95">
      <stop offset="0" stop-color="#c96f7b"/><stop offset="1" stop-color="#8e3b46"/></radialGradient>`;
  return wrap(p,'অন্তঃক্ষরা তন্ত্রের লেবেলযুক্ত ডায়াগ্রাম',defs,inner);
}

/* ================================================================
   3) LYMPHATIC / IMMUNE — লসিকা ও রোগপ্রতিরোধ তন্ত্র
   0 Lymph Node, 1 Spleen, 2 Thymus, 3 Antibody, 4 Tonsil
   ================================================================ */
function lymphaticSVG(){
  const p='ly', cx=126;
  const vessel=(d,w=3.4)=>`<path d="${d}" fill="none" stroke="#1b5e20" stroke-width="${w+2.2}" stroke-linecap="round" opacity="0.9"/>
                           <path d="${d}" fill="none" stroke="#66bb6a" stroke-width="${w}" stroke-linecap="round"/>`;
  let vessels='';
  for(const s of [-1,1]){
    vessels+=vessel(`M${cx+s*16} 100 C ${cx+s*36} 128 ${cx+s*50} 154 ${cx+s*56} 184 C ${cx+s*61} 224 ${cx+s*68} 258 ${cx+s*74} 286`,3.8);
    vessels+=vessel(`M${cx+s*24} 112 C ${cx+s*40} 140 ${cx+s*45} 162 ${cx+s*45} 192 C ${cx+s*47} 230 ${cx+s*54} 262 ${cx+s*61} 288`,2.6);
    vessels+=vessel(`M${cx+s*48} 194 C ${cx+s*52} 244 ${cx+s*50} 298 ${cx+s*42} 344`,3.2);
    vessels+=vessel(`M${cx+s*36} 214 C ${cx+s*38} 262 ${cx+s*34} 310 ${cx+s*27} 348`,2.4);
    vessels+=vessel(`M${cx+s*42} 352 C ${cx+s*44} 410 ${cx+s*41} 462 ${cx+s*37} 496`,3.8);
    vessels+=vessel(`M${cx+s*27} 356 C ${cx+s*27} 414 ${cx+s*25} 464 ${cx+s*21} 498`,2.6);
  }
  let ribs='';
  for(let i=0;i<4;i++){ const y=178+i*24;
    ribs+=`<path d="M${cx-54} ${y} Q ${cx} ${y+22} ${cx+54} ${y}" fill="none" stroke="#d9c3a5" stroke-width="3.6" opacity="0.75"/>`;
  }
  // লসিকা গ্রন্থির বড় গুচ্ছ
  const cluster=(x,y,n=4,spread=15)=>{
    let out='';
    const offs=[[0,0],[-spread,11],[spread,10],[-spread*0.4,23],[spread*0.6,22]];
    for(let i=0;i<n;i++){ const [ox,oy]=offs[i];
      out+=bean(x+ox,y+oy,16,22,(i%2?18:-16),'url(#'+p+'-node)','#1b5e20',1.8);
      out+=`<circle cx="${x+ox-2.5}" cy="${y+oy-4}" r="2.6" fill="#c8e6c9"/>`;
    }
    return out;
  };
  // অ্যান্টিবডি Y-অণু (বড়)
  const antibody=(x,y,s,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <path d="M0 38 L0 4 M0 4 L-27 -30 M0 4 L27 -30" fill="none" stroke="#4527a0" stroke-width="15" stroke-linecap="round"/>
    <path d="M0 38 L0 4 M0 4 L-27 -30 M0 4 L27 -30" fill="none" stroke="#7e57c2" stroke-width="9.5" stroke-linecap="round"/>
    <path d="M-27 -30 l-8 -10 M27 -30 l8 -10" stroke="#e91e63" stroke-width="7" stroke-linecap="round"/>
    <circle cx="0" cy="4" r="4.6" fill="#311b92"/></g>`;
  // অ্যান্টিজেন (কাঁটাওয়ালা গোলক)
  const antigen=(x,y,r)=>{
    let spikes='';
    for(let i=0;i<10;i++){ const a=i/10*Math.PI*2;
      spikes+=`<path d="M${(x+Math.cos(a)*r*0.82).toFixed(1)} ${(y+Math.sin(a)*r*0.82).toFixed(1)} L${(x+Math.cos(a)*r*1.24).toFixed(1)} ${(y+Math.sin(a)*r*1.24).toFixed(1)}" stroke="#c62828" stroke-width="4" stroke-linecap="round"/>
               <circle cx="${(x+Math.cos(a)*r*1.3).toFixed(1)}" cy="${(y+Math.sin(a)*r*1.3).toFixed(1)}" r="3.6" fill="#e53935"/>`;
    }
    return spikes+`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${p}-antigen)" stroke="#8e1414" stroke-width="2"/>
      ${stipple(x,y,r*0.8,r*0.8,16,'#ffcdd2',1.6,0.7,41)}`;
  };

  const inner = `
  ${body(cx,p)}
  <g>${ribs}${vessels}
    <!-- থোরাসিক ডাক্ট -->
    <path d="M${cx} 356 C ${cx-2} 292 ${cx+2} 214 ${cx-5} 150 C ${cx-8} 130 ${cx-16} 116 ${cx-28} 108"
          fill="none" stroke="#a5d6a7" stroke-width="9" stroke-linecap="round"/>
    <path d="M${cx} 356 C ${cx-2} 292 ${cx+2} 214 ${cx-5} 150 C ${cx-8} 130 ${cx-16} 116 ${cx-28} 108"
          fill="none" stroke="#2e7d32" stroke-width="2.6" stroke-dasharray="8 7" stroke-linecap="round"/>
    ${arrow(cx-1,322,0)}${arrow(cx+1,256,0)}${arrow(cx-4,188,0)}
    ${arrow(cx-40,448,0)}${arrow(cx+40,448,0)}
  </g>

  <!-- 2: Thymus (বুকে বড় গোলাপি) -->
  <g class="svgPart" data-part="2">
    <path d="M${cx-20} 146 C ${cx-25} 172 ${cx-21} 202 ${cx-10} 222 C ${cx-4} 202 ${cx-4} 170 ${cx-8} 148 Z"
          fill="url(#${p}-thymus)" stroke="#ad6a7d" stroke-width="2.2" filter="url(#${p}-sh)"/>
    <path d="M${cx+20} 146 C ${cx+25} 172 ${cx+21} 202 ${cx+10} 222 C ${cx+4} 202 ${cx+4} 170 ${cx+8} 148 Z"
          fill="url(#${p}-thymus)" stroke="#ad6a7d" stroke-width="2.2" filter="url(#${p}-sh)"/>
    <path d="M${cx-15} 162 q6 22 1 44 M${cx+15} 162 q-6 22 -1 44" fill="none" stroke="#c48b9a" stroke-width="2"/>
    ${leader(cx+22,186,238,240,'#ad6a7d')}${chip(238,214,154,3,'থাইমাস','Thymus','#ad6a7d')}
  </g>

  <!-- 1: Spleen (শরীরের বাম দিকে = ছবির ডান দিকে, বড় বেগুনি) -->
  <g class="svgPart" data-part="1">
    ${bean(cx+46,262,50,86,24,'url(#'+p+'-spleen)','#4a1025',2.4)}
    <path d="M${cx+29} 240 C ${cx+41} 256 ${cx+43} 276 ${cx+36} 292" fill="none" stroke="#7b2d4e" stroke-width="3.6"/>
    <ellipse cx="${cx+54}" cy="240" rx="10" ry="19" transform="rotate(24 ${cx+54} 240)" fill="#fff" opacity="0.18"/>
    ${stipple(cx+48,264,18,34,44,'#38081c',1.4,0.45,47)}
    ${leader(cx+68,282,238,308,'#6a1b3a')}${chip(238,282,154,2,'প্লীহা','Spleen','#6a1b3a')}
  </g>

  <!-- 0: Lymph Node — ঘাড় · বগল · কুঁচকিতে বড় গুচ্ছ -->
  <g class="svgPart" data-part="0">
    ${cluster(cx-32,112,4,13)}${cluster(cx+32,112,4,13)}
    ${cluster(cx-58,176,5,14)}${cluster(cx+58,176,5,14)}
    ${cluster(cx-38,344,5,14)}${cluster(cx+38,344,5,14)}
    ${bean(cx-70,256,14,19,14,'url(#'+p+'-node)','#1b5e20',1.6)}
    ${bean(cx+70,256,14,19,-14,'url(#'+p+'-node)','#1b5e20',1.6)}
    ${bean(cx-36,436,14,19,10,'url(#'+p+'-node)','#1b5e20',1.6)}
    ${bean(cx+36,436,14,19,-10,'url(#'+p+'-node)','#1b5e20',1.6)}
    ${leader(cx+70,184,238,172,'#2e7d32')}${chip(238,146,154,1,'লসিকা গ্রন্থি','Lymph Node','#2e7d32')}
  </g>
  <g class="anno">
    ${anno(238,206,'ঘাড় · বগল · কুঁচকি')}
    ${anno(10,300,'থোরাসিক ডাক্ট')}
    ${leader(cx-3,262,92,296,'#2e7d32')}
    ${anno(10,486,'তীর = লসিকার প্রবাহ')}
  </g>

  <!-- 4: Tonsil — খোলা মুখের প্যানেল -->
  <g class="svgPart" data-part="4">
    <circle cx="${cx-16}" cy="88" r="6" fill="#e57373" stroke="#b71c1c" stroke-width="1.6"/>
    <circle cx="${cx+16}" cy="88" r="6" fill="#e57373" stroke="#b71c1c" stroke-width="1.6"/>
    ${panel(232,10,162,128,'#e0a3a3')}
    ${badge(254,34,5)}${lab(274,30,'টনসিল','Tonsil')}
    <path d="M256 84 C 256 66 282 56 313 56 C 344 56 370 66 370 84 C 370 112 344 132 313 132
             C 282 132 256 112 256 84 Z" fill="url(#${p}-mouth)" stroke="#b45a48" stroke-width="2.4"/>
    <path d="M256 84 C 282 72 344 72 370 84 C 344 78 282 78 256 84 Z" fill="#fff" stroke="#d7ccc8" stroke-width="1.6"/>
    <path d="M284 128 C 290 112 302 104 313 104 C 324 104 336 112 342 128 C 330 135 296 135 284 128 Z"
          fill="#ef9a9a" stroke="#c62828" stroke-width="1.8"/>
    <path d="M313 78 C 309 88 309 95 313 101 C 317 95 317 88 313 78 Z" fill="#e57373" stroke="#b71c1c" stroke-width="1.6"/>
    <ellipse cx="277" cy="101" rx="16" ry="23" transform="rotate(10 276 100)" fill="url(#${p}-tonsil)" stroke="#8e1414" stroke-width="2" filter="url(#${p}-sh)"/>
    <ellipse cx="349" cy="101" rx="16" ry="23" transform="rotate(-10 350 100)" fill="url(#${p}-tonsil)" stroke="#8e1414" stroke-width="2" filter="url(#${p}-sh)"/>
    ${stipple(276,100,8,14,20,'#8e1414',1.3,0.55,53)}${stipple(350,100,8,14,20,'#8e1414',1.3,0.55,59)}
    ${leader(cx+20,88,232,74,'#b71c1c')}
  </g>

  <!-- 3: Antibody — Y-অণু + অ্যান্টিজেন + B-cell প্যানেল -->
  <g class="svgPart" data-part="3">
    ${panel(232,346,162,166,'#b39ddb')}
    ${badge(254,370,4)}${lab(274,366,'অ্যান্টিবডি','Antibody')}
    <circle cx="358" cy="466" r="28" fill="url(#${p}-bcell)" stroke="#6a4c9e" stroke-width="2.4"/>
    <circle cx="358" cy="466" r="13" fill="#5e35b1"/>
    ${[0,1,2,3,4,5].map(i=>{const a=i/6*Math.PI*2+0.4;
      return `<path d="M${(358+Math.cos(a)*28).toFixed(1)} ${(466+Math.sin(a)*28).toFixed(1)} l${(Math.cos(a)*8).toFixed(1)} ${(Math.sin(a)*8).toFixed(1)}" stroke="#7e57c2" stroke-width="4" stroke-linecap="round"/>`;}).join('')}
    ${antigen(272,420,19)}
    ${antibody(294,458,0.92,-30)}
    ${anno(242,472,'অ্যান্টিজেন')}
    ${anno(358,506,'B-cell','middle')}
    ${anno(242,494,'Y-আকৃতির অণু')}
  </g>`;

  const defs = `${bodyGrad(p)}${softShadow(p)}
    <radialGradient id="${p}-node" cx="0.4" cy="0.3" r="0.95">
      <stop offset="0" stop-color="#a5d6a7"/><stop offset="1" stop-color="#43a047"/></radialGradient>
    <radialGradient id="${p}-spleen" cx="0.4" cy="0.28" r="0.98">
      <stop offset="0" stop-color="#a63d63"/><stop offset="0.6" stop-color="#7b1f42"/><stop offset="1" stop-color="#4a1025"/></radialGradient>
    <radialGradient id="${p}-thymus" cx="0.42" cy="0.3" r="0.95">
      <stop offset="0" stop-color="#f2aec0"/><stop offset="1" stop-color="#cf6f8d"/></radialGradient>
    <radialGradient id="${p}-mouth" cx="0.5" cy="0.42" r="0.85">
      <stop offset="0" stop-color="#7f2d2d"/><stop offset="1" stop-color="#4e1616"/></radialGradient>
    <radialGradient id="${p}-tonsil" cx="0.4" cy="0.3" r="0.95">
      <stop offset="0" stop-color="#ef9a9a"/><stop offset="1" stop-color="#c62828"/></radialGradient>
    <radialGradient id="${p}-antigen" cx="0.38" cy="0.3" r="0.95">
      <stop offset="0" stop-color="#ef9a9a"/><stop offset="1" stop-color="#c62828"/></radialGradient>
    <radialGradient id="${p}-bcell" cx="0.4" cy="0.34" r="0.95">
      <stop offset="0" stop-color="#d9c8f5"/><stop offset="1" stop-color="#9575cd"/></radialGradient>`;
  return wrap(p,'লসিকা ও রোগপ্রতিরোধ তন্ত্রের লেবেলযুক্ত ডায়াগ্রাম',defs,inner);
}

/* ================================================================
   4) EYE & EAR — চোখ ও কান
   0 Cornea, 1 Lens, 2 Retina, 3 Eardrum, 4 Cochlea
   ================================================================ */
function eyeEarSVG(){
  const p='ee';
  // রেটিনার রক্তনালী (অপটিক ডিস্ক থেকে ছড়ানো)
  const vessels=`
    <path d="M254 132 C 238 108 222 94 202 84 M224 100 C 215 91 206 86 195 84
             M254 148 C 236 170 220 184 200 192 M226 176 C 216 185 206 190 195 192
             M256 128 C 246 108 242 92 244 76 M256 152 C 248 170 244 186 246 200"
          fill="none" stroke="#c62828" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M252 137 C 234 127 216 125 198 129 M252 143 C 236 152 220 154 204 152"
          fill="none" stroke="#1565c0" stroke-width="2.6" stroke-linecap="round"/>`;
  // ককলিয়ার প্যাঁচ (spiral)
  let spiral='M';
  for(let i=0;i<=90;i++){ const t=i/90, a=t*Math.PI*5.2+0.6, r=36*(1-t*0.82);
    spiral+=`${(330+Math.cos(a)*r).toFixed(1)} ${(428+Math.sin(a)*r*0.94).toFixed(1)}${i<90?' L':''}`;
  }
  // শব্দ তরঙ্গ
  let waves='';
  for(let i=0;i<3;i++){ const r=18+i*14;
    waves+=`<path d="M${30-r*0.35} ${392-r} Q ${16-r*0.7} 392 ${30-r*0.35} ${392+r}" fill="none" stroke="#00838f" stroke-width="3" stroke-linecap="round" opacity="${0.95-i*0.25}"/>`;
  }
  const heading=(y,t)=>`<text x="12" y="${y}" font-size="17" font-weight="800" fill="#0f766e" style="${F}">${t}</text>`;

  const inner = `
  ${heading(26,'চোখ (Eye) — কাটা দৃশ্য')}
  <line x1="10" y1="262" x2="390" y2="262" stroke="#e0d2b2" stroke-width="2.4" stroke-dasharray="8 6"/>
  ${heading(288,'কান (Ear) — কাটা দৃশ্য')}

  <!-- ===== চোখ ===== -->
  <g>
    <!-- অপটিক স্নায়ু -->
    <path d="M258 118 C 300 124 336 138 368 158 L356 186 C 328 166 294 154 256 150 Z"
          fill="url(#${p}-nerve)" stroke="#c98a2d" stroke-width="2"/>
    <path d="M266 132 C 300 141 330 154 356 170" fill="none" stroke="#d9a441" stroke-width="2.4"/>
    <!-- স্ক্লেরা / কোরয়েড -->
    <circle cx="182" cy="140" r="99" fill="url(#${p}-sclera)" stroke="#b8a88f" stroke-width="2.6" filter="url(#${p}-sh)"/>
    <circle cx="189" cy="140" r="90" fill="#5d2a35"/>
  </g>

  <!-- 2: Retina -->
  <g class="svgPart" data-part="2">
    <circle cx="194" cy="140" r="83" fill="url(#${p}-retina)"/>
    <ellipse cx="202" cy="140" rx="70" ry="76" fill="url(#${p}-vitreous)"/>
    ${vessels}
    <ellipse cx="258" cy="140" rx="8" ry="15" fill="#ffe0b2" stroke="#e65100" stroke-width="1.8"/>
    <circle cx="250" cy="116" r="5" fill="#6d1b1b"/>
    ${leader(238,80,268,62,'#c62828')}${chip(262,34,130,3,'রেটিনা','Retina','#c62828')}
  </g>

  <g>
    <!-- সিলিয়ারি বডি + জোনিউল -->
    <path d="M102 78 C 124 66 148 68 158 84 C 144 94 122 94 108 89 Z" fill="#6d3b2a" stroke="#4e2618" stroke-width="1.8"/>
    <path d="M102 202 C 124 214 148 212 158 196 C 144 186 122 186 108 191 Z" fill="#6d3b2a" stroke="#4e2618" stroke-width="1.8"/>
    <path d="M126 86 L131 102 M138 86 L136 102 M126 194 L131 178 M138 194 L136 178" stroke="#a1887f" stroke-width="1.8"/>
    <!-- আইরিস + পিউপিল -->
    <path d="M102 84 C 118 110 120 170 102 196 C 90 170 90 110 102 84 Z" fill="url(#${p}-iris)" stroke="#4e2c14" stroke-width="2"/>
    <path d="M104 118 C 111 132 111 148 104 162 C 98 148 98 132 104 118 Z" fill="#120d0a"/>
    <!-- সামনের প্রকোষ্ঠ -->
    <path d="M80 92 C 92 116 94 164 80 188 C 70 158 70 122 80 92 Z" fill="#b3e5fc" opacity="0.55"/>
  </g>

  <!-- 1: Lens -->
  <g class="svgPart" data-part="1">
    <path d="M132 94 C 154 116 154 164 132 186 C 110 164 110 116 132 94 Z"
          fill="url(#${p}-lens)" stroke="#c98a2d" stroke-width="2.4" filter="url(#${p}-sh)"/>
    <path d="M132 108 C 146 122 146 158 132 172 C 118 158 118 122 132 108 Z" fill="none" stroke="#e0aa4e" stroke-width="2"/>
    <ellipse cx="132" cy="140" rx="7.5" ry="20" fill="#f2c14e" opacity="0.75"/>
    <ellipse cx="122" cy="120" rx="4.6" ry="14" transform="rotate(14 122 120)" fill="#fff" opacity="0.55"/>
    ${leader(124,182,96,206,'#c98a2d')}${chip(8,204,124,2,'লেন্স','Lens','#c98a2d')}
  </g>

  <!-- 0: Cornea + চোখের পাতা -->
  <g class="svgPart" data-part="0">
    <path d="M94 76 C 68 96 60 118 60 140 C 60 162 68 184 94 204 C 80 178 75 160 75 140 C 75 120 80 102 94 76 Z"
          fill="url(#${p}-cornea)" stroke="#5f9db8" stroke-width="2.4"/>
    <path d="M70 102 C 63 120 63 138 68 154" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.9"/>
    <path d="M52 66 C 76 42 116 34 148 46 C 116 48 84 58 62 80 Z" fill="#f3ddc8" stroke="#c9a68a" stroke-width="1.9"/>
    <path d="M52 214 C 76 238 116 246 148 234 C 116 232 84 222 62 200 Z" fill="#f3ddc8" stroke="#c9a68a" stroke-width="1.9"/>
    <path d="M56 74 l-10 -7 M66 62 l-8 -10 M56 206 l-10 7 M66 218 l-8 10" stroke="#5d4037" stroke-width="2.6" stroke-linecap="round"/>
    ${leader(66,104,52,84,'#4e8aa5')}${chip(8,34,132,1,'কর্নিয়া','Cornea','#4e8aa5')}
  </g>

  <!-- আলোর রশ্মি -->
  <g opacity="0.95">
    <path d="M10 96 L102 124 L132 136 L254 140 M10 184 L102 156 L132 144 L254 140"
          fill="none" stroke="#ffe082" stroke-width="6" stroke-linecap="round" opacity="0.35"/>
    <path d="M10 96 L102 124 L132 136 L254 140 M10 140 L254 140 M10 184 L102 156 L132 144 L254 140"
          fill="none" stroke="#f9a825" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="254" cy="140" r="4.6" fill="#f9a825" stroke="#fff" stroke-width="1.6"/>
  </g>
  <g class="anno">
    ${anno(215,254,'আলোর রশ্মি → ফোকাস রেটিনায়','middle')}
    ${anno(14,168,'আইরিস')}
    ${leader(98,166,62,166,'#8d6e63')}
    ${anno(300,222,'অপটিক স্নায়ু')}
    ${leader(340,176,330,210,'#c98a2d')}
  </g>

  <!-- ===== কান ===== -->
  <g>
    <!-- টেম্পোরাল হাড়ের পটভূমি -->
    <path d="M176 306 C 232 290 330 290 374 312 C 394 324 397 356 392 398 C 386 442 364 476 326 486
             L248 486 C 206 474 178 444 172 402 C 167 364 166 322 176 306 Z"
          fill="#f1e6d2" stroke="#d3bd97" stroke-width="2.2"/>
    <!-- মাঝকানের গহ্বর -->
    <path d="M204 332 C 234 318 268 324 282 346 C 293 366 291 400 275 418 C 255 436 224 434 208 416
             C 197 390 197 354 204 332 Z" fill="#fff8ec" stroke="#d8c9a8" stroke-width="2"/>
    <!-- ইউস্টেশিয়ান টিউব -->
    <path d="M230 422 C 262 444 296 458 332 464 L328 480 C 290 472 254 454 224 434 Z"
          fill="#f8bbd0" stroke="#c48b9a" stroke-width="2"/>
    <!-- ভেস্টিবিউল + সেমিসার্কুলার ক্যানাল -->
    <ellipse cx="300" cy="382" rx="16" ry="21" fill="url(#${p}-inner)" stroke="#8e6cc8" stroke-width="2"/>
    <path d="M292 364 C 278 332 294 306 320 306 C 344 306 354 330 346 356" fill="none" stroke="#8e6cc8" stroke-width="9" stroke-linecap="round"/>
    <path d="M292 364 C 278 332 294 306 320 306 C 344 306 354 330 346 356" fill="none" stroke="#d9c8f5" stroke-width="4.6" stroke-linecap="round"/>
    <path d="M308 362 C 320 336 346 328 364 342 C 378 352 378 372 364 382" fill="none" stroke="#8e6cc8" stroke-width="9" stroke-linecap="round"/>
    <path d="M308 362 C 320 336 346 328 364 342 C 378 352 378 372 364 382" fill="none" stroke="#d9c8f5" stroke-width="4.6" stroke-linecap="round"/>
    <!-- অডিটরি স্নায়ু -->
    <path d="M352 402 C 368 396 382 390 394 384 L394 410 C 380 416 366 420 354 422 Z"
          fill="url(#${p}-nerve)" stroke="#c98a2d" stroke-width="1.9"/>
    <!-- কানের নালী -->
    <path d="M108 362 C 142 352 174 354 202 366 L202 400 C 172 408 140 408 108 402 Z"
          fill="#f7e3d0" stroke="#c9a68a" stroke-width="2"/>
    <path d="M112 378 C 142 371 172 373 200 381" fill="none" stroke="#e5c39a" stroke-width="8" stroke-linecap="round"/>
    <!-- বাইরের কান (pinna) — বড় -->
    <path d="M100 306 C 70 297 44 316 40 352 C 36 388 47 424 67 446 C 80 461 100 463 111 450
             C 120 439 118 424 109 415 C 122 401 126 374 119 346 C 115 326 110 312 100 306 Z"
          fill="url(#${p}-pinna)" stroke="#b98a68" stroke-width="2.4" filter="url(#${p}-sh)"/>
    <path d="M96 322 C 73 318 57 336 55 363 C 53 392 62 418 78 434 M96 340 C 82 340 73 354 74 372
             C 75 390 84 406 98 410 M104 384 q13 4 11 18 q-2 11 -15 11"
          fill="none" stroke="#c98f6a" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="88" cy="448" rx="15" ry="17" fill="url(#${p}-pinna)" stroke="#b98a68" stroke-width="2"/>
    ${waves}
  </g>

  <!-- 3: Eardrum + মাঝকানের হাড় (বড়) -->
  <g class="svgPart" data-part="3">
    <!-- ম্যালিয়াস -->
    <path d="M222 338 C 232 333 242 340 241 351 C 240 360 233 364 228 362 L221 396 C 219 405 209 405 209 396 L216 358 C 213 349 215 341 222 338 Z"
          fill="url(#${p}-bone)" stroke="#8d7a68" stroke-width="2"/>
    <!-- ইনকাস -->
    <path d="M246 340 C 258 338 267 347 265 358 C 264 366 258 370 253 368 L251 398 C 251 406 241 406 241 397 L243 366 C 239 355 239 343 246 340 Z"
          fill="url(#${p}-bone)" stroke="#8d7a68" stroke-width="2"/>
    <!-- স্টেপিস -->
    <path d="M253 398 C 264 389 278 389 285 398 L285 410 C 274 403 264 403 255 410 Z M269 410 L269 420"
          fill="url(#${p}-bone)" stroke="#8d7a68" stroke-width="2"/>
    <ellipse cx="287" cy="404" rx="6" ry="11" fill="#d9c8f5" stroke="#8e6cc8" stroke-width="1.7"/>
    <!-- কর্ণপটহ -->
    <path d="M204 352 C 214 370 214 394 204 412 C 196 394 196 370 204 352 Z"
          fill="url(#${p}-drum)" stroke="#b0707f" stroke-width="2.4" filter="url(#${p}-sh)"/>
    <path d="M205 362 C 210 376 210 390 205 402" fill="none" stroke="#fff" stroke-width="2.8" opacity="0.85"/>
    ${leader(200,410,168,464,'#b0707f')}${chip(92,462,140,4,'কর্ণপটহ','Eardrum','#b0707f')}
  </g>

  <!-- 4: Cochlea (বড় শামুক-প্যাঁচ) -->
  <g class="svgPart" data-part="4">
    <circle cx="330" cy="428" r="43" fill="url(#${p}-cochlea)" stroke="#6a4c9e" stroke-width="2.6" filter="url(#${p}-sh)"/>
    <path d="${spiral}" fill="none" stroke="#4527a0" stroke-width="6.4" stroke-linecap="round"/>
    <path d="${spiral}" fill="none" stroke="#b39ddb" stroke-width="2.8" stroke-linecap="round"/>
    <circle cx="330" cy="428" r="6.4" fill="#311b92"/>
    <ellipse cx="310" cy="402" rx="14" ry="8" transform="rotate(-32 310 402)" fill="#fff" opacity="0.3"/>
    ${leader(336,468,330,466,'#6a4c9e')}${chip(252,464,140,5,'ককলিয়া','Cochlea','#6a4c9e')}
  </g>

  <g class="anno">
    ${anno(12,330,'শব্দ তরঙ্গ')}
    ${anno(10,500,'বাইরের কান')}
    ${leader(80,462,70,488,'#b98a68')}
    ${anno(116,342,'কানের নালী')}
    ${leader(150,360,148,350,'#b98a68')}
    ${anno(228,322,'কানের হাড় (৩টি)','middle')}
    ${leader(238,340,240,330,'#8d7a68')}
    ${anno(392,300,'সেমিসার্কুলার ক্যানাল','end')}
  </g>`;

  const defs = `${softShadow(p)}
    <radialGradient id="${p}-sclera" cx="0.38" cy="0.34" r="0.95">
      <stop offset="0" stop-color="#ffffff"/><stop offset="0.75" stop-color="#f5efe4"/><stop offset="1" stop-color="#ddd0ba"/></radialGradient>
    <radialGradient id="${p}-retina" cx="0.55" cy="0.5" r="0.75">
      <stop offset="0" stop-color="#ffab91"/><stop offset="0.65" stop-color="#ef6c4a"/><stop offset="1" stop-color="#c63d21"/></radialGradient>
    <radialGradient id="${p}-vitreous" cx="0.45" cy="0.42" r="0.8">
      <stop offset="0" stop-color="#e3f2fd"/><stop offset="1" stop-color="#a9cfe8"/></radialGradient>
    <linearGradient id="${p}-iris" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8d5a2b"/><stop offset="0.5" stop-color="#5d7a3a"/><stop offset="1" stop-color="#3e2723"/></linearGradient>
    <radialGradient id="${p}-lens" cx="0.42" cy="0.38" r="0.9">
      <stop offset="0" stop-color="#fff8e1"/><stop offset="0.65" stop-color="#f7dc9a"/><stop offset="1" stop-color="#e8b84b"/></radialGradient>
    <linearGradient id="${p}-cornea" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#e1f5fe" stop-opacity="0.95"/><stop offset="1" stop-color="#a9d6e8" stop-opacity="0.45"/></linearGradient>
    <linearGradient id="${p}-nerve" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fdf0cd"/><stop offset="1" stop-color="#eec26e"/></linearGradient>
    <radialGradient id="${p}-pinna" cx="0.42" cy="0.34" r="0.95">
      <stop offset="0" stop-color="#faecdc"/><stop offset="1" stop-color="#eec9a8"/></radialGradient>
    <linearGradient id="${p}-bone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fffdf4"/><stop offset="1" stop-color="#e3d5b8"/></linearGradient>
    <linearGradient id="${p}-drum" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#f8d7de"/><stop offset="0.55" stop-color="#f2e8e4"/><stop offset="1" stop-color="#d9a7b4"/></linearGradient>
    <radialGradient id="${p}-inner" cx="0.42" cy="0.34" r="0.95">
      <stop offset="0" stop-color="#d9c8f5"/><stop offset="1" stop-color="#9575cd"/></radialGradient>
    <radialGradient id="${p}-cochlea" cx="0.4" cy="0.32" r="0.95">
      <stop offset="0" stop-color="#e6dcf7"/><stop offset="1" stop-color="#a685e0"/></radialGradient>`;
  return wrap(p,'চোখ ও কানের লেবেলযুক্ত ডায়াগ্রাম',defs,inner);
}

window.LAB2D = window.LAB2D || {};
window.LAB2D.nervous = nervousSVG;
window.LAB2D.endocrine = endocrineSVG;
window.LAB2D.lymphatic = lymphaticSVG;
window.LAB2D['eye-ear'] = eyeEarSVG;
})();
