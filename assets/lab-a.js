// Nursing 2nd Year Lab — textbook-মানের লেবেলযুক্ত 2D SVG মেডিকেল ইলাস্ট্রেশন (সব কোডে আঁকা, বাইরের ছবি নয়)
// Heart, Lungs, Kidney, Brain, Digestive — guided অংশগুলো <g class="svgPart" data-part="N">-এ থাকে,
// N = data.js-এর parts ক্রম। viewBox 400x520, বড় আকৃতি + বড় লেবেল (মোবাইলে পড়া যায়)।
(function(){
window.LAB2D = window.LAB2D || {};
const F = "font-family:'Hind Siliguri',sans-serif";

/* ---------- shared helpers ---------- */
// নম্বর badge (r=15) — app.js এর কেন্দ্রে বড় tap-hit বসায়, তাই badge গুলো পরস্পর থেকে দূরে রাখা
const badge=(x,y,n)=>`<g class="svgBadge"><circle cx="${x}" cy="${y}" r="15" fill="#0f766e" stroke="#fff" stroke-width="3.2"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" style="${F}">${n}</text></g>`;
// দুই লাইনের guided লেবেল: বাংলা 16px bold গাঢ়, English 12.5px, সাদা halo যাতে যেকোনো পটভূমিতে পড়া যায়
const lab=(x,y,bn,en,anchor='start')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" stroke="#fffdf6" stroke-width="4.2" paint-order="stroke" style="${F}"><tspan x="${x}" font-size="16" font-weight="800" fill="#1c2b33">${bn}</tspan><tspan x="${x}" dy="17" font-size="12.5" font-weight="700" fill="#455a64">${en}</tspan></text>`;
// অতিরিক্ত অ্যানাটমি লেবেল (guided নয়) — কমপক্ষে 12px, কম সংখ্যায়
const anno=(x,y,t,anchor='start',size=12.5,fill='#455a64')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="700" fill="${fill}" stroke="#fffdf6" stroke-width="3.6" paint-order="stroke" style="${F}">${t}</text>`;
// লিডার লাইন: মোটা ও স্পষ্ট, শেষ বিন্দুতে সাদা-ঘেরা ডট
const lead=pts=>{const p=pts.map(q=>q.join(',')).join(' ');const l=pts[pts.length-1];
  return `<polyline points="${p}" fill="none" stroke="#546e7a" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${l[0]}" cy="${l[1]}" r="4" fill="#0f766e" stroke="#fff" stroke-width="1.8"/>`;};
// কাগজের পটভূমি + খুব হালকা গ্রিড
const bg=p=>`<defs>
  <radialGradient id="${p}-paper" cx="50%" cy="40%" r="78%">
    <stop offset="0%" stop-color="#fffef9"/><stop offset="68%" stop-color="#fdf8ee"/><stop offset="100%" stop-color="#f3ead9"/>
  </radialGradient>
  <pattern id="${p}-grid" width="25" height="25" patternUnits="userSpaceOnUse">
    <path d="M25 0H0V25" fill="none" stroke="#8d6e63" stroke-width="0.6" opacity="0.07"/>
  </pattern>
  <filter id="${p}-sh" x="-8%" y="-8%" width="116%" height="116%">
    <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#5d4037" flood-opacity="0.22"/>
  </filter>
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
  return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${s})"><path d="M-12 -5 L3 -5 L3 -11 L16 0 L3 11 L3 5 L-12 5 Z" fill="${color}" opacity="0.95" stroke="#fff" stroke-width="1.6"/></g>`;};
const svgOpen=(label)=>`<svg viewBox="0 0 400 520" style="width:100%;height:auto;display:block" role="img" aria-label="${label}">`;

/* ================= 1. HEART =================
   parts: 0 Right Atrium, 1 Right Ventricle, 2 Left Atrium, 3 Left Ventricle, 4 Aorta, 5 Valves */
function heartSVG(){
  const RA='M126 196 C142 176 178 174 191 193 C199 216 197 249 184 265 C163 277 137 270 127 248 C119 230 118 211 126 196 Z';
  const RV='M128 293 C150 280 185 284 196 305 C201 349 193 406 168 437 C143 418 126 364 124 324 C123 308 124 298 128 293 Z';
  const LA='M222 192 C244 173 281 181 290 206 C296 233 285 257 260 263 C237 267 219 250 216 224 C214 209 216 198 222 192 Z';
  const LV='M226 293 C249 280 279 288 286 313 C291 360 279 420 250 453 C233 432 221 379 220 330 C219 312 221 299 226 293 Z';
  const SIL='M207 161 C169 138 121 151 107 197 C95 239 103 312 126 382 C147 444 191 479 241 489 C259 492 271 479 281 452 C299 404 307 330 303 261 C299 204 282 161 248 147 C233 141 218 148 207 161 Z';
  // AV কপাটিকার পাতা: tricuspid ৩টি + mitral ২টি (base ও guided part দুটোতেই)
  const AVLEAF='<path d="M128 272 C138 287 149 295 158 295 C152 280 141 272 128 272 Z M158 272 C162 289 169 297 178 297 C176 282 169 274 158 272 Z M178 272 C186 285 195 291 201 289 C197 278 188 272 178 272 Z M222 266 C235 285 248 293 257 293 C250 276 237 267 222 266 Z M257 266 C266 283 277 291 287 289 C281 274 270 267 257 266 Z" fill="#f8e7c9" stroke="#8a5a2b" stroke-width="2.2" stroke-linejoin="round"/>';
  return svgOpen('হৃৎপিণ্ডের লেবেলযুক্ত চিত্র (Heart)')+bg('h')+`
<defs>
  <linearGradient id="h-myo" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#b03a3a"/><stop offset="48%" stop-color="#8f1d22"/><stop offset="100%" stop-color="#651114"/>
  </linearGradient>
  <radialGradient id="h-blue1" cx="42%" cy="36%" r="82%">
    <stop offset="0%" stop-color="#8fb4dd"/><stop offset="58%" stop-color="#5b84b8"/><stop offset="100%" stop-color="#3d6196"/>
  </radialGradient>
  <radialGradient id="h-blue2" cx="42%" cy="34%" r="85%">
    <stop offset="0%" stop-color="#6d97c6"/><stop offset="58%" stop-color="#46699c"/><stop offset="100%" stop-color="#2f4d78"/>
  </radialGradient>
  <radialGradient id="h-red1" cx="42%" cy="36%" r="82%">
    <stop offset="0%" stop-color="#f0836f"/><stop offset="58%" stop-color="#d64541"/><stop offset="100%" stop-color="#a82c26"/>
  </radialGradient>
  <radialGradient id="h-red2" cx="42%" cy="34%" r="85%">
    <stop offset="0%" stop-color="#e2604f"/><stop offset="58%" stop-color="#bc3327"/><stop offset="100%" stop-color="#8c1f18"/>
  </radialGradient>
  <linearGradient id="h-art" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#c23b34"/><stop offset="45%" stop-color="#f0836f"/><stop offset="100%" stop-color="#a52b26"/>
  </linearGradient>
  <linearGradient id="h-vein" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#3f6296"/><stop offset="45%" stop-color="#85a9d1"/><stop offset="100%" stop-color="#33517c"/>
  </linearGradient>
  <clipPath id="h-clip"><path d="${SIL}"/></clipPath>
</defs>
<ellipse cx="207" cy="500" rx="112" ry="12" fill="#5d4037" opacity="0.15"/>

<!-- base: বড় শিরা ও ফুসফুসীয় শিরা -->
<g>
  <path d="M131 36 L163 36 L165 180 C156 190 138 190 132 178 Z" fill="url(#h-vein)" stroke="#2c4a73" stroke-width="2.2"/>
  <ellipse cx="147" cy="36" rx="16" ry="5.5" fill="#2c4a73"/>
  <path d="M94 502 L122 502 C124 420 122 340 124 276 C114 264 98 266 93 280 C90 350 91 430 94 502 Z" fill="url(#h-vein)" stroke="#2c4a73" stroke-width="2.2"/>
  <ellipse cx="108" cy="502" rx="14" ry="5" fill="#2c4a73"/>
  <path d="M296 214 L344 204 L346 226 L298 234 Z" fill="#e5989b" stroke="#a85a52" stroke-width="2.2"/>
  <path d="M298 248 L344 250 L342 272 L296 268 Z" fill="#e5989b" stroke="#a85a52" stroke-width="2.2"/>
</g>

<!-- myocardium দেয়াল + base চেম্বার (part dim হলেও ৪ চেম্বার আলাদা বোঝা যাবে) -->
<g filter="url(#h-sh)">
  <path d="${SIL}" fill="url(#h-myo)" stroke="#571013" stroke-width="2.8"/>
  <g clip-path="url(#h-clip)">${dots(205,315,100,160,80,'#4a0d10',1.8,11,0.18)}
    <path d="M116 210 C110 275 120 355 152 418" fill="none" stroke="#fff" stroke-width="13" opacity="0.10" stroke-linecap="round"/>
  </g>
  <g pointer-events="none">
    <path d="${RA}" fill="url(#h-blue1)"/><path d="${RV}" fill="url(#h-blue2)"/>
    <path d="${LA}" fill="url(#h-red1)"/><path d="${LV}" fill="url(#h-red2)"/>
  </g>
</g>

<!-- 0 Right Atrium -->
<g class="svgPart" data-part="0">
  <path d="${RA}" fill="url(#h-blue1)" stroke="#3d0a0d" stroke-width="4.5"/>
  <path d="M134 198 C146 186 168 184 180 193" fill="none" stroke="#e3eefb" stroke-width="4" opacity="0.6" stroke-linecap="round"/>
  ${lead([[86,208],[120,214]])}${lab(8,202,'ডান অলিন্দ','Right Atrium')}${badge(116,228,1)}
</g>
<!-- 1 Right Ventricle -->
<g class="svgPart" data-part="1">
  <path d="${RV}" fill="url(#h-blue2)" stroke="#3d0a0d" stroke-width="4.5"/>
  <path d="M136 330 C148 372 156 404 166 428 M152 318 C166 360 176 392 188 414" fill="none" stroke="#1e3a5c" stroke-width="3" opacity="0.4"/>
  <ellipse cx="150" cy="360" rx="9" ry="18" fill="#7c2226" transform="rotate(-14 150 360)"/>
  <ellipse cx="182" cy="348" rx="8" ry="16" fill="#7c2226" transform="rotate(10 182 348)"/>
  ${lead([[86,356],[118,350]])}${lab(8,350,'ডান নিলয়','Right Ventricle')}${badge(120,316,2)}
</g>
<!-- 2 Left Atrium -->
<g class="svgPart" data-part="2">
  <path d="${LA}" fill="url(#h-red1)" stroke="#3d0a0d" stroke-width="4.5"/>
  <path d="M230 194 C244 183 268 183 280 194" fill="none" stroke="#ffe0d6" stroke-width="4" opacity="0.6" stroke-linecap="round"/>
  ${lead([[314,212],[294,216]])}${lab(392,206,'বাম অলিন্দ','Left Atrium','end')}${badge(290,242,3)}
</g>
<!-- 3 Left Ventricle (দেয়াল সবচেয়ে মোটা) -->
<g class="svgPart" data-part="3">
  <path d="${LV}" fill="url(#h-red2)" stroke="#4d0d10" stroke-width="10"/>
  <path d="M232 330 C240 376 246 412 250 440 M262 322 C268 364 270 400 264 430" fill="none" stroke="#5f1410" stroke-width="3" opacity="0.4"/>
  <ellipse cx="240" cy="362" rx="9" ry="19" fill="#7c2226" transform="rotate(-10 240 362)"/>
  <ellipse cx="270" cy="354" rx="8" ry="17" fill="#7c2226" transform="rotate(12 270 354)"/>
  ${lead([[314,356],[294,350]])}${lab(392,350,'বাম নিলয়','Left Ventricle','end')}${badge(296,318,4)}
</g>

<!-- septum + AV স্তর: সবসময় স্পষ্ট -->
<g pointer-events="none">
  <path d="M122 276 C172 266 242 264 292 270" fill="none" stroke="#3d0a0d" stroke-width="15" stroke-linecap="round"/>
  <path d="M122 276 C172 266 242 264 292 270" fill="none" stroke="#f8e7c9" stroke-width="9.5" stroke-linecap="round"/>
  <path d="M205 186 C207 262 212 360 236 442" fill="none" stroke="#3d0a0d" stroke-width="14" stroke-linecap="round"/>
  <path d="M205 186 C207 262 212 360 236 442" fill="none" stroke="#ffe9d6" stroke-width="8" stroke-linecap="round"/>
  <g font-size="16" font-weight="800" fill="#fff" stroke="#263238" stroke-width="3.6" paint-order="stroke" text-anchor="middle" style="${F}">
    <text x="157" y="234">RA</text><text x="158" y="398">RV</text>
    <text x="254" y="234">LA</text><text x="253" y="404">LV</text>
  </g>
</g>

<!-- pulmonary trunk + শাখা (base, aorta-র সামনে) -->
<g fill="none" stroke-linecap="round">
  <path d="M186 292 C196 248 210 218 232 198" stroke="#474c7d" stroke-width="31"/>
  <path d="M186 292 C196 248 210 218 232 198" stroke="#8b91c4" stroke-width="24"/>
  <path d="M228 200 C196 182 160 174 124 178" stroke="#474c7d" stroke-width="25"/>
  <path d="M228 200 C196 182 160 174 124 178" stroke="#8b91c4" stroke-width="18"/>
  <path d="M236 202 C262 186 290 178 316 180" stroke="#474c7d" stroke-width="25"/>
  <path d="M236 202 C262 186 290 178 316 180" stroke="#8b91c4" stroke-width="18"/>
</g>

<!-- 4 Aorta -->
<g class="svgPart" data-part="4">
  <path d="M238 64 L251 64 L249 96 L240 96 Z M261 56 L275 56 L273 90 L263 90 Z M284 64 L298 66 L292 98 L282 93 Z"
        fill="url(#h-art)" stroke="#8e2323" stroke-width="2"/>
  <path d="M222 272 L222 134 C222 82 252 54 282 64 C310 73 322 104 320 146 L318 214 L292 214 L294 140 C295 114 282 97 264 95 C248 93 249 110 249 134 L249 272 Z"
        fill="url(#h-art)" stroke="#8e2323" stroke-width="2.6"/>
  <path d="M232 254 L232 140 C232 102 252 78 276 76" fill="none" stroke="#ffe0d6" stroke-width="5.5" opacity="0.55" stroke-linecap="round"/>
  ${lead([[330,86],[318,92]])}${lab(392,80,'মহাধমনী','Aorta','end')}${badge(312,122,5)}
</g>

<!-- 5 Valves -->
<g class="svgPart" data-part="5">
  ${AVLEAF}
  <path d="M224 250 C231 261 238 265 245 263 C240 252 233 248 224 250 Z M245 250 C250 261 257 264 264 261 C259 251 252 248 245 250 Z" fill="#f8e7c9" stroke="#8a5a2b" stroke-width="1.8"/>
  <path d="M196 238 C203 247 210 250 217 247 C212 238 204 235 196 238 Z" fill="#e6ddf2" stroke="#6a6396" stroke-width="1.8"/>
  <path d="M158 295 L150 344 M178 297 L182 334 M257 293 L240 346 M278 290 L270 338" stroke="#f8e7c9" stroke-width="2"/>
  ${lead([[84,452],[148,300]])}${lab(8,458,'কপাটিকা','Valves')}${badge(207,276,6)}
</g>

<g class="anno">
  ${arrow(147,92,90,'#2f5d9e',0.95)}${arrow(108,430,270,'#2f5d9e',0.95)}
  ${arrow(236,168,270,'#c0392b',0.95)}${arrow(294,82,78,'#c0392b',0.85)}
  ${arrow(322,258,180,'#c0392b',0.8)}${arrow(168,322,305,'#555a92',0.8)}
  ${anno(122,62,'SVC','end',13)}${anno(84,424,'IVC','end',13)}
  ${lead([[336,150],[316,172]])}${anno(392,144,'Pulmonary artery','end')}
  ${anno(392,290,'Pulmonary vein','end')}
  ${anno(392,448,'নীল = অক্সিজেন-কম রক্ত','end',12,'#33517c')}
  ${anno(392,468,'লাল = অক্সিজেন-সমৃদ্ধ রক্ত','end',12,'#a52b26')}
</g>
</svg>`;
}

/* ================= 2. LUNGS =================
   parts: 0 Trachea, 1 Bronchus, 2 Alveoli, 3 Pleura, 4 Diaphragm */
function lungsSVG(){
  function tree(x,y,ang,len,w,depth,seed){
    if(depth===0||len<8) return '';
    const x2=x+Math.cos(ang)*len, y2=y+Math.sin(ang)*len;
    let s=`<path d="M${x.toFixed(1)} ${y.toFixed(1)} Q${((x+x2)/2+Math.cos(ang+1.57)*len*0.09).toFixed(1)} ${((y+y2)/2+Math.sin(ang+1.57)*len*0.09).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="#9c4438" stroke-width="${w.toFixed(1)}" stroke-linecap="round" opacity="0.9"/>`;
    const spread=0.44+((seed*37)%10)/40;
    s+=tree(x2,y2,ang-spread,len*0.75,w*0.72,depth-1,seed+3);
    s+=tree(x2,y2,ang+spread*0.85,len*0.73,w*0.72,depth-1,seed+7);
    if(depth===1) s+=`<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="3.8" fill="#f4a9a0" stroke="#9c4438" stroke-width="1.1"/>`;
    return s;
  }
  let rings='';for(let y=54;y<=156;y+=15){rings+=`<path d="M186 ${y} Q200 ${y+8} 214 ${y}" fill="none" stroke="#b08968" stroke-width="3.8"/>`;}
  const sacs=[[288,448,16],[312,460,18],[336,448,16],[298,428,15],[324,428,16],[312,410,14],[284,422,12],[342,422,12],[312,478,15],[292,470,13],[332,470,13]];
  let alveoli='';sacs.forEach(c=>{alveoli+=`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="#f09a8a" stroke="#b3543f" stroke-width="2.2"/><circle cx="${c[0]-4}" cy="${c[1]-4}" r="${(c[2]*0.42).toFixed(1)}" fill="#fde0d8" opacity="0.85"/>`;});
  let cap='';sacs.forEach((c,i)=>{cap+=`<path d="M${c[0]-c[2]} ${c[1]+4} Q${c[0]} ${c[1]-c[2]-6} ${c[0]+c[2]} ${c[1]+3}" fill="none" stroke="${i%2?'#4f6f9e':'#c0392b'}" stroke-width="2.6" opacity="0.9"/>`;});
  const lungR='M180 186 C152 152 102 146 78 180 C54 214 46 290 52 360 C56 412 78 440 118 446 C152 450 178 436 185 408 C191 360 191 240 180 186 Z';
  const lungL='M220 186 C248 151 298 147 322 180 C346 214 354 288 348 354 C344 406 324 440 288 446 C258 450 234 435 228 406 C220 374 231 348 222 322 C216 276 214 222 220 186 Z';
  return svgOpen('ফুসফুসের লেবেলযুক্ত চিত্র (Lungs)')+bg('lu')+`
<defs>
  <radialGradient id="lu-tissue" cx="45%" cy="32%" r="88%">
    <stop offset="0%" stop-color="#f4c0b2"/><stop offset="55%" stop-color="#e3917f"/><stop offset="100%" stop-color="#c26152"/>
  </radialGradient>
  <linearGradient id="lu-trach" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#e8c39a"/><stop offset="45%" stop-color="#f9e7c9"/><stop offset="100%" stop-color="#d9ab7c"/>
  </linearGradient>
  <linearGradient id="lu-diaph" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#cd6555"/><stop offset="100%" stop-color="#8f352b"/>
  </linearGradient>
  <clipPath id="lu-clipR"><path d="${lungR}"/></clipPath>
  <clipPath id="lu-clipL"><path d="${lungL}"/></clipPath>
</defs>
<ellipse cx="200" cy="500" rx="150" ry="12" fill="#5d4037" opacity="0.14"/>

<!-- ফুসফুসের টিস্যু + lobe-এর আলাদা টোন (base) -->
<g filter="url(#lu-sh)">
  <path d="${lungR}" fill="url(#lu-tissue)" stroke="#9c4a3f" stroke-width="2.6"/>
  <path d="${lungL}" fill="url(#lu-tissue)" stroke="#9c4a3f" stroke-width="2.6"/>
  <g clip-path="url(#lu-clipR)">
    <path d="M40 140 L195 140 L195 266 L40 272 Z" fill="#f6c39a" opacity="0.38"/>
    <path d="M40 272 L195 266 L195 340 L40 368 Z" fill="#e88a76" opacity="0.30"/>
    ${dots(116,300,60,140,100,'#8e3b31',1.7,31,0.16)}${dots(116,300,60,140,55,'#ffe0d6',1.4,41,0.20)}
  </g>
  <g clip-path="url(#lu-clipL)">
    <path d="M205 140 L360 140 L360 300 L205 330 Z" fill="#f6c39a" opacity="0.32"/>
    ${dots(286,300,58,140,100,'#8e3b31',1.7,53,0.16)}${dots(286,300,58,140,55,'#ffe0d6',1.4,61,0.20)}
  </g>
  <!-- fissure: ডান ফুসফুস ৩ লোব, বাঁ ফুসফুস ২ লোব -->
  <path d="M52 270 C98 258 146 256 188 264" fill="none" stroke="#8e3b31" stroke-width="3.2" opacity="0.85"/>
  <path d="M186 236 C142 292 98 350 62 404" fill="none" stroke="#8e3b31" stroke-width="3.2" opacity="0.85"/>
  <path d="M218 240 C262 294 306 350 340 402" fill="none" stroke="#8e3b31" stroke-width="3.2" opacity="0.85"/>
  <!-- মাঝখানে হৃৎপিণ্ডের ছায়া -->
  <path d="M200 300 C176 290 159 309 161 338 C163 378 184 420 214 438 C225 444 236 437 240 422 C250 384 246 332 227 309 C218 300 209 303 200 300 Z"
        fill="#a93226" opacity="0.40" stroke="#7b241c" stroke-width="1.8" stroke-opacity="0.4"/>
</g>

<!-- 1 Bronchus + bronchial tree -->
<g class="svgPart" data-part="1">
  <g clip-path="url(#lu-clipR)">${tree(166,216,2.55,44,7.5,5,3)}${tree(166,216,1.72,42,6.8,5,9)}${tree(164,224,2.05,50,6.6,5,17)}${tree(168,228,1.42,46,6,5,21)}</g>
  <g clip-path="url(#lu-clipL)">${tree(236,220,0.55,44,7,5,5)}${tree(236,220,1.38,42,6.4,5,13)}${tree(238,228,1.05,50,6.4,5,19)}${tree(234,232,1.68,44,5.8,5,27)}</g>
  <path d="M200 162 L142 202 L155 222 L207 184 Z" fill="url(#lu-trach)" stroke="#a97c50" stroke-width="2.4"/>
  <path d="M200 162 L258 204 L247 222 L195 184 Z" fill="url(#lu-trach)" stroke="#a97c50" stroke-width="2.4"/>
  <path d="M186 178 L169 193 M174 189 L159 204 M215 180 L230 195 M228 191 L242 205" stroke="#b08968" stroke-width="3.2"/>
  ${lead([[84,132],[146,192]])}${lab(8,126,'ব্রংকাস','Bronchus')}${badge(132,176,2)}
</g>

<!-- 0 Trachea -->
<g class="svgPart" data-part="0">
  <path d="M185 36 L215 36 L215 164 C207 173 193 173 185 164 Z" fill="url(#lu-trach)" stroke="#a97c50" stroke-width="2.6"/>
  ${rings}
  <ellipse cx="200" cy="36" rx="15" ry="5.5" fill="#c99b6d"/>
  ${lead([[318,74],[217,74]])}${lab(392,68,'শ্বাসনালী','Trachea','end')}${badge(230,48,1)}
</g>

<!-- 3 Pleura -->
<g class="svgPart" data-part="3">
  <path d="${lungR}" fill="none" stroke="#2e7d9b" stroke-width="4" opacity="0.95"/>
  <path d="${lungL}" fill="none" stroke="#2e7d9b" stroke-width="4" opacity="0.95"/>
  <path d="M180 186 C152 152 102 146 78 180 C52 216 43 292 49 362 C53 416 76 446 118 452" fill="none" stroke="#a8d4e6" stroke-width="2" opacity="0.9"/>
  <path d="M220 186 C248 151 298 147 322 180 C348 216 357 290 351 356 C347 410 326 446 288 452" fill="none" stroke="#a8d4e6" stroke-width="2" opacity="0.9"/>
  ${lead([[44,306],[50,306]])}${lab(12,300,'প্লুরা','Pleura')}${badge(54,340,4)}
</g>

<!-- 4 Diaphragm -->
<g class="svgPart" data-part="4">
  <path d="M38 462 C108 408 292 408 362 462 L362 492 C292 446 108 446 38 492 Z" fill="url(#lu-diaph)" stroke="#7b2d23" stroke-width="2.6"/>
  <path d="M68 466 C130 428 270 428 332 466 M92 478 C146 446 254 446 308 478" fill="none" stroke="#7b2d23" stroke-width="2.2" opacity="0.55"/>
  <ellipse cx="200" cy="440" rx="54" ry="13" fill="#f0dcc0" opacity="0.92"/>
  ${lead([[68,444],[64,428]])}${lab(12,458,'মধ্যচ্ছদা','Diaphragm')}${badge(104,452,5)}
</g>

<!-- 2 Alveoli ইনসেট (বড় করে দেখানো) -->
<g class="svgPart" data-part="2">
  <circle cx="312" cy="440" r="68" fill="#fffaf0" stroke="#0f766e" stroke-width="3"/>
  <circle cx="312" cy="440" r="61" fill="#fdf0e9"/>
  <path d="M268 394 C282 404 292 412 300 422 L288 433 C280 422 272 412 262 404 Z" fill="url(#lu-trach)" stroke="#a97c50" stroke-width="2.2"/>
  ${alveoli}${cap}
  ${lab(312,356,'বায়ুথলি','Alveoli','middle')}${badge(252,392,3)}
</g>

<g class="anno">
  ${anno(112,404,'ডান ফুসফুস • ৩ লোব','middle',12.5,'#7b2d23')}
  ${anno(290,176,'বাঁ ফুসফুস • ২ লোব','middle',12.5,'#7b2d23')}
  ${arrow(200,102,90,'#0f766e',0.9)}
</g>
</svg>`;
}

/* ================= 3. KIDNEY =================
   parts: 0 Cortex, 1 Medulla, 2 Nephron, 3 Ureter, 4 Bladder */
function kidneySVG(){
  const pyramids=[ // [ভিত্তি-কেন্দ্র x,y, papilla x,y, ভিত্তির অর্ধ-প্রস্থ]
    [178,88,190,148,17],[132,96,172,156,20],[104,138,162,174,20],
    [98,196,156,196,21],[106,254,162,218,20],[136,300,174,236,20],[182,308,192,244,17]];
  let pyr='',calyx='';
  pyramids.forEach((w,i)=>{
    const bx=w[0],by=w[1],tx=w[2],ty=w[3],hw=w[4];
    const dx=tx-bx,dy=ty-by,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,nx=-uy,ny=ux;
    const f=n=>n.toFixed(1);
    calyx+=`<path d="M${f(tx+ux*8)} ${f(ty+uy*8)} L${f(tx+ux*32)} ${f(ty+uy*32)}" stroke="#a8834f" stroke-width="14" stroke-linecap="round"/>`
          +`<path d="M${f(tx+ux*8)} ${f(ty+uy*8)} L${f(tx+ux*32)} ${f(ty+uy*32)}" stroke="#fbf0d4" stroke-width="9" stroke-linecap="round"/>`;
    pyr+=`<path d="M${f(tx)} ${f(ty)} L${f(bx+nx*hw)} ${f(by+ny*hw)} Q${f(bx-ux*8)} ${f(by-uy*8)} ${f(bx-nx*hw)} ${f(by-ny*hw)} Z"
      fill="${i%2?'#f8e5c9':'#f4d5ba'}" stroke="#8a4a34" stroke-width="2.4" stroke-linejoin="round"/>`;
    [-0.72,-0.36,0,0.36,0.72].forEach(t=>{
      pyr+=`<line x1="${f(tx+nx*t*3)}" y1="${f(ty+ny*t*3)}" x2="${f(bx+nx*t*hw-ux*3)}" y2="${f(by+ny*t*hw-uy*3)}" stroke="#cf7d63" stroke-width="1.9" opacity="0.9"/>`;
    });
    pyr+=`<circle cx="${f(tx+ux*9)}" cy="${f(ty+uy*9)}" r="9.2" fill="#fbf0d4" stroke="#a8834f" stroke-width="2"/>`
        +`<circle cx="${f(tx)}" cy="${f(ty)}" r="5.4" fill="#e5987e" stroke="#8a4a34" stroke-width="2"/>`;
  });
  const medullaShape='M168 80 C120 80 94 130 94 196 C94 264 120 318 168 318 C194 318 209 298 211 272 C213 245 200 224 198 196 C200 168 213 148 211 120 C209 94 194 80 168 80 Z';
  const kidneyShape='M170 52 C108 52 70 110 70 196 C70 282 108 344 170 344 C205 344 227 318 230 282 C232 250 216 227 213 196 C216 165 232 144 230 112 C227 76 205 52 170 52 Z';
  const interior=`<path d="${medullaShape}" fill="url(#k-med)" stroke="#f4d5ba" stroke-width="2.6"/>`
    +calyx+pyr
    +`<path d="M182 158 C199 152 214 170 215 194 C216 220 205 242 195 256 L186 242 C176 226 172 178 182 158 Z" fill="#fbf0d4" stroke="#a8834f" stroke-width="2.6"/>`;
  let pct='M308 140 ';for(let i=0;i<=36;i++){const t=i/36;pct+=`L${(308+Math.sin(t*Math.PI*5)*17+t*8).toFixed(1)} ${(140+t*46).toFixed(1)} `;}
  let dct='M354 186 ';for(let i=0;i<=30;i++){const t=i/30;dct+=`L${(354+Math.sin(t*Math.PI*4.4+1)*14).toFixed(1)} ${(186-t*42).toFixed(1)} `;}
  let glom='';[[302,114],[316,108],[324,120],[310,126],[296,124],[318,132],[304,100]].forEach((c,i)=>{
    glom+=`<circle cx="${c[0]}" cy="${c[1]}" r="${9+(i%3)*2}" fill="none" stroke="${i%2?'#4f6f9e':'#c0392b'}" stroke-width="3.6"/>`;});
  return svgOpen('কিডনির লেবেলযুক্ত চিত্র (Kidney)')+bg('k')+`
<defs>
  <radialGradient id="k-cortex" cx="40%" cy="34%" r="86%">
    <stop offset="0%" stop-color="#b15443"/><stop offset="58%" stop-color="#8a3529"/><stop offset="100%" stop-color="#66241b"/>
  </radialGradient>
  <radialGradient id="k-med" cx="55%" cy="48%" r="86%">
    <stop offset="0%" stop-color="#9c5540"/><stop offset="100%" stop-color="#71362a"/>
  </radialGradient>
  <linearGradient id="k-blad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#f4c0b2"/><stop offset="100%" stop-color="#d98880"/>
  </linearGradient>
  <clipPath id="k-ringclip"><path clip-rule="evenodd" d="${kidneyShape} ${medullaShape}"/></clipPath>
</defs>
<ellipse cx="172" cy="514" rx="102" ry="8" fill="#5d4037" opacity="0.13"/>

<!-- renal ধমনী/শিরা (base) -->
<g>
  <path d="M212 170 L256 161 L256 179 L214 186 Z" fill="#c0392b" stroke="#8e2323" stroke-width="2.2"/>
  <path d="M214 204 L256 206 L256 224 L212 219 Z" fill="#4f6f9e" stroke="#33517c" stroke-width="2.2"/>
</g>

<!-- base ভেতরের অংশ: medulla part dim হলেও pyramid/pelvis স্পষ্ট -->
<g pointer-events="none" opacity="0.9">${interior}</g>

<!-- 0 Cortex (বাইরের রিং) -->
<g class="svgPart" data-part="0">
  <path fill-rule="evenodd" d="${kidneyShape} ${medullaShape}" fill="url(#k-cortex)" stroke="#4e1c13" stroke-width="2.8"/>
  <g clip-path="url(#k-ringclip)">${dots(156,198,86,142,160,'#4e1c13',1.8,71,0.22)}${dots(156,198,86,142,85,'#eaa58e',1.4,83,0.20)}
    <path d="M84 114 C76 178 80 262 106 318" fill="none" stroke="#fff" stroke-width="12" opacity="0.11" stroke-linecap="round"/></g>
  ${lead([[66,92],[88,100]])}${lab(8,86,'কর্টেক্স','Cortex')}${badge(96,72,1)}
</g>

<!-- 1 Medulla -->
<g class="svgPart" data-part="1">
  ${interior}
  ${lead([[66,222],[112,210]])}${lab(8,216,'মেডুলা','Medulla')}${badge(88,262,2)}
</g>

<!-- 3 Ureter -->
<g class="svgPart" data-part="3">
  <path d="M186 248 C197 296 182 334 189 376 C193 400 189 416 185 430 L205 434 C209 402 211 378 206 346 C201 312 209 280 200 252 Z"
        fill="#f2c8b8" stroke="#b96a5e" stroke-width="2.4"/>
  <path d="M195 258 C201 304 191 344 196 386 C199 406 196 420 194 430" fill="none" stroke="#d98880" stroke-width="3.8" opacity="0.85"/>
  <ellipse cx="199" cy="322" rx="9.5" ry="15" fill="#f9e7a8" opacity="0.9"/>
  ${lead([[300,404],[212,388]])}${lab(392,398,'ইউরেটার','Ureter','end')}${badge(230,364,4)}
</g>

<!-- 4 Bladder -->
<g class="svgPart" data-part="4">
  <path d="M112 456 C112 422 144 402 184 402 C224 402 256 422 256 456 C256 486 228 502 196 504 L196 516 L174 516 L174 504 C138 502 112 486 112 456 Z"
        fill="url(#k-blad)" stroke="#a85a52" stroke-width="2.8"/>
  <path d="M127 460 C127 437 152 421 184 421 C216 421 241 437 241 460 C241 480 218 490 184 490 C150 490 127 480 127 460 Z" fill="#f9e7a8" opacity="0.95"/>
  <path d="M127 454 C156 444 212 444 241 454" fill="none" stroke="#e5c15c" stroke-width="2.6"/>
  <path d="M136 430 C158 418 210 418 232 430 M132 476 C155 488 213 488 236 476" fill="none" stroke="#a85a52" stroke-width="2.2" opacity="0.5"/>
  <path d="M158 480 L210 480 L184 497 Z" fill="#e5989b" opacity="0.85"/>
  ${lead([[80,464],[110,460]])}${lab(8,458,'মূত্রথলি','Bladder')}${badge(120,426,5)}
</g>

<!-- 2 Nephron ইনসেট -->
<g class="svgPart" data-part="2">
  <rect x="262" y="78" width="132" height="300" rx="16" fill="#fffaf0" stroke="#0f766e" stroke-width="3"/>
  <rect x="268" y="84" width="120" height="288" rx="12" fill="#fdf3e7"/>
  <path d="M270 122 C282 118 290 116 298 114" fill="none" stroke="#c0392b" stroke-width="5.5" stroke-linecap="round"/>
  <path d="M324 106 C336 98 346 94 356 94" fill="none" stroke="#4f6f9e" stroke-width="5" stroke-linecap="round"/>
  <path d="M286 102 C274 122 278 148 298 158 C320 168 342 154 344 130 C345 111 334 96 318 92" fill="none" stroke="#b96a5e" stroke-width="4.8" stroke-linecap="round"/>
  ${glom}
  <path d="${pct}" fill="none" stroke="#c96f5a" stroke-width="8.5" stroke-linecap="round"/>
  <path d="${pct}" fill="none" stroke="#f4c0b2" stroke-width="3.6" stroke-linecap="round"/>
  <path d="${dct}" fill="none" stroke="#a86a9e" stroke-width="8.5" stroke-linecap="round"/>
  <path d="${dct}" fill="none" stroke="#debede" stroke-width="3.6" stroke-linecap="round"/>
  <path d="M320 186 L318 306 C318 324 338 324 339 306 L342 190" fill="none" stroke="#c96f5a" stroke-width="10" stroke-linecap="round"/>
  <path d="M320 186 L318 306 C318 324 338 324 339 306 L342 190" fill="none" stroke="#fde0d8" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M368 152 L368 344" stroke="#8a6d3b" stroke-width="10.5" stroke-linecap="round"/>
  <path d="M368 152 L368 344" stroke="#e8cf9a" stroke-width="4.2" stroke-linecap="round"/>
  <path d="M356 162 C362 158 365 155 368 152" fill="none" stroke="#a86a9e" stroke-width="6.5" stroke-linecap="round"/>
  ${lab(328,44,'নেফ্রন','Nephron','middle')}${badge(276,96,3)}
</g>

<g class="anno">
  ${anno(234,154,'ধমনী','middle',12.5,'#a52b26')}${anno(234,242,'শিরা','middle',12.5,'#33517c')}
  ${anno(196,140,'Renal pelvis','middle',12,'#8a6d3b')}
  ${lead([[66,318],[118,280]])}${anno(8,326,'Renal pyramid','start',12,'#8a4a34')}
  ${anno(310,176,'Glomerulus','middle',12)}
  ${anno(296,208,'PCT','middle',12)}${anno(354,208,'DCT','middle',12)}
  ${anno(328,352,'Loop of Henle','middle',12)}
  <text x="385" y="250" text-anchor="middle" font-size="12" font-weight="700" fill="#8a6d3b" stroke="#fffdf6" stroke-width="3.6" paint-order="stroke" transform="rotate(90 385 250)" style="${F}">Collecting duct</text>
  ${arrow(199,300,90,'#d4a017',0.72)}
</g>
</svg>`;
}

/* ================= 4. BRAIN =================
   parts: 0 Cerebrum, 1 Cerebellum, 2 Brain Stem, 3 Meninges, 4 CSF
   পাশ থেকে মাথার প্রোফাইল; cerebrum-এ ৪ lobe আলাদা রঙ + gyri ভাঁজ। */
function brainSVG(){
  const cerebrum='M112 238 C94 196 100 132 138 96 C176 61 252 52 300 80 C336 101 352 142 346 190 C341 232 318 262 278 274 C226 289 136 282 112 238 Z';
  const cbShape='M240 324 C248 300 284 290 314 298 C342 306 354 328 346 354 C338 380 312 392 284 388 C254 384 234 356 240 324 Z';
  // gyri/sulci ভাঁজ — ছোট ছোট বাঁকা রেখা সারা cerebrum জুড়ে (deterministic)
  let gyri='';let s=1234567;
  const rnd=()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648;};
  for(let i=0;i<150;i++){
    const x=104+rnd()*240, y=58+rnd()*222, a=rnd()*Math.PI, l=13+rnd()*17;
    const x2=x+Math.cos(a)*l, y2=y+Math.sin(a)*l*0.55;
    const mx=(x+x2)/2-Math.sin(a)*7, my=(y+y2)/2-Math.cos(a)*7;
    gyri+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="#7d4c52" stroke-width="2.3" opacity="0.34" stroke-linecap="round"/>`;
    gyri+=`<path d="M${(x+1.6).toFixed(1)} ${(y+2.6).toFixed(1)} Q${(mx+1.6).toFixed(1)} ${(my+2.6).toFixed(1)} ${(x2+1.6).toFixed(1)} ${(y2+2.6).toFixed(1)}" fill="none" stroke="#fff" stroke-width="1.7" opacity="0.30" stroke-linecap="round"/>`;
  }
  // cerebellum folia — সূক্ষ্ম সমান্তরাল ভাঁজ
  let folia='';
  for(let i=0;i<10;i++){
    const y=306+i*8.4;
    folia+=`<path d="M234 ${y} C268 ${y-8} 320 ${y-8} 354 ${y+2}" fill="none" stroke="#8e5a5e" stroke-width="2.1" opacity="0.8"/>`;
  }
  return svgOpen('মস্তিষ্কের লেবেলযুক্ত চিত্র (Brain)')+bg('br')+`
<defs>
  <linearGradient id="br-skin" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#f9e3cd"/><stop offset="100%" stop-color="#eec9a8"/>
  </linearGradient>
  <radialGradient id="br-cbell" cx="45%" cy="32%" r="88%">
    <stop offset="0%" stop-color="#e2a89e"/><stop offset="100%" stop-color="#a96a64"/>
  </radialGradient>
  <linearGradient id="br-stem" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#d99a92"/><stop offset="50%" stop-color="#f0c4ba"/><stop offset="100%" stop-color="#c4847e"/>
  </linearGradient>
  <clipPath id="br-clip"><path d="${cerebrum}"/></clipPath>
  <clipPath id="br-clipCb"><path d="${cbShape}"/></clipPath>
</defs>
<ellipse cx="215" cy="512" rx="125" ry="8" fill="#5d4037" opacity="0.12"/>

<!-- মাথার পাশের প্রোফাইল (base প্রসঙ্গ): কপাল-নাক-ঠোঁট-চিবুক-ঘাড়-কাঁধ -->
<g filter="url(#br-sh)">
  <path d="M118 78 C96 96 86 124 88 148 C88 158 90 164 88 170 C80 182 66 194 64 202 C63 209 72 212 80 211 C82 218 78 222 76 226 C82 230 82 234 77 238 C83 243 84 248 80 253 C84 264 92 272 104 275 C118 279 132 276 142 268 C138 292 136 330 138 372 L142 438 C118 456 92 478 74 512 L372 512 C352 478 326 452 302 436 L298 330 C330 296 348 244 350 188 C352 124 322 68 262 48 C208 30 148 44 118 78 Z"
        fill="url(#br-skin)" stroke="#c49a78" stroke-width="2.6" stroke-linejoin="round"/>
  <!-- চোখ, ভ্রু, কান -->
  <path d="M96 156 C106 150 120 150 128 156" fill="none" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/>
  <path d="M100 172 C108 177 118 177 125 172" fill="none" stroke="#6d4c41" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M188 282 C178 282 172 294 175 308 C178 322 188 330 196 326 C204 322 205 306 201 294 C198 286 194 282 188 282 Z"
        fill="#eec9a8" stroke="#c49a78" stroke-width="2.4"/>
  <path d="M186 294 C182 302 184 312 190 317" fill="none" stroke="#c49a78" stroke-width="2.2"/>
  <!-- মেরুদণ্ডের হাড় (ঘাড়ে, হালকা) -->
  <g fill="#f3e6cf" stroke="#c9b18c" stroke-width="1.8">
    <rect x="258" y="398" width="27" height="19" rx="4"/><rect x="258" y="424" width="27" height="19" rx="4"/>
    <rect x="258" y="450" width="27" height="19" rx="4"/><rect x="258" y="476" width="27" height="19" rx="4"/>
  </g>
</g>

<!-- 0 Cerebrum: ৪ lobe আলাদা রঙে -->
<g class="svgPart" data-part="0">
  <path d="${cerebrum}" fill="#e8b4ac" stroke="#8e5a5e" stroke-width="2.8"/>
  <g clip-path="url(#br-clip)">
    <!-- Frontal (নীল) | Parietal (হলুদ) | Temporal (সবুজ) | Occipital (গোলাপি) -->
    <path d="M84 40 L204 40 C196 96 190 150 192 206 L84 232 Z" fill="#8fb8dd"/>
    <path d="M204 40 L296 40 C292 96 290 150 290 200 L192 206 C190 150 196 96 204 40 Z" fill="#f2cd7e"/>
    <path d="M296 40 L372 40 L372 300 L286 292 C290 210 292 120 296 40 Z" fill="#e58bb1"/>
    <path d="M84 232 L192 206 L290 200 L286 292 L120 300 C100 278 88 256 84 232 Z" fill="#8fc9a3"/>
    ${gyri}
    <!-- প্রধান sulcus সীমানা -->
    <path d="M204 52 C196 104 191 154 192 206" fill="none" stroke="#6d4c52" stroke-width="4" opacity="0.85"/>
    <path d="M108 228 C168 208 234 202 290 202" fill="none" stroke="#6d4c52" stroke-width="4" opacity="0.85"/>
    <path d="M294 66 C291 112 290 156 290 200" fill="none" stroke="#6d4c52" stroke-width="3.6" opacity="0.8"/>
    <!-- হালকা রক্তনালী (MCA শাখা) -->
    <path d="M196 238 C186 214 170 196 150 186 M196 238 C204 212 220 194 240 186 M196 238 C196 262 188 274 176 280" fill="none" stroke="#c0392b" stroke-width="2.4" opacity="0.55"/>
  </g>
  <path d="${cerebrum}" fill="none" stroke="#8e5a5e" stroke-width="2.8"/>
  ${lead([[66,58],[106,80]])}${lab(8,52,'সেরিব্রাম','Cerebrum')}${badge(120,98,1)}
</g>

<!-- lobe-এর নাম ভেতরে -->
<g class="anno">
  ${anno(146,132,'Frontal','middle',13.5,'#274b6d')}
  ${anno(243,112,'Parietal','middle',13.5,'#7a5510')}
  ${anno(196,256,'Temporal','middle',13.5,'#1e5c38')}
  ${anno(317,166,'Occipital','middle',13,'#7d2c50')}
</g>

<!-- thalamus (base) -->
<ellipse cx="222" cy="216" rx="18" ry="12.5" fill="#cf8474" stroke="#a85a52" stroke-width="2.2" transform="rotate(-12 222 216)"/>

<!-- 1 Cerebellum: cerebrum-এর নিচে ঠিক জায়গায় -->
<g class="svgPart" data-part="1">
  <path d="${cbShape}" fill="url(#br-cbell)" stroke="#8e5a5e" stroke-width="2.8"/>
  <g clip-path="url(#br-clipCb)">${folia}
    <path d="M256 352 C272 346 286 342 300 340 M300 340 L318 328 M300 340 L326 340 M300 340 L318 354 M284 344 L296 330 M284 344 L294 358 M270 348 L280 334 M270 348 L278 362" stroke="#fdf3ec" stroke-width="3" fill="none" opacity="0.95" stroke-linecap="round"/>
  </g>
  <path d="${cbShape}" fill="none" stroke="#8e5a5e" stroke-width="2.8"/>
  ${lead([[340,402],[326,382]])}${lab(392,408,'সেরিবেলাম','Cerebellum','end')}${badge(344,316,2)}
</g>

<!-- 2 Brain Stem: midbrain / pons / medulla আলাদা -->
<g class="svgPart" data-part="2">
  <path d="M214 258 C230 248 250 254 255 272 L252 296 C270 304 274 332 258 346 L252 396 C251 410 228 410 227 396 L224 352 C206 344 200 316 214 302 L208 278 C206 268 208 262 214 258 Z"
        fill="url(#br-stem)" stroke="#8e5a5e" stroke-width="2.8"/>
  <path d="M252 296 C270 304 274 332 258 346 C246 352 232 352 224 352 C206 344 200 316 214 302 C226 296 240 294 252 296 Z"
        fill="#c96f5e" opacity="0.85"/>
  <path d="M212 300 C228 292 244 292 254 298 M224 352 C234 346 246 346 252 352" fill="none" stroke="#8e5a5e" stroke-width="2.4" opacity="0.85"/>
  <path d="M227 396 L227 502 C227 511 252 511 252 502 L252 396 Z" fill="url(#br-stem)" stroke="#8e5a5e" stroke-width="2.4"/>
  ${lead([[88,446],[218,404]])}${lab(8,440,'ব্রেইন স্টেম','Brain Stem')}${badge(202,338,3)}
</g>

<!-- 4 CSF: ventricle ছোট ও স্বাভাবিক C-আকৃতি -->
<g class="svgPart" data-part="4">
  <g fill="none" stroke-linecap="round">
    <path d="M168 182 C196 164 242 160 272 176 C286 184 292 196 288 206" stroke="#1f6f96" stroke-width="17"/>
    <path d="M168 182 C196 164 242 160 272 176 C286 184 292 196 288 206" stroke="#5fb6e0" stroke-width="12"/>
    <path d="M252 196 C254 216 248 234 236 246" stroke="#1f6f96" stroke-width="14"/>
    <path d="M252 196 C254 216 248 234 236 246" stroke="#5fb6e0" stroke-width="9.5"/>
    <path d="M228 200 L230 232" stroke="#1f6f96" stroke-width="11"/>
    <path d="M228 200 L230 232" stroke="#5fb6e0" stroke-width="7"/>
    <path d="M238 262 C246 284 250 302 248 320" stroke="#1f6f96" stroke-width="10"/>
    <path d="M238 262 C246 284 250 302 248 320" stroke="#5fb6e0" stroke-width="6"/>
    <path d="M236 392 L236 500" stroke="#5fb6e0" stroke-width="5"/>
  </g>
  <path d="M240 322 C250 330 252 342 244 352 C236 342 234 330 240 322 Z" fill="#5fb6e0" stroke="#1f6f96" stroke-width="2.2"/>
  ${lead([[336,232],[296,210]])}${lab(392,226,'সিএসএফ','CSF','end')}${badge(306,186,5)}
</g>

<!-- 3 Meninges: খুলির নিচে ৩ স্তর -->
<g class="svgPart" data-part="3">
  <path d="M106 242 C86 196 94 126 134 88 C174 50 256 42 308 72 C346 94 362 140 354 192"
        fill="none" stroke="#b89b62" stroke-width="3" opacity="0.95"/>
  <path d="M110 240 C92 195 98 130 137 93 C176 56 254 48 304 77 C340 98 355 142 348 191"
        fill="none" stroke="#e6d3a3" stroke-width="5.5" opacity="0.95"/>
  <path d="M240 324 C248 300 284 290 314 298 C342 306 354 328 346 354"
        fill="none" stroke="#e6d3a3" stroke-width="4.5" opacity="0.9"/>
  <!-- superior sagittal sinus -->
  <path d="M140 92 C180 56 252 48 302 76" fill="none" stroke="#4f6f9e" stroke-width="4" opacity="0.75"/>
  ${lead([[336,58],[318,70]])}${lab(392,52,'মেনিনজেস','Meninges','end')}${badge(330,92,4)}
</g>

<g class="anno">
  ${anno(196,300,'Midbrain','end',12.5)}
  ${anno(192,330,'Pons','end',12.5)}
  ${anno(218,386,'Medulla','end',12.5)}
  ${anno(292,462,'Spinal cord','start',12.5)}
</g>
</svg>`;
}

/* ================= 5. DIGESTIVE =================
   parts: 0 Mouth, 1 Esophagus, 2 Stomach, 3 Small Intestine, 4 Liver, 5 Large Intestine */
function digestiveSVG(){
  let coils='';
  [394,414,434,454].forEach((y,ri)=>{
    let d=`M${ri%2?258:148} ${y} `;
    for(let x=148;x<=258;x+=8){
      const xx=ri%2?406-x:x;
      d+=`L${xx} ${(y+Math.sin((x-148)/13+ri*1.7)*6.5).toFixed(1)} `;
    }
    coils+=`<path d="${d}" fill="none" stroke="#a85a52" stroke-width="18" stroke-linecap="round"/>`;
    coils+=`<path d="${d}" fill="none" stroke="#e89a92" stroke-width="13" stroke-linecap="round"/>`;
    coils+=`<path d="${d}" fill="none" stroke="#fde0d8" stroke-width="4.2" stroke-linecap="round" opacity="0.8"/>`;
  });
  let haustra='';
  for(let y=382;y<=446;y+=16){
    haustra+=`<path d="M112 ${y} Q126 ${y+6} 140 ${y}" fill="none" stroke="#7e3b2c" stroke-width="2.8" opacity="0.75"/>`;
    haustra+=`<path d="M268 ${y} Q282 ${y+6} 296 ${y}" fill="none" stroke="#7e3b2c" stroke-width="2.8" opacity="0.75"/>`;
  }
  for(let x=152;x<=256;x+=17){
    haustra+=`<path d="M${x} 352 Q${x+6} 366 ${x} 380" fill="none" stroke="#7e3b2c" stroke-width="2.8" opacity="0.75"/>`;
  }
  let teeth='';for(let i=0;i<6;i++){teeth+=`<rect x="${181+i*6.6}" y="97" width="5.6" height="8.5" rx="1.6" fill="#fffdf6" stroke="#d7ccc8" stroke-width="0.8"/>`;}
  return svgOpen('পরিপাকতন্ত্রের লেবেলযুক্ত চিত্র (Digestive System)')+bg('dg')+`
<defs>
  <radialGradient id="dg-liver" cx="40%" cy="30%" r="90%">
    <stop offset="0%" stop-color="#b15443"/><stop offset="58%" stop-color="#7e2f24"/><stop offset="100%" stop-color="#571d15"/>
  </radialGradient>
  <radialGradient id="dg-stomach" cx="42%" cy="32%" r="90%">
    <stop offset="0%" stop-color="#f4b0a2"/><stop offset="58%" stop-color="#dd7f68"/><stop offset="100%" stop-color="#b3543f"/>
  </radialGradient>
  <linearGradient id="dg-eso" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#d98880"/><stop offset="50%" stop-color="#f4c0b2"/><stop offset="100%" stop-color="#c96f5a"/>
  </linearGradient>
</defs>

<!-- শরীরের হালকা সিলুয়েট (base) -->
<g>
  <ellipse cx="200" cy="74" rx="55" ry="61" fill="#f6e3d3" fill-opacity="0.7" stroke="#d9bda6" stroke-width="2.4"/>
  <path d="M181 126 L181 152 C138 158 110 178 104 212 L100 512 L300 512 L296 212 C290 178 262 158 219 152 L219 126 C207 137 193 137 181 126 Z"
        fill="#f6e3d3" fill-opacity="0.55" stroke="#d9bda6" stroke-width="2.4"/>
  <path d="M148 42 C172 24 228 24 252 42 C228 32 172 32 148 42 Z" fill="#8d6e63" opacity="0.55"/>
  <path d="M164 60 C172 55 183 55 190 60 M210 60 C217 55 228 55 236 60" fill="none" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/>
  <circle cx="177" cy="70" r="3.6" fill="#4e342e"/>
  <circle cx="223" cy="70" r="3.6" fill="#4e342e"/>
  <path d="M200 74 L196 89 Q200 93 205 89" fill="none" stroke="#c4a186" stroke-width="2"/>
  <path d="M104 266 C150 240 250 240 296 266" fill="none" stroke="#b96a5e" stroke-width="3.2" opacity="0.5"/>
  <path d="M124 182 C110 203 108 236 121 256 C137 262 156 253 160 234 C164 209 152 182 135 174 Z" fill="#e8a598" opacity="0.35"/>
  <path d="M276 182 C290 203 292 236 279 256 C263 262 244 253 240 234 C236 209 248 182 265 174 Z" fill="#e8a598" opacity="0.35"/>
</g>

<!-- 1 Esophagus -->
<g class="svgPart" data-part="1">
  <path d="M190 120 L210 120 L209 260 C209 271 191 271 191 260 Z" fill="url(#dg-eso)" stroke="#a85a52" stroke-width="2.4"/>
  <path d="M191 150 Q200 156 209 150 M191 183 Q200 189 209 183 M191 216 Q200 222 209 216 M191 246 Q200 252 209 246" fill="none" stroke="#a85a52" stroke-width="2.2" opacity="0.65"/>
  ${lead([[318,190],[212,190]])}${lab(392,184,'খাদ্যনালী','Esophagus','end')}${badge(226,162,2)}
</g>

<!-- 5 Large Intestine (ফ্রেম) -->
<g class="svgPart" data-part="5">
  <path d="M126 464 L126 380 C126 362 142 352 162 352 L244 352 C266 352 282 363 282 383 L282 450 C282 471 263 479 245 475 C229 471 220 481 208 489"
        fill="none" stroke="#7e3b2c" stroke-width="31" stroke-linecap="round"/>
  <path d="M126 464 L126 380 C126 362 142 352 162 352 L244 352 C266 352 282 363 282 383 L282 450 C282 471 263 479 245 475 C229 471 220 481 208 489"
        fill="none" stroke="#cd7557" stroke-width="24" stroke-linecap="round"/>
  <path d="M126 464 L126 380 C126 362 142 352 162 352 L244 352 C266 352 282 363 282 383 L282 450"
        fill="none" stroke="#eda88c" stroke-width="7.5" stroke-linecap="round" opacity="0.75"/>
  ${haustra}
  <ellipse cx="126" cy="468" rx="18" ry="16" fill="#cd7557" stroke="#7e3b2c" stroke-width="2.4"/>
  <path d="M117 481 C111 493 113 503 122 507" fill="none" stroke="#b3543f" stroke-width="6.5" stroke-linecap="round"/>
  <path d="M195 487 L215 487 L213 514 L197 514 Z" fill="#cd7557" stroke="#7e3b2c" stroke-width="2.4"/>
  ${lead([[84,424],[108,420]])}${lab(8,418,'বৃহদান্ত্র','Large Intestine')}${badge(110,392,6)}
</g>

<!-- 3 Small Intestine -->
<g class="svgPart" data-part="3">
  ${coils}
  ${lead([[318,438],[266,434]])}${lab(392,432,'ক্ষুদ্রান্ত্র','Small Intestine','end')}${badge(270,402,4)}
</g>

<!-- pancreas (base, পাকস্থলীর পেছনে) -->
<g>
  <path d="M172 356 C202 345 248 343 274 352 C281 360 274 371 257 373 C228 376 192 373 178 367 C169 363 166 359 172 356 Z"
        fill="#f0d9a8" stroke="#c4a26a" stroke-width="2.4"/>
  ${dots(224,360,44,9,28,'#c4a26a',1.8,113,0.55)}
</g>

<!-- 4 Liver + gallbladder -->
<g class="svgPart" data-part="4">
  <path d="M104 276 C101 248 136 232 188 233 C236 234 274 248 278 264 C274 288 238 304 188 305 C140 306 106 297 104 276 Z"
        fill="url(#dg-liver)" stroke="#47170f" stroke-width="2.8"/>
  <path d="M198 237 C194 258 194 282 198 302" fill="none" stroke="#47170f" stroke-width="2.6" opacity="0.65"/>
  ${dots(182,270,80,27,60,'#3d140d',1.7,101,0.22)}
  <path d="M120 256 C150 245 214 243 256 254" fill="none" stroke="#fff" stroke-width="8.5" opacity="0.12" stroke-linecap="round"/>
  <path d="M148 300 C140 313 142 328 153 332 C166 336 175 323 168 308 C164 297 155 293 148 300 Z" fill="#5a8a4a" stroke="#3d6332" stroke-width="2.4"/>
  ${lead([[74,266],[102,268]])}${lab(8,260,'যকৃৎ','Liver')}${badge(112,242,5)}
</g>

<!-- 2 Stomach -->
<g class="svgPart" data-part="2">
  <path d="M240 262 C266 251 298 264 304 294 C309 324 297 353 269 363 C248 370 229 360 225 343 C222 330 232 320 230 305 C228 286 230 269 240 262 Z"
        fill="url(#dg-stomach)" stroke="#8e4a3a" stroke-width="2.8"/>
  <path d="M248 280 C265 274 286 282 292 299 M246 303 C263 297 286 303 292 318 M250 328 C265 324 282 328 288 338" fill="none" stroke="#a85a52" stroke-width="2.6" opacity="0.75"/>
  <path d="M228 336 C217 344 209 353 207 363 L226 369 C228 358 231 348 235 341 Z" fill="#e89a92" stroke="#a85a52" stroke-width="2.2"/>
  ${lead([[320,304],[306,302]])}${lab(392,298,'পাকস্থলী','Stomach','end')}${badge(308,274,3)}
</g>

<!-- 0 Mouth -->
<g class="svgPart" data-part="0">
  <ellipse cx="200" cy="105" rx="25" ry="13.5" fill="#7b2d23"/>
  <path d="M177 99 C188 91 212 91 223 99 C212 95 188 95 177 99 Z" fill="#c0392b"/>
  ${teeth}
  <path d="M183 114 C192 106 208 106 217 114 C210 121 190 121 183 114 Z" fill="#e89a92" stroke="#c96f5a" stroke-width="1.8"/>
  <ellipse cx="168" cy="120" rx="5.5" ry="8.5" fill="#f0d9a8" stroke="#c4a26a" stroke-width="1.8"/>
  <ellipse cx="232" cy="120" rx="5.5" ry="8.5" fill="#f0d9a8" stroke="#c4a26a" stroke-width="1.8"/>
  ${lead([[74,98],[152,102]])}${lab(8,92,'মুখ','Mouth')}${badge(148,80,1)}
</g>

<g class="anno">
  ${anno(220,138,'Pharynx','start',12.5)}
  ${lead([[74,330],[142,322]])}${anno(8,336,'Gallbladder','start',12.5)}
  ${lead([[330,368],[278,362]])}${anno(392,374,'Pancreas','end',12.5)}
  ${anno(8,468,'Appendix','start',12.5)}
  ${lead([[330,466],[218,492]])}${anno(392,470,'Rectum','end',12.5)}
  ${arrow(200,168,90,'#e67e22',0.8)}${arrow(200,232,90,'#e67e22',0.8)}
  ${arrow(252,338,150,'#e67e22',0.72)}${arrow(202,424,0,'#e67e22',0.68)}
  ${arrow(126,438,270,'#e67e22',0.68)}${arrow(202,366,0,'#e67e22',0.68)}${arrow(282,438,90,'#e67e22',0.68)}
</g>
</svg>`;
}

window.LAB2D.heart = heartSVG;
window.LAB2D.lungs = lungsSVG;
window.LAB2D.kidney = kidneySVG;
window.LAB2D.brain = brainSVG;
window.LAB2D.digestive = digestiveSVG;
})();
