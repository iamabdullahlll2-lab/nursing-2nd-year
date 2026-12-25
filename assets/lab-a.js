// Nursing 2nd Year Lab — textbook-মানের লেবেলযুক্ত 2D SVG মেডিকেল ইলাস্ট্রেশন (সব কোডে আঁকা, বাইরের ছবি নয়)
// Heart, Lungs, Kidney, Brain, Digestive — guided অংশগুলো <g class="svgPart" data-part="N">-এ থাকে।
(function(){
window.LAB2D = window.LAB2D || {};
const F = "font-family:'Hind Siliguri',sans-serif";

/* ---------- shared helpers ---------- */
const badge=(x,y,n)=>`<g class="svgBadge"><circle cx="${x}" cy="${y}" r="13" fill="#0f766e" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" style="${F}">${n}</text></g>`;
// দুই লাইনের guided লেবেল: বাংলা বড়, English ছোট
const lab=(x,y,bn,en,anchor='start')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" stroke="#fbf7ef" stroke-width="3.4" paint-order="stroke" style="${F}"><tspan x="${x}" font-size="14.5" font-weight="700" fill="#263238">${bn}</tspan><tspan x="${x}" dy="15" font-size="11.5" font-weight="600" fill="#546e7a">${en}</tspan></text>`;
// অতিরিক্ত অ্যানাটমি লেবেল (guided নয়)
const anno=(x,y,t,anchor='start',size=11.5,fill='#607d8b')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="600" fill="${fill}" stroke="#fbf7ef" stroke-width="2.8" paint-order="stroke" style="${F}">${t}</text>`;
// লিডার লাইন: points = [[x,y],...] শেষ বিন্দুতে ছোট ডট
const lead=pts=>{const p=pts.map(q=>q.join(',')).join(' ');const l=pts[pts.length-1];
  return `<polyline points="${p}" fill="none" stroke="#78909c" stroke-width="1.3"/><circle cx="${l[0]}" cy="${l[1]}" r="2.6" fill="#0f766e"/>`;};
// কাগজের পটভূমি + সূক্ষ্ম গ্রিড + ভিনিয়েট
const bg=p=>`<defs>
  <radialGradient id="${p}-paper" cx="50%" cy="42%" r="75%">
    <stop offset="0%" stop-color="#fffdf6"/><stop offset="70%" stop-color="#fbf7ef"/><stop offset="100%" stop-color="#f1e8d8"/>
  </radialGradient>
  <pattern id="${p}-grid" width="20" height="20" patternUnits="userSpaceOnUse">
    <path d="M20 0H0V20" fill="none" stroke="#8d6e63" stroke-width="0.6" opacity="0.10"/>
  </pattern>
</defs>
<rect x="0" y="0" width="400" height="520" fill="url(#${p}-paper)"/>
<rect x="0" y="0" width="400" height="520" fill="url(#${p}-grid)"/>`;
// deterministic stipple texture
function dots(cx,cy,rx,ry,n,color,r,seed,op){
  let s=seed||7,out='';
  const rnd=()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648;};
  for(let i=0;i<n;i++){const a=rnd()*Math.PI*2,d=Math.sqrt(rnd());
    out+=`<circle cx="${(cx+Math.cos(a)*rx*d).toFixed(1)}" cy="${(cy+Math.sin(a)*ry*d).toFixed(1)}" r="${(r*(0.6+rnd()*0.8)).toFixed(1)}" fill="${color}" opacity="${op||0.16}"/>`;}
  return out;
}
// প্রবাহের তীরচিহ্ন (angle: degree, 0 = ডানে, 90 = নিচে)
const arrow=(x,y,ang,color,sc)=>{const s=sc||1;
  return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${s})"><path d="M-11 -4.5 L3 -4.5 L3 -10 L15 0 L3 10 L3 4.5 L-11 4.5 Z" fill="${color}" opacity="0.92" stroke="#fff" stroke-width="1.2"/></g>`;};
const svgOpen=(label)=>`<svg viewBox="0 0 400 520" style="width:100%;height:auto;display:block" role="img" aria-label="${label}">`;

/* ================= 1. HEART ================= */
function heartSVG(){
  const RA='M122 190 C140 172 172 172 184 192 C192 215 190 245 178 262 C160 275 132 268 122 245 C114 225 114 205 122 190 Z';
  const RV='M124 286 C146 273 182 276 194 296 C200 336 192 386 166 416 C141 399 122 352 120 316 C119 301 120 291 124 286 Z';
  const LA='M218 185 C240 168 278 175 288 200 C295 225 285 248 262 255 C238 260 218 245 214 220 C212 205 213 193 218 185 Z';
  const LV='M224 286 C246 274 276 282 284 306 C290 350 278 404 252 436 C234 418 221 370 219 326 C218 306 220 292 224 286 Z';
  // AV কপাটিকার পাতা (tricuspid 3 + mitral 2) — base স্তর ও guided part দুটোতেই
  const AVLEAF='<path d="M126 270 C136 284 146 292 154 292 C148 278 138 270 126 270 Z M154 270 C158 286 164 294 172 294 C170 280 164 272 154 270 Z M172 270 C180 282 188 288 194 286 C190 276 182 270 172 270 Z M220 264 C232 282 244 290 252 290 C246 274 234 265 220 264 Z M252 264 C260 280 270 288 280 286 C274 272 264 265 252 264 Z" fill="#f6e3c8" stroke="#8a5a2b" stroke-width="2"/>';
  // trabeculae — নিলয়ের ভেতরের পেশি-জাল
  let trab='';const trabPts=[[132,320,168,398],[150,305,185,385],[170,300,196,360],[228,320,252,408],[246,308,268,392],[264,315,282,368]];
  trabPts.forEach(p=>{trab+=`<path d="M${p[0]} ${p[1]} Q${(p[0]+p[2])/2+7} ${(p[1]+p[3])/2} ${p[2]} ${p[3]}" fill="none" stroke="#7f1d1d" stroke-width="2.4" opacity="0.35"/>`;});
  return svgOpen('হৃৎপিণ্ডের লেবেলযুক্ত চিত্র (Heart)')+bg('h')+`
<defs>
  <linearGradient id="h-myo" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#b03a3a"/><stop offset="45%" stop-color="#8f1d22"/><stop offset="100%" stop-color="#6d1418"/>
  </linearGradient>
  <radialGradient id="h-blue" cx="42%" cy="38%" r="80%">
    <stop offset="0%" stop-color="#7d9cc4"/><stop offset="60%" stop-color="#4f6f9e"/><stop offset="100%" stop-color="#38557e"/>
  </radialGradient>
  <radialGradient id="h-red" cx="42%" cy="38%" r="80%">
    <stop offset="0%" stop-color="#e2604f"/><stop offset="60%" stop-color="#c0392b"/><stop offset="100%" stop-color="#96281b"/>
  </radialGradient>
  <linearGradient id="h-art" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#d64541"/><stop offset="45%" stop-color="#f0836f"/><stop offset="100%" stop-color="#b03030"/>
  </linearGradient>
  <linearGradient id="h-vein" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#3f6296"/><stop offset="45%" stop-color="#7d9cc4"/><stop offset="100%" stop-color="#33517c"/>
  </linearGradient>
  <linearGradient id="h-pulm" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#6a6fae"/><stop offset="45%" stop-color="#9aa0cc"/><stop offset="100%" stop-color="#555a92"/>
  </linearGradient>
  <clipPath id="h-clip"><path d="M200 158 C160 140 118 152 104 195 C92 232 100 285 118 340 C135 392 175 438 238 462 C252 467 264 458 272 440 C292 395 304 335 302 272 C300 215 285 170 250 152 C232 143 214 148 200 158 Z"/></clipPath>
</defs>
<ellipse cx="205" cy="482" rx="118" ry="15" fill="#5d4037" opacity="0.14"/>

<!-- base: বড় শিরা ও ফুসফুসীয় নালী (guided অংশ নয়, সবসময় দেখা যাবে) -->
<g>
  <!-- SVC -->
  <path d="M124 44 L152 44 L154 172 C146 182 130 182 124 170 Z" fill="url(#h-vein)" stroke="#2c4a73" stroke-width="2"/>
  <ellipse cx="138" cy="44" rx="14" ry="5" fill="#2c4a73"/>
  <!-- IVC -->
  <path d="M84 478 L110 478 L118 262 C108 252 94 254 88 266 Z" fill="url(#h-vein)" stroke="#2c4a73" stroke-width="2"/>
  <ellipse cx="97" cy="478" rx="13" ry="5" fill="#2c4a73"/>
  <!-- descending aorta (পেছনে) -->
  <path d="M284 200 L310 200 L308 300 C300 308 288 306 285 296 Z" fill="url(#h-art)" stroke="#8e2323" stroke-width="2" opacity="0.92"/>
  <!-- pulmonary veins -->
  <path d="M292 182 L346 172 L348 192 L294 202 Z" fill="#d98880" stroke="#a85a52" stroke-width="2"/>
  <path d="M294 222 L348 224 L346 244 L292 240 Z" fill="#d98880" stroke="#a85a52" stroke-width="2"/>
  <!-- myocardium দেয়াল -->
  <path d="M200 158 C160 140 118 152 104 195 C92 232 100 285 118 340 C135 392 175 438 238 462 C252 467 264 458 272 440 C292 395 304 335 302 272 C300 215 285 170 250 152 C232 143 214 148 200 158 Z"
        fill="url(#h-myo)" stroke="#5f1013" stroke-width="2.6"/>
  <g clip-path="url(#h-clip)">${dots(200,300,105,155,90,'#4a0d10',1.7,11,0.20)}${dots(200,300,105,155,50,'#e88a7a',1.3,23,0.14)}
    <path d="M118 205 C112 265 122 340 152 400" fill="none" stroke="#fff" stroke-width="13" opacity="0.10" stroke-linecap="round"/>
    <!-- coronary vessels দেয়ালের ওপর -->
    <path d="M196 268 C188 330 205 405 240 452" fill="none" stroke="#e8b04b" stroke-width="3.4" opacity="0.75"/>
    <path d="M196 300 C172 318 150 322 130 316 M200 345 C178 362 158 366 142 360 M206 392 C228 402 248 402 264 394" fill="none" stroke="#e8b04b" stroke-width="2.2" opacity="0.6"/>
  </g>
  <!-- base চেম্বার-আভা: guided part dim হলেও ৪ চেম্বার আলাদা বোঝা যাবে -->
  <g pointer-events="none">
    <path d="${RA}" fill="#5b84b8" opacity="0.68"/>
    <path d="${RV}" fill="#5b84b8" opacity="0.68"/>
    <path d="${LA}" fill="#d64541" opacity="0.68"/>
    <path d="${LV}" fill="#d64541" opacity="0.68"/>
  </g>
</g>

<!-- 0 Right Atrium -->
<g class="svgPart" data-part="0">
  <path d="${RA}" fill="url(#h-blue)" stroke="#3d0a0d" stroke-width="5"/>
  <path d="M128 196 C138 186 158 184 168 192" fill="none" stroke="#dbe7f5" stroke-width="3" opacity="0.5" stroke-linecap="round"/>
  ${lead([[84,206],[112,210]])}${lab(6,200,'ডান অলিন্দ','Right Atrium')}${badge(110,180,1)}
</g>
<!-- 1 Right Ventricle -->
<g class="svgPart" data-part="1">
  <path d="${RV}" fill="url(#h-blue)" stroke="#3d0a0d" stroke-width="5"/>
  <ellipse cx="152" cy="352" rx="9" ry="17" fill="#8f2b2b" transform="rotate(-14 152 352)"/>
  <ellipse cx="182" cy="342" rx="8" ry="15" fill="#8f2b2b" transform="rotate(10 182 342)"/>
  ${lead([[84,362],[116,356]])}${lab(6,356,'ডান নিলয়','Right Ventricle')}${badge(110,318,2)}
</g>
<!-- 2 Left Atrium -->
<g class="svgPart" data-part="2">
  <path d="${LA}" fill="url(#h-red)" stroke="#3d0a0d" stroke-width="5"/>
  <path d="M226 192 C240 182 262 182 274 192" fill="none" stroke="#ffd9d2" stroke-width="3" opacity="0.55" stroke-linecap="round"/>
  ${lead([[316,206],[292,210]])}${lab(394,200,'বাম অলিন্দ','Left Atrium','end')}${badge(300,180,3)}
</g>
<!-- 3 Left Ventricle (দেয়াল সবচেয়ে মোটা) -->
<g class="svgPart" data-part="3">
  <path d="${LV}" fill="url(#h-red)" stroke="#3d0a0d" stroke-width="9"/>
  <ellipse cx="240" cy="356" rx="9" ry="18" fill="#8f2b2b" transform="rotate(-10 240 356)"/>
  <ellipse cx="268" cy="348" rx="8" ry="16" fill="#8f2b2b" transform="rotate(12 268 348)"/>
  ${lead([[316,362],[294,356]])}${lab(394,356,'বাম নিলয়','Left Ventricle','end')}${badge(302,322,4)}
</g>

<!-- trabeculae overlay -->
<g pointer-events="none">${trab}</g>

<!-- septum + AV valve স্তর: সবসময় স্পষ্ট (guided part dim হলেও) -->
<g pointer-events="none">
  <!-- atrium/ventricle-এর মাঝে valve-এর স্তর (annulus) -->
  <path d="M120 274 C170 264 240 262 290 268" fill="none" stroke="#3d0a0d" stroke-width="14" stroke-linecap="round"/>
  <path d="M120 274 C170 264 240 262 290 268" fill="none" stroke="#f6e3c8" stroke-width="9" stroke-linecap="round"/>
  ${AVLEAF}
  <!-- interventricular + interatrial septum: মোটা স্পষ্ট রেখা -->
  <path d="M201 188 C203 260 210 360 238 448" fill="none" stroke="#3d0a0d" stroke-width="13" stroke-linecap="round"/>
  <path d="M201 188 C203 260 210 360 238 448" fill="none" stroke="#ffe9d6" stroke-width="7.5" stroke-linecap="round"/>
  <!-- চেম্বারের সংক্ষেপ -->
  <g font-size="15" font-weight="800" fill="#fff" stroke="#263238" stroke-width="3.2" paint-order="stroke" text-anchor="middle" style="${F}">
    <text x="152" y="234">RA</text><text x="157" y="388">RV</text>
    <text x="263" y="234">LA</text><text x="253" y="392">LV</text>
  </g>
</g>

<!-- 4 Aorta -->
<g class="svgPart" data-part="4">
  <path d="M236 66 L248 66 L246 96 L238 96 Z M258 60 L271 60 L269 92 L260 92 Z M280 66 L293 68 L288 98 L279 94 Z"
        fill="url(#h-art)" stroke="#8e2323" stroke-width="1.8"/>
  <path d="M216 278 L216 132 C216 84 244 58 273 66 C301 74 313 103 311 142 L310 206 L283 206 L285 138 C286 113 274 97 257 95 C242 93 243 108 243 132 L243 278 Z"
        fill="url(#h-art)" stroke="#8e2323" stroke-width="2.4"/>
  <path d="M226 260 L226 140 C226 104 244 82 266 80" fill="none" stroke="#ffe0d6" stroke-width="5" opacity="0.55" stroke-linecap="round"/>
  ${lead([[330,84],[310,90]])}${lab(394,78,'মহাধমনী','Aorta','end')}${badge(318,118,5)}
</g>

<!-- pulmonary trunk (base, aorta-র সামনে দিয়ে) -->
<g>
  <path d="M176 282 C186 240 200 208 222 188 L244 202 C226 224 214 252 206 288 Z" fill="url(#h-pulm)" stroke="#474c7d" stroke-width="2.2"/>
  <path d="M222 188 C196 172 164 164 132 166 L134 186 C164 186 194 194 214 206 Z" fill="url(#h-pulm)" stroke="#474c7d" stroke-width="2.2"/>
  <path d="M240 196 C264 180 292 172 318 174 L316 194 C292 194 266 202 248 214 Z" fill="url(#h-pulm)" stroke="#474c7d" stroke-width="2.2"/>
</g>

<!-- 5 Valves -->
<g class="svgPart" data-part="5">
  <!-- tricuspid (3 পাতা) + mitral (2 পাতা) -->
  ${AVLEAF}
  <!-- aortic semilunar -->
  <path d="M218 252 C224 262 230 266 236 264 C232 254 226 250 218 252 Z M236 252 C240 262 246 265 252 262 C248 253 242 250 236 252 Z" fill="#f6e3c8" stroke="#b98d5e" stroke-width="1.6"/>
  <!-- pulmonary semilunar -->
  <path d="M196 226 C202 234 208 237 214 234 C210 226 203 223 196 226 Z" fill="#e6ddf2" stroke="#8a7fae" stroke-width="1.6"/>
  <!-- chordae tendineae -->
  <path d="M154 292 L152 338 M172 294 L182 330 M252 290 L242 340 M272 287 L268 334" stroke="#f1e2c4" stroke-width="1.6"/>
  ${lead([[308,492],[308,296],[284,288]])}${lab(394,500,'কপাটিকা','Valves','end')}${badge(204,262,6)}
</g>

<!-- রক্তপ্রবাহের তীর + ছোট লেবেল -->
<g class="anno">
  ${arrow(138,86,90,'#2f5d9e',0.95)}${arrow(97,392,270,'#2f5d9e',0.95)}
  ${arrow(230,168,270,'#c0392b',0.95)}${arrow(292,128,55,'#c0392b',0.9)}
  ${arrow(196,246,300,'#555a92',0.8)}
  ${anno(116,62,'SVC','end')}${anno(76,448,'IVC','end')}
  ${lead([[352,150],[322,168]])}${anno(394,144,'Pulmonary artery','end')}
  ${lead([[352,238],[348,234]])}${anno(394,252,'Pulmonary vein','end')}
  ${anno(200,512,'নীল = অক্সিজেন-কম রক্ত  •  লাল = অক্সিজেন-সমৃদ্ধ রক্ত','middle',11,'#6d4c41')}
</g>
</svg>`;
}

/* ================= 2. LUNGS ================= */
function lungsSVG(){
  // bronchial tree — recursive শাখা
  function tree(x,y,ang,len,w,depth,seed){
    if(depth===0||len<7) return '';
    const x2=x+Math.cos(ang)*len, y2=y+Math.sin(ang)*len;
    let s=`<path d="M${x.toFixed(1)} ${y.toFixed(1)} Q${((x+x2)/2+Math.cos(ang+1.57)*len*0.08).toFixed(1)} ${((y+y2)/2+Math.sin(ang+1.57)*len*0.08).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="#a34a44" stroke-width="${w.toFixed(1)}" stroke-linecap="round" opacity="0.85"/>`;
    const spread=0.42+((seed*37)%10)/38;
    s+=tree(x2,y2,ang-spread,len*0.74,w*0.72,depth-1,seed+3);
    s+=tree(x2,y2,ang+spread*0.85,len*0.72,w*0.72,depth-1,seed+7);
    if(depth===1) s+=`<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="3.4" fill="#e5989b" stroke="#a34a44" stroke-width="1"/>`;
    return s;
  }
  // trachea cartilage রিং
  let rings='';for(let y=52;y<=158;y+=14){rings+=`<path d="M187 ${y} Q200 ${y+7} 213 ${y}" fill="none" stroke="#b08968" stroke-width="3.4"/>`;}
  // alveoli ইনসেটের আঙুর-গুচ্ছ
  const sacs=[[292,442,15],[314,452,17],[336,442,15],[302,424,14],[326,424,15],[314,408,13],[288,420,11],[342,420,11],[314,472,14],[294,464,12],[334,464,12]];
  let alveoli='';sacs.forEach(c=>{alveoli+=`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="#f4a9a0" stroke="#c96f5a" stroke-width="2"/><circle cx="${c[0]-4}" cy="${c[1]-4}" r="${c[2]*0.42}" fill="#fbd3cb" opacity="0.8"/>`;});
  let cap='';sacs.forEach((c,i)=>{cap+=`<path d="M${c[0]-c[2]} ${c[1]+4} Q${c[0]} ${c[1]-c[2]-5} ${c[0]+c[2]} ${c[1]+3}" fill="none" stroke="${i%2?'#4f6f9e':'#c0392b'}" stroke-width="2.4" opacity="0.85"/>`;});
  const lungR='M178 188 C152 158 106 152 83 184 C60 216 52 288 58 356 C62 406 81 433 119 439 C151 443 176 430 183 404 C189 358 189 242 178 188 Z';
  const lungL='M222 188 C249 157 295 153 318 184 C341 216 349 286 343 350 C339 400 321 433 286 439 C256 443 233 429 227 401 C219 371 229 346 221 321 C215 276 214 222 222 188 Z';
  return svgOpen('ফুসফুসের লেবেলযুক্ত চিত্র (Lungs)')+bg('lu')+`
<defs>
  <radialGradient id="lu-tissue" cx="45%" cy="35%" r="85%">
    <stop offset="0%" stop-color="#f2b8ac"/><stop offset="55%" stop-color="#e08a7d"/><stop offset="100%" stop-color="#c05f52"/>
  </radialGradient>
  <linearGradient id="lu-trach" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#e8c39a"/><stop offset="45%" stop-color="#f7e3c3"/><stop offset="100%" stop-color="#d9ab7c"/>
  </linearGradient>
  <linearGradient id="lu-diaph" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#c65b4e"/><stop offset="100%" stop-color="#8f352b"/>
  </linearGradient>
  <clipPath id="lu-clipR"><path d="${lungR}"/></clipPath>
  <clipPath id="lu-clipL"><path d="${lungL}"/></clipPath>
</defs>
<ellipse cx="200" cy="492" rx="150" ry="13" fill="#5d4037" opacity="0.13"/>

<!-- ফুসফুসের টিস্যু (base) -->
<g>
  <path d="${lungR}" fill="url(#lu-tissue)" fill-opacity="0.92" stroke="#9c4a3f" stroke-width="2.4"/>
  <path d="${lungL}" fill="url(#lu-tissue)" fill-opacity="0.92" stroke="#9c4a3f" stroke-width="2.4"/>
  <g clip-path="url(#lu-clipR)">${dots(118,300,58,135,110,'#8e3b31',1.6,31,0.18)}${dots(118,300,58,135,60,'#ffd9d0',1.3,41,0.20)}</g>
  <g clip-path="url(#lu-clipL)">${dots(284,300,56,135,110,'#8e3b31',1.6,53,0.18)}${dots(284,300,56,135,60,'#ffd9d0',1.3,61,0.20)}</g>
  <!-- fissure রেখা: ডান ৩ লোব, বাঁ ২ লোব -->
  <path d="M60 268 C100 258 145 256 184 264" fill="none" stroke="#8e3b31" stroke-width="2.6" opacity="0.75"/>
  <path d="M182 238 C140 290 98 345 64 398" fill="none" stroke="#8e3b31" stroke-width="2.6" opacity="0.75"/>
  <path d="M220 242 C262 292 304 346 338 396" fill="none" stroke="#8e3b31" stroke-width="2.6" opacity="0.75"/>
  <!-- হৃৎপিণ্ডের ছায়া মাঝখানে -->
  <path d="M200 298 C178 288 162 306 164 334 C166 372 186 412 214 430 C224 436 234 430 238 416 C248 380 244 330 226 308 C218 299 208 301 200 298 Z"
        fill="#a93226" opacity="0.42" stroke="#7b241c" stroke-width="1.6" stroke-opacity="0.4"/>
  <!-- পাঁজরের হালকা ইঙ্গিত -->
  <path d="M52 230 C110 214 290 214 348 230 M50 300 C112 284 288 284 350 300 M54 370 C114 355 286 355 346 370" fill="none" stroke="#d7ccc8" stroke-width="5" opacity="0.35"/>
</g>

<!-- 1 Bronchus + bronchial tree -->
<g class="svgPart" data-part="1">
  <g clip-path="url(#lu-clipR)">${tree(168,214,2.55,42,7,5,3)}${tree(168,214,1.75,40,6.4,5,9)}${tree(166,222,2.05,48,6.2,5,17)}${tree(170,226,1.45,44,5.6,5,21)}</g>
  <g clip-path="url(#lu-clipL)">${tree(234,218,0.55,42,6.6,5,5)}${tree(234,218,1.35,40,6,5,13)}${tree(236,226,1.05,48,6,5,19)}${tree(232,230,1.65,42,5.4,5,27)}</g>
  <path d="M200 164 L146 202 L158 220 L206 184 Z" fill="url(#lu-trach)" stroke="#a97c50" stroke-width="2.2"/>
  <path d="M200 164 L254 206 L244 222 L196 184 Z" fill="url(#lu-trach)" stroke="#a97c50" stroke-width="2.2"/>
  <path d="M188 178 L172 192 M176 188 L162 202 M214 180 L228 194 M226 190 L240 204" stroke="#b08968" stroke-width="3"/>
  ${lead([[76,150],[150,196]])}${lab(6,144,'ব্রংকাস','Bronchus')}${badge(128,182,2)}
</g>

<!-- 0 Trachea -->
<g class="svgPart" data-part="0">
  <path d="M186 38 L214 38 L214 166 C206 174 194 174 186 166 Z" fill="url(#lu-trach)" stroke="#a97c50" stroke-width="2.4"/>
  ${rings}
  <ellipse cx="200" cy="38" rx="14" ry="5" fill="#c99b6d"/>
  ${lead([[326,76],[216,76]])}${lab(394,70,'শ্বাসনালী','Trachea','end')}${badge(228,52,1)}
</g>

<!-- 3 Pleura -->
<g class="svgPart" data-part="3">
  <path d="${lungR}" fill="none" stroke="#5b8fa8" stroke-width="3.2" opacity="0.9"/>
  <path d="${lungL}" fill="none" stroke="#5b8fa8" stroke-width="3.2" opacity="0.9"/>
  <path d="M178 188 C152 158 106 152 83 184 C58 218 49 290 55 358 C59 410 80 438 119 444" fill="none" stroke="#a8c8d8" stroke-width="1.8" opacity="0.85"/>
  <path d="M222 188 C249 157 295 153 318 184 C343 218 352 288 346 352 C342 404 323 438 286 444" fill="none" stroke="#a8c8d8" stroke-width="1.8" opacity="0.85"/>
  ${lead([[64,306],[56,306]])}${lab(6,300,'প্লুরা','Pleura')}${badge(50,338,4)}
</g>

<!-- 4 Diaphragm -->
<g class="svgPart" data-part="4">
  <path d="M42 458 C110 408 290 408 358 458 L358 486 C290 442 110 442 42 486 Z" fill="url(#lu-diaph)" stroke="#7b2d23" stroke-width="2.4"/>
  <path d="M70 462 C130 426 270 426 330 462 M92 472 C145 442 255 442 308 472" fill="none" stroke="#7b2d23" stroke-width="2" opacity="0.55"/>
  <ellipse cx="200" cy="438" rx="52" ry="13" fill="#f0dcc0" opacity="0.9"/>
  <path d="M110 446 L104 474 M150 438 L148 468 M250 438 L252 468 M290 446 L296 474" stroke="#7b2d23" stroke-width="2" opacity="0.45"/>
  ${lead([[86,492],[76,462]])}${lab(6,500,'মধ্যচ্ছদা','Diaphragm')}${badge(112,452,5)}
</g>

<!-- 2 Alveoli ইনসেট -->
<g class="svgPart" data-part="2">
  <circle cx="314" cy="440" r="66" fill="#fffaf0" stroke="#0f766e" stroke-width="2.6"/>
  <circle cx="314" cy="440" r="60" fill="#fdf0e9"/>
  <path d="M272 392 C286 402 296 410 304 420 L292 430 C284 420 276 410 266 402 Z" fill="url(#lu-trach)" stroke="#a97c50" stroke-width="2"/>
  ${alveoli}${cap}
  ${lab(314,497,'বায়ুথলি','Alveoli','middle')}${badge(256,396,3)}
</g>

<g class="anno">
  ${anno(118,402,'ডান ফুসফুস • ৩ লোব','middle',11,'#7b2d23')}
  ${anno(284,196,'বাঁ ফুসফুস • ২ লোব','middle',11,'#7b2d23')}
  ${anno(200,190,'Carina','middle',10.5)}
  ${anno(314,364,'বড় করে দেখানো','middle',10.5)}
  ${anno(340,392,'Capillary','middle',10)}
  ${arrow(200,96,90,'#0f766e',0.85)}
</g>
</svg>`;
}

/* ================= 3. KIDNEY ================= */
function kidneySVG(){
  // medulla pyramid — গাঢ় renal column-এর ওপর হালকা গোলাপি-ক্রিম ডোরাকাটা ত্রিভুজ,
  // ভিত্তি cortex-এর দিকে, papilla (ডগা) renal pelvis-এর দিকে
  const pyramids=[ // [ভিত্তি-কেন্দ্র x,y, papilla x,y, ভিত্তির অর্ধ-প্রস্থ]
    [182,94,192,150,16],[140,102,176,158,19],[114,142,166,176,19],
    [108,198,160,198,20],[116,254,166,220,19],[144,298,178,238,19],[186,304,194,246,16]];
  let pyr='',calyx='';
  pyramids.forEach((w,i)=>{
    const bx=w[0],by=w[1],tx=w[2],ty=w[3],hw=w[4];
    const dx=tx-bx,dy=ty-by,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,nx=-uy,ny=ux;
    const b1x=bx+nx*hw,b1y=by+ny*hw,b2x=bx-nx*hw,b2y=by-ny*hw;
    const f=n=>n.toFixed(1);
    // calyx: papilla থেকে pelvis পর্যন্ত ফাঁকা নালী (আগে আঁকা, pyramid-এর নিচে)
    calyx+=`<path d="M${f(tx+ux*7)} ${f(ty+uy*7)} L${f(tx+ux*30)} ${f(ty+uy*30)}" stroke="#a8834f" stroke-width="13" stroke-linecap="round"/>`
          +`<path d="M${f(tx+ux*7)} ${f(ty+uy*7)} L${f(tx+ux*30)} ${f(ty+uy*30)}" stroke="#fbf0d4" stroke-width="8.5" stroke-linecap="round"/>`;
    pyr+=`<path d="M${f(tx)} ${f(ty)} L${f(b1x)} ${f(b1y)} Q${f(bx-ux*7)} ${f(by-uy*7)} ${f(b2x)} ${f(b2y)} Z"
      fill="${i%2?'#f7e3c8':'#f3d3b8'}" stroke="#8a4a34" stroke-width="2.2" stroke-linejoin="round"/>`;
    // ডোরা: papilla থেকে ভিত্তির দিকে ছড়ানো রেখা
    [-0.72,-0.36,0,0.36,0.72].forEach(t=>{
      pyr+=`<line x1="${f(tx+nx*t*3)}" y1="${f(ty+ny*t*3)}" x2="${f(bx+nx*t*hw-ux*3)}" y2="${f(by+ny*t*hw-uy*3)}" stroke="#cf7d63" stroke-width="1.7" opacity="0.85"/>`;
    });
    // papilla ডগা + calyx কাপের ফাঁক
    pyr+=`<circle cx="${f(tx+ux*8)}" cy="${f(ty+uy*8)}" r="8.6" fill="#fbf0d4" stroke="#a8834f" stroke-width="1.8"/>`
        +`<circle cx="${f(tx)}" cy="${f(ty)}" r="5" fill="#e5987e" stroke="#8a4a34" stroke-width="1.8"/>`;
  });
  const medullaShape='M172 86 C128 86 104 132 104 196 C104 262 128 314 172 314 C196 314 210 296 212 272 C214 246 202 226 200 198 C202 170 214 150 212 124 C210 100 196 86 172 86 Z';
  // ভেতরের অংশ (base ও guided medulla part — একই): গাঢ় column পটভূমি + pyramid + pelvis
  const interior=`<path d="${medullaShape}" fill="url(#k-med)" stroke="#f3d3b8" stroke-width="2.4"/>`
    +calyx+pyr
    +`<path d="M184 162 C200 156 214 172 215 194 C216 218 206 240 197 254 L188 240 C178 226 174 182 184 162 Z" fill="#fbf0d4" stroke="#a8834f" stroke-width="2.4"/>`;
  // nephron tubule প্যাঁচ
  let pct='M306 128 ';for(let i=0;i<=36;i++){const t=i/36;pct+=`L${(306+Math.sin(t*Math.PI*5)*17+t*8).toFixed(1)} ${(128+t*44).toFixed(1)} `;}
  let dct='M352 172 ';for(let i=0;i<=30;i++){const t=i/30;dct+=`L${(352+Math.sin(t*Math.PI*4.4+1)*14).toFixed(1)} ${(172-t*40).toFixed(1)} `;}
  // glomerulus গুচ্ছ
  let glom='';const gc=[[300,104],[314,98],[322,110],[308,116],[294,114],[316,122],[302,90]];
  gc.forEach((c,i)=>{glom+=`<circle cx="${c[0]}" cy="${c[1]}" r="${9+(i%3)*2}" fill="none" stroke="${i%2?'#4f6f9e':'#c0392b'}" stroke-width="3.4"/>`;});
  const kidneyShape='M175 60 C118 60 82 114 82 196 C82 278 118 338 175 338 C208 338 228 314 231 280 C233 250 218 228 215 198 C218 168 233 148 231 118 C228 82 208 60 175 60 Z';
  return svgOpen('কিডনির লেবেলযুক্ত চিত্র (Kidney)')+bg('k')+`
<defs>
  <radialGradient id="k-cortex" cx="42%" cy="36%" r="85%">
    <stop offset="0%" stop-color="#a84a3c"/><stop offset="60%" stop-color="#8a3529"/><stop offset="100%" stop-color="#6e271d"/>
  </radialGradient>
  <radialGradient id="k-med" cx="55%" cy="48%" r="85%">
    <stop offset="0%" stop-color="#96503c"/><stop offset="100%" stop-color="#74382a"/>
  </radialGradient>
  <linearGradient id="k-blad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#f2b8ac"/><stop offset="100%" stop-color="#d98880"/>
  </linearGradient>
  <clipPath id="k-clip"><path d="${kidneyShape}"/></clipPath>
  <clipPath id="k-ringclip"><path clip-rule="evenodd" d="${kidneyShape} ${medullaShape}"/></clipPath>
</defs>
<ellipse cx="175" cy="512" rx="105" ry="9" fill="#5d4037" opacity="0.13"/>

<!-- renal vessels (base) -->
<g>
  <path d="M214 176 L258 168 L258 184 L216 190 Z" fill="#c0392b" stroke="#8e2323" stroke-width="2"/>
  <path d="M216 206 L258 208 L258 224 L214 220 Z" fill="#4f6f9e" stroke="#33517c" stroke-width="2"/>
</g>

<!-- base ভেতরের অংশ: medulla part dim হলেও pyramid/pelvis স্পষ্ট থাকবে -->
<g pointer-events="none" opacity="0.88">${interior}</g>

<!-- 0 Cortex (শুধু বাইরের রিং) -->
<g class="svgPart" data-part="0">
  <path fill-rule="evenodd" d="${kidneyShape} ${medullaShape}" fill="url(#k-cortex)" stroke="#572016" stroke-width="2.6"/>
  <g clip-path="url(#k-ringclip)">${dots(160,198,82,135,150,'#572016',1.7,71,0.22)}${dots(160,198,82,135,80,'#e8a08a',1.3,83,0.20)}
    <path d="M96 120 C88 180 92 260 116 312" fill="none" stroke="#fff" stroke-width="11" opacity="0.10" stroke-linecap="round"/></g>
  ${lead([[72,100],[96,108]])}${lab(6,94,'কর্টেক্স','Cortex')}${badge(100,84,1)}
</g>

<!-- 1 Medulla -->
<g class="svgPart" data-part="1">
  ${interior}
  ${lead([[72,222],[122,208]])}${lab(6,216,'মেডুলা','Medulla')}${badge(96,252,2)}
</g>

<!-- 3 Ureter -->
<g class="svgPart" data-part="3">
  <path d="M188 246 C198 292 184 330 190 372 C194 398 190 416 186 432 L204 436 C208 404 210 380 205 348 C200 314 208 282 200 250 Z"
        fill="#f0c4b4" stroke="#b96a5e" stroke-width="2.2"/>
  <path d="M196 256 C202 300 192 340 197 384 C200 406 197 422 195 432" fill="none" stroke="#d98880" stroke-width="3.4" opacity="0.8"/>
  <ellipse cx="200" cy="318" rx="9" ry="14" fill="#f7ead2" opacity="0.85"/>
  ${lead([[252,392],[208,384]])}${lab(258,386,'ইউরেটার','Ureter')}${badge(222,344,4)}
</g>

<!-- 4 Bladder -->
<g class="svgPart" data-part="4">
  <path d="M118 452 C118 420 148 402 186 402 C224 402 254 420 254 452 C254 482 226 498 196 500 L196 514 L178 514 L178 500 C144 498 118 482 118 452 Z"
        fill="url(#k-blad)" stroke="#a85a52" stroke-width="2.6"/>
  <path d="M132 458 C132 436 156 420 186 420 C216 420 240 436 240 458 C240 478 218 488 186 488 C154 488 132 478 132 458 Z" fill="#f9e7a8" opacity="0.92"/>
  <path d="M132 452 C160 442 212 442 240 452" fill="none" stroke="#e5c15c" stroke-width="2.4"/>
  <path d="M140 428 C160 416 212 416 232 428 M136 472 C158 484 214 484 236 472" fill="none" stroke="#a85a52" stroke-width="2" opacity="0.5"/>
  <path d="M162 478 L210 478 L186 494 Z" fill="#e5989b" opacity="0.8"/>
  ${lead([[84,462],[116,458]])}${lab(6,456,'মূত্রথলি','Bladder')}${badge(126,424,5)}
</g>

<!-- 2 Nephron ইনসেট -->
<g class="svgPart" data-part="2">
  <rect x="262" y="56" width="132" height="306" rx="16" fill="#fffaf0" stroke="#0f766e" stroke-width="2.6"/>
  <rect x="268" y="62" width="120" height="294" rx="12" fill="#fdf3e7"/>
  <!-- afferent / efferent arteriole -->
  <path d="M270 112 C282 108 290 106 298 104" fill="none" stroke="#c0392b" stroke-width="5" stroke-linecap="round"/>
  <path d="M322 96 C334 88 344 84 354 84" fill="none" stroke="#4f6f9e" stroke-width="4.4" stroke-linecap="round"/>
  <!-- Bowman's capsule -->
  <path d="M284 92 C272 112 276 136 296 146 C318 156 340 142 342 118 C343 100 332 86 316 82" fill="none" stroke="#b96a5e" stroke-width="4.4" stroke-linecap="round"/>
  ${glom}
  <!-- PCT / DCT প্যাঁচ -->
  <path d="${pct}" fill="none" stroke="#c96f5a" stroke-width="8" stroke-linecap="round"/>
  <path d="${pct}" fill="none" stroke="#f2b8ac" stroke-width="3.4" stroke-linecap="round"/>
  <path d="${dct}" fill="none" stroke="#a86a9e" stroke-width="8" stroke-linecap="round"/>
  <path d="${dct}" fill="none" stroke="#d8b8d4" stroke-width="3.4" stroke-linecap="round"/>
  <!-- loop of Henle -->
  <path d="M318 172 L316 292 C316 310 336 310 337 292 L340 176" fill="none" stroke="#c96f5a" stroke-width="9.5" stroke-linecap="round"/>
  <path d="M318 172 L316 292 C316 310 336 310 337 292 L340 176" fill="none" stroke="#fbd3cb" stroke-width="3.2" stroke-linecap="round"/>
  <!-- collecting duct -->
  <path d="M366 140 L366 330" stroke="#8a6d3b" stroke-width="10" stroke-linecap="round"/>
  <path d="M366 140 L366 330" stroke="#e8cf9a" stroke-width="4" stroke-linecap="round"/>
  <path d="M354 150 C360 146 363 143 366 140" fill="none" stroke="#a86a9e" stroke-width="6" stroke-linecap="round"/>
  ${lab(328,42,'নেফ্রন','Nephron','middle')}${badge(268,64,3)}
</g>

<g class="anno">
  ${anno(236,160,'Renal artery','middle',10.5)}${anno(236,240,'Renal vein','middle',10.5)}
  ${lead([[196,146],[200,168]])}${anno(196,140,'Renal pelvis','middle',10.5,'#8a6d3b')}
  ${lead([[72,312],[124,272]])}${anno(6,318,'Renal pyramid','start',10.5,'#8a4a34')}
  ${anno(308,162,'Glomerulus','middle',10)}
  ${anno(296,196,'PCT','middle',10)}${anno(356,196,'DCT','middle',10)}
  ${anno(328,338,'Loop of Henle','middle',10)}
  <text x="384" y="240" text-anchor="middle" font-size="10" font-weight="600" fill="#607d8b" stroke="#fbf7ef" stroke-width="2.8" paint-order="stroke" transform="rotate(90 384 240)" style="${F}">Collecting duct</text>
  ${arrow(198,300,90,'#d4a017',0.7)}
</g>
</svg>`;
}

/* ================= 4. BRAIN ================= */
function brainSVG(){
  const cerebrum='M105 252 C82 202 92 130 140 92 C185 57 266 51 313 88 C349 116 359 166 346 216 C336 256 306 283 262 291 C210 301 130 294 105 252 Z';
  // gyri — বাঁকা ভাঁজের রেখা (clipped)
  let gyri='';
  const rows=[[105,0],[128,2.1],[151,4.0],[174,1.2],[197,3.3],[220,5.1],[243,2.6],[266,0.7]];
  rows.forEach((r,ri)=>{
    let d=`M92 ${r[0]} `;
    for(let x=92;x<=356;x+=11){
      const y=r[0]+Math.sin((x-92)/24+r[1])*12.5+Math.sin((x-92)/8.5+r[1]*2)*4.2;
      d+=`L${x} ${y.toFixed(1)} `;
    }
    gyri+=`<path d="${d}" fill="none" stroke="#9a6a72" stroke-width="2.1" opacity="0.52"/>`;
    let d2=`M100 ${r[0]+11} `;
    for(let x=100;x<=348;x+=13){
      const y=r[0]+11+Math.cos((x-100)/21+r[1])*7;
      d2+=`L${x} ${y.toFixed(1)} `;
    }
    gyri+=`<path d="${d2}" fill="none" stroke="#c49aa0" stroke-width="1.6" opacity="0.45"/>`;
  });
  let gyriV='';
  [128,162,196,230,264,298,328].forEach((cx,ci)=>{
    let d=`M${cx} 62 `;
    for(let y=62;y<=292;y+=12){d+=`L${(cx+Math.sin((y-62)/23+ci*1.9)*11).toFixed(1)} ${y} `;}
    gyriV+=`<path d="${d}" fill="none" stroke="#a87880" stroke-width="1.9" opacity="0.42"/>`;
  });
  // cerebellum folia — সূক্ষ্ম সমান্তরাল ভাঁজ
  let folia='';
  for(let i=0;i<9;i++){
    const y=316+i*9;
    folia+=`<path d="M232 ${y} C268 ${y-7} 318 ${y-7} 352 ${y+2}" fill="none" stroke="#9a6a72" stroke-width="2" opacity="0.75"/>`;
  }
  return svgOpen('মস্তিষ্কের লেবেলযুক্ত চিত্র (Brain)')+bg('br')+`
<defs>
  <radialGradient id="br-cere" cx="42%" cy="32%" r="88%">
    <stop offset="0%" stop-color="#eec9c4"/><stop offset="55%" stop-color="#dfa9a4"/><stop offset="100%" stop-color="#c4847e"/>
  </radialGradient>
  <radialGradient id="br-cbell" cx="45%" cy="35%" r="85%">
    <stop offset="0%" stop-color="#e8bdb6"/><stop offset="100%" stop-color="#bd7f78"/>
  </radialGradient>
  <linearGradient id="br-stem" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#d99a92"/><stop offset="50%" stop-color="#eec0b8"/><stop offset="100%" stop-color="#c4847e"/>
  </linearGradient>
  <clipPath id="br-clip"><path d="${cerebrum}"/></clipPath>
  <clipPath id="br-clipCb"><path d="M238 330 C244 306 282 296 314 304 C344 312 356 334 348 360 C340 386 312 398 282 394 C252 390 233 364 238 330 Z"/></clipPath>
</defs>
<ellipse cx="215" cy="510" rx="120" ry="9" fill="#5d4037" opacity="0.12"/>

<!-- মুখের হালকা প্রোফাইল + খুলির আউটলাইন (প্রসঙ্গ, base) -->
<g fill="none" stroke="#b09a86" stroke-width="2.2" opacity="0.85">
  <path d="M96 96 C74 118 66 150 68 178 C60 192 50 204 52 214 C60 220 64 224 62 232 C68 238 66 246 62 252 C70 258 70 268 66 276 C76 292 92 300 104 298 C100 330 102 380 110 430"/>
  <path d="M96 96 C130 52 200 34 268 44 C330 53 368 96 366 152 C365 205 344 252 316 282"/>
  <ellipse cx="84" cy="196" rx="7" ry="4.4" fill="#8d6e63" stroke="none" opacity="0.8"/>
  <path d="M150 430 L150 505 M250 430 L250 505" stroke="#d7ccc8" stroke-width="3" opacity="0.5"/>
</g>

<!-- 0 Cerebrum -->
<g class="svgPart" data-part="0">
  <path d="${cerebrum}" fill="url(#br-cere)" stroke="#8e5a5e" stroke-width="2.6"/>
  <g clip-path="url(#br-clip)">
    <!-- lobe-এর হালকা আলাদা টোন -->
    <path d="M80 60 L182 60 L168 300 L80 300 Z" fill="#e8a598" opacity="0.20"/>
    <path d="M182 40 L302 40 L306 205 L168 205 Z" fill="#d98c8c" opacity="0.17"/>
    <path d="M118 208 L306 205 L300 305 L118 305 Z" fill="#c98a9e" opacity="0.18"/>
    <path d="M302 60 L372 60 L372 300 L300 300 L306 205 Z" fill="#b87a8a" opacity="0.20"/>
    ${gyri}${gyriV}
    <!-- প্রধান sulcus -->
    <path d="M196 66 C188 118 186 162 192 206" fill="none" stroke="#7d4c52" stroke-width="3.4" opacity="0.8"/>
    <path d="M112 222 C170 206 244 204 308 216" fill="none" stroke="#7d4c52" stroke-width="3.4" opacity="0.8"/>
    <path d="M300 120 C306 158 306 182 304 208" fill="none" stroke="#7d4c52" stroke-width="3" opacity="0.7"/>
    ${dots(225,175,125,112,70,'#8e5a5e',1.5,97,0.14)}
  </g>
  ${lead([[70,72],[118,92]])}${lab(6,66,'সেরিব্রাম','Cerebrum')}${badge(104,116,1)}
</g>

<!-- 4 CSF — ventricle -->
<g class="svgPart" data-part="4">
  <path d="M146 188 C176 158 238 148 282 168 C300 176 308 192 300 204 C286 196 262 186 232 184 C200 182 170 190 154 204 C144 200 140 196 146 188 Z"
        fill="#7fc4e8" stroke="#3a8fb7" stroke-width="2.2" opacity="0.95"/>
  <path d="M232 184 C238 214 232 240 214 258 C206 244 208 208 220 188 Z" fill="#7fc4e8" stroke="#3a8fb7" stroke-width="2" opacity="0.95"/>
  <path d="M252 262 C262 286 268 308 266 330 L252 330 C252 306 248 284 242 268 Z" fill="#7fc4e8" stroke="#3a8fb7" stroke-width="2" opacity="0.95"/>
  <path d="M238 368 L238 500" stroke="#7fc4e8" stroke-width="5" opacity="0.9"/>
  ${lead([[332,228],[306,210]])}${lab(394,224,'সিএসএফ','CSF','end')}${badge(312,178,5)}
</g>

<!-- 1 Cerebellum -->
<g class="svgPart" data-part="1">
  <path d="M238 330 C244 306 282 296 314 304 C344 312 356 334 348 360 C340 386 312 398 282 394 C252 390 233 364 238 330 Z"
        fill="url(#br-cbell)" stroke="#8e5a5e" stroke-width="2.6"/>
  <g clip-path="url(#br-clipCb)">${folia}
    <!-- arbor vitae -->
    <path d="M262 352 L300 340 M300 340 L322 326 M300 340 L326 348 M300 340 L318 364 M262 352 L292 366" stroke="#f7e8e2" stroke-width="3.4" fill="none" opacity="0.9"/>
  </g>
  ${lead([[344,414],[330,392]])}${lab(394,420,'সেরিবেলাম','Cerebellum','end')}${badge(350,322,2)}
</g>

<!-- 2 Brain Stem -->
<g class="svgPart" data-part="2">
  <path d="M214 282 C232 272 252 280 256 298 L252 322 C268 330 270 356 254 368 L250 424 C249 436 228 436 227 424 L224 372 C206 362 202 334 216 322 L210 300 C208 291 209 286 214 282 Z"
        fill="url(#br-stem)" stroke="#8e5a5e" stroke-width="2.6"/>
  <path d="M216 322 C232 314 248 316 256 326 M224 372 C234 366 244 366 250 372" fill="none" stroke="#9a6a72" stroke-width="2.2" opacity="0.8"/>
  <path d="M227 424 L227 502 C227 510 250 510 250 502 L250 424 Z" fill="url(#br-stem)" stroke="#8e5a5e" stroke-width="2.2"/>
  <path d="M258 432 L282 432 L282 452 L258 452 Z M258 460 L282 460 L282 480 L258 480 Z M258 488 L282 488 L282 506 L258 506 Z"
        fill="#e8dcc8" stroke="#b09a86" stroke-width="1.8"/>
  ${lead([[84,404],[208,356]])}${lab(6,398,'ব্রেইন স্টেম','Brain Stem')}${badge(200,338,3)}
</g>

<!-- 3 Meninges -->
<g class="svgPart" data-part="3">
  <path d="M105 252 C82 202 92 130 140 92 C185 57 266 51 313 88 C349 116 359 166 346 216"
        fill="none" stroke="#d9c7a7" stroke-width="7" opacity="0.95"/>
  <path d="M100 256 C76 204 86 126 136 86 C183 50 268 44 318 82 C356 111 367 164 353 218"
        fill="none" stroke="#a98f63" stroke-width="2.4"/>
  <path d="M238 330 C244 306 282 296 314 304 C344 312 356 334 348 360"
        fill="none" stroke="#d9c7a7" stroke-width="5" opacity="0.9"/>
  ${lead([[338,64],[322,80]])}${lab(394,58,'মেনিনজেস','Meninges','end')}${badge(342,96,4)}
</g>

<g class="anno">
  ${anno(138,150,'Frontal','middle',11,'#6d4c52')}
  ${anno(246,104,'Parietal','middle',11,'#6d4c52')}
  ${anno(208,262,'Temporal','middle',11,'#6d4c52')}
  ${anno(314,148,'Occipital','middle',10.5,'#6d4c52')}
  ${anno(196,352,'Pons','end',11)}
  ${anno(196,404,'Medulla','end',11)}
  ${anno(292,472,'Spinal cord','start',11)}
  ${anno(394,134,'Dura mater','end',10.5)}
  ${lead([[356,140],[354,158]])}
</g>
</svg>`;
}

/* ================= 5. DIGESTIVE ================= */
function digestiveSVG(){
  // small intestine কয়েল — সারি সারি ঢেউ-টিউব
  let coils='';
  const rowsY=[392,412,432,452];
  rowsY.forEach((y,ri)=>{
    let d=`M${ri%2?262:146} ${y} `;
    for(let x=146;x<=262;x+=8){
      const xx=ri%2?408-x:x;
      d+=`L${xx} ${(y+Math.sin((x-146)/13+ri*1.7)*6.5).toFixed(1)} `;
    }
    coils+=`<path d="${d}" fill="none" stroke="#b96a5e" stroke-width="17" stroke-linecap="round"/>`;
    coils+=`<path d="${d}" fill="none" stroke="#e5989b" stroke-width="12.5" stroke-linecap="round"/>`;
    coils+=`<path d="${d}" fill="none" stroke="#fbd3cb" stroke-width="4" stroke-linecap="round" opacity="0.75"/>`;
  });
  // large intestine haustra খাঁজ
  let haustra='';
  for(let y=372;y<=448;y+=17){
    haustra+=`<path d="M112 ${y} Q126 ${y+6} 140 ${y}" fill="none" stroke="#8e4a3a" stroke-width="2.6" opacity="0.7"/>`;
    haustra+=`<path d="M266 ${y} Q280 ${y+6} 294 ${y}" fill="none" stroke="#8e4a3a" stroke-width="2.6" opacity="0.7"/>`;
  }
  for(let x=150;x<=258;x+=18){
    haustra+=`<path d="M${x} 342 Q${x+6} 356 ${x} 370" fill="none" stroke="#8e4a3a" stroke-width="2.6" opacity="0.7"/>`;
  }
  // দাঁত
  let teeth='';for(let i=0;i<6;i++){teeth+=`<rect x="${182+i*6.4}" y="98" width="5.4" height="8" rx="1.6" fill="#fffdf6" stroke="#d7ccc8" stroke-width="0.8"/>`;}
  return svgOpen('পরিপাকতন্ত্রের লেবেলযুক্ত চিত্র (Digestive System)')+bg('dg')+`
<defs>
  <radialGradient id="dg-liver" cx="40%" cy="32%" r="88%">
    <stop offset="0%" stop-color="#a84a3c"/><stop offset="60%" stop-color="#7e2f24"/><stop offset="100%" stop-color="#5e2018"/>
  </radialGradient>
  <radialGradient id="dg-stomach" cx="42%" cy="34%" r="88%">
    <stop offset="0%" stop-color="#f0a49a"/><stop offset="60%" stop-color="#d97762"/><stop offset="100%" stop-color="#b3543f"/>
  </radialGradient>
  <linearGradient id="dg-eso" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#d98880"/><stop offset="50%" stop-color="#f2b8ac"/><stop offset="100%" stop-color="#c96f5a"/>
  </linearGradient>
</defs>

<!-- শরীরের হালকা সিলুয়েট (base) -->
<g>
  <ellipse cx="200" cy="76" rx="54" ry="60" fill="#f3e2d3" fill-opacity="0.65" stroke="#d9bda6" stroke-width="2.2"/>
  <path d="M182 128 L182 152 C140 158 112 176 106 208 L102 500 L298 500 L294 208 C288 176 260 158 218 152 L218 128 C206 138 194 138 182 128 Z"
        fill="#f3e2d3" fill-opacity="0.5" stroke="#d9bda6" stroke-width="2.2"/>
  <ellipse cx="178" cy="70" rx="10" ry="6" fill="none" stroke="#b09a86" stroke-width="1.8"/>
  <ellipse cx="222" cy="70" rx="10" ry="6" fill="none" stroke="#b09a86" stroke-width="1.8"/>
  <circle cx="178" cy="70" r="3" fill="#6d4c41" opacity="0.65"/>
  <circle cx="222" cy="70" r="3" fill="#6d4c41" opacity="0.65"/>
  <path d="M150 44 C172 26 228 26 250 44 C228 34 172 34 150 44 Z" fill="#8d6e63" opacity="0.55"/>
  <path d="M200 76 L196 90 Q200 94 205 90" fill="none" stroke="#c4a186" stroke-width="2"/>
  <!-- diaphragm -->
  <path d="M106 262 C150 238 250 238 294 262" fill="none" stroke="#b96a5e" stroke-width="3" opacity="0.55"/>
  <!-- ফুসফুসের হালকা ছায়া -->
  <path d="M126 180 C112 200 110 232 122 252 C138 258 156 250 160 232 C164 208 152 182 136 174 Z" fill="#e8a598" opacity="0.35"/>
  <path d="M274 180 C288 200 290 232 278 252 C262 258 244 250 240 232 C236 208 248 182 264 174 Z" fill="#e8a598" opacity="0.35"/>
</g>

<!-- 1 Esophagus -->
<g class="svgPart" data-part="1">
  <path d="M191 122 L209 122 L208 262 C208 272 192 272 192 262 Z" fill="url(#dg-eso)" stroke="#a85a52" stroke-width="2.2"/>
  <path d="M192 150 Q200 156 208 150 M192 182 Q200 188 208 182 M192 214 Q200 220 208 214 M192 244 Q200 250 208 244" fill="none" stroke="#a85a52" stroke-width="2" opacity="0.6"/>
  ${lead([[318,190],[212,190]])}${lab(394,184,'খাদ্যনালী','Esophagus','end')}${badge(220,168,2)}
</g>

<!-- 0 Mouth -->
<g class="svgPart" data-part="0">
  <ellipse cx="200" cy="106" rx="24" ry="13" fill="#7b2d23"/>
  <path d="M178 100 C188 92 212 92 222 100 C212 96 188 96 178 100 Z" fill="#c0392b"/>
  ${teeth}
  <path d="M184 114 C192 106 208 106 216 114 C210 121 190 121 184 114 Z" fill="#e5989b" stroke="#c96f5a" stroke-width="1.6"/>
  <ellipse cx="168" cy="114" rx="6" ry="9" fill="#f0d9a8" stroke="#c4a26a" stroke-width="1.6" opacity="0.9"/>
  <ellipse cx="232" cy="114" rx="6" ry="9" fill="#f0d9a8" stroke="#c4a26a" stroke-width="1.6" opacity="0.9"/>
  ${lead([[76,100],[150,104]])}${lab(6,94,'মুখ','Mouth')}${badge(146,84,1)}
</g>

<!-- 5 Large Intestine (ফ্রেম) -->
<g class="svgPart" data-part="5">
  <path d="M126 462 L126 368 C126 352 140 344 158 344 L246 344 C266 344 280 354 280 372 L280 448 C280 468 262 476 244 472 C228 468 220 478 208 486"
        fill="none" stroke="#8e4a3a" stroke-width="29" stroke-linecap="round"/>
  <path d="M126 462 L126 368 C126 352 140 344 158 344 L246 344 C266 344 280 354 280 372 L280 448 C280 468 262 476 244 472 C228 468 220 478 208 486"
        fill="none" stroke="#c96f5a" stroke-width="23" stroke-linecap="round"/>
  <path d="M126 462 L126 368 C126 352 140 344 158 344 L246 344 C266 344 280 354 280 372 L280 448"
        fill="none" stroke="#e8a08a" stroke-width="7" stroke-linecap="round" opacity="0.7"/>
  ${haustra}
  <!-- cecum + appendix + rectum -->
  <ellipse cx="126" cy="466" rx="17" ry="15" fill="#c96f5a" stroke="#8e4a3a" stroke-width="2.2"/>
  <path d="M118 478 C112 490 114 500 122 504" fill="none" stroke="#b3543f" stroke-width="6" stroke-linecap="round"/>
  <path d="M196 484 L214 484 L212 512 L198 512 Z" fill="#c96f5a" stroke="#8e4a3a" stroke-width="2.2"/>
  ${lead([[92,424],[110,420]])}${lab(6,418,'বৃহদান্ত্র','Large Intestine')}${badge(106,392,6)}
</g>

<!-- 4 Liver + gallbladder -->
<g class="svgPart" data-part="4">
  <path d="M108 272 C106 248 138 233 186 234 C232 235 270 248 274 262 C270 284 236 299 186 300 C140 301 110 292 108 272 Z"
        fill="url(#dg-liver)" stroke="#4e1a12" stroke-width="2.6"/>
  <path d="M196 238 C192 258 192 280 196 298" fill="none" stroke="#4e1a12" stroke-width="2.4" opacity="0.65"/>
  ${dots(180,268,78,26,55,'#3d140d',1.6,101,0.22)}
  <path d="M122 254 C150 244 210 242 252 252" fill="none" stroke="#fff" stroke-width="8" opacity="0.12" stroke-linecap="round"/>
  <path d="M150 296 C142 308 144 322 154 326 C166 330 174 318 168 304 C164 294 156 290 150 296 Z" fill="#5a8a4a" stroke="#3d6332" stroke-width="2.2"/>
  ${lead([[80,262],[106,264]])}${lab(6,256,'যকৃৎ','Liver')}${badge(112,240,5)}
</g>

<!-- 2 Stomach -->
<g class="svgPart" data-part="2">
  <path d="M238 262 C262 252 292 264 298 292 C303 320 292 348 266 358 C246 365 228 356 224 340 C221 328 230 318 228 304 C226 286 228 270 238 262 Z"
        fill="url(#dg-stomach)" stroke="#8e4a3a" stroke-width="2.6"/>
  <path d="M246 278 C262 272 282 280 288 296 M244 300 C260 294 282 300 288 314 M248 324 C262 320 278 324 284 334" fill="none" stroke="#a85a52" stroke-width="2.4" opacity="0.7"/>
  <path d="M228 332 C218 340 210 348 208 358 L226 364 C228 354 230 344 234 338 Z" fill="#e5989b" stroke="#a85a52" stroke-width="2"/>
  ${lead([[318,302],[300,300]])}${lab(394,296,'পাকস্থলী','Stomach','end')}${badge(304,272,3)}
</g>

<!-- pancreas (base) -->
<g>
  <path d="M178 360 C206 350 248 348 272 356 C278 364 272 374 256 376 C228 379 196 376 182 370 C174 367 172 363 178 360 Z"
        fill="#f0d9a8" stroke="#c4a26a" stroke-width="2.2"/>
  ${dots(226,364,42,9,26,'#c4a26a',1.7,113,0.5)}
</g>

<!-- 3 Small Intestine -->
<g class="svgPart" data-part="3">
  ${coils}
  ${lead([[318,438],[268,434]])}${lab(394,432,'ক্ষুদ্রান্ত্র','Small Intestine','end')}${badge(272,404,4)}
</g>

<g class="anno">
  ${anno(220,140,'Pharynx','start',11)}
  ${lead([[76,326],[146,314]])}${anno(6,330,'Gallbladder','start',11)}
  ${lead([[330,368],[276,364]])}${anno(394,372,'Pancreas','end',11)}
  ${anno(6,492,'Appendix','start',11)}
  ${lead([[330,496],[216,498]])}${anno(394,500,'Rectum','end',11)}
  ${arrow(200,168,90,'#e67e22',0.75)}${arrow(200,232,90,'#e67e22',0.75)}
  ${arrow(262,330,140,'#e67e22',0.7)}${arrow(204,422,0,'#e67e22',0.65)}
  ${arrow(126,404,90,'#e67e22',0.65)}${arrow(280,404,90,'#e67e22',0.65)}
</g>
</svg>`;
}

window.LAB2D.heart = heartSVG;
window.LAB2D.lungs = lungsSVG;
window.LAB2D.kidney = kidneySVG;
window.LAB2D.brain = brainSVG;
window.LAB2D.digestive = digestiveSVG;
})();
