// Nursing 2nd Year Lab — textbook-মানের লেবেলযুক্ত 2D SVG মেডিকেল ইলাস্ট্রেশন
// Nervous / Endocrine / Lymphatic / Eye-Ear — সব কোডে আঁকা SVG, কোনো বাইরের ছবি নয়।
(function(){
'use strict';
const F = "font-family:'Hind Siliguri','Noto Sans Bengali',sans-serif";

/* ---------- shared helpers ---------- */
const badge = (x,y,n)=>`<g class="svgBadge"><circle cx="${x}" cy="${y}" r="13" fill="#0f766e" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" style="${F}">${n}</text></g>`;

// দুই লাইনের প্রধান লেবেল: বাংলা (বড়) + English
const lab = (x,y,bn,en,anchor='start')=>
 `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="14.5" font-weight="700" fill="#263238" style="${F}">${bn}</text>`+
 `<text x="${x}" y="${y+16}" text-anchor="${anchor}" font-size="13" font-weight="600" fill="#546e7a" style="${F}">${en}</text>`;

// ছোট সহায়ক লেবেল (guided অংশের বাইরে)
const anno = (x,y,t,anchor='start',size=11.5)=>
 `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="600" fill="#607d8b" style="${F}">${t}</text>`;
const anno2 = (x,y,t1,t2,anchor='start')=> anno(x,y,t1,anchor)+anno(x,y+14,t2,anchor);

// লিডার লাইন: অঙ্গের গায়ে ছোট বিন্দু, সেখান থেকে লেবেল পর্যন্ত পাতলা রেখা
const leader = (x1,y1,x2,y2,c='#8aa0a8')=>
 `<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="${c}" stroke-width="1.4"/><circle cx="${x1}" cy="${y1}" r="2.7" fill="${c}"/>`;
// কনুই-ভাঁজ লিডার (অঙ্গ থেকে অনুভূমিক বেরিয়ে তারপর লেবেলের দিকে)
const leaderE = (x1,y1,x2,y2,c='#8aa0a8')=>{
  const mx = x1 + (x2>x1?1:-1)*Math.max(14,Math.abs(x2-x1)*0.45);
  return `<path d="M${x1} ${y1} L${mx} ${y1} L${x2} ${y2}" fill="none" stroke="${c}" stroke-width="1.4" stroke-linejoin="round"/><circle cx="${x1}" cy="${y1}" r="2.7" fill="${c}"/>`;
};

// সূক্ষ্ম stipple টেক্সচার (নির্ধারিত seed — প্রতিবার একই ছবি)
function stipple(cx,cy,rx,ry,n,color,r=1.1,op=0.35,seed=7){
  let s=seed*9973+11, out='';
  const rnd=()=>{ s=(s*1103515245+12345)%2147483648; return s/2147483648; };
  for(let i=0;i<n;i++){
    const a=rnd()*Math.PI*2, d=Math.sqrt(rnd())*0.92;
    out+=`<circle cx="${(cx+Math.cos(a)*rx*d).toFixed(1)}" cy="${(cy+Math.sin(a)*ry*d).toFixed(1)}" r="${r}" fill="${color}" opacity="${op}"/>`;
  }
  return out;
}

// শিম/বিন আকৃতি (lymph node, kidney, spleen-এর ভিত্তি)
const bean = (x,y,w,h,rot,fill,stroke,sw=1.6)=>
 `<path transform="translate(${x} ${y}) rotate(${rot})" d="M0 ${-h/2} C ${w*0.62} ${-h/2} ${w*0.58} ${h*0.28} ${w*0.18} ${h/2} C ${-w*0.05} ${h*0.58} ${-w*0.34} ${h*0.42} ${-w*0.3} ${h*0.12} C ${-w*0.27} ${-h*0.05} ${-w*0.44} ${-h*0.16} ${-w*0.4} ${-h*0.34} C ${-w*0.34} ${-h*0.52} ${-w*0.12} ${-h/2} 0 ${-h/2} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;

// প্রবাহের তীর
const arrow = (x,y,rot,c='#2e7d32',s=1)=>
 `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="M0 -7 L5 4 L0 1 L-5 4 Z" fill="${c}"/>`;

// সামনের দিকের শরীরের সিলুয়েট (কেন্দ্র x=200, dx দিয়ে সরানো হয়)
function body(dx,p,face=true){
  return `<g transform="translate(${dx} 0)">
    <ellipse cx="200" cy="512" rx="86" ry="7" fill="#e8dcc4" opacity="0.7"/>
    <rect x="188" y="70" width="24" height="30" rx="7" fill="url(#${p}-body)" stroke="#c9a68a" stroke-width="1.4"/>
    <path d="M186 84 C172 90 156 96 146 108 C134 122 128 148 124 182 C121 214 118 242 118 260
             C118 274 128 278 133 268 C138 256 140 224 144 196 C146 182 149 172 152 166
             C154 196 156 232 156 262 C156 288 152 306 152 326 C152 368 156 424 160 470
             C161 486 162 496 162 503 C174 506 188 506 188 498 C188 462 190 408 194 362
             C196 344 198 334 200 328 C202 334 204 344 206 362 C210 408 212 462 212 498
             C212 506 226 506 238 503 C238 496 239 486 240 470 C244 424 248 368 248 326
             C248 306 244 288 244 262 C244 232 246 196 248 166 C251 172 254 182 256 196
             C260 224 262 256 267 268 C272 278 282 274 282 260 C282 242 279 214 276 182
             C272 148 266 122 254 108 C244 96 228 90 214 84 C208 92 192 92 186 84 Z"
          fill="url(#${p}-body)" stroke="#c9a68a" stroke-width="1.6" stroke-linejoin="round"/>
    <ellipse cx="168" cy="54" rx="6" ry="10" fill="url(#${p}-body)" stroke="#c9a68a" stroke-width="1.3"/>
    <ellipse cx="232" cy="54" rx="6" ry="10" fill="url(#${p}-body)" stroke="#c9a68a" stroke-width="1.3"/>
    <ellipse cx="200" cy="48" rx="31" ry="37" fill="url(#${p}-body)" stroke="#c9a68a" stroke-width="1.6"/>
    ${face?`<path d="M182 50 q6 -4 12 0 M206 50 q6 -4 12 0" fill="none" stroke="#b98a68" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M200 54 q3 8 -1 12 M192 74 q8 4 16 0" fill="none" stroke="#b98a68" stroke-width="1.5" stroke-linecap="round"/>`:''}
    <path d="M172 116 q14 7 26 5 M228 116 q-14 7 -26 5" fill="none" stroke="#d9bda0" stroke-width="1.6"/>
    <circle cx="200" cy="262" r="2.6" fill="#d9bda0"/>
  </g>`;
}
const bodyGrad = p=>`<linearGradient id="${p}-body" x1="0" y1="0" x2="1" y2="0">
  <stop offset="0" stop-color="#f3ddc8"/><stop offset="0.5" stop-color="#faecdc"/><stop offset="1" stop-color="#efd3b8"/></linearGradient>`;
const bgGrad = p=>`<radialGradient id="${p}-bg" cx="0.5" cy="0.42" r="0.85">
  <stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#fbf7ef"/></radialGradient>`;
const softShadow = p=>`<filter id="${p}-sh" x="-30%" y="-30%" width="160%" height="160%">
  <feDropShadow dx="0" dy="2.5" stdDeviation="2.6" flood-color="#8d6e63" flood-opacity="0.28"/></filter>`;

function wrap(p,aria,defs,inner){
  return `<svg viewBox="0 0 400 520" style="width:100%;height:auto;display:block" role="img" aria-label="${aria}">
  <defs>${bgGrad(p)}${defs}</defs>
  <rect x="0" y="0" width="400" height="520" fill="#fbf7ef"/>
  <rect x="0" y="0" width="400" height="520" fill="url(#${p}-bg)"/>
  ${inner}
  <rect x="1" y="1" width="398" height="518" fill="none" stroke="#e7dcc8" stroke-width="2"/>
</svg>`;
}
// ইনসেট বাক্স (বড় করে দেখানো অংশ)
const insetBox = (x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#fffdf8" stroke="#d8c9a8" stroke-width="1.8"/>
  <rect x="${x+3}" y="${y+3}" width="${w-6}" height="${h-6}" rx="9" fill="none" stroke="#efe4cb" stroke-width="1.2"/>`;

/* ================================================================
   1) NERVOUS SYSTEM — স্নায়ুতন্ত্র
   0 Neuron, 1 Cerebrum, 2 Cerebellum, 3 Spinal Cord, 4 Autonomic
   ================================================================ */
function nervousSVG(){
  const p='nv', cx=165; // শরীরের কেন্দ্র
  // মেরুদণ্ডের কশেরুকা (পেছনে হালকা)
  let vert='';
  for(let i=0;i<12;i++){ const y=104+i*19;
    vert+=`<rect x="${cx-17}" y="${y}" width="34" height="14" rx="5" fill="#f1e6d2" stroke="#d3bd97" stroke-width="1.2"/>
           <path d="M${cx-17} ${y+7} h-7 M${cx+17} ${y+7} h7" stroke="#d3bd97" stroke-width="2.4" stroke-linecap="round"/>`;
  }
  // পেরিফেরাল স্নায়ু (base — সবসময় দেখা যাবে)
  const nerve=(d,w=3)=>`<path d="${d}" fill="none" stroke="#b97f1e" stroke-width="${w+2}" stroke-linecap="round" opacity="0.85"/>
                         <path d="${d}" fill="none" stroke="#f6d365" stroke-width="${w}" stroke-linecap="round"/>`;
  let nerves='';
  for(const s of [-1,1]){
    // ব্রাকিয়াল প্লেক্সাস → হাত
    nerves+=nerve(`M${cx+s*6} 122 C ${cx+s*34} 124 ${cx+s*52} 136 ${cx+s*58} 160 C ${cx+s*62} 196 ${cx+s*66} 228 ${cx+s*70} 256`,3.4);
    nerves+=nerve(`M${cx+s*6} 134 C ${cx+s*30} 140 ${cx+s*46} 156 ${cx+s*50} 184 C ${cx+s*53} 214 ${cx+s*56} 240 ${cx+s*60} 262`,2.4);
    nerves+=nerve(`M${cx+s*70} 256 q ${s*4} 10 ${s*1} 16 M${cx+s*64} 260 q ${s*1} 10 ${-s*3} 14`,1.6);
    // আন্তঃপাঁজর স্নায়ু
    for(let i=0;i<4;i++){ const y=158+i*26;
      nerves+=nerve(`M${cx+s*7} ${y} C ${cx+s*30} ${y+2} ${cx+s*44} ${y+10} ${cx+s*47} ${y+24}`,1.9);
    }
    // লাম্বার → ঊরু, সায়াটিক → পা
    nerves+=nerve(`M${cx+s*7} 282 C ${cx+s*30} 292 ${cx+s*42} 312 ${cx+s*40} 344 C ${cx+s*38} 380 ${cx+s*36} 420 ${cx+s*34} 462`,2.6);
    nerves+=nerve(`M${cx+s*5} 306 C ${cx+s*24} 322 ${cx+s*30} 348 ${cx+s*27} 384 C ${cx+s*24} 424 ${cx+s*22} 462 ${cx+s*21} 494`,4.2); // sciatic
    nerves+=nerve(`M${cx+s*25} 430 C ${cx+s*36} 448 ${cx+s*40} 472 ${cx+s*38} 494`,2);
    nerves+=nerve(`M${cx+s*21} 494 q ${s*8} 6 ${s*16} 5`,1.6);
  }
  // সুষুম্নাকাণ্ড থেকে বেরোনো জোড়া শিকড়
  let roots='';
  for(let i=0;i<9;i++){ const y=128+i*24;
    roots+=`<path d="M${cx-6} ${y} q-14 3 -22 12 M${cx+6} ${y} q14 3 22 12" fill="none" stroke="#e9b949" stroke-width="2.2" stroke-linecap="round"/>
            <circle cx="${cx-15}" cy="${y+5}" r="3.4" fill="#f2c94c" stroke="#b97f1e" stroke-width="1.1"/>
            <circle cx="${cx+15}" cy="${y+5}" r="3.4" fill="#f2c94c" stroke="#b97f1e" stroke-width="1.1"/>`;
  }
  // cauda equina
  let cauda='';
  for(let i=-4;i<=4;i++){
    cauda+=`<path d="M${cx+i*1.6} 330 C ${cx+i*4} 352 ${cx+i*6.5} 372 ${cx+i*8} 398" fill="none" stroke="#e9b949" stroke-width="2" stroke-linecap="round"/>`;
  }
  // সেরিব্রামের ভাঁজ (gyri)
  const gyri=`
    <path d="M140 34 q8 -9 17 -3 q9 6 3 13 q-6 7 -14 3 M166 26 q10 -6 17 2 q7 8 -2 14 q-9 5 -15 -2
             M138 56 q9 -6 16 1 q7 7 -1 12 M172 54 q10 -5 16 3 q5 8 -4 12
             M150 44 q7 -8 15 -4 M184 40 q8 2 8 10" fill="none" stroke="#c96f5e" stroke-width="2.2" stroke-linecap="round" opacity="0.75"/>
    <path d="M146 66 q10 5 20 1 M176 67 q9 3 16 -2" fill="none" stroke="#c96f5e" stroke-width="2" stroke-linecap="round" opacity="0.6"/>`;
  // সেরিবেলামের পাতলা স্তর (folia)
  const folia=(x,y)=>`<path d="M${x-15} ${y-4} q15 7 30 0 M${x-16} ${y+1} q16 7 32 0 M${x-14} ${y+6} q14 6 28 0" fill="none" stroke="#a85b4a" stroke-width="1.7" stroke-linecap="round"/>`;
  // অটোনমিক: সিমপ্যাথেটিক চেইন (কমলা গিঁট) + ভেগাস (বেগুনি)
  let chain='';
  for(const s of [-1,1]){
    chain+=`<path d="M${cx+s*24} 118 C ${cx+s*27} 180 ${cx+s*27} 250 ${cx+s*22} 312" fill="none" stroke="#e65100" stroke-width="2.2"/>`;
    for(let i=0;i<9;i++){ const y=126+i*23, x=cx+s*(25-Math.max(0,i-6)*1.6);
      chain+=`<ellipse cx="${x}" cy="${y}" rx="5.2" ry="7" fill="#fb8c00" stroke="#bf360c" stroke-width="1.4"/>
              <path d="M${x-s*4} ${y} q${-s*9} 1 ${-s*15} 5" fill="none" stroke="#fb8c00" stroke-width="1.6"/>`;
    }
    // হৃৎপিণ্ড ও অন্ত্রে শাখা
    chain+=`<path d="M${cx+s*25} 158 C ${cx+s*16} 162 ${cx+s*10} 168 ${cx+s*6} 176" fill="none" stroke="#e65100" stroke-width="2"/>
            <path d="M${cx+s*26} 238 C ${cx+s*16} 244 ${cx+s*10} 252 ${cx+s*7} 262" fill="none" stroke="#e65100" stroke-width="2"/>`;
    // ভেগাস স্নায়ু (প্যারাসিমপ্যাথেটিক)
    chain+=`<path d="M${cx+s*7} 96 C ${cx+s*13} 128 ${cx+s*12} 156 ${cx+s*8} 182 C ${cx+s*5} 214 ${cx+s*6} 244 ${cx+s*4} 272" fill="none" stroke="#7b1fa2" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="1 0" opacity="0.9"/>`;
  }
  // নিউরন ইনসেটের মায়েলিন খণ্ড
  let myelin='';
  const segX=[300,322,344];
  for(const x of segX){
    myelin+=`<rect x="${x}" y="437" width="19" height="17" rx="8.5" fill="url(#${p}-myelin)" stroke="#c98a2d" stroke-width="1.5"/>
             <path d="M${x+4} 440 q5 6 0 11 M${x+10} 439 q5 7 0 13 M${x+15} 440 q4 6 0 11" fill="none" stroke="#e0aa4e" stroke-width="1.3"/>`;
  }

  const inner = `
  ${body(cx-200,p)}
  <g>${vert}${nerves}${roots}</g>

  <!-- 3: Spinal Cord -->
  <g class="svgPart" data-part="3">
    <path d="M${cx-7} 96 L${cx+7} 96 C ${cx+8} 160 ${cx+8} 240 ${cx+6} 300 C ${cx+5} 320 ${cx+3} 330 ${cx} 334
             C ${cx-3} 330 ${cx-5} 320 ${cx-6} 300 C ${cx-8} 240 ${cx-8} 160 ${cx-7} 96 Z"
          fill="url(#${p}-cord)" stroke="#c98a2d" stroke-width="1.8" filter="url(#${p}-sh)"/>
    <path d="M${cx} 100 L${cx} 328" stroke="#d9a441" stroke-width="1.6" stroke-dasharray="5 4"/>
    <ellipse cx="${cx}" cy="150" rx="4.6" ry="26" fill="#f7dc9a" opacity="0.8"/>
    <ellipse cx="${cx}" cy="292" rx="4.4" ry="20" fill="#f7dc9a" opacity="0.8"/>
    ${cauda}
    ${leader(cx+8,212,268,212)}${badge(258,196,4)}${lab(272,208,'সুষুম্নাকাণ্ড','Spinal Cord')}
    ${anno(234,406,'কডা ইকুইনা','end',11)}
  </g>

  <!-- 4: Autonomic System -->
  <g class="svgPart" data-part="4">
    <path d="M${cx} 196 C ${cx-16} 182 ${cx-26} 168 ${cx-20} 154 C ${cx-15} 143 ${cx-4} 143 ${cx} 152
             C ${cx+4} 143 ${cx+15} 143 ${cx+20} 154 C ${cx+26} 168 ${cx+16} 182 ${cx} 196 Z"
          fill="#ef9a9a" stroke="#c62828" stroke-width="1.6" opacity="0.85"/>
    <path d="M${cx-24} 232 q12 -9 24 0 q12 9 24 0 M${cx-26} 248 q13 -9 26 0 q13 9 26 0
             M${cx-24} 264 q12 -9 24 0 q12 9 24 0 M${cx-18} 280 q9 -8 18 0 q9 8 18 0"
          fill="none" stroke="#e5989b" stroke-width="5.5" stroke-linecap="round" opacity="0.75"/>
    ${chain}
    ${leader(cx+27,262,268,292,'#e65100')}${badge(258,276,5)}${lab(272,288,'স্বয়ংক্রিয় স্নায়ুতন্ত্র','Autonomic System')}
    ${anno(272,322,'কমলা = সিমপ্যাথেটিক')}
    ${anno(272,337,'বেগুনি = প্যারাসিমপ্যাথেটিক')}
  </g>

  <!-- 2: Cerebellum + brainstem -->
  <g class="svgPart" data-part="2">
    <path d="M${cx-6} 70 L${cx+6} 70 C ${cx+7} 84 ${cx+6} 94 ${cx+5} 104 L${cx-5} 104 C ${cx-6} 94 ${cx-7} 84 ${cx-6} 70 Z"
          fill="#f3cf9e" stroke="#c98a2d" stroke-width="1.5"/>
    <ellipse cx="${cx-18}" cy="82" rx="18" ry="12" fill="url(#${p}-cereb)" stroke="#a85b4a" stroke-width="1.7" filter="url(#${p}-sh)"/>
    <ellipse cx="${cx+18}" cy="82" rx="18" ry="12" fill="url(#${p}-cereb)" stroke="#a85b4a" stroke-width="1.7" filter="url(#${p}-sh)"/>
    ${folia(cx-18,82)}${folia(cx+18,82)}
    ${leader(cx+34,84,268,96)}${badge(258,80,3)}${lab(272,92,'সেরিবেলাম','Cerebellum')}
  </g>

  <!-- 1: Cerebrum -->
  <g class="svgPart" data-part="1">
    <clipPath id="${p}-brainclip"><path d="M${cx-34} 50 C ${cx-36} 28 ${cx-20} 13 ${cx} 12 C ${cx+21} 13 ${cx+36} 28 ${cx+34} 50 C ${cx+32} 65 ${cx+22} 73 ${cx+11} 74 L${cx-11} 74 C ${cx-22} 73 ${cx-32} 65 ${cx-34} 50 Z"/></clipPath>
    <path d="M${cx-34} 50 C ${cx-36} 28 ${cx-20} 13 ${cx} 12 C ${cx+21} 13 ${cx+36} 28 ${cx+34} 50 C ${cx+32} 65 ${cx+22} 73 ${cx+11} 74 L${cx-11} 74 C ${cx-22} 73 ${cx-32} 65 ${cx-34} 50 Z"
          fill="url(#${p}-brain)" stroke="#b45a48" stroke-width="2" filter="url(#${p}-sh)"/>
    <g clip-path="url(#${p}-brainclip)">${gyri}
      <ellipse cx="${cx-14}" cy="30" rx="17" ry="10" fill="#fff" opacity="0.28"/>
      ${stipple(cx,44,30,26,42,'#c96f5e',1,0.3,3)}
    </g>
    <path d="M${cx} 13 C ${cx-2} 32 ${cx+2} 54 ${cx} 73" fill="none" stroke="#a34a3a" stroke-width="2.4"/>
    ${leader(cx+30,34,268,40)}${badge(258,24,2)}${lab(272,36,'সেরিব্রাম','Cerebrum')}
  </g>

  <g class="anno">
    ${anno(14,150,'ব্রাকিয়াল')}${anno(14,165,'প্লেক্সাস')}
    ${anno(14,438,'সায়াটিক স্নায়ু')}${anno(14,453,'Sciatic nerve')}
    ${leader(88,146,104,150,'#c9a227')}${leader(96,434,132,446,'#c9a227')}
  </g>

  <!-- 0: Neuron (বড় ইনসেট) -->
  <g class="svgPart" data-part="0">
    ${insetBox(240,356,154,158)}
    ${badge(256,372,1)}${lab(274,368,'নিউরন','Neuron')}
    <!-- ডেনড্রাইট শাখা -->
    <path d="M272 438 C 262 428 256 420 250 408 M258 424 C 252 420 248 414 246 406 M262 430 C 256 434 250 434 245 432
             M276 430 C 270 418 268 408 270 398 M272 414 C 266 408 262 402 261 394
             M282 428 C 284 416 288 406 294 398 M284 414 C 290 408 296 404 302 402"
          fill="none" stroke="#8e6cc8" stroke-width="2.6" stroke-linecap="round"/>
    <!-- কোষদেহ -->
    <path d="M262 446 C 260 432 270 422 282 423 C 294 424 300 434 298 446 C 296 457 288 463 279 462 C 269 461 263 456 262 446 Z"
          fill="url(#${p}-soma)" stroke="#6a4c9e" stroke-width="1.9"/>
    <circle cx="280" cy="443" r="8.5" fill="#5e35b1"/><circle cx="280" cy="443" r="3.4" fill="#311b92"/>
    ${stipple(280,443,15,15,16,'#7e57c2',1.1,0.5,5)}
    <!-- অ্যাক্সন + মায়েলিন -->
    <path d="M297 446 L366 446" stroke="#8e6cc8" stroke-width="4.6" stroke-linecap="round"/>
    ${myelin}
    <!-- অ্যাক্সন টার্মিনাল + সিন্যাপস -->
    <path d="M366 446 C 374 444 380 438 384 430 M366 446 C 375 447 382 450 387 456 M366 446 C 372 452 376 458 378 466"
          fill="none" stroke="#8e6cc8" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="385" cy="428" r="4.6" fill="#7e57c2" stroke="#4527a0" stroke-width="1.3"/>
    <circle cx="389" cy="457" r="4.6" fill="#7e57c2" stroke="#4527a0" stroke-width="1.3"/>
    <circle cx="379" cy="469" r="4.6" fill="#7e57c2" stroke="#4527a0" stroke-width="1.3"/>
    <path d="M368 486 C 374 476 386 474 392 482 L392 508 L360 508 C 358 498 362 491 368 486 Z" fill="#d1c4e9" stroke="#9575cd" stroke-width="1.5" opacity="0.9"/>
    <circle cx="384" cy="470" r="1.9" fill="#4527a0"/><circle cx="388" cy="476" r="1.9" fill="#4527a0"/><circle cx="376" cy="478" r="1.9" fill="#4527a0"/>
    ${anno(246,392,'ডেনড্রাইট','start',10.5)}
    ${anno(252,482,'কোষদেহ','start',10.5)}${anno(252,495,'(nucleus-সহ)','start',10)}
    ${anno(306,430,'মায়েলিন আবরণ','middle',10.5)}
    ${anno(320,472,'নোড অব র‍্যানভিয়ার','middle',10)}
    ${anno(392,418,'টার্মিনাল','end',10.5)}
    ${anno(392,506,'সিন্যাপস','end',10.5)}
    ${leader(280,452,272,472,'#9575cd')}${leader(320,446,320,460,'#c98a2d')}
  </g>`;

  const defs = `${bodyGrad(p)}${softShadow(p)}
    <radialGradient id="${p}-brain" cx="0.38" cy="0.3" r="0.95">
      <stop offset="0" stop-color="#f8d3c4"/><stop offset="0.55" stop-color="#f0ab97"/><stop offset="1" stop-color="#dd7f68"/></radialGradient>
    <radialGradient id="${p}-cereb" cx="0.4" cy="0.32" r="0.95">
      <stop offset="0" stop-color="#f6cdb4"/><stop offset="1" stop-color="#d98a6e"/></radialGradient>
    <linearGradient id="${p}-cord" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#f2cf8a"/><stop offset="0.5" stop-color="#fdf0cd"/><stop offset="1" stop-color="#eec26e"/></linearGradient>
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
  const p='en', cx=148;
  // ট্রাকিয়া বলয়
  let trachea='';
  for(let i=0;i<7;i++){ const y=100+i*8;
    trachea+=`<path d="M${cx-9} ${y} q9 4 18 0" fill="none" stroke="#90a4ae" stroke-width="2.4"/>`;
  }
  // অগ্ন্যাশয়ের লোবিউল টেক্সচার
  let lob='';
  for(let i=0;i<9;i++){ const x=cx-26+i*7.5, y=252-Math.abs(i-3)*2.2;
    lob+=`<circle cx="${x}" cy="${y}" r="6.4" fill="#f7b267" opacity="0.55"/>`;
  }
  let islets='';
  [[cx-18,248],[cx-2,254],[cx+14,247],[cx+28,242],[cx+6,246]].forEach(([x,y],i)=>{
    islets+=`<circle cx="${x}" cy="${y}" r="3.2" fill="#e91e63" stroke="#ad1457" stroke-width="1"/>`;
  });
  // থাইরয়েড ফলিকল stipple দুই লোবে
  const thyStip = stipple(cx-17,118,10,17,34,'#b71c1c',1.15,0.45,11)+stipple(cx+17,118,10,17,34,'#b71c1c',1.15,0.45,13);

  const inner = `
  ${body(cx-200,p)}
  <g>
    <!-- মাথার ভেতরে মস্তিষ্কের আভাস -->
    <path d="M${cx-27} 48 C ${cx-28} 30 ${cx-15} 18 ${cx} 17 C ${cx+16} 18 ${cx+28} 30 ${cx+27} 48 C ${cx+25} 60 ${cx+17} 66 ${cx+8} 67 L${cx-8} 67 C ${cx-17} 66 ${cx-25} 60 ${cx-27} 48 Z"
          fill="#f3c6b3" stroke="#d99a83" stroke-width="1.5" opacity="0.85"/>
    <path d="M${cx-18} 36 q7 -7 14 -2 M${cx+4} 32 q8 -5 14 2 M${cx-14} 54 q8 4 16 0" fill="none" stroke="#d99a83" stroke-width="1.8" stroke-linecap="round"/>
    <!-- ট্রাকিয়া -->
    <path d="M${cx-9} 94 L${cx-9} 152 M${cx+9} 94 L${cx+9} 152" stroke="#b0bec5" stroke-width="2.4"/>${trachea}
    <!-- পাকস্থলীর আভাস -->
    <path d="M${cx-34} 214 C ${cx-40} 232 ${cx-30} 248 ${cx-12} 250 C ${cx+4} 252 ${cx+16} 244 ${cx+18} 232
             C ${cx+8} 238 ${cx-6} 238 ${cx-16} 232 C ${cx-26} 226 ${cx-30} 218 ${cx-28} 208 Z"
          fill="#f8bbd0" stroke="#d48aa6" stroke-width="1.6" opacity="0.75"/>
    <!-- কিডনির আভাস -->
    ${bean(cx-32,278,34,62,-10,'url(#'+p+'-kidney)','#8e3b46',1.7)}
    ${bean(cx+32,278,34,62,10,'url(#'+p+'-kidney)','#8e3b46',1.7)}
    <path d="M${cx-22} 278 q10 4 20 0 M${cx+22} 278 q-10 4 -20 0" fill="none" stroke="#8e3b46" stroke-width="2"/>
    ${stipple(cx-34,278,11,24,26,'#6d2430',1.1,0.4,17)}${stipple(cx+34,278,11,24,26,'#6d2430',1.1,0.4,19)}
    <!-- ডিম্বাশয়ের আভাস -->
    <ellipse cx="${cx-22}" cy="332" rx="9" ry="7" fill="#f48fb1" stroke="#c2185b" stroke-width="1.4"/>
    <ellipse cx="${cx+22}" cy="332" rx="9" ry="7" fill="#f48fb1" stroke="#c2185b" stroke-width="1.4"/>
    <path d="M${cx-22} 332 q10 -12 22 -10 q12 -2 22 10" fill="none" stroke="#e5989b" stroke-width="2.4"/>
  </g>

  <g class="anno">
    ${anno(244,190,'থাইমাস (Thymus)')}
    ${leader(cx+11,168,240,186,'#c48b9a')}
    ${anno(244,448,'ডিম্বাশয় / শুক্রাশয়')}
    ${anno(244,463,'(Ovary / Testis)')}
    ${leader(cx+26,336,240,446,'#c48b9a')}
    ${anno(16,206,'পাকস্থলী','start',11)}
    ${anno(16,322,'কিডনি','start',11)}
  </g>
  <!-- থাইমাস (anno কাঠামো, সবসময় দৃশ্যমান) -->
  <g>
    <path d="M${cx-13} 146 C ${cx-16} 164 ${cx-14} 182 ${cx-7} 194 C ${cx-3} 182 ${cx-3} 162 ${cx-5} 148 Z" fill="#f2c4ce" stroke="#c48b9a" stroke-width="1.5"/>
    <path d="M${cx+13} 146 C ${cx+16} 164 ${cx+14} 182 ${cx+7} 194 C ${cx+3} 182 ${cx+3} 162 ${cx+5} 148 Z" fill="#f2c4ce" stroke="#c48b9a" stroke-width="1.5"/>
    <path d="M${cx-10} 158 q4 14 1 28 M${cx+10} 158 q-4 14 -1 28" fill="none" stroke="#d69aab" stroke-width="1.6"/>
  </g>

  <!-- 1: Thyroid -->
  <g class="svgPart" data-part="1">
    <ellipse cx="${cx-17}" cy="118" rx="13.5" ry="21" transform="rotate(9 ${cx-17} 118)" fill="url(#${p}-thyroid)" stroke="#8e1414" stroke-width="1.9" filter="url(#${p}-sh)"/>
    <ellipse cx="${cx+17}" cy="118" rx="13.5" ry="21" transform="rotate(-9 ${cx+17} 118)" fill="url(#${p}-thyroid)" stroke="#8e1414" stroke-width="1.9" filter="url(#${p}-sh)"/>
    <path d="M${cx-12} 124 Q ${cx} 131 ${cx+12} 124 L${cx+12} 133 Q ${cx} 140 ${cx-12} 133 Z" fill="#d84315" stroke="#8e1414" stroke-width="1.5"/>
    ${thyStip}
    ${leader(cx-29,114,86,108,'#b71c1c')}${badge(76,92,2)}${lab(10,104,'থাইরয়েড','Thyroid')}
  </g>

  <!-- 2: Pancreas -->
  <g class="svgPart" data-part="2">
    <path d="M${cx-38} 244 C ${cx-44} 256 ${cx-38} 268 ${cx-26} 268 C ${cx-8} 268 ${cx+16} 260 ${cx+34} 250
             C ${cx+44} 244 ${cx+46} 236 ${cx+38} 233 C ${cx+22} 238 ${cx-2} 242 ${cx-22} 240 C ${cx-32} 239 ${cx-36} 240 ${cx-38} 244 Z"
          fill="url(#${p}-pancreas)" stroke="#c96a1e" stroke-width="1.9" filter="url(#${p}-sh)"/>
    ${lob}
    <path d="M${cx-30} 254 C ${cx-8} 254 ${cx+18} 248 ${cx+38} 240" fill="none" stroke="#e08a3c" stroke-width="2"/>
    ${islets}
    ${leader(cx-34,262,86,268,'#c96a1e')}${badge(76,252,3)}${lab(10,264,'অগ্ন্যাশয়','Pancreas')}
    ${anno(10,296,'গোলাপি বিন্দু = আইলেটস','start',10.5)}
  </g>

  <!-- 3: Adrenal -->
  <g class="svgPart" data-part="3">
    <path d="M${cx-48} 252 C ${cx-46} 236 ${cx-34} 228 ${cx-24} 233 C ${cx-16} 237 ${cx-15} 247 ${cx-20} 253
             C ${cx-30} 248 ${cx-40} 248 ${cx-48} 252 Z" fill="url(#${p}-adrenal)" stroke="#b8860b" stroke-width="1.9" filter="url(#${p}-sh)"/>
    <path d="M${cx+48} 252 C ${cx+46} 236 ${cx+34} 228 ${cx+24} 233 C ${cx+16} 237 ${cx+15} 247 ${cx+20} 253
             C ${cx+30} 248 ${cx+40} 248 ${cx+48} 252 Z" fill="url(#${p}-adrenal)" stroke="#b8860b" stroke-width="1.9" filter="url(#${p}-sh)"/>
    <path d="M${cx-40} 244 q9 -6 17 -1 M${cx+40} 244 q-9 -6 -17 -1" fill="none" stroke="#d9a441" stroke-width="1.8"/>
    ${stipple(cx-32,242,11,7,14,'#b8860b',1,0.5,23)}${stipple(cx+32,242,11,7,14,'#b8860b',1,0.5,29)}
    ${leader(cx+44,240,240,368,'#b8860b')}${badge(252,352,4)}${lab(244,380,'অ্যাড্রিনাল','Adrenal Gland')}
    ${anno(244,414,'কিডনির ওপরে টুপির মতো')}
  </g>

  <!-- 0: Pituitary — মাথায় অবস্থান + পাশে কাটা দৃশ্যের ইনসেট -->
  <g class="svgPart" data-part="0">
    <path d="M${cx} 66 L${cx} 74" stroke="#7b1fa2" stroke-width="3"/>
    <ellipse cx="${cx}" cy="79" rx="6.5" ry="5.5" fill="#8e24aa" stroke="#4a148c" stroke-width="1.6"/>
    ${insetBox(228,12,166,158)}
    <!-- মাথার পার্শ্ব-কাটা দৃশ্য (মুখ বাম দিকে) -->
    <path d="M262 150 C 250 138 244 120 246 100 L238 88 C 234 82 238 76 244 78 L242 66 C 236 52 240 34 256 26
             C 282 14 322 16 344 34 C 366 52 372 84 366 112 C 362 132 352 146 340 152 L300 154
             C 286 154 272 156 262 150 Z" fill="#f7e3d0" stroke="#c9a68a" stroke-width="1.8"/>
    <path d="M262 62 C 264 40 284 27 308 27 C 334 27 352 44 352 66 C 352 82 342 92 328 94 L288 94
             C 272 92 260 80 262 62 Z" fill="url(#${p}-brain2)" stroke="#b45a48" stroke-width="1.8"/>
    <path d="M278 48 q9 -9 18 -3 M306 40 q10 -6 18 2 M282 74 q10 6 20 1 M318 72 q9 4 16 -2" fill="none" stroke="#c96f5e" stroke-width="2" stroke-linecap="round"/>
    <path d="M296 94 C 296 104 298 110 302 114" fill="none" stroke="#7b1fa2" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M288 128 C 288 118 296 112 305 113 C 314 114 319 121 317 129 C 315 137 308 141 301 140 C 293 139 288 135 288 128 Z"
          fill="url(#${p}-pit)" stroke="#4a148c" stroke-width="1.9" filter="url(#${p}-sh)"/>
    <path d="M303 114 C 303 122 303 131 302 139" stroke="#ce93d8" stroke-width="1.8"/>
    <path d="M282 142 q20 8 42 1" fill="none" stroke="#b0bec5" stroke-width="3"/>
    <path d="M258 108 q10 6 20 4 M254 126 q12 8 26 6" fill="none" stroke="#d9bda0" stroke-width="2"/>
    <circle cx="266" cy="94" r="2.6" fill="#8d6e63"/>
    <path d="M246 104 q6 3 12 2 M250 118 q7 4 14 2" fill="none" stroke="#b98a68" stroke-width="1.8" stroke-linecap="round"/>
    ${anno(238,166,'হাইপোথ্যালামাসের নিচে ঝুলন্ত','start',11)}
    ${badge(244,28,1)}${lab(262,24,'পিটুইটারি','Pituitary')}
    ${leader(cx+6,79,224,84,'#7b1fa2')}
  </g>

  <!-- 4: Parathyroid — পেছন থেকে থাইরয়েডের ইনসেট -->
  <g class="svgPart" data-part="4">
    ${insetBox(228,196,166,132)}
    ${badge(244,212,5)}${lab(262,208,'প্যারাথাইরয়েড','Parathyroid')}
    <path d="M298 238 L298 318 M324 238 L324 318" stroke="#b0bec5" stroke-width="2.4"/>
    ${[248,262,276,290,304].map(y=>`<path d="M298 ${y} q13 5 26 0" fill="none" stroke="#90a4ae" stroke-width="2.4"/>`).join('')}
    <ellipse cx="284" cy="276" rx="16" ry="34" transform="rotate(7 284 276)" fill="url(#${p}-thyroid)" stroke="#8e1414" stroke-width="1.8"/>
    <ellipse cx="338" cy="276" rx="16" ry="34" transform="rotate(-7 338 276)" fill="url(#${p}-thyroid)" stroke="#8e1414" stroke-width="1.8"/>
    ${stipple(284,276,12,28,30,'#b71c1c',1.1,0.4,31)}${stipple(338,276,12,28,30,'#b71c1c',1.1,0.4,37)}
    ${[[276,252],[278,300],[346,252],[344,300]].map(([x,y])=>
      `<circle cx="${x}" cy="${y}" r="7" fill="url(#${p}-para)" stroke="#9e7d00" stroke-width="1.7" filter="url(#${p}-sh)"/>
       <circle cx="${x-2}" cy="${y-2}" r="2" fill="#fff8e1"/>`).join('')}
    ${anno(311,238,'পেছন থেকে থাইরয়েড','middle',11)}
    ${anno(311,326,'হলুদ ৪টি দানা = প্যারাথাইরয়েড','middle',10.5)}
    ${leader(cx+26,112,224,250,'#9e7d00')}
  </g>`;

  const defs = `${bodyGrad(p)}${softShadow(p)}
    <radialGradient id="${p}-thyroid" cx="0.4" cy="0.3" r="0.95">
      <stop offset="0" stop-color="#ff8a65"/><stop offset="0.6" stop-color="#e64a19"/><stop offset="1" stop-color="#bf360c"/></radialGradient>
    <radialGradient id="${p}-brain2" cx="0.4" cy="0.3" r="0.95">
      <stop offset="0" stop-color="#f8d3c4"/><stop offset="1" stop-color="#e08a72"/></radialGradient>
    <radialGradient id="${p}-pit" cx="0.38" cy="0.3" r="0.95">
      <stop offset="0" stop-color="#ce93d8"/><stop offset="1" stop-color="#7b1fa2"/></radialGradient>
    <radialGradient id="${p}-para" cx="0.38" cy="0.3" r="0.95">
      <stop offset="0" stop-color="#fff59d"/><stop offset="1" stop-color="#f9a825"/></radialGradient>
    <linearGradient id="${p}-pancreas" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f9c784"/><stop offset="0.55" stop-color="#f4a259"/><stop offset="1" stop-color="#e07b39"/></linearGradient>
    <radialGradient id="${p}-adrenal" cx="0.42" cy="0.28" r="0.95">
      <stop offset="0" stop-color="#ffe082"/><stop offset="1" stop-color="#f2a007"/></radialGradient>
    <radialGradient id="${p}-kidney" cx="0.42" cy="0.32" r="0.95">
      <stop offset="0" stop-color="#c96f7b"/><stop offset="1" stop-color="#8e3b46"/></radialGradient>`;
  return wrap(p,'অন্তঃক্ষরা তন্ত্রের লেবেলযুক্ত ডায়াগ্রাম',defs,inner);
}

/* ================================================================
   3) LYMPHATIC / IMMUNE — লসিকা ও রোগপ্রতিরোধ তন্ত্র
   0 Lymph Node, 1 Spleen, 2 Thymus, 3 Antibody, 4 Tonsil
   ================================================================ */
function lymphaticSVG(){
  const p='ly', cx=152;
  const vessel=(d,w=2.6)=>`<path d="${d}" fill="none" stroke="#2e7d32" stroke-width="${w}" stroke-linecap="round" opacity="0.85"/>
                           <path d="${d}" fill="none" stroke="#81c784" stroke-width="${w*0.45}" stroke-linecap="round"/>`;
  let vessels='';
  for(const s of [-1,1]){
    // ঘাড় → বগল → হাত
    vessels+=vessel(`M${cx+s*14} 92 C ${cx+s*30} 118 ${cx+s*42} 142 ${cx+s*46} 166 C ${cx+s*50} 202 ${cx+s*56} 234 ${cx+s*62} 260`,3);
    vessels+=vessel(`M${cx+s*20} 104 C ${cx+s*34} 130 ${cx+s*38} 150 ${cx+s*38} 176 C ${cx+s*40} 210 ${cx+s*46} 240 ${cx+s*52} 264`,2.1);
    // বুক-পেটের পাশ দিয়ে কুঁচকি
    vessels+=vessel(`M${cx+s*40} 176 C ${cx+s*44} 222 ${cx+s*42} 272 ${cx+s*34} 316`,2.6);
    vessels+=vessel(`M${cx+s*30} 196 C ${cx+s*32} 240 ${cx+s*28} 284 ${cx+s*22} 318`,2);
    // পা বেয়ে ওপরে
    vessels+=vessel(`M${cx+s*34} 322 C ${cx+s*36} 376 ${cx+s*34} 438 ${cx+s*30} 492`,3);
    vessels+=vessel(`M${cx+s*22} 326 C ${cx+s*22} 380 ${cx+s*20} 440 ${cx+s*17} 494`,2.1);
  }
  // পাঁজরের আভাস (প্লীহার ওপরে)
  let ribs='';
  for(let i=0;i<4;i++){ const y=176+i*22;
    ribs+=`<path d="M${cx-46} ${y} Q ${cx} ${y+20} ${cx+46} ${y}" fill="none" stroke="#d9c3a5" stroke-width="3.4" opacity="0.8"/>`;
  }
  // লসিকা গ্রন্থির গুচ্ছ
  const cluster=(x,y,n=4,spread=13)=>{
    let out='';
    const offs=[[0,0],[-spread,9],[spread,8],[-spread*0.4,19],[spread*0.6,18]];
    for(let i=0;i<n;i++){ const [ox,oy]=offs[i];
      out+=bean(x+ox,y+oy,13,18,(i%2?18:-16),'url(#'+p+'-node)','#1b5e20',1.4);
      out+=`<circle cx="${x+ox-2}" cy="${y+oy-3}" r="2" fill="#c8e6c9" opacity="0.9"/>`;
    }
    return out;
  };
  // অ্যান্টিবডি Y-অণু
  const antibody=(x,y,s,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <path d="M0 34 L0 4 M0 4 L-24 -26 M0 4 L24 -26" fill="none" stroke="#4527a0" stroke-width="13" stroke-linecap="round"/>
    <path d="M0 34 L0 4 M0 4 L-24 -26 M0 4 L24 -26" fill="none" stroke="#7e57c2" stroke-width="8.5" stroke-linecap="round"/>
    <path d="M-24 -26 l-7 -9 M24 -26 l7 -9" stroke="#e91e63" stroke-width="6" stroke-linecap="round"/>
    <circle cx="0" cy="4" r="4" fill="#311b92"/></g>`;
  // অ্যান্টিজেন (কাঁটাওয়ালা গোলক)
  const antigen=(x,y,r)=>{
    let spikes='';
    for(let i=0;i<10;i++){ const a=i/10*Math.PI*2;
      spikes+=`<path d="M${x+Math.cos(a)*r*0.82} ${y+Math.sin(a)*r*0.82} L${x+Math.cos(a)*r*1.22} ${y+Math.sin(a)*r*1.22}" stroke="#c62828" stroke-width="3.4" stroke-linecap="round"/>
               <circle cx="${x+Math.cos(a)*r*1.26}" cy="${y+Math.sin(a)*r*1.26}" r="3" fill="#e53935"/>`;
    }
    return spikes+`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${p}-antigen)" stroke="#8e1414" stroke-width="1.8"/>
      ${stipple(x,y,r*0.8,r*0.8,16,'#ffcdd2',1.4,0.7,41)}`;
  };
  // লসিকা গ্রন্থির কাটা দৃশ্যের ফলিকল
  let follicles='';
  [[292,352],[316,340],[340,352],[282,378],[352,378],[300,402],[334,402]].forEach(([x,y])=>{
    follicles+=`<circle cx="${x}" cy="${y}" r="11" fill="#a5d6a7" stroke="#2e7d32" stroke-width="1.5"/>
                <circle cx="${x}" cy="${y}" r="5" fill="#e8f5e9"/>`;
  });

  const inner = `
  ${body(cx-200,p)}
  <g>${ribs}${vessels}
    <!-- থোরাসিক ডাক্ট -->
    <path d="M${cx} 330 C ${cx-2} 270 ${cx+2} 200 ${cx-4} 140 C ${cx-7} 122 ${cx-14} 110 ${cx-24} 104"
          fill="none" stroke="#a5d6a7" stroke-width="7" stroke-linecap="round"/>
    <path d="M${cx} 330 C ${cx-2} 270 ${cx+2} 200 ${cx-4} 140 C ${cx-7} 122 ${cx-14} 110 ${cx-24} 104"
          fill="none" stroke="#2e7d32" stroke-width="2" stroke-dasharray="7 6" stroke-linecap="round"/>
    ${arrow(cx-1,300,0)}${arrow(cx+1,238,0)}${arrow(cx-3,176,0)}
    ${arrow(cx-32,452,0)}${arrow(cx+32,452,0)}${arrow(cx-54,222,168)}${arrow(cx+54,222,-168)}
  </g>
  <g class="anno">
    ${anno(12,238,'থোরাসিক ডাক্ট')}${anno(12,253,'(Thoracic duct)')}
    ${leader(cx-4,240,88,240,'#2e7d32')}
    ${anno(12,478,'তীর = লসিকার')}${anno(12,493,'প্রবাহের দিক')}
  </g>

  <!-- 2: Thymus -->
  <g class="svgPart" data-part="2">
    <path d="M${cx-16} 140 C ${cx-20} 162 ${cx-17} 186 ${cx-8} 202 C ${cx-3} 186 ${cx-3} 160 ${cx-6} 142 Z"
          fill="url(#${p}-thymus)" stroke="#ad6a7d" stroke-width="1.8" filter="url(#${p}-sh)"/>
    <path d="M${cx+16} 140 C ${cx+20} 162 ${cx+17} 186 ${cx+8} 202 C ${cx+3} 186 ${cx+3} 160 ${cx+6} 142 Z"
          fill="url(#${p}-thymus)" stroke="#ad6a7d" stroke-width="1.8" filter="url(#${p}-sh)"/>
    <path d="M${cx-12} 154 q5 18 1 36 M${cx+12} 154 q-5 18 -1 36 M${cx} 146 L${cx} 196" fill="none" stroke="#c48b9a" stroke-width="1.7"/>
    ${stipple(cx,170,15,26,30,'#ad6a7d',1.1,0.4,43)}
    ${leader(cx-17,164,88,158,'#ad6a7d')}${badge(78,142,3)}${lab(10,154,'থাইমাস','Thymus')}
  </g>

  <!-- 1: Spleen (শরীরের বাম দিকে = ছবির ডান দিকে) -->
  <g class="svgPart" data-part="1">
    ${bean(cx+38,240,42,72,24,'url(#'+p+'-spleen)','#4a1025',2)}
    <path d="M${cx+24} 222 C ${cx+34} 236 ${cx+36} 252 ${cx+30} 266" fill="none" stroke="#7b2d4e" stroke-width="3"/>
    <ellipse cx="${cx+44}" cy="222" rx="9" ry="16" transform="rotate(24 ${cx+44} 222)" fill="#fff" opacity="0.16"/>
    ${stipple(cx+40,242,15,28,40,'#38081c',1.2,0.45,47)}
    ${leader(cx+56,252,222,286,'#6a1b3a')}${badge(214,270,2)}${lab(188,302,'প্লীহা','Spleen')}
  </g>

  <!-- 0: Lymph Node — গুচ্ছ + কাটা দৃশ্যের ইনসেট -->
  <g class="svgPart" data-part="0">
    ${cluster(cx-24,96,4,11)}${cluster(cx+24,96,4,11)}
    ${cluster(cx-48,164,5,12)}${cluster(cx+48,164,5,12)}
    ${cluster(cx-32,316,5,12)}${cluster(cx+32,316,5,12)}
    ${bean(cx-58,232,11,15,14,'url(#'+p+'-node)','#1b5e20',1.3)}
    ${bean(cx+58,232,11,15,-14,'url(#'+p+'-node)','#1b5e20',1.3)}
    ${bean(cx-30,404,11,15,10,'url(#'+p+'-node)','#1b5e20',1.3)}
    ${bean(cx+30,404,11,15,-10,'url(#'+p+'-node)','#1b5e20',1.3)}
    ${leader(cx-56,170,88,104,'#2e7d32')}${badge(78,88,1)}${lab(10,100,'লসিকা গ্রন্থি','Lymph Node')}
    ${anno(10,128,'ঘাড় · বগল · কুঁচকি')}
    <!-- কাটা দৃশ্য -->
    ${insetBox(240,300,154,164)}
    <path d="M262 338 C 262 322 282 312 306 314 L306 306 M330 314 C 354 312 372 324 372 344
             M262 338 L250 330 M372 344 L384 336" fill="none" stroke="#43a047" stroke-width="4" stroke-linecap="round"/>
    <path d="M317 442 L317 424" stroke="#43a047" stroke-width="6" stroke-linecap="round"/>
    ${arrow(317,448,180,'#2e7d32',0.9)}
    <path d="M317 322 C 348 322 368 344 366 374 C 364 404 344 424 317 424 C 290 424 270 404 268 374
             C 266 344 286 322 317 322 Z" fill="url(#${p}-nodecut)" stroke="#1b5e20" stroke-width="2.4" filter="url(#${p}-sh)"/>
    <path d="M317 334 C 340 334 355 351 354 374 C 353 397 338 412 317 412 C 296 412 281 397 280 374
             C 279 351 294 334 317 334 Z" fill="none" stroke="#66bb6a" stroke-width="2"/>
    ${follicles}
    <path d="M306 380 q11 10 22 0 M302 396 q15 10 30 0" fill="none" stroke="#2e7d32" stroke-width="2.4"/>
    <ellipse cx="317" cy="424" rx="12" ry="6" fill="#c8e6c9" stroke="#2e7d32" stroke-width="1.6"/>
    ${anno(386,322,'অ্যাফারেন্ট নালী','end',10.5)}
    ${anno(332,452,'ইফারেন্ট নালী','start',10.5)}
    ${anno(317,460,'ক্যাপসুল · ফলিকল · মেডুলা','middle',10)}
  </g>

  <!-- 4: Tonsil — খোলা মুখের ইনসেট -->
  <g class="svgPart" data-part="4">
    <circle cx="${cx-13}" cy="86" r="4.6" fill="#e57373" stroke="#b71c1c" stroke-width="1.3"/>
    <circle cx="${cx+13}" cy="86" r="4.6" fill="#e57373" stroke="#b71c1c" stroke-width="1.3"/>
    ${insetBox(240,12,154,140)}
    ${badge(256,28,5)}${lab(274,24,'টনসিল','Tonsil')}
    <g transform="translate(0 14)">
    <path d="M262 62 C 262 44 284 34 317 34 C 350 34 372 44 372 62 C 372 96 350 122 317 122
             C 284 122 262 96 262 62 Z" fill="url(#${p}-mouth)" stroke="#b45a48" stroke-width="2.2"/>
    <path d="M262 62 C 284 50 350 50 372 62 C 350 56 284 56 262 62 Z" fill="#fff" stroke="#d7ccc8" stroke-width="1.4"/>
    <path d="M286 118 C 292 100 306 92 317 92 C 328 92 342 100 348 118 C 336 126 298 126 286 118 Z"
          fill="#ef9a9a" stroke="#c62828" stroke-width="1.7"/>
    <path d="M317 58 C 313 68 313 76 317 82 C 321 76 321 68 317 58 Z" fill="#e57373" stroke="#b71c1c" stroke-width="1.5"/>
    <ellipse cx="282" cy="82" rx="11" ry="16" transform="rotate(10 282 82)" fill="url(#${p}-tonsil)" stroke="#8e1414" stroke-width="1.8" filter="url(#${p}-sh)"/>
    <ellipse cx="352" cy="82" rx="11" ry="16" transform="rotate(-10 352 82)" fill="url(#${p}-tonsil)" stroke="#8e1414" stroke-width="1.8" filter="url(#${p}-sh)"/>
    ${stipple(282,82,7,12,18,'#8e1414',1.1,0.55,53)}${stipple(352,82,7,12,18,'#8e1414',1.1,0.55,59)}
    </g>
    ${anno(317,149,'গলার দুই পাশে, জিভের গোড়ায়','middle',10.5)}
    ${leader(cx+16,86,236,70,'#b71c1c')}
  </g>

  <!-- 3: Antibody — Y-অণু + অ্যান্টিজেন + B-cell ইনসেট -->
  <g class="svgPart" data-part="3">
    ${insetBox(240,160,154,132)}
    ${badge(256,176,4)}${lab(274,172,'অ্যান্টিবডি','Antibody')}
    <circle cx="354" cy="250" r="26" fill="url(#${p}-bcell)" stroke="#6a4c9e" stroke-width="2"/>
    <circle cx="354" cy="250" r="12" fill="#5e35b1"/>
    ${[0,1,2,3,4,5].map(i=>{const a=i/6*Math.PI*2+0.4;
      return `<path d="M${354+Math.cos(a)*26} ${250+Math.sin(a)*26} l${Math.cos(a)*7} ${Math.sin(a)*7}" stroke="#7e57c2" stroke-width="3.4" stroke-linecap="round"/>`;}).join('')}
    ${antigen(278,214,16)}
    ${antibody(296,244,0.88,-38)}
    ${antibody(318,266,0.68,24)}
    ${anno(252,270,'অ্যান্টিজেন','start',10.5)}
    ${anno(354,288,'B-cell','middle',10.5)}
    ${anno(252,286,'Y-আকৃতির অণু','start',10.5)}
  </g>

  <g class="anno">
    ${anno(196,352,'কুঁচকির গ্রন্থি','start',11)}
    ${anno(196,366,'(Inguinal)','start',11)}
    ${leader(cx+40,326,192,350,'#2e7d32')}
    ${anno(196,438,'লসিকা নালীর জাল','start',11)}
    ${anno(196,452,'সারা শরীরে ছড়ানো','start',11)}
  </g>`;

  const defs = `${bodyGrad(p)}${softShadow(p)}
    <radialGradient id="${p}-node" cx="0.4" cy="0.3" r="0.95">
      <stop offset="0" stop-color="#a5d6a7"/><stop offset="1" stop-color="#43a047"/></radialGradient>
    <radialGradient id="${p}-nodecut" cx="0.42" cy="0.34" r="0.95">
      <stop offset="0" stop-color="#e8f5e9"/><stop offset="0.7" stop-color="#c8e6c9"/><stop offset="1" stop-color="#81c784"/></radialGradient>
    <radialGradient id="${p}-spleen" cx="0.4" cy="0.28" r="0.98">
      <stop offset="0" stop-color="#a63d63"/><stop offset="0.6" stop-color="#7b1f42"/><stop offset="1" stop-color="#4a1025"/></radialGradient>
    <radialGradient id="${p}-thymus" cx="0.42" cy="0.3" r="0.95">
      <stop offset="0" stop-color="#f6d3dc"/><stop offset="1" stop-color="#dd93a8"/></radialGradient>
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
  // আইরিসের রেডিয়াল তন্তু
  let irisFib='';
  for(let i=0;i<13;i++){ const y=90+i*7;
    irisFib+=`<path d="M104 ${y} Q 112 132 104 ${264-y}" fill="none" stroke="#5d3a1a" stroke-width="1.1" opacity="0.55"/>`;
  }
  // রেটিনার রক্তনালী শাখা (অপটিক ডিস্ক থেকে)
  const vessels=`
    <path d="M250 128 C 236 108 222 96 204 88 M222 100 C 214 92 206 88 196 86
             M250 136 C 234 154 220 166 202 174 M224 160 C 215 168 206 172 196 174
             M252 124 C 242 106 238 92 240 78 M252 140 C 244 156 240 170 242 184"
          fill="none" stroke="#c62828" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M248 131 C 232 122 216 120 200 124 M248 134 C 234 142 220 144 206 142"
          fill="none" stroke="#1565c0" stroke-width="2.2" stroke-linecap="round"/>`;
  // ককলিয়ার প্যাঁচ (spiral)
  let spiral='M';
  for(let i=0;i<=90;i++){ const t=i/90, a=t*Math.PI*5.2+0.6, r=31*(1-t*0.82);
    spiral+=`${(324+Math.cos(a)*r).toFixed(1)} ${(404+Math.sin(a)*r*0.92).toFixed(1)}${i<90?' L':''}`;
  }
  // শব্দ তরঙ্গ
  let waves='';
  for(let i=0;i<3;i++){ const r=16+i*13;
    waves+=`<path d="M${34-r*0.4} ${366-r} Q ${22-r*0.75} 366 ${34-r*0.4} ${366+r}" fill="none" stroke="#00838f" stroke-width="2.6" stroke-linecap="round" opacity="${0.9-i*0.25}"/>`;
  }

  const inner = `
  <text x="12" y="24" font-size="14" font-weight="800" fill="#0f766e" style="${F}">চোখ (Eye) — লম্বালম্বি কাটা দৃশ্য</text>
  <line x1="10" y1="256" x2="390" y2="256" stroke="#e0d2b2" stroke-width="2" stroke-dasharray="7 5"/>
  <text x="12" y="278" font-size="14" font-weight="800" fill="#0f766e" style="${F}">কান (Ear) — কাটা দৃশ্য</text>

  <!-- ===== চোখ ===== -->
  <g>
    <!-- অপটিক স্নায়ু -->
    <path d="M256 116 C 292 122 322 134 348 152 L338 176 C 314 160 286 150 254 146 Z"
          fill="url(#${p}-nerve)" stroke="#c98a2d" stroke-width="1.8"/>
    <path d="M262 128 C 292 136 318 148 340 162" fill="none" stroke="#d9a441" stroke-width="2"/>
    <!-- স্ক্লেরা / কোরয়েড -->
    <circle cx="182" cy="132" r="87" fill="url(#${p}-sclera)" stroke="#b8a88f" stroke-width="2.2" filter="url(#${p}-sh)"/>
    <circle cx="188" cy="132" r="79" fill="#5d2a35"/>
    ${stipple(210,132,52,66,60,'#3e1a22',1.3,0.5,61)}
  </g>

  <!-- 2: Retina -->
  <g class="svgPart" data-part="2">
    <circle cx="192" cy="132" r="72" fill="url(#${p}-retina)"/>
    <circle cx="198" cy="132" r="64" fill="url(#${p}-vitreous)"/>
    ${vessels}
    <ellipse cx="252" cy="132" rx="7" ry="13" fill="#ffe0b2" stroke="#e65100" stroke-width="1.6"/>
    <circle cx="246" cy="112" r="4.4" fill="#6d1b1b"/>
    ${leader(244,84,292,66,'#c62828')}${badge(296,44,3)}${lab(314,52,'রেটিনা','Retina')}
  </g>

  <g>
    <!-- সিলিয়ারি বডি + জোনিউল -->
    <path d="M104 76 C 122 66 142 68 150 82 C 138 90 120 90 108 86 Z" fill="#6d3b2a" stroke="#4e2618" stroke-width="1.6"/>
    <path d="M104 188 C 122 198 142 196 150 182 C 138 174 120 174 108 178 Z" fill="#6d3b2a" stroke="#4e2618" stroke-width="1.6"/>
    <path d="M126 84 L130 98 M136 84 L134 98 M126 180 L130 166 M136 180 L134 166" stroke="#a1887f" stroke-width="1.6"/>
    <!-- আইরিস + পিউপিল -->
    <path d="M104 82 C 118 104 120 160 104 182 C 94 160 94 104 104 82 Z" fill="url(#${p}-iris)" stroke="#4e2c14" stroke-width="1.8"/>
    ${irisFib}
    <path d="M106 112 C 112 124 112 140 106 152 C 101 140 101 124 106 112 Z" fill="#120d0a"/>
    <!-- সামনের প্রকোষ্ঠ -->
    <path d="M84 88 C 94 108 96 156 84 176 C 76 150 76 114 84 88 Z" fill="#b3e5fc" opacity="0.55"/>
  </g>

  <!-- 1: Lens -->
  <g class="svgPart" data-part="1">
    <path d="M132 94 C 150 112 150 152 132 170 C 114 152 114 112 132 94 Z"
          fill="url(#${p}-lens)" stroke="#c98a2d" stroke-width="2" filter="url(#${p}-sh)"/>
    <path d="M132 106 C 143 118 143 146 132 158 C 121 146 121 118 132 106 Z" fill="none" stroke="#e0aa4e" stroke-width="1.7"/>
    <ellipse cx="132" cy="132" rx="6.5" ry="17" fill="#f2c14e" opacity="0.75"/>
    <ellipse cx="124" cy="116" rx="4" ry="12" transform="rotate(14 124 116)" fill="#fff" opacity="0.55"/>
    ${leader(132,170,140,224,'#c98a2d')}${badge(128,238,2)}${lab(146,234,'লেন্স','Lens')}
  </g>

  <!-- 0: Cornea + চোখের পাতা -->
  <g class="svgPart" data-part="0">
    <path d="M96 74 C 74 92 68 114 68 132 C 68 150 74 172 96 190 C 84 166 80 150 80 132 C 80 114 84 98 96 74 Z"
          fill="url(#${p}-cornea)" stroke="#7fb3c8" stroke-width="2"/>
    <path d="M78 96 C 72 112 72 128 76 142" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity="0.85"/>
    <path d="M58 66 C 78 46 112 40 140 50 C 112 52 84 60 66 78 Z" fill="#f3ddc8" stroke="#c9a68a" stroke-width="1.7"/>
    <path d="M58 198 C 78 218 112 224 140 214 C 112 212 84 204 66 186 Z" fill="#f3ddc8" stroke="#c9a68a" stroke-width="1.7"/>
    <path d="M62 74 l-9 -6 M70 64 l-7 -9 M62 190 l-9 6 M70 200 l-7 9" stroke="#5d4037" stroke-width="2.2" stroke-linecap="round"/>
    ${leader(74,104,44,58,'#4e8aa5')}${badge(20,44,1)}${lab(38,52,'কর্নিয়া','Cornea')}
  </g>

  <!-- আলোর রশ্মি -->
  <g opacity="0.95">
    <path d="M12 92 L104 118 L132 130 L250 132 M12 132 L250 132 M12 172 L104 146 L132 134 L250 132"
          fill="none" stroke="#f9a825" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M12 92 L104 118 L132 130 L250 132 M12 172 L104 146 L132 134 L250 132"
          fill="none" stroke="#ffe082" stroke-width="5" stroke-linecap="round" opacity="0.35"/>
    <circle cx="250" cy="132" r="4" fill="#f9a825"/>
  </g>
  <g class="anno">
    ${anno(12,222,'আলোর রশ্মি → ফোকাস রেটিনায়')}
    ${anno(52,152,'আইরিস')}${leader(96,146,86,150,'#8d6e63')}
    ${anno(52,170,'পিউপিল')}${leader(104,140,86,166,'#8d6e63')}
    ${anno(196,196,'ভিট্রিয়াস হিউমার','middle')}
    ${anno(300,196,'অপটিক স্নায়ু')}
    ${leader(330,164,322,188,'#c98a2d')}
    ${anno(254,40,'স্ক্লেরা','middle')}${leader(240,58,248,46,'#a1887f')}
    ${anno(172,40,'সিলিয়ারি বডি','middle')}${leader(138,72,164,46,'#8d6e63')}
  </g>

  <!-- ===== কান ===== -->
  <g>
    <!-- টেম্পোরাল হাড়ের পটভূমি -->
    <path d="M168 300 C 220 284 320 284 368 306 C 392 318 396 352 390 392 C 384 436 362 470 322 482
             L240 482 C 196 470 168 440 162 398 C 157 362 156 318 168 300 Z"
          fill="#f1e6d2" stroke="#d3bd97" stroke-width="2"/>
    ${stipple(300,390,96,78,70,'#d3bd97',1.3,0.4,67)}
    <!-- মাঝকানের গহ্বর -->
    <path d="M202 326 C 228 314 258 318 270 338 C 280 356 278 388 264 404 C 246 420 218 418 204 402
             C 194 378 194 346 202 326 Z" fill="#fff8ec" stroke="#d8c9a8" stroke-width="1.8"/>
    <!-- ইউস্টেশিয়ান টিউব -->
    <path d="M226 410 C 258 432 292 448 330 456 L326 470 C 288 462 252 444 220 422 Z"
          fill="#f8bbd0" stroke="#c48b9a" stroke-width="1.8"/>
    <path d="M232 416 C 260 434 290 448 322 456" fill="none" stroke="#d48aa6" stroke-width="2"/>
    <!-- ভেতরের কান: ভেস্টিবিউল + সেমিসার্কুলার ক্যানাল -->
    <ellipse cx="290" cy="368" rx="15" ry="19" fill="url(#${p}-inner)" stroke="#8e6cc8" stroke-width="1.9"/>
    <path d="M282 352 C 268 322 282 298 306 298 C 328 298 338 320 330 344" fill="none" stroke="#8e6cc8" stroke-width="8" stroke-linecap="round"/>
    <path d="M282 352 C 268 322 282 298 306 298 C 328 298 338 320 330 344" fill="none" stroke="#d9c8f5" stroke-width="4" stroke-linecap="round"/>
    <path d="M296 350 C 306 326 330 318 348 330 C 362 340 362 358 350 368" fill="none" stroke="#8e6cc8" stroke-width="8" stroke-linecap="round"/>
    <path d="M296 350 C 306 326 330 318 348 330 C 362 340 362 358 350 368" fill="none" stroke="#d9c8f5" stroke-width="4" stroke-linecap="round"/>
    <path d="M286 358 C 272 344 272 326 286 316" fill="none" stroke="#7e57c2" stroke-width="6" stroke-linecap="round"/>
    <!-- অডিটরি স্নায়ু -->
    <path d="M338 388 C 358 382 376 376 392 368 L392 392 C 374 398 356 402 340 404 Z"
          fill="url(#${p}-nerve)" stroke="#c98a2d" stroke-width="1.7"/>
    <path d="M342 396 C 358 392 374 386 390 380" fill="none" stroke="#d9a441" stroke-width="2"/>
    <!-- কানের নালী -->
    <path d="M104 348 C 140 340 172 342 200 352 L200 384 C 170 392 138 392 104 386 Z"
          fill="#f7e3d0" stroke="#c9a68a" stroke-width="1.9"/>
    <path d="M108 362 C 140 356 170 358 198 366" fill="none" stroke="#e5c39a" stroke-width="7" stroke-linecap="round"/>
    <circle cx="150" cy="380" r="4" fill="#d9a441"/><circle cx="172" cy="352" r="3.4" fill="#d9a441"/>
    <!-- বাইরের কান (pinna) -->
    <path d="M96 300 C 70 292 46 308 42 340 C 38 372 48 404 66 424 C 78 438 96 440 106 428
             C 114 418 112 404 104 396 C 116 384 120 360 114 336 C 110 318 106 306 96 300 Z"
          fill="url(#${p}-pinna)" stroke="#b98a68" stroke-width="2.1" filter="url(#${p}-sh)"/>
    <path d="M92 314 C 72 310 58 326 56 350 C 54 376 62 400 76 414 M92 330 C 80 330 72 342 73 358
             C 74 374 82 388 94 392 M100 368 q12 4 10 16 q-2 10 -14 10"
          fill="none" stroke="#c98f6a" stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cx="86" cy="424" rx="13" ry="15" fill="url(#${p}-pinna)" stroke="#b98a68" stroke-width="1.8"/>
    ${waves}
  </g>

  <!-- 3: Eardrum + মাঝকানের হাড় -->
  <g class="svgPart" data-part="3">
    <!-- ম্যালিয়াস -->
    <path d="M216 330 C 224 326 232 332 231 341 C 230 349 224 352 220 350 L214 380 C 212 388 204 388 204 380 L210 348 C 208 340 210 333 216 330 Z"
          fill="url(#${p}-bone)" stroke="#a1887f" stroke-width="1.7"/>
    <!-- ইনকাস -->
    <path d="M236 332 C 246 330 254 338 252 348 C 251 355 246 358 242 357 L240 384 C 240 391 232 391 232 383 L234 356 C 230 346 230 335 236 332 Z"
          fill="url(#${p}-bone)" stroke="#a1887f" stroke-width="1.7"/>
    <!-- স্টেপিস -->
    <path d="M244 384 C 254 376 266 376 272 384 L272 394 C 262 388 254 388 246 394 Z M258 394 L258 402"
          fill="url(#${p}-bone)" stroke="#a1887f" stroke-width="1.7"/>
    <ellipse cx="274" cy="389" rx="5" ry="10" fill="#d9c8f5" stroke="#8e6cc8" stroke-width="1.5"/>
    <!-- কর্ণপটহ -->
    <path d="M202 344 C 210 360 210 378 202 394 C 196 378 196 360 202 344 Z"
          fill="url(#${p}-drum)" stroke="#b0707f" stroke-width="2" filter="url(#${p}-sh)"/>
    <path d="M203 352 C 207 364 207 376 203 388" fill="none" stroke="#fff" stroke-width="2.4" opacity="0.8"/>
    ${leader(200,392,150,462,'#b0707f')}${badge(70,486,4)}${lab(88,482,'কর্ণপটহ','Eardrum')}
  </g>

  <!-- 4: Cochlea -->
  <g class="svgPart" data-part="4">
    <circle cx="324" cy="404" r="37" fill="url(#${p}-cochlea)" stroke="#6a4c9e" stroke-width="2.2" filter="url(#${p}-sh)"/>
    <path d="${spiral}" fill="none" stroke="#4527a0" stroke-width="5.4" stroke-linecap="round"/>
    <path d="${spiral}" fill="none" stroke="#b39ddb" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="324" cy="404" r="5.4" fill="#311b92"/>
    <ellipse cx="306" cy="382" rx="12" ry="7" transform="rotate(-32 306 382)" fill="#fff" opacity="0.3"/>
    ${leader(330,440,322,478,'#6a4c9e')}${badge(268,486,5)}${lab(286,482,'ককলিয়া','Cochlea')}
  </g>

  <g class="anno">
    ${anno(12,300,'শব্দ তরঙ্গ')}
    ${anno(36,456,'বাইরের কান (Pinna)')}
    ${leader(78,434,70,454,'#b98a68')}
    ${anno(118,330,'কানের নালী (Ear canal)')}
    ${leader(150,348,150,336,'#b98a68')}
    ${anno(212,308,'ম্যালিয়াস','end')}${leader(218,332,214,314,'#a1887f')}
    ${anno(234,308,'ইনকাস')}${leader(242,334,244,314,'#a1887f')}
    ${anno(252,424,'স্টেপিস')}${leader(258,398,258,416,'#a1887f')}
    ${anno(322,290,'সেমিসার্কুলার ক্যানাল','middle')}
    ${leader(308,300,308,298,'#8e6cc8')}
    ${anno(344,356,'অডিটরি স্নায়ু','middle')}
    ${anno(206,494,'ইউস্টেশিয়ান টিউব','middle')}
    ${leader(300,462,252,486,'#c48b9a')}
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
