// Textbook-style labelled 2D medical illustrations (hand-coded SVG, no external images)
// CPR, Cell & Tissue, Skin, Skeletal System, Muscular System
(function(){
'use strict';
var FONT="font-family:'Hind Siliguri',sans-serif";
function badge(x,y,n){return '<g class="svgBadge"><circle cx="'+x+'" cy="'+(y+2)+'" r="15" fill="#134e4a" opacity=".28"/><circle cx="'+x+'" cy="'+y+'" r="15" fill="#0f766e" stroke="#fff" stroke-width="3.5"/><text x="'+x+'" y="'+(y+6)+'" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" style="'+FONT+'">'+n+'</text></g>';}
function lab(x,y,bn,en,anchor){anchor=anchor||'start';
  return '<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="16" font-weight="800" fill="#1c2b33" style="'+FONT+';paint-order:stroke" stroke="#fdf9f0" stroke-width="4.5">'+bn+
  '<tspan x="'+x+'" dy="17" font-size="12.5" font-weight="700" fill="#455a64">'+en+'</tspan></text>';}
function labS(x,y,bn,en,anchor){anchor=anchor||'start';
  return '<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="15" font-weight="800" fill="#1c2b33" style="'+FONT+';paint-order:stroke" stroke="#fffdf8" stroke-width="4">'+bn+
  '<tspan x="'+x+'" dy="15" font-size="12" font-weight="700" fill="#455a64">'+en+'</tspan></text>';}
function leader(x1,y1,x2,y2){return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" fill="none" stroke="#fdf9f0" stroke-width="4.6" stroke-linecap="round"/><path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" fill="none" stroke="#37474f" stroke-width="2.3" stroke-linecap="round"/><circle cx="'+x2+'" cy="'+y2+'" r="4" fill="#b91c1c" stroke="#fff" stroke-width="1.6"/>';}
function anno(x,y,t,anchor,size){anchor=anchor||'start';size=Math.max(size||12.5,12);
  return '<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size+'" font-weight="700" fill="#37474f" style="'+FONT+';paint-order:stroke" stroke="#fdf9f0" stroke-width="3.6">'+t+'</text>';}
function svgOpen(label){return '<svg viewBox="0 0 400 520" style="width:100%;height:auto;display:block" role="img" aria-label="'+label+'"><defs><linearGradient id="lb-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fdf8ec"/><stop offset="100%" stop-color="#f6ead2"/></linearGradient></defs><rect x="0" y="0" width="400" height="520" fill="url(#lb-bg)"/>';}
function panel(x,y,w,h){return '<rect x="'+(x+2)+'" y="'+(y+3)+'" width="'+w+'" height="'+h+'" rx="13" fill="#d9c8a6" opacity=".45"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="13" fill="#fffdf8" stroke="#c3b08a" stroke-width="1.8"/>';}
function stipple(x,y,w,h,n,color,op,r,seed){var s='',i,px,py;
  for(i=0;i<n;i++){px=x+((Math.sin(seed+i*12.9898)*43758.5453)%1+1)%1*w;py=y+((Math.sin(seed*3+i*78.233)*12543.21)%1+1)%1*h;
    s+='<circle cx="'+px.toFixed(1)+'" cy="'+py.toFixed(1)+'" r="'+r+'" fill="'+color+'" opacity="'+op+'"/>';}
  return s;}
function arrow(x1,y1,x2,y2,color,w){var a=Math.atan2(y2-y1,x2-x1),s=8;
  return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="'+color+'" stroke-width="'+(w||2.4)+'" fill="none" stroke-linecap="round"/>'+
  '<path d="M'+x2+' '+y2+' L'+(x2-s*Math.cos(a-0.42)).toFixed(1)+' '+(y2-s*Math.sin(a-0.42)).toFixed(1)+' L'+(x2-s*Math.cos(a+0.42)).toFixed(1)+' '+(y2-s*Math.sin(a+0.42)).toFixed(1)+' Z" fill="'+color+'"/>';}

/* ================= 1. CPR ================= */
function cprSVG(){
  // ---- main chest with stacked hands (part 4) ----
  var ribs='',i,yy;
  for(i=0;i<4;i++){yy=140+i*24;
    ribs+='<path d="M188 '+(yy-6)+' C150 '+(yy-12)+' 112 '+(yy-2)+' 92 '+(yy+22)+'" fill="none" stroke="#b07a52" stroke-width="3.2" opacity=".38" stroke-linecap="round"/>';
    ribs+='<path d="M212 '+(yy-6)+' C250 '+(yy-12)+' 288 '+(yy-2)+' 308 '+(yy+22)+'" fill="none" stroke="#b07a52" stroke-width="3.2" opacity=".38" stroke-linecap="round"/>';}
  // Thick, clearly separated fingers with a pale halo + dark outline so the hands
  // stand out from the patient's torso at a glance. Finger runs along +x from (x,y).
  function finger(x,y,len,wid,ang,fill,stroke){
    return '<g transform="translate('+x+' '+y+') rotate('+ang+')">'+
    '<rect x="-6" y="'+(-wid/2)+'" width="'+(len+6)+'" height="'+wid+'" rx="'+(wid/2)+'" fill="'+fill+'" stroke="#fffdf8" stroke-width="6"/>'+
    '<rect x="-6" y="'+(-wid/2)+'" width="'+(len+6)+'" height="'+wid+'" rx="'+(wid/2)+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2.4"/>'+
    '<ellipse cx="'+(len-8)+'" cy="0" rx="5.5" ry="'+(wid/2-2.4)+'" fill="#f7e3d0" stroke="'+stroke+'" stroke-width=".8"/>'+
    '<path d="M'+(len*0.42).toFixed(1)+' '+(-wid/2+2)+' Q'+(len*0.42-2).toFixed(1)+' 0 '+(len*0.42).toFixed(1)+' '+(wid/2-2)+
    ' M'+(len*0.68).toFixed(1)+' '+(-wid/2+2)+' Q'+(len*0.68-2).toFixed(1)+' 0 '+(len*0.68).toFixed(1)+' '+(wid/2-2)+
    '" fill="none" stroke="'+stroke+'" stroke-width="1.1" opacity=".55"/></g>';}
  // Bottom hand (lighter tone, from the left arm): fingers fan to the right.
  // Top hand (deeper tone, from the right arm): fingers fan to the left,
  // slotting between / over the bottom hand = interlaced.
  var bottomFingers=finger(216,196,46,13,-14,'#d99655','#4a2a12')+finger(222,210,44,13.5,-2,'#d99655','#4a2a12')+
    finger(220,224,42,13,11,'#d99655','#4a2a12')+finger(212,236,32,12,24,'#d99655','#4a2a12');
  var bottomThumb=finger(184,238,32,14,20,'#d99655','#4a2a12');
  var topFingers=finger(192,178,42,12,-162,'#a8642f','#3a1f0d')+finger(186,190,48,12.5,180,'#a8642f','#3a1f0d')+
    finger(186,202,46,12.5,170,'#a8642f','#3a1f0d')+finger(190,213,38,11.5,158,'#a8642f','#3a1f0d');
  // Straight forearms descending from above (teal sleeve cuffs at the top),
  // wrists meeting at the stacked hands on the sternum.
  function forearm(pts,grad,cuffPts,cuffFill,highlight){
    return '<path d="'+pts+'" fill="url(#'+grad+')" stroke="#fffdf8" stroke-width="7" stroke-linejoin="round"/>'+
    '<path d="'+pts+'" fill="url(#'+grad+')" stroke="#3a1f0d" stroke-width="2.6" stroke-linejoin="round"/>'+
    '<path d="'+highlight+'" fill="none" stroke="#f0bc82" stroke-width="5" stroke-linecap="round" opacity=".45"/>'+
    '<path d="'+cuffPts+'" fill="'+cuffFill+'" stroke="#fffdf8" stroke-width="6" stroke-linejoin="round"/>'+
    '<path d="'+cuffPts+'" fill="'+cuffFill+'" stroke="#083f3a" stroke-width="2.4" stroke-linejoin="round"/>';}
  var arms=forearm('M104 102 C116 93 127 86 136 83 C154 118 172 156 188 190 C183 199 171 205 160 207 C142 173 122 136 104 102Z','cp-armL','M98 104 C111 95 125 87 138 81 C143 88 146 95 148 101 C135 108 121 115 108 121 C104 115 101 109 98 104Z','#0f766e','M120 100 C136 132 154 166 170 196')+
    forearm('M296 102 C284 93 273 86 264 83 C246 118 228 156 212 190 C217 199 229 205 240 207 C258 173 278 136 296 102Z','cp-armR','M302 104 C289 95 275 87 262 81 C257 88 254 95 252 101 C265 108 279 115 292 121 C296 115 299 109 302 104Z','#115e59','M280 100 C264 132 246 166 230 196');
  var pressArrow='<path d="M194 126 L206 126 L206 154 L215 154 L200 177 L185 154 L194 154Z" fill="#dc2626" stroke="#fffdf8" stroke-width="3.5" stroke-linejoin="round"/>';
  // Stacked palms: heel of the bottom palm centred on the lower sternum (198,218),
  // back of the top hand over it.
  var bottomPalm='<path d="M164 188 C182 176 210 178 224 192 C236 204 234 224 222 236 C208 248 184 248 172 236 C160 224 156 200 164 188Z" fill="url(#cp-armL)" stroke="#fffdf8" stroke-width="6" stroke-linejoin="round"/>'+
    '<path d="M164 188 C182 176 210 178 224 192 C236 204 234 224 222 236 C208 248 184 248 172 236 C160 224 156 200 164 188Z" fill="url(#cp-armL)" stroke="#4a2a12" stroke-width="2.6" stroke-linejoin="round"/>'+
    '<ellipse cx="198" cy="218" rx="24" ry="17" fill="#f0bc82" stroke="#4a2a12" stroke-width="1.8"/>';
  var topPalm='<path d="M182 178 C198 166 226 168 238 182 C248 194 246 212 234 222 C220 232 196 232 186 220 C176 208 174 188 182 178Z" fill="url(#cp-armR)" stroke="#fffdf8" stroke-width="6" stroke-linejoin="round"/>'+
    '<path d="M182 178 C198 166 226 168 238 182 C248 194 246 212 234 222 C220 232 196 232 186 220 C176 208 174 188 182 178Z" fill="url(#cp-armR)" stroke="#3a1f0d" stroke-width="2.6" stroke-linejoin="round"/>'+
    '<path d="M194 186 Q208 179 222 187 M192 200 Q206 193 220 201" fill="none" stroke="#3a1f0d" stroke-width="1.4" opacity=".5" stroke-linecap="round"/>';
  // Bold target rings + ticks on the exact pressure point (heel of palm, lower sternum)
  var target='<circle cx="198" cy="218" r="27" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="7 5"/>'+
    '<circle cx="198" cy="218" r="15" fill="none" stroke="#dc2626" stroke-width="2.6"/>'+
    '<path d="M198 183 L198 191 M198 245 L198 253 M163 218 L171 218 M225 218 L233 218" stroke="#dc2626" stroke-width="3.4" stroke-linecap="round"/>'+
    '<circle cx="198" cy="218" r="4.6" fill="#dc2626" stroke="#fffdf8" stroke-width="1.8"/>';
  var main=
  '<rect x="46" y="86" width="308" height="188" rx="20" fill="#99d5cf" opacity=".5"/>'+
  '<rect x="46" y="86" width="308" height="188" rx="20" fill="none" stroke="#0f766e" stroke-width="2.4" opacity=".55"/>'+
  '<path d="M46 240 L354 240" stroke="#0f766e" stroke-width="2" opacity=".3"/>'+
  '<ellipse cx="200" cy="262" rx="138" ry="12" fill="#7c4a2d" opacity=".22"/>'+
  // patient head / neck / torso (supine, viewed from front-above)
  '<path d="M186 78 L186 108 C186 120 214 120 214 108 L214 78 C206 88 194 88 186 78Z" fill="url(#cp-skinD)"/>'+
  '<ellipse cx="200" cy="52" rx="33" ry="39" fill="url(#cp-skin)"/>'+
  '<path d="M167 50 C165 18 184 8 200 8 C220 8 236 22 233 52 C228 34 218 26 200 26 C182 26 171 35 167 50Z" fill="#3a2c24"/>'+
  '<ellipse cx="167" cy="56" rx="5.5" ry="9" fill="url(#cp-skinD)"/><ellipse cx="233" cy="56" rx="5.5" ry="9" fill="url(#cp-skinD)"/>'+
  '<path d="M180 55 Q187 59 194 55 M206 55 Q213 59 220 55" fill="none" stroke="#6d4c36" stroke-width="2" stroke-linecap="round"/>'+
  '<path d="M179 47 Q187 44 195 47 M205 47 Q213 44 221 47" fill="none" stroke="#4a382a" stroke-width="2.4" stroke-linecap="round"/>'+
  '<path d="M200 56 C197 64 196 68 199 71 C201 73 205 72 206 70" fill="none" stroke="#a9744f" stroke-width="1.8" stroke-linecap="round"/>'+
  '<path d="M189 81 Q200 86 211 81" fill="none" stroke="#9c5b4a" stroke-width="2.6" stroke-linecap="round"/>'+
  '<path d="M112 104 C82 116 66 146 69 196 L75 264 L325 264 L331 196 C334 146 318 116 288 104 C262 94 236 96 219 108 C208 116 192 116 181 108 C164 96 138 94 112 104Z" fill="url(#cp-skin)" stroke="#7c4a2d" stroke-width="2.4"/>'+
  '<path d="M112 104 C82 116 66 146 69 196 L75 264 L96 264 C86 210 88 150 112 104Z" fill="#000" opacity=".05"/>'+
  '<path d="M288 104 C318 116 334 146 331 196 L325 264 L304 264 C314 210 312 150 288 104Z" fill="#000" opacity=".05"/>'+
  '<ellipse cx="140" cy="168" rx="42" ry="30" fill="#fff" opacity=".05"/><ellipse cx="260" cy="168" rx="42" ry="30" fill="#fff" opacity=".05"/>'+
  '<path d="M181 110 C160 104 132 106 112 118 M219 110 C240 104 268 106 288 118" fill="none" stroke="#a9744f" stroke-width="2.6" opacity=".55" stroke-linecap="round"/>'+
  ribs+
  // sternum (lower half = compression point)
  '<path d="M186 122 L214 122 L211 140 L210 222 L200 238 L190 222 L189 140Z" fill="#f4ead2" opacity=".88" stroke="#b39b72" stroke-width="1.4"/>'+
  '<path d="M189 140 L211 140 M190 168 L210 168 M190 196 L210 196" stroke="#c9b489" stroke-width="1.2"/>'+
  '<circle cx="139" cy="176" r="5" fill="#a9744f" opacity=".8"/><circle cx="261" cy="176" r="5" fill="#a9744f" opacity=".8"/>'+
  '<path d="M104 176 L146 176 M254 176 L296 176" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="5 5" opacity=".65"/>'+
  // rescuer: straight forearms from above, stacked hands, heel on lower sternum
  '<ellipse cx="200" cy="238" rx="86" ry="26" fill="#7c4a2d" opacity=".18"/>'+
  arms+pressArrow+bottomThumb+bottomPalm+topFingers+topPalm+bottomFingers+target;
  var metrics='<rect x="292" y="12" width="100" height="54" rx="10" fill="#fffdf8" stroke="#d8cfc0"/>'+
    '<text x="342" y="34" text-anchor="middle" font-size="14.5" font-weight="800" fill="#b91c1c" style="'+FONT+'">৫–৬ সেমি গভীর</text>'+
    '<text x="342" y="55" text-anchor="middle" font-size="13.5" font-weight="700" fill="#263238" style="'+FONT+'">১০০–১২০ / মিনিট</text>';
  var depth=arrow(282,182,282,228,'#dc2626',3)+arrow(282,228,282,182,'#dc2626',3);
  var infoPanel=panel(138,397,124,115)+labS(150,410,'কনুই সোজা','Elbows straight')+
    '<path d="M176 438 L176 486" stroke="#8d5a3b" stroke-width="13" stroke-linecap="round"/>'+
    '<path d="M176 438 L176 486" stroke="#c98d5f" stroke-width="7" stroke-linecap="round"/>'+
    '<circle cx="176" cy="434" r="8" fill="#e8b48c" stroke="#9c6644"/>'+
    arrow(196,442,196,482,'#dc2626',2.6)+
    '<text x="206" y="452" font-size="12.5" font-weight="700" fill="#263238" style="'+FONT+'">কাঁধ হাতের</text>'+
    '<text x="206" y="467" font-size="12.5" font-weight="700" fill="#263238" style="'+FONT+'">ঠিক ওপরে</text>'+
    '<text x="206" y="488" font-size="12" font-weight="600" fill="#607d8b" stroke="#fffdf8" stroke-width="3" style="'+FONT+';paint-order:stroke">বুক উঠতে দাও</text>';
  // ---- step panels ----
  function headMini(cx,cy){return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="21" ry="25" fill="url(#cp-skin)"/>'+
    '<path d="M'+(cx-21)+' '+(cy-2)+' C'+(cx-22)+' '+(cy-24)+' '+(cx-8)+' '+(cy-27)+' '+cx+' '+(cy-27)+' C'+(cx+14)+' '+(cy-27)+' '+(cx+22)+' '+(cy-18)+' '+(cx+21)+' '+(cy-2)+' C'+(cx+16)+' '+(cy-14)+' '+(cx+8)+' '+(cy-17)+' '+cx+' '+(cy-17)+' C'+(cx-10)+' '+(cy-17)+' '+(cx-17)+' '+(cy-12)+' '+(cx-21)+' '+(cy-2)+'Z" fill="#3a2c24"/>'+
    '<path d="M'+(cx-13)+' '+(cy+2)+' Q'+(cx-8)+' '+(cy+5)+' '+(cx-3)+' '+(cy+2)+' M'+(cx+3)+' '+(cy+2)+' Q'+(cx+8)+' '+(cy+5)+' '+(cx+13)+' '+(cy+2)+'" fill="none" stroke="#6d4c36" stroke-width="1.7" stroke-linecap="round"/>'+
    '<path d="M'+(cx-6)+' '+(cy+15)+' Q'+cx+' '+(cy+18)+' '+(cx+6)+' '+(cy+15)+'" fill="none" stroke="#9c5b4a" stroke-width="2" stroke-linecap="round"/>';}
  function torsoMini(cx,cy,w,h){return '<path d="M'+(cx-w*0.32)+' '+cy+' C'+(cx-w/2)+' '+(cy+6)+' '+(cx-w/2-3)+' '+(cy+h*0.45)+' '+(cx-w/2+2)+' '+(cy+h)+' L'+(cx+w/2-2)+' '+(cy+h)+' C'+(cx+w/2+3)+' '+(cy+h*0.45)+' '+(cx+w/2)+' '+(cy+6)+' '+(cx+w*0.32)+' '+cy+' C'+(cx+w*0.16)+' '+(cy-5)+' '+(cx-w*0.16)+' '+(cy-5)+' '+(cx-w*0.32)+' '+cy+'Z" fill="url(#cp-skin)" stroke="#a9744f" stroke-width="1.2"/>';}
  var p0=panel(8,274,124,115)+badge(24,291,1)+labS(46,287,'সাড়া দেখো','Check Response')+
    torsoMini(56,350,82,28)+headMini(56,332)+
    '<path d="M92 352 C104 344 112 348 114 358 C115 367 106 374 96 372 L84 368Z" fill="url(#cp-hand2)" stroke="#8d5a3b"/>'+
    '<path d="M100 330 q10 -8 20 0 M104 342 q8 -6 16 0" fill="none" stroke="#0f766e" stroke-width="2.4" stroke-linecap="round"/>'+
    '<text x="70" y="384" text-anchor="middle" font-size="12" font-weight="600" fill="#607d8b" stroke="#fffdf8" stroke-width="3" style="'+FONT+';paint-order:stroke">কাঁধে ঝাঁকি দিয়ে ডাকো</text>';
  var p1=panel(138,274,124,115)+badge(154,291,2)+labS(176,287,'সাহায্য ডাকো','Call for Help')+
    headMini(170,338)+torsoMini(170,358,60,20)+
    '<path d="M188 350 q14 2 16 -12" fill="none" stroke="#9c5b4a" stroke-width="2.4" stroke-linecap="round"/>'+
    '<path d="M212 322 q12 10 0 24 M222 314 q18 18 0 40" fill="none" stroke="#0f766e" stroke-width="3" stroke-linecap="round"/>'+
    '<g transform="translate(234 350) rotate(24) scale(0.92)"><rect x="-9" y="-24" width="18" height="48" rx="5" fill="#263238"/><rect x="-6" y="-19" width="12" height="32" rx="2" fill="#b2dfdb"/><circle cx="0" cy="19" r="2.6" fill="#90a4ae"/></g>'+
    '<text x="200" y="384" text-anchor="middle" font-size="12" font-weight="600" fill="#607d8b" stroke="#fffdf8" stroke-width="3" style="'+FONT+';paint-order:stroke">৯৯৯ / AED আনতে বলো</text>';
  var p2=panel(268,274,124,115)+badge(284,291,3)+labS(304,287,'শ্বাসপথ খোলো','Airway')+'<g transform="translate(0 10)">'+
    '<path d="M300 384 C316 368 330 362 352 360 L384 362 L384 384Z" fill="url(#cp-skin)" stroke="#a9744f"/>'+
    '<path d="M312 356 C300 344 298 326 308 314 C320 300 342 298 354 310 C364 320 364 336 356 346 L348 356 C338 364 320 364 312 356Z" fill="url(#cp-skin)" stroke="#a9744f"/>'+
    '<path d="M308 316 C316 300 340 294 356 306 C346 300 326 302 316 312Z" fill="#3a2c24"/>'+
    '<path d="M310 330 L296 322 L308 340Z" fill="url(#cp-skin)"/>'+
    '<path d="M302 326 C316 332 330 344 338 360" fill="none" stroke="#0f766e" stroke-width="4" stroke-linecap="round" opacity=".75"/>'+
    '<path d="M344 302 C354 296 364 300 366 310 C367 318 360 324 351 322 L340 316Z" fill="url(#cp-hand2)" stroke="#8d5a3b"/>'+
    '<path d="M306 352 C300 360 304 368 314 368 L326 364 C330 358 324 350 315 350Z" fill="url(#cp-hand)" stroke="#9c6644"/>'+
    arrow(322,306,306,296,'#d97706',2.4)+'</g>'+
    '<text x="330" y="384" text-anchor="middle" font-size="12" font-weight="600" fill="#607d8b" stroke="#fffdf8" stroke-width="3" style="'+FONT+';paint-order:stroke">Head-tilt · Chin-lift</text>';
  var p3=panel(8,397,124,115)+badge(24,414,4)+labS(46,410,'শ্বাস দেখো','Breathing')+
    headMini(68,450)+torsoMini(68,468,90,28)+
    '<ellipse cx="70" cy="482" rx="26" ry="12" fill="#fff" opacity=".28"/>'+
    arrow(112,494,112,456,'#0f766e',3.4)+arrow(112,456,112,494,'#0f766e',0.1)+
    '<path d="M28 452 q-8 14 0 28 M36 458 q-5 8 0 16" fill="none" stroke="#90a4ae" stroke-width="2.2" stroke-linecap="round"/>'+
    '<text x="64" y="384" font-size="12" fill="#607d8b" stroke="#fffdf8" stroke-width="3" style="'+FONT+';paint-order:stroke"></text>'+
    '<text x="70" y="508" text-anchor="middle" font-size="12" font-weight="600" fill="#607d8b" stroke="#fffdf8" stroke-width="3" style="'+FONT+';paint-order:stroke">বুক ওঠানামা · ≤১০ সেকেন্ড</text>';
  var p5=panel(268,397,124,115)+badge(284,414,6)+labS(306,410,'AED ব্যবহার','AED')+
    torsoMini(320,444,74,50)+
    '<g transform="translate(302 458) rotate(-8)"><rect x="-13" y="-16" width="26" height="32" rx="6" fill="#fde68a" stroke="#d97706" stroke-width="1.6"/><circle cx="0" cy="0" r="6" fill="#f59e0b" opacity=".6"/></g>'+
    '<g transform="translate(350 484) rotate(10)"><rect x="-13" y="-16" width="26" height="32" rx="6" fill="#fde68a" stroke="#d97706" stroke-width="1.6"/><circle cx="0" cy="0" r="6" fill="#f59e0b" opacity=".6"/></g>'+
    '<rect x="362" y="442" width="24" height="30" rx="5" fill="#b91c1c"/>'+
    '<path d="M376 441 L368 454 L374 454 L371 462 L381 449 L375 449Z" fill="#fde68a"/>'+
    '<path d="M362 452 C348 446 322 442 310 448 M368 466 C364 476 360 480 354 482" fill="none" stroke="#37474f" stroke-width="1.8"/>'+
    '<text x="330" y="508" text-anchor="middle" font-size="12" font-weight="600" fill="#607d8b" stroke="#fffdf8" stroke-width="3" style="'+FONT+';paint-order:stroke">প্যাড বসিয়ে নির্দেশ শোনো</text>';
  return svgOpen('CPR steps diagram')+
  '<defs>'+
  '<radialGradient id="cp-skin" cx="50%" cy="38%" r="75%"><stop offset="0%" stop-color="#f0bd8e"/><stop offset="62%" stop-color="#dd9c66"/><stop offset="100%" stop-color="#b97a45"/></radialGradient>'+
  '<linearGradient id="cp-skinD" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e3ac7e"/><stop offset="100%" stop-color="#bd8358"/></linearGradient>'+
  '<linearGradient id="cp-hand" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#eebd93"/><stop offset="100%" stop-color="#c98d5f"/></linearGradient>'+
  '<linearGradient id="cp-hand2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e2a878"/><stop offset="100%" stop-color="#b57a4e"/></linearGradient>'+
  '<linearGradient id="cp-armL" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e2a866"/><stop offset="100%" stop-color="#bc7838"/></linearGradient>'+
  '<linearGradient id="cp-armR" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#c07a3e"/><stop offset="100%" stop-color="#8f5226"/></linearGradient>'+
  '</defs>'+
  '<g class="svgPart" data-part="4">'+main+depth+metrics+infoPanel+
    '<path d="M24 88 L24 218 L158 218" fill="none" stroke="#fdf9f0" stroke-width="4.6"/><path d="M24 88 L24 218 L158 218" fill="none" stroke="#37474f" stroke-width="2.3"/><circle cx="162" cy="218" r="4" fill="#b91c1c" stroke="#fff" stroke-width="1.6"/>'+badge(24,28,5)+lab(46,24,'বুক চাপ দাও','Chest Compression')+'</g>'+
  '<g class="anno">'+anno(200,118,'Sternum','middle',12.5)+
    anno(8,60,'তালুর গোড়া sternum-এর','start',12.5)+anno(8,76,'নিচের অর্ধেকে, আঙুল জড়ানো','start',12.5)+'</g>'+
  '<g class="svgPart" data-part="0">'+p0+'</g>'+
  '<g class="svgPart" data-part="1">'+p1+'</g>'+
  '<g class="svgPart" data-part="2">'+p2+'</g>'+
  '<g class="svgPart" data-part="3">'+p3+'</g>'+
  '<g class="svgPart" data-part="5">'+p5+'</g>'+
  '</svg>';
}

/* ================= 2. CELL & TISSUE ================= */
function cellSVG(){
  var i,a,x,y;
  // phospholipid bilayer: heads + tails sampled around the cell outline
  var bilayer='';
  for(i=0;i<72;i++){a=i/72*Math.PI*2;
    var cx=200+Math.cos(a)*150, cy=178+Math.sin(a)*126;
    var ix=200+Math.cos(a)*141, iy=178+Math.sin(a)*117;
    var mx=200+Math.cos(a)*145.5, my=178+Math.sin(a)*121.5;
    bilayer+='<line x1="'+cx.toFixed(1)+'" y1="'+cy.toFixed(1)+'" x2="'+mx.toFixed(1)+'" y2="'+my.toFixed(1)+'" stroke="#c96a45" stroke-width="1.8"/>';
    bilayer+='<line x1="'+ix.toFixed(1)+'" y1="'+iy.toFixed(1)+'" x2="'+mx.toFixed(1)+'" y2="'+my.toFixed(1)+'" stroke="#c96a45" stroke-width="1.8"/>';
    bilayer+='<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="4.2" fill="#e8890c" stroke="#96500a" stroke-width="1"/>';
    bilayer+='<circle cx="'+ix.toFixed(1)+'" cy="'+iy.toFixed(1)+'" r="3.8" fill="#f5a623" stroke="#96500a" stroke-width="1"/>';}
  // membrane proteins
  var proteins='';
  [[0.35],[1.15],[2.2],[3.4],[4.5],[5.5]].forEach(function(p){a=p[0];
    x=200+Math.cos(a)*145.5; y=178+Math.sin(a)*121.5;
    proteins+='<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+(a*57.3+90).toFixed(0)+')"><rect x="-6.5" y="-13" width="13" height="26" rx="6.5" fill="#6d4fc2" stroke="#4527a0" stroke-width="1.5"/></g>';});
  function mito(cx,cy,ang,s){
    var folds='';for(var k=0;k<5;k++){var fx=-30+k*15;
      folds+='<path d="M'+fx+' -13 C'+(fx+9)+' -6 '+(fx-3)+' 2 '+(fx+5)+' 12" fill="none" stroke="#f6c177" stroke-width="5.2" stroke-linecap="round"/>';}
    return '<g transform="translate('+cx+' '+cy+') rotate('+ang+') scale('+s+')">'+
    '<path d="M-44 0 C-44 -19 -24 -26 0 -26 C26 -26 44 -17 44 0 C44 18 25 26 0 26 C-25 26 -44 18 -44 0Z" fill="url(#ce-mito)" stroke="#8a3d0c" stroke-width="2.9"/>'+
    '<path d="M-38 0 C-38 -14 -21 -20 0 -20 C22 -20 38 -13 38 0 C38 14 21 20 0 20 C-22 20 -38 14 -38 0Z" fill="#c75b16" opacity=".55"/>'+
    folds+stipple(-34,-15,68,30,16,'#7c2d12',.35,1.1,cx)+'</g>';}
  // ribosomes free in cytoplasm
  var ribo='';
  for(i=0;i<46;i++){a=i*2.399;var rr=58+((i*37)%78);
    x=200+Math.cos(a)*rr*1.18; y=178+Math.sin(a)*rr*0.92;
    if(Math.hypot(x-185,y-168)<66) continue;
    ribo+='<circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="2.8" fill="#3d6391" opacity=".9"/>';}
  // rough ER: wavy stacked membranes hugging nucleus, studded with ribosomes
  var er='';
  for(i=0;i<3;i++){var r0=64+i*13;
    er+='<path d="M'+(185-r0)+' 210 C'+(185-r0-8)+' 160 '+(185-r0+16)+' 118 185 '+(168-r0)+' C'+(185+r0-14)+' '+(118+i*4)+' '+(185+r0+6)+' 158 '+(185+r0-4)+' 196" fill="none" stroke="#9c4a7d" stroke-width="6.2" stroke-linecap="round" opacity=".95"/>';
    for(var k=0;k<9;k++){a=Math.PI*(0.95+k*0.14);
      er+='<circle cx="'+(185+Math.cos(a)*(r0+4)).toFixed(0)+'" cy="'+(168+Math.sin(a)*(r0+4)).toFixed(0)+'" r="2.2" fill="#5b7fa6"/>';}}
  // Golgi: stacked curved cisternae + vesicles
  var golgi='';
  for(i=0;i<4;i++){golgi+='<path d="M'+(268+i*3)+' '+(226+i*11)+' C292 '+(214+i*11)+' 318 '+(216+i*11)+' 334 '+(228+i*11)+'" fill="none" stroke="#c2610a" stroke-width="7.6" stroke-linecap="round" opacity="'+(0.95-i*0.14)+'"/>';}
  golgi+='<circle cx="262" cy="220" r="6" fill="#f6c177" stroke="#d97706"/><circle cx="340" cy="252" r="7" fill="#f6c177" stroke="#d97706"/><circle cx="322" cy="272" r="5" fill="#f6c177" stroke="#d97706"/>';
  // nucleus: envelope with pores, chromatin network, nucleolus
  var chrom='';
  for(i=0;i<14;i++){a=i*0.9;var r1=16+((i*23)%34);
    chrom+='<path d="M'+(185+Math.cos(a)*r1).toFixed(0)+' '+(168+Math.sin(a)*r1).toFixed(0)+
      ' q'+(Math.cos(a+1.4)*18).toFixed(0)+' '+(Math.sin(a+1.4)*16).toFixed(0)+' '+(Math.cos(a+2.6)*26).toFixed(0)+' '+(Math.sin(a+2.6)*22).toFixed(0)+
      '" fill="none" stroke="#7b4b94" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>';}
  var pores='';
  for(i=0;i<16;i++){a=i/16*Math.PI*2+0.2;
    pores+='<circle cx="'+(185+Math.cos(a)*55).toFixed(1)+'" cy="'+(168+Math.sin(a)*55).toFixed(1)+'" r="3.4" fill="#f7e3ef" stroke="#8e4585" stroke-width="1.4"/>';}
  var nucleus='<circle cx="185" cy="168" r="58" fill="url(#ce-nuc)" stroke="#6d2b63" stroke-width="3.8"/>'+
    '<circle cx="185" cy="168" r="51" fill="none" stroke="#a86ba0" stroke-width="1.6" opacity=".7"/>'+chrom+pores+
    '<circle cx="196" cy="158" r="17" fill="url(#ce-nucleolus)" stroke="#6d2b63" stroke-width="1.6"/>'+
    stipple(182,144,28,28,26,'#5e2757',.5,1.2,7)+
    '<ellipse cx="162" cy="140" rx="24" ry="13" fill="#fff" opacity=".20" transform="rotate(-28 162 140)"/>';
  // epithelial tissue: columnar cells on basement membrane
  var epi='',ex;
  for(i=0;i<9;i++){ex=34+i*37;
    epi+='<path d="M'+ex+' 392 L'+(ex+33)+' 392 L'+(ex+31)+' 448 C'+(ex+20)+' 454 '+(ex+12)+' 454 '+(ex+2)+' 448Z" fill="url(#ce-epi)" stroke="#b5658f" stroke-width="1.3"/>';
    epi+='<ellipse cx="'+(ex+16.5)+'" cy="434" rx="7.5" ry="11" fill="#8e4585" opacity=".88"/>';
    epi+='<path d="M'+(ex+4)+' 392 q2 -7 5 0 M'+(ex+13)+' 392 q2 -8 5 0 M'+(ex+22)+' 392 q2 -7 5 0" fill="none" stroke="#b5658f" stroke-width="1.6"/>';}
  epi+='<path d="M236 392 C232 410 234 436 240 450 L252 450 C257 434 257 408 250 392Z" fill="#e8f0f7" stroke="#7d9dbd" stroke-width="1.4"/>'+
    '<ellipse cx="246" cy="442" rx="7" ry="6" fill="#8e4585"/>';
  var basement='<path d="M28 452 C90 446 150 458 210 452 C270 446 330 458 374 452" fill="none" stroke="#8d6e63" stroke-width="4.5" stroke-linecap="round"/>'+
    '<path d="M28 458 C90 452 150 464 210 458 C270 452 330 464 374 458" fill="none" stroke="#d7ccc8" stroke-width="7" opacity=".8"/>';
  // muscle tissue: striated fibres
  var mus='';
  for(i=0;i<3;i++){var my=474+i*14;
    mus+='<path d="M122 '+my+' L370 '+my+' L370 '+(my+12)+' L122 '+(my+12)+'Z" fill="url(#ce-mus)" stroke="#8e2f32" stroke-width="1.2"/>';
    for(var k=0;k<12;k++){var sx=134+k*20;
      mus+='<rect x="'+sx+'" y="'+my+'" width="6" height="12" fill="#7f1d1d" opacity=".42"/>'+
           '<rect x="'+(sx+9)+'" y="'+my+'" width="2.4" height="12" fill="#fecdd3" opacity=".75"/>';}
    mus+='<ellipse cx="'+(170+i*80)+'" cy="'+(my+3.5)+'" rx="9" ry="3" fill="#5b21b6" opacity=".8"/>'+
         '<ellipse cx="'+(280+i*36)+'" cy="'+(my+9)+'" rx="9" ry="3" fill="#5b21b6" opacity=".8"/>';}
  return svgOpen('Cell and tissue diagram')+
  '<defs>'+
  '<radialGradient id="ce-cyto" cx="46%" cy="42%" r="72%"><stop offset="0%" stop-color="#fde3c8"/><stop offset="65%" stop-color="#f6c69b"/><stop offset="100%" stop-color="#eaa878"/></radialGradient>'+
  '<radialGradient id="ce-nuc" cx="42%" cy="38%" r="75%"><stop offset="0%" stop-color="#e2aede"/><stop offset="60%" stop-color="#bd76b2"/><stop offset="100%" stop-color="#96548e"/></radialGradient>'+
  '<radialGradient id="ce-nucleolus" cx="40%" cy="36%" r="75%"><stop offset="0%" stop-color="#b565a7"/><stop offset="100%" stop-color="#7c3a6e"/></radialGradient>'+
  '<linearGradient id="ce-mito" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#eda15c"/><stop offset="55%" stop-color="#dd7a2e"/><stop offset="100%" stop-color="#b95514"/></linearGradient>'+
  '<linearGradient id="ce-epi" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f3aec6"/><stop offset="100%" stop-color="#dd7fa5"/></linearGradient>'+
  '<linearGradient id="ce-mus" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d66a6a"/><stop offset="50%" stop-color="#b83a3e"/><stop offset="100%" stop-color="#93262b"/></linearGradient>'+
  '</defs>'+
  '<g class="svgPart" data-part="3"><ellipse cx="203" cy="183" rx="146" ry="122" fill="#c98d5f" opacity=".35"/><ellipse cx="200" cy="178" rx="146" ry="122" fill="url(#ce-cyto)" stroke="#c96a45" stroke-width="2"/>'+
    stipple(80,80,240,196,90,'#d9a075',.30,1.2,3)+ribo+
    leader(352,318,292,262)+badge(366,330,4)+lab(348,322,'সাইটোপ্লাজম','Cytoplasm','end')+'</g>'+
  '<g class="anno">'+er+golgi+
    '<circle cx="92" cy="238" r="15" fill="url(#ce-mito)" stroke="#8a3d0c" stroke-width="2.2"/>'+stipple(84,230,16,16,12,'#7c2d12',.5,1.1,5)+
    anno(62,274,'Lysosome','middle',12.5)+
    anno(200,342,'Golgi apparatus','middle',12.5)+
    leader(78,118,120,142)+anno(46,112,'Endoplasmic','middle',11)+anno(46,125,'reticulum','middle',11)+'</g>'+
  '<g class="svgPart" data-part="0">'+bilayer+proteins+
    leader(96,44,118,74)+badge(24,28,1)+lab(46,24,'কোষপর্দা','Cell Membrane')+'</g>'+
  '<g class="svgPart" data-part="2">'+mito(98,178,-36,0.86)+mito(294,170,24,0.96)+mito(254,84,-12,0.74)+
    leader(344,44,316,140)+badge(376,28,3)+lab(356,24,'মাইটোকন্ড্রিয়া','Mitochondria','end')+'</g>'+
  '<g class="svgPart" data-part="1">'+nucleus+
    leader(66,318,140,214)+badge(24,330,2)+lab(46,326,'নিউক্লিয়াস','Nucleus')+'</g>'+
  '<g class="anno">'+anno(185,246,'Nuclear pore · Chromatin · Nucleolus','middle',11)+'</g>'+
  '<g class="svgPart" data-part="4">'+epi+basement+
    badge(24,372,5)+labS(46,368,'আবরণী টিস্যু','Epithelial Tissue')+
    '<text x="376" y="372" text-anchor="end" font-size="12" font-weight="600" fill="#607d8b" stroke="#fffdf8" stroke-width="3" style="'+FONT+';paint-order:stroke">Columnar cell · Basement membrane</text></g>'+
  '<g class="svgPart" data-part="5">'+mus+
    badge(24,466,6)+labS(46,462,'পেশি টিস্যু','Muscle Tissue')+
    '<text x="376" y="462" text-anchor="end" font-size="12" font-weight="600" fill="#607d8b" stroke="#fffdf8" stroke-width="3" style="'+FONT+';paint-order:stroke">Striated fibre · বহু নিউক্লিয়াস</text></g>'+
  '</svg>';
}

/* ================= 3. SKIN ================= */
function skinSVG(){
  var i,x,y,a;
  // dermal papillae wave (epidermis-dermis junction)
  var wave='M72 150 ',wave2='M72 150 ';
  for(i=0;i<8;i++){x=72+i*32;
    wave+='C'+(x+8)+' 132 '+(x+16)+' 132 '+(x+16)+' 146 C'+(x+16)+' 160 '+(x+24)+' 164 '+(x+32)+' 150 ';
    wave2+='C'+(x+8)+' 132 '+(x+16)+' 132 '+(x+16)+' 146 C'+(x+16)+' 160 '+(x+24)+' 164 '+(x+32)+' 150 ';}
  var revWave='';
  for(i=7;i>=0;i--){x=72+i*32;
    revWave+='C'+(x+24)+' 164 '+(x+16)+' 160 '+(x+16)+' 146 C'+(x+16)+' 132 '+(x+8)+' 132 '+x+' 150 ';}
  // collagen bundles: interwoven wavy fibres in dermis
  var collagen='';
  for(i=0;i<15;i++){y=176+i*11;var ph=(i%3)*14;
    collagen+='<path d="M76 '+y+' C130 '+(y-13+ph*0.4)+' 180 '+(y+12-ph*0.3)+' 240 '+y+' C280 '+(y-9)+' 310 '+(y+8)+' 326 '+(y-2)+'" fill="none" stroke="'+(i%2?'#e8a0a0':'#f2c1b6')+'" stroke-width="5" stroke-linecap="round" opacity=".7"/>';}
  for(i=0;i<10;i++){x=92+i*25;
    collagen+='<path d="M'+x+' 168 C'+(x+16)+' 210 '+(x-14)+' 262 '+(x+8)+' 330" fill="none" stroke="#eeb4a6" stroke-width="3.4" opacity=".4" stroke-linecap="round"/>';}
  // blood vessels branching through dermis into papillae
  var vessels='<path d="M78 322 C140 306 210 330 326 308" fill="none" stroke="#b71c1c" stroke-width="9.5" stroke-linecap="round"/>'+
    '<path d="M78 322 C140 306 210 330 326 308" fill="none" stroke="#ef5350" stroke-width="3.4" stroke-linecap="round"/>'+
    '<path d="M78 340 C150 326 230 348 326 330" fill="none" stroke="#1a237e" stroke-width="9.5" stroke-linecap="round"/>'+
    '<path d="M78 340 C150 326 230 348 326 330" fill="none" stroke="#5c6bc0" stroke-width="3.4" stroke-linecap="round"/>';
  [104,168,232,296].forEach(function(vx){
    vessels+='<path d="M'+vx+' 318 C'+(vx-4)+' 268 '+(vx+6)+' 208 '+(vx-2)+' 158" fill="none" stroke="#c62828" stroke-width="3.6" stroke-linecap="round"/>'+
    '<path d="M'+(vx+12)+' 334 C'+(vx+8)+' 280 '+(vx+18)+' 214 '+(vx+10)+' 162" fill="none" stroke="#283593" stroke-width="3.6" stroke-linecap="round"/>'+
    '<path d="M'+(vx-2)+' 158 q6 -12 12 0" fill="none" stroke="#e57373" stroke-width="2.4"/>';});
  // nerves + corpuscles
  var nerves='<path d="M78 298 C150 284 240 302 326 288" fill="none" stroke="#e8b93c" stroke-width="5" stroke-linecap="round"/>'+
    '<path d="M150 294 C146 252 152 210 146 172" fill="none" stroke="#e8b93c" stroke-width="3.4" stroke-linecap="round"/>'+
    '<path d="M262 296 C258 338 264 368 258 398" fill="none" stroke="#e8b93c" stroke-width="3.4" stroke-linecap="round"/>';
  var meissner='<g transform="translate(146 158)"><ellipse cx="0" cy="0" rx="8" ry="14" fill="#f7dc8f" stroke="#c79a2e" stroke-width="1.4"/>'+
    '<path d="M-6 -8 q6 5 12 0 M-7 0 q7 5 14 0 M-6 8 q6 5 12 0" fill="none" stroke="#c79a2e" stroke-width="1.5"/></g>';
  var pacinian='<g transform="translate(258 408)">';
  for(i=5;i>=1;i--){pacinian+='<ellipse cx="0" cy="0" rx="'+(i*6.4)+'" ry="'+(i*4.6)+'" fill="'+(i%2?'#f3e2b8':'#ecd39c')+'" stroke="#c79a2e" stroke-width="1.1"/>';}
  pacinian+='<circle cx="0" cy="0" r="3.4" fill="#a87f1f"/></g>';
  // fat lobules
  var fat='';
  var fatCells=[[104,392,34,27],[168,384,36,28],[234,390,35,27],[300,384,34,27],[100,442,36,29],[166,448,38,30],[236,444,37,29],[302,446,36,29],[134,414,30,24],[268,416,31,24],[200,420,32,25]];
  fatCells.forEach(function(c,idx){
    fat+='<ellipse cx="'+c[0]+'" cy="'+c[1]+'" rx="'+c[2]+'" ry="'+c[3]+'" fill="url(#sk-fat)" stroke="#d9a83c" stroke-width="1.7"/>';
    fat+='<ellipse cx="'+(c[0]-c[2]*0.45)+'" cy="'+(c[1]-c[3]*0.35)+'" rx="8" ry="4.4" fill="#b5658f" opacity=".75" transform="rotate(-24 '+(c[0]-c[2]*0.45)+' '+(c[1]-c[3]*0.35)+')"/>';
    fat+='<ellipse cx="'+(c[0]-9)+'" cy="'+(c[1]-10)+'" rx="13" ry="7" fill="#fff" opacity=".35" transform="rotate(-22 '+(c[0]-9)+' '+(c[1]-10)+')"/>';});
  var septa='<path d="M136 356 C128 400 140 446 132 492 M202 356 C196 402 208 448 200 492 M268 356 C262 402 274 448 266 492" fill="none" stroke="#e6cfa8" stroke-width="6" opacity=".8"/>';
  // sweat gland coil + duct spiralling to pore
  var coil='M268 338 ',duct='M282 300 ';
  for(i=0;i<=44;i++){var t=i/44;
    coil+=(i?'L':'M')+(268+Math.sin(t*Math.PI*7)*21).toFixed(1)+' '+(338-t*40).toFixed(1)+' ';}
  for(i=0;i<=40;i++){t=i/40;
    duct+=(i?'L':'M')+(282+Math.sin(t*Math.PI*9)*7).toFixed(1)+' '+(300-t*196).toFixed(1)+' ';}
  var sweat='<path d="'+coil+'" fill="none" stroke="#6d2b63" stroke-width="10.5" stroke-linecap="round"/>'+
    '<path d="'+coil+'" fill="none" stroke="#c98bb8" stroke-width="6" stroke-linecap="round"/>'+
    '<path d="'+duct+'" fill="none" stroke="#6d2b63" stroke-width="7.4" stroke-linecap="round"/>'+
    '<path d="'+duct+'" fill="none" stroke="#e3b7d6" stroke-width="3.8" stroke-linecap="round"/>'+
    '<ellipse cx="282" cy="100" rx="6" ry="3.4" fill="#7c4a72"/>';
  // hair shaft, follicle, sebaceous gland, arrector pili
  var hair='<path d="M150 330 C142 262 132 180 118 104 C110 62 104 34 96 12" fill="none" stroke="#3a2618" stroke-width="10.5" stroke-linecap="round"/>'+
    '<path d="M148 328 C140 262 131 182 117 106 C109 64 103 36 96 14" fill="none" stroke="#7a5a40" stroke-width="3.2" stroke-linecap="round"/>'+
    '<path d="M132 250 C126 292 132 330 150 348 C168 330 172 290 164 248 C154 262 140 262 132 250Z" fill="url(#sk-foll)" stroke="#8d5a3b" stroke-width="1.6"/>'+
    '<ellipse cx="150" cy="336" rx="13" ry="17" fill="#6d4530"/>'+
    '<circle cx="150" cy="330" r="6" fill="#3a2c24"/>'+
    '<path d="M164 252 C182 232 204 228 214 242 C224 256 214 276 196 280 C178 284 162 270 164 252Z" fill="url(#sk-seb)" stroke="#c79a2e" stroke-width="1.5"/>';
  for(i=0;i<9;i++){a=i*2.4;hair+='<circle cx="'+(189+Math.cos(a)*13).toFixed(0)+'" cy="'+(256+Math.sin(a)*11).toFixed(0)+'" r="6.4" fill="#f7dc8f" stroke="#d9a83c" stroke-width=".9"/>';}
  hair+='<path d="M196 282 C186 258 172 240 156 230" fill="none" stroke="#c79a2e" stroke-width="3" stroke-linecap="round"/>'+
    '<path d="M140 298 C118 282 104 260 100 236 L112 230 C118 254 130 274 146 288Z" fill="url(#sk-mus)" stroke="#8e2f32" stroke-width="1.2"/>'+
    '<path d="M104 236 C114 258 128 278 144 292 M98 244 C108 264 122 282 138 296" fill="none" stroke="#fecdd3" stroke-width="1.4" opacity=".7"/>';
  // epidermis strata: flaky corneum, granular, spinous, basal row + melanocytes
  var corneum='';
  for(i=0;i<26;i++){x=74+i*10;
    corneum+='<path d="M'+x+' 102 q5 -6 10 0 q-5 3 -10 0Z" fill="#e8c39a" stroke="#c79a6b" stroke-width=".8"/>';}
  var basal='';
  for(i=0;i<16;i++){x=80+i*16;
    basal+='<ellipse cx="'+x+'" cy="141" rx="6.6" ry="8.6" fill="#d98a68" stroke="#b5654a" stroke-width=".9"/>'+
    '<circle cx="'+x+'" cy="143" r="3" fill="#7c3a2d"/>';}
  var spinous=stipple(80,116,240,20,60,'#b5654a',.4,1.6,11);
  var melan='<g stroke="#5d4037" stroke-width="1.7" fill="none" stroke-linecap="round">'+
    '<path d="M112 140 q-10 -12 -18 -14 M112 140 q-2 -14 4 -22 M112 140 q10 -10 18 -12"/>'+
    '<path d="M244 140 q-10 -12 -18 -14 M244 140 q-2 -14 4 -22 M244 140 q10 -10 18 -12"/></g>'+
    '<circle cx="112" cy="142" r="5.4" fill="#5d4037"/><circle cx="244" cy="142" r="5.4" fill="#5d4037"/>';
  return svgOpen('Skin layers diagram')+
  '<defs>'+
  '<linearGradient id="sk-epi" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#eab078"/><stop offset="55%" stop-color="#d98f52"/><stop offset="100%" stop-color="#bd7136"/></linearGradient>'+
  '<linearGradient id="sk-derm" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f0b09a"/><stop offset="55%" stop-color="#e28a6e"/><stop offset="100%" stop-color="#cc6f52"/></linearGradient>'+
  '<radialGradient id="sk-fat" cx="42%" cy="36%" r="78%"><stop offset="0%" stop-color="#fbe8a6"/><stop offset="65%" stop-color="#f5d06e"/><stop offset="100%" stop-color="#e3ac3c"/></radialGradient>'+
  '<linearGradient id="sk-foll" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#d9a878"/><stop offset="55%" stop-color="#f0cda6"/><stop offset="100%" stop-color="#c98d5f"/></linearGradient>'+
  '<radialGradient id="sk-seb" cx="45%" cy="40%" r="75%"><stop offset="0%" stop-color="#fdf0c0"/><stop offset="100%" stop-color="#ecc96e"/></radialGradient>'+
  '<linearGradient id="sk-mus" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#d66a6a"/><stop offset="100%" stop-color="#93262b"/></linearGradient>'+
  '<clipPath id="sk-clip"><rect x="72" y="96" width="256" height="396" rx="6"/></clipPath>'+
  '</defs>'+
  '<ellipse cx="200" cy="500" rx="150" ry="10" fill="#d9c8a6" opacity=".7"/>'+
  // one svgPart group per part: drawing (clipped to the block) + badge + label together
  '<g class="svgPart" data-part="4"><g clip-path="url(#sk-clip)"><rect x="72" y="352" width="256" height="140" fill="#f7e3ac"/>'+septa+fat+'</g>'+
    leader(62,428,94,428)+badge(24,422,5)+lab(8,462,'চর্বির স্তর','Subcutaneous Fat')+'</g>'+
  '<g class="svgPart" data-part="1"><g clip-path="url(#sk-clip)"><path d="'+wave2+' L328 356 L72 356Z" fill="url(#sk-derm)"/>'+collagen+vessels+nerves+meissner+pacinian+
    '<path d="M72 356 L328 356" stroke="#8d5a3b" stroke-width="2.6"/></g>'+
    leader(338,220,310,220)+badge(374,214,2)+lab(392,182,'ডার্মিস','Dermis','end')+'</g>'+
  '<g class="svgPart" data-part="0"><g clip-path="url(#sk-clip)"><path d="M72 104 C130 96 270 96 328 104 L328 150 '+wave.substring(8)+' L72 104Z" fill="url(#sk-epi)"/>'+
    '<rect x="72" y="104" width="256" height="9" fill="#e8c39a" opacity=".85"/>'+corneum+spinous+basal+melan+
    '<path d="'+wave2+'" fill="none" stroke="#7c4a2d" stroke-width="2.6"/></g>'+
    leader(42,124,98,124)+badge(24,124,1)+lab(8,158,'এপিডার্মিস','Epidermis')+'</g>'+
  '<rect x="72" y="96" width="256" height="396" rx="6" fill="none" stroke="#7c4a2d" stroke-width="2.4"/>'+
  '<g class="svgPart" data-part="3">'+hair+
    leader(62,44,104,60)+badge(24,36,4)+lab(8,70,'চুলের গোড়া','Hair Follicle')+'</g>'+
  '<g class="svgPart" data-part="2">'+sweat+
    leader(338,322,294,322)+badge(374,316,3)+lab(392,356,'ঘামগ্রন্থি','Sweat Gland','end')+'</g>'+
  '<g class="anno">'+anno(216,84,'Stratum corneum','middle',12.5)+
    anno(392,254,'Collagen তন্তু','end',12.5)+anno(392,288,'ধমনী · শিরা · স্নায়ু','end',12.5)+
    anno(248,206,'Sebaceous gland','middle',12.5)+anno(116,166,'Melanocyte','middle',12.5)+
    anno(200,513,'Fat lobule (adipocyte)','middle',12.5)+'</g>'+
  '</svg>';
}

/* ================= 4. SKELETAL SYSTEM ================= */
function skeletalSVG(){
  var CX=168,i,k,a;
  var B='fill="url(#skt-bone)" stroke="#6d5c3d" stroke-width="1.9"';
  function longBone(x1,y1,x2,y2,w,knob){
    var len=Math.hypot(x2-x1,y2-y1),ang=Math.atan2(y2-y1,x2-x1)*57.296;
    knob=knob||w*0.72;
    return '<g transform="translate('+x1+' '+y1+') rotate('+ang.toFixed(1)+')">'+
    '<path d="M2 '+(-w/2)+' C'+(len*0.3)+' '+(-w*0.34)+' '+(len*0.7)+' '+(-w*0.34)+' '+(len-2)+' '+(-w/2)+
    ' L'+(len-2)+' '+(w/2)+' C'+(len*0.7)+' '+(w*0.34)+' '+(len*0.3)+' '+(w*0.34)+' 2 '+(w/2)+'Z" '+B+'/>'+
    '<circle cx="2" cy="'+(-knob*0.42)+'" r="'+knob+'" '+B+'/><circle cx="2" cy="'+(knob*0.42)+'" r="'+knob+'" '+B+'/>'+
    '<circle cx="'+(len-2)+'" cy="'+(-knob*0.42)+'" r="'+knob+'" '+B+'/><circle cx="'+(len-2)+'" cy="'+(knob*0.42)+'" r="'+knob+'" '+B+'/>'+
    '<path d="M10 '+(-w*0.22)+' L'+(len-10)+' '+(-w*0.22)+'" fill="none"/>'+
    '<path d="M12 '+(-w*0.2)+' C'+(len*0.4)+' '+(-w*0.3)+' '+(len*0.6)+' '+(-w*0.3)+' '+(len-12)+' '+(-w*0.2)+'" fill="none" stroke="#d8c9a8" stroke-width="2.2" opacity=".8"/></g>';}
  // skull
  var teeth='';
  for(i=0;i<8;i++){teeth+='<rect x="'+(CX-17+i*4.4)+'" y="76" width="3.6" height="8" rx="1.4" fill="#fffdf4" stroke="#b3a284" stroke-width=".7"/>';}
  for(i=0;i<8;i++){teeth+='<rect x="'+(CX-16+i*4.2)+'" y="86" width="3.4" height="7" rx="1.4" fill="#fffdf4" stroke="#b3a284" stroke-width=".7"/>';}
  var skull='<path d="M'+(CX-31)+' 52 C'+(CX-34)+' 24 '+(CX-18)+' 10 '+CX+' 10 C'+(CX+19)+' 10 '+(CX+34)+' 25 '+(CX+31)+' 52 C'+(CX+29)+' 64 '+(CX+24)+' 70 '+(CX+20)+' 76 L'+(CX-20)+' 76 C'+(CX-25)+' 69 '+(CX-29)+' 63 '+(CX-31)+' 52Z" '+B+'/>'+
    '<path d="M'+(CX-24)+' 34 C'+(CX-16)+' 18 '+(CX+2)+' 13 '+(CX+16)+' 19" fill="none" stroke="#e6dcc2" stroke-width="5" stroke-linecap="round" opacity=".8"/>'+
    '<path d="M'+(CX-31)+' 44 C'+(CX-20)+' 38 '+(CX+20)+' 38 '+(CX+31)+' 44" fill="none" stroke="#b3a284" stroke-width="1.3" opacity=".7"/>'+
    '<ellipse cx="'+(CX-15)+'" cy="54" rx="9.5" ry="11" fill="#4a3f30"/><ellipse cx="'+(CX+15)+'" cy="54" rx="9.5" ry="11" fill="#4a3f30"/>'+
    '<ellipse cx="'+(CX-15)+'" cy="54" rx="9.5" ry="11" fill="none" stroke="#8a7a5c" stroke-width="2"/>'+
    '<ellipse cx="'+(CX+15)+'" cy="54" rx="9.5" ry="11" fill="none" stroke="#8a7a5c" stroke-width="2"/>'+
    '<path d="M'+CX+' 56 L'+(CX-6)+' 72 L'+(CX+6)+' 72Z" fill="#4a3f30"/>'+
    '<path d="M'+(CX-30)+' 62 C'+(CX-22)+' 68 '+(CX-14)+' 69 '+(CX-8)+' 67 M'+(CX+30)+' 62 C'+(CX+22)+' 68 '+(CX+14)+' 69 '+(CX+8)+' 67" fill="none" stroke="#8a7a5c" stroke-width="2.6"/>'+
    '<path d="M'+(CX-20)+' 76 L'+(CX+20)+' 76 L'+(CX+17)+' 86 L'+(CX-17)+' 86Z" '+B+'/>'+teeth+
    '<path d="M'+(CX-21)+' 84 C'+(CX-24)+' 98 '+(CX-14)+' 106 '+CX+' 106 C'+(CX+14)+' 106 '+(CX+24)+' 98 '+(CX+21)+' 84 L'+(CX+16)+' 92 L'+(CX-16)+' 92Z" '+B+'/>';
  // vertebral column
  var spine='';
  for(i=0;i<5;i++){spine+='<rect x="'+(CX-9)+'" y="'+(108+i*7)+'" width="18" height="5.6" rx="2.4" '+B+'/>';}
  for(i=0;i<12;i++){spine+='<rect x="'+(CX-11)+'" y="'+(144+i*6.4)+'" width="22" height="5.2" rx="2.2" '+B+' opacity=".92"/>';}
  for(i=0;i<5;i++){spine+='<path d="M'+(CX-15)+' '+(224+i*10)+' L'+(CX+15)+' '+(224+i*10)+' L'+(CX+13)+' '+(232+i*10)+' L'+(CX-13)+' '+(232+i*10)+'Z" '+B+'/>'+
    '<path d="M'+(CX-15)+' '+(228+i*10)+' L'+(CX-24)+' '+(226+i*10)+' M'+(CX+15)+' '+(228+i*10)+' L'+(CX+24)+' '+(226+i*10)+'" stroke="#8a7a5c" stroke-width="2.6" stroke-linecap="round"/>';}
  // ribs: 12 pairs + sternum + clavicles
  var ribs='';
  for(i=0;i<12;i++){var ry=126+i*7.6, rw=34+Math.sin(Math.min(i,9)/9*Math.PI*0.72)*30-(i>9?(i-9)*7:0), drop=20+i*1.7;
    [-1,1].forEach(function(s){
      ribs+='<path d="M'+(CX+s*10)+' '+ry.toFixed(1)+' C'+(CX+s*(rw+8))+' '+(ry+2).toFixed(1)+' '+(CX+s*(rw+4))+' '+(ry+drop).toFixed(1)+' '+(CX+s*(i<7?13:rw*0.52)).toFixed(1)+' '+(ry+drop+(i<7?8:14)).toFixed(1)+
      '" fill="none" stroke="#f0dfb8" stroke-width="6.6" stroke-linecap="round"/>'+
      '<path d="M'+(CX+s*10)+' '+ry.toFixed(1)+' C'+(CX+s*(rw+8))+' '+(ry+2).toFixed(1)+' '+(CX+s*(rw+4))+' '+(ry+drop).toFixed(1)+' '+(CX+s*(i<7?13:rw*0.52)).toFixed(1)+' '+(ry+drop+(i<7?8:14)).toFixed(1)+
      '" fill="none" stroke="#8a7a5c" stroke-width="1" opacity=".55"/>';});}
  var sternum='<path d="M'+(CX-10)+' 120 L'+(CX+10)+' 120 L'+(CX+8)+' 136 L'+(CX+7)+' 196 L'+CX+' 208 L'+(CX-7)+' 196 L'+(CX-8)+' 136Z" '+B+'/>'+
    '<path d="M'+(CX-8)+' 136 L'+(CX+8)+' 136 M'+(CX-7)+' 162 L'+(CX+7)+' 162" stroke="#b3a284" stroke-width="1.2"/>';
  var clav='<path d="M'+(CX-8)+' 122 C'+(CX-30)+' 112 '+(CX-48)+' 114 '+(CX-60)+' 124" fill="none" stroke="#f0dfb8" stroke-width="7.4" stroke-linecap="round"/>'+
    '<path d="M'+(CX+8)+' 122 C'+(CX+30)+' 112 '+(CX+48)+' 114 '+(CX+60)+' 124" fill="none" stroke="#f0dfb8" stroke-width="7.4" stroke-linecap="round"/>'+
    '<path d="M'+(CX-8)+' 122 C'+(CX-30)+' 112 '+(CX-48)+' 114 '+(CX-60)+' 124 M'+(CX+8)+' 122 C'+(CX+30)+' 112 '+(CX+48)+' 114 '+(CX+60)+' 124" fill="none" stroke="#8a7a5c" stroke-width="1" opacity=".5"/>';
  // pelvis
  var pelvis='';
  [-1,1].forEach(function(s){
    pelvis+='<path d="M'+CX+' 262 C'+(CX+s*26)+' 246 '+(CX+s*58)+' 240 '+(CX+s*64)+' 258 C'+(CX+s*68)+' 274 '+(CX+s*52)+' 292 '+(CX+s*34)+' 296 C'+(CX+s*44)+' 306 '+(CX+s*40)+' 320 '+(CX+s*26)+' 322 C'+(CX+s*14)+' 322 '+(CX+s*8)+' 312 '+(CX+s*10)+' 300 C'+(CX+s*4)+' 288 '+CX+' 276 '+CX+' 262Z" '+B+'/>'+
    '<ellipse cx="'+(CX+s*30)+'" cy="304" rx="11" ry="13" fill="#fbf7ef" stroke="#8a7a5c" stroke-width="1.3" transform="rotate('+(s*18)+' '+(CX+s*30)+' 304)"/>'+
    '<circle cx="'+(CX+s*38)+'" cy="292" r="10" fill="#e9dfc6" stroke="#8a7a5c" stroke-width="1.3"/>';});
  pelvis+='<path d="M'+(CX-16)+' 262 L'+(CX+16)+' 262 L'+(CX+7)+' 298 L'+CX+' 306 L'+(CX-7)+' 298Z" '+B+'/>'+
    '<path d="M'+(CX-12)+' 272 L'+(CX+12)+' 272 M'+(CX-9)+' 284 L'+(CX+9)+' 284" stroke="#b3a284" stroke-width="1.3"/>';
  // limbs
  function arm(s){
    var shx=CX+s*60,elx=CX+s*72,wrX=CX+s*66;
    var g=longBone(shx,128,elx,208,13,7)+longBone(elx-4,212,wrX-5,282,8.5,4.6)+longBone(elx+6,212,wrX+6,282,8,4.4);
    for(k=0;k<4;k++){g+='<circle cx="'+(wrX-7+k*5)+'" cy="290" r="3.6" '+B+'/>';}
    for(k=0;k<5;k++){var fx=wrX+(k-2)*6.4, fl=30-Math.abs(k-2)*4+(k===0?-8:0), spread=(k-2)*3.4*s;
      g+=longBone(fx,294,fx+spread,294+fl*0.45,4.6,2.4)+longBone(fx+spread,294+fl*0.45,fx+spread*1.5,294+fl*0.78,4,2.1)+
         longBone(fx+spread*1.5,294+fl*0.78,fx+spread*1.8,294+fl,3.4,1.8);}
    return g;}
  function femur(s){
    var hx=CX+s*38,kx=CX+s*34;
    return '<circle cx="'+hx+'" cy="292" r="11" '+B+'/>'+
    '<path d="M'+hx+' 292 L'+(CX+s*52)+' 306 L'+(kx+s*9)+' 318 L'+(kx-s*2)+' 306Z" '+B+'/>'+
    longBone(kx,312,kx,392,15,8.6);}
  function lowerLeg(s){
    var kx=CX+s*34,ax=CX+s*32;
    var g='<ellipse cx="'+kx+'" cy="404" rx="10" ry="12" '+B+'/>'+
      longBone(kx-3,398,ax-3,478,13,7.6)+longBone(kx+s*13,404,ax+s*11,472,7.5,4.4);
    for(k=0;k<4;k++){g+='<circle cx="'+(ax-6+k*6)+'" cy="486" r="4" '+B+'/>';}
    for(k=0;k<5;k++){var tx=ax+(k-2)*6,tl=20-Math.abs(k-2)*3;
      g+=longBone(tx,490,tx+(k-2)*2,490+tl*0.55,4,2)+longBone(tx+(k-2)*2,490+tl*0.55,tx+(k-2)*3,490+tl,3.4,1.7);}
    return g;}
  var skeleton=spine+ribs+sternum+clav+arm(-1)+arm(1)+pelvis+femur(-1)+femur(1)+lowerLeg(-1)+lowerLeg(1)+skull;
  // ---- joint inset (sagittal knee) ----
  var joint='<circle cx="322" cy="150" r="66" fill="#fff3da" stroke="#a68f5f" stroke-width="2.8"/>'+
    '<g clip-path="url(#skt-jclip)">'+
    '<path d="M292 84 L330 84 L326 138 C324 158 308 170 292 164 C276 158 272 140 280 126 L292 104Z" '+B+'/>'+
    '<path d="M280 138 C288 162 312 170 326 152 C322 168 300 178 286 166 C274 156 272 146 280 138Z" fill="#a8c8d8" stroke="#6d97ab" stroke-width="1.4"/>'+
    '<path d="M282 178 L348 178 L344 216 L338 220 L286 220Z" '+B+'/>'+
    '<path d="M282 178 C300 170 330 170 348 178 L346 188 C326 181 302 181 284 188Z" fill="#a8c8d8" stroke="#6d97ab" stroke-width="1.4"/>'+
    '<path d="M288 172 L316 184 L292 190 C282 186 280 178 288 172Z" fill="#5b84a0" stroke="#3d6076" stroke-width="1.2"/>'+
    '<path d="M262 128 C252 142 252 162 262 174 C272 180 282 172 282 156 C282 138 272 122 262 128Z" '+B+'/>'+
    '<path d="M264 128 C268 108 276 94 288 86 M266 174 C272 192 282 204 296 212" fill="none" stroke="#e8dcc0" stroke-width="7" stroke-linecap="round"/>'+
    '<path d="M306 150 L330 182 M330 148 L308 184" stroke="#d9c9a3" stroke-width="6" stroke-linecap="round"/>'+
    '<path d="M306 150 L330 182 M330 148 L308 184" stroke="#a68f5f" stroke-width="1.4" fill="none"/>'+
    stipple(288,92,36,60,26,'#b3a284',.4,1.1,4)+'</g>'+
    '<circle cx="322" cy="150" r="66" fill="none" stroke="#c9b489" stroke-width="2"/>';
  // ---- marrow inset (longitudinal femur section) ----
  var trab='';
  for(i=0;i<22;i++){a=i*2.7;var tx2=322+Math.cos(a)*(8+(i*13)%22),ty2=306+Math.sin(a)*(6+(i*7)%20);
    trab+='<path d="M'+tx2.toFixed(0)+' '+ty2.toFixed(0)+' l'+(Math.cos(a+1)*13).toFixed(0)+' '+(Math.sin(a+1)*11).toFixed(0)+'" stroke="#c9b489" stroke-width="2.4" stroke-linecap="round"/>';}
  var marrow='<circle cx="322" cy="348" r="66" fill="#fff3da" stroke="#a68f5f" stroke-width="2.8"/>'+
    '<g clip-path="url(#skt-mclip)">'+
    '<path d="M296 286 C284 300 288 322 296 338 L298 414 L346 414 L348 338 C356 322 360 300 348 286 C334 276 310 276 296 286Z" fill="#f3ead2" stroke="#8a7a5c" stroke-width="2"/>'+
    '<path d="M306 296 C298 308 300 324 306 336 L307 414 L337 414 L338 336 C344 324 346 308 338 296 C328 289 316 289 306 296Z" fill="#e8d9b8"/>'+
    '<path d="M310 330 L334 330 L335 414 L309 414Z" fill="url(#skt-yellow)"/>'+
    '<path d="M308 300 C318 293 328 293 336 300 C340 312 338 324 334 332 L310 332 C306 322 304 310 308 300Z" fill="url(#skt-red)"/>'+
    trab+stipple(310,298,24,30,30,'#7f1d1d',.45,1.2,9)+
    '<path d="M296 286 C284 300 288 322 296 338 L298 414 M348 286 C360 300 356 322 348 338 L346 414" fill="none" stroke="#d8b4a0" stroke-width="3" opacity=".8"/>'+
    '</g><circle cx="322" cy="348" r="66" fill="none" stroke="#c9b489" stroke-width="2"/>';
  return svgOpen('Skeletal system diagram')+
  '<defs>'+
  '<linearGradient id="skt-bone" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fdf6df"/><stop offset="58%" stop-color="#ecd9ae"/><stop offset="100%" stop-color="#cdb27e"/></linearGradient>'+
  '<linearGradient id="skt-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#c0392b"/><stop offset="100%" stop-color="#922b21"/></linearGradient>'+
  '<linearGradient id="skt-yellow" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f2d06b"/><stop offset="100%" stop-color="#dda92e"/></linearGradient>'+
  '<clipPath id="skt-jclip"><circle cx="322" cy="150" r="64"/></clipPath>'+
  '<clipPath id="skt-mclip"><circle cx="322" cy="348" r="64"/></clipPath>'+
  '</defs>'+
  '<ellipse cx="168" cy="514" rx="92" ry="6" fill="#e7dcc8"/>'+
  '<g>'+skeleton+'</g>'+
  '<g class="svgPart" data-part="0">'+skull+leader(62,44,132,44)+badge(24,38,1)+lab(8,72,'খুলি','Skull')+'</g>'+
  '<g class="svgPart" data-part="2">'+ribs+sternum+leader(62,168,104,168)+badge(24,162,3)+lab(8,196,'পাঁজর','Ribs')+'</g>'+
  '<g class="svgPart" data-part="1">'+spine+leader(62,240,140,240)+badge(24,234,2)+lab(8,266,'মেরুদণ্ড','Spine')+'</g>'+
  '<g class="svgPart" data-part="3">'+femur(-1)+leader(62,352,126,352)+badge(24,346,4)+lab(8,374,'ফিমার','Femur')+'</g>'+
  '<g class="svgPart" data-part="4"><circle cx="'+(CX-34)+'" cy="400" r="19" fill="none" stroke="#0f766e" stroke-width="3.2" stroke-dasharray="6 4"/>'+
    joint+badge(254,34,5)+lab(322,30,'সন্ধি (হাঁটু)','Joint','middle')+
    '<g class="anno">'+anno(322,232,'Patella · Cartilage · Meniscus','middle',11)+'</g></g>'+
  '<g class="svgPart" data-part="5"><circle cx="'+(CX+34)+'" cy="352" r="17" fill="none" stroke="#0f766e" stroke-width="3.2" stroke-dasharray="6 4"/>'+
    marrow+badge(254,438,6)+lab(322,434,'অস্থিমজ্জা','Bone Marrow','middle')+
    '<g class="anno">'+anno(322,470,'Compact bone · Spongy bone','middle',11)+
    anno(322,486,'লাল marrow · হলুদ marrow','middle',11)+'</g></g>'+
  '<g class="anno">'+anno(50,146,'Humerus','middle',12.5)+
    anno(168,346,'Pelvis','middle',12.5)+anno(82,442,'Tibia','middle',12.5)+anno(220,464,'Fibula','middle',12.5)+
    anno(168,512,'','middle',11)+'</g>'+
  '</svg>';
}

/* ================= 5. MUSCULAR SYSTEM ================= */
function muscularSVG(){
  var CX=150,i,k;
  var M='fill="url(#mu-mus)" stroke="#5f1218" stroke-width="1.7"';
  var M2='fill="url(#mu-mus2)" stroke="#5f1218" stroke-width="1.7"';
  function fibres(x1,y1,x2,y2,n,spread){
    var s='',dx=x2-x1,dy=y2-y1,px=-dy/Math.hypot(dx,dy),py=dx/Math.hypot(dx,dy);
    for(var j=0;j<n;j++){var o=(j-(n-1)/2)*spread;
      s+='<path d="M'+(x1+px*o).toFixed(1)+' '+(y1+py*o).toFixed(1)+' Q'+((x1+x2)/2+px*o*1.25).toFixed(1)+' '+((y1+y2)/2+py*o*1.25).toFixed(1)+' '+(x2+px*o*0.55).toFixed(1)+' '+(y2+py*o*0.55).toFixed(1)+'" fill="none" stroke="#f0a3a3" stroke-width="1.5" opacity=".7"/>';}
    return s;}
  // head & neck muscles
  var head='<ellipse cx="'+CX+'" cy="46" rx="27" ry="34" fill="url(#mu-skin)"/>'+
    '<path d="M'+(CX-27)+' 40 C'+(CX-28)+' 14 '+(CX-12)+' 6 '+CX+' 6 C'+(CX+14)+' 6 '+(CX+28)+' 16 '+(CX+27)+' 40 C'+(CX+20)+' 24 '+(CX+8)+' 19 '+CX+' 19 C'+(CX-12)+' 19 '+(CX-21)+' 26 '+(CX-27)+' 40Z" fill="#3a2c24"/>'+
    '<path d="M'+(CX-25)+' 34 C'+(CX-18)+' 28 '+(CX-12)+' 30 '+(CX-11)+' 40 C'+(CX-12)+' 50 '+(CX-20)+' 54 '+(CX-24)+' 48Z" fill="#d99a6c" opacity=".8"/>'+
    '<path d="M'+(CX+25)+' 34 C'+(CX+18)+' 28 '+(CX+12)+' 30 '+(CX+11)+' 40 C'+(CX+12)+' 50 '+(CX+20)+' 54 '+(CX+24)+' 48Z" fill="#d99a6c" opacity=".8"/>'+
    '<ellipse cx="'+(CX-11)+'" cy="46" rx="7" ry="5" fill="none" stroke="#a8434a" stroke-width="1.5" opacity=".75"/>'+
    '<ellipse cx="'+(CX+11)+'" cy="46" rx="7" ry="5" fill="none" stroke="#a8434a" stroke-width="1.5" opacity=".75"/>'+
    '<circle cx="'+(CX-11)+'" cy="46" r="2" fill="#37474f"/><circle cx="'+(CX+11)+'" cy="46" r="2" fill="#37474f"/>'+
    '<path d="M'+CX+' 48 C'+(CX-3)+' 56 '+(CX-3)+' 60 '+CX+' 62" fill="none" stroke="#a9744f" stroke-width="1.8"/>'+
    '<ellipse cx="'+CX+'" cy="70" rx="10" ry="5.4" fill="none" stroke="#a8434a" stroke-width="2.6"/>'+
    '<path d="M'+(CX-22)+' 58 C'+(CX-16)+' 72 '+(CX-8)+' 78 '+CX+' 78 C'+(CX+8)+' 78 '+(CX+16)+' 72 '+(CX+22)+' 58 L'+(CX+18)+' 78 C'+(CX+10)+' 86 '+(CX-10)+' 86 '+(CX-18)+' 78Z" '+M2+' opacity=".85"/>'+
    '<path d="M'+(CX-16)+' 82 L'+(CX-30)+' 112 L'+(CX-12)+' 116 L'+(CX-4)+' 90Z" '+M+'/>'+
    '<path d="M'+(CX+16)+' 82 L'+(CX+30)+' 112 L'+(CX+12)+' 116 L'+(CX+4)+' 90Z" '+M+'/>'+
    fibres(CX-14,86,CX-24,110,3,4)+fibres(CX+14,86,CX+24,110,3,4);
  // torso: trapezius, pectoralis major, serratus, rectus abdominis, obliques
  var torso='';
  [-1,1].forEach(function(s){
    torso+='<path d="M'+CX+' 88 L'+(CX+s*52)+' 104 L'+(CX+s*58)+' 122 L'+(CX+s*20)+' 118 L'+CX+' 106Z" '+M2+'/>'+ // trapezius
    '<path d="M'+CX+' 108 C'+(CX+s*30)+' 104 '+(CX+s*54)+' 114 '+(CX+s*58)+' 132 C'+(CX+s*60)+' 150 '+(CX+s*44)+' 164 '+(CX+s*22)+' 166 C'+(CX+s*8)+' 167 '+CX+' 162 '+CX+' 150Z" '+M+'/>'+ // pec major
    fibres(CX+s*6,116,CX+s*52,140,6,5.2)+
    '<path d="M'+(CX+s*40)+' 168 l14 6 l-4 10 l-13 -5Z M'+(CX+s*38)+' 186 l14 5 l-4 10 l-13 -4Z M'+(CX+s*36)+' 204 l13 4 l-4 10 l-12 -4Z" '+M2+'/>'+ // serratus
    '<path d="M'+(CX+s*24)+' 172 C'+(CX+s*46)+' 182 '+(CX+s*50)+' 214 '+(CX+s*42)+' 250 L'+(CX+s*24)+' 252 C'+(CX+s*30)+' 224 '+(CX+s*28)+' 196 '+(CX+s*24)+' 172Z" '+M2+'/>'+ // external oblique
    fibres(CX+s*44,186,CX+s*30,244,5,5);});
  for(i=0;i<3;i++){var ay=174+i*27;
    [-1,1].forEach(function(s){
      torso+='<path d="M'+CX+' '+ay+' L'+(CX+s*23)+' '+ay+' C'+(CX+s*26)+' '+(ay+12)+' '+(CX+s*24)+' '+(ay+22)+' '+(CX+s*20)+' '+(ay+25)+' L'+CX+' '+(ay+25)+'Z" '+M+'/>';});}
  torso+='<path d="M'+CX+' 170 L'+CX+' 256" stroke="#f3e2d8" stroke-width="3.4"/>'+
    '<path d="M'+(CX-24)+' 199 L'+(CX+24)+' 199 M'+(CX-24)+' 226 L'+(CX+24)+' 226" stroke="#f3e2d8" stroke-width="2.6" opacity=".85"/>'+
    '<path d="M'+(CX-24)+' 256 C'+(CX-10)+' 266 '+(CX+10)+' 266 '+(CX+24)+' 256 L'+(CX+20)+' 276 L'+(CX-20)+' 276Z" '+M2+'/>'+
    '<ellipse cx="'+CX+'" cy="240" rx="3.4" ry="5" fill="#7f1d24" opacity=".7"/>';
  // arms: deltoid, biceps, triceps hint, forearm flexors/extensors, hand
  function arm(s){
    var shx=CX+s*58,elx=CX+s*70,wrX=CX+s*64;
    var g='<path d="M'+(shx-s*16)+' 108 C'+(shx+s*14)+' 106 '+(shx+s*22)+' 128 '+(shx+s*16)+' 150 C'+(shx+s*6)+' 164 '+(shx-s*12)+' 162 '+(shx-s*18)+' 144 C'+(shx-s*22)+' 126 '+(shx-s*20)+' 112 '+(shx-s*16)+' 108Z" '+M+'/>'+
      fibres(shx-s*8,112,shx+s*10,152,6,5)+
      '<path d="M'+(shx-s*10)+' 150 C'+(elx-s*16)+' 172 '+(elx-s*14)+' 196 '+(elx-s*6)+' 212 L'+(elx+s*10)+' 210 C'+(elx+s*14)+' 188 '+(shx+s*14)+' 164 '+(shx+s*8)+' 150Z" '+M+'/>'+
      fibres(shx,156,elx,206,5,6)+
      '<path d="M'+(elx-s*8)+' 212 C'+(wrX-s*14)+' 236 '+(wrX-s*12)+' 262 '+(wrX-s*6)+' 284 L'+(wrX+s*8)+' 284 C'+(wrX+s*12)+' 256 '+(elx+s*12)+' 230 '+(elx+s*8)+' 212Z" '+M2+'/>'+
      fibres(elx,218,wrX,278,6,4.6)+
      '<path d="M'+(wrX-s*7)+' 284 L'+(wrX+s*9)+' 284 L'+(wrX+s*7)+' 296 L'+(wrX-s*5)+' 296Z" fill="#f3e2d8" stroke="#c9a68f"/>'+
      '<path d="M'+(wrX-s*8)+' 296 C'+(wrX-s*12)+' 314 '+(wrX-s*8)+' 330 '+(wrX-s*2)+' 336 L'+(wrX+s*10)+' 336 C'+(wrX+s*14)+' 322 '+(wrX+s*12)+' 306 '+(wrX+s*8)+' 296Z" fill="url(#mu-skin)" stroke="#a9744f"/>';
    for(k=0;k<4;k++){var fx=wrX+(k-1.5)*6;
      g+='<path d="M'+fx+' 334 L'+(fx+(k-1.5)*2)+' 352" stroke="#e3ac7e" stroke-width="5.4" stroke-linecap="round"/>';}
    g+='<path d="M'+(wrX-s*9)+' 312 L'+(wrX-s*18)+' 326" stroke="#e3ac7e" stroke-width="5.6" stroke-linecap="round"/>';
    return g;}
  // legs: hip, quadriceps, sartorius, adductors, shin, calf, foot
  function leg(s){
    var hx=CX+s*26,kx=CX+s*30,ax=CX+s*28;
    var g='<path d="M'+(CX+s*6)+' 272 L'+(hx+s*22)+' 278 C'+(hx+s*26)+' 306 '+(kx+s*20)+' 342 '+(kx+s*14)+' 372 L'+(kx-s*14)+' 372 C'+(hx-s*16)+' 340 '+(CX+s*2)+' 306 '+(CX+s*6)+' 272Z" '+M2+'/>'+
      '<path d="M'+(hx-s*4)+' 284 C'+(hx+s*14)+' 292 '+(kx+s*12)+' 330 '+(kx+s*6)+' 368 L'+(kx-s*10)+' 368 C'+(hx-s*14)+' 336 '+(hx-s*12)+' 306 '+(hx-s*4)+' 284Z" '+M+'/>'+
      fibres(hx+s*4,292,kx,362,6,6)+
      '<path d="M'+(CX+s*34)+' 282 C'+(CX+s*16)+' 318 '+(kx-s*6)+' 348 '+(kx-s*14)+' 374 L'+(kx-s*24)+' 368 C'+(kx-s*12)+' 338 '+(CX+s*8)+' 306 '+(CX+s*24)+' 278Z" fill="#c94f57" stroke="#7f1d24" stroke-width="1.2"/>'+
      '<ellipse cx="'+kx+'" cy="380" rx="11" ry="13" fill="#f3e2d8" stroke="#c9a68f"/>'+
      '<path d="M'+(kx-s*13)+' 392 C'+(ax-s*13)+' 420 '+(ax-s*11)+' 452 '+(ax-s*7)+' 476 L'+(ax+s*9)+' 476 C'+(ax+s*14)+' 446 '+(kx+s*15)+' 416 '+(kx+s*13)+' 392Z" '+M2+'/>'+
      '<path d="M'+(kx-s*10)+' 396 C'+(ax-s*9)+' 424 '+(ax-s*7)+' 452 '+(ax-s*4)+' 474 L'+(ax+s*2)+' 474 C'+(ax+s*1)+' 446 '+(kx-s*1)+' 418 '+(kx-s*2)+' 396Z" '+M+'/>'+
      fibres(kx-s*6,402,ax-s*2,468,4,4.4)+
      '<path d="M'+(ax-s*7)+' 476 L'+(ax+s*9)+' 476 L'+(ax+s*8)+' 488 L'+(ax-s*6)+' 488Z" fill="#f3e2d8" stroke="#c9a68f"/>'+
      '<path d="M'+(ax-s*8)+' 488 C'+(ax-s*12)+' 500 '+(ax-s*6)+' 508 '+(ax+s*4)+' 508 L'+(ax+s*20)+' 506 C'+(ax+s*24)+' 500 '+(ax+s*16)+' 492 '+(ax+s*8)+' 488Z" fill="url(#mu-skin)" stroke="#a9744f"/>';
    for(k=0;k<4;k++){g+='<circle cx="'+(ax+s*(10+k*5))+'" cy="504" r="3.4" fill="#e3ac7e" stroke="#a9744f" stroke-width=".8"/>';}
    return g;}
  var body=head+torso+arm(-1)+arm(1)+leg(-1)+leg(1);
  // ---- insets (right column) ----
  function insetPanel(y,n,bn,en){
    return panel(252,y,140,116)+badge(268,y+17,n)+labS(289,y+13,bn,en);}
  // cardiac: branching striated cells + intercalated discs
  var cardiac='';
  for(i=0;i<4;i++){var cy=88+i*17;
    cardiac+='<path d="M262 '+cy+' C292 '+(cy-8)+' 322 '+(cy+6)+' 352 '+(cy-3)+' C366 '+(cy-7)+' 380 '+(cy-2)+' 386 '+cy+
      ' L386 '+(cy+11)+' C356 '+(cy+17)+' 322 '+(cy+5)+' 292 '+(cy+14)+' C276 '+(cy+18)+' 264 '+(cy+14)+' 262 '+(cy+9)+'Z" '+M+'/>'+
      fibres(270,cy+4,380,cy+4,3,3.6)+
      '<ellipse cx="'+(300+i*22)+'" cy="'+(cy+5)+'" rx="8" ry="4.6" fill="#5b21b6" opacity=".85"/>';
    if(i<3){cardiac+='<path d="M'+(316+i*18)+' '+(cy+12)+' l7 6 l-7 6" fill="none" stroke="#263238" stroke-width="4"/>';}}
  cardiac+='<path d="M300 100 C296 116 298 132 306 146 M352 92 C356 108 354 126 346 142" fill="none" stroke="#7f1d24" stroke-width="2.4" opacity=".6"/>';
  // smooth: spindle cells in intestinal wall
  var smooth='<path d="M262 196 C292 186 322 204 352 194 C366 190 380 194 386 198 L386 214 C352 224 300 208 262 216Z" fill="#f2c9a4" stroke="#c98d5f"/>'+
    '<path d="M268 205 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0" fill="none" stroke="#c98d5f" stroke-width="2.4"/>';
  for(i=0;i<3;i++){var sy=228+i*16;
    for(k=0;k<3;k++){var sx=266+k*42+(i%2)*20;
      smooth+='<path d="M'+sx+' '+sy+' C'+(sx+16)+' '+(sy-8)+' '+(sx+34)+' '+(sy-8)+' '+(sx+46)+' '+sy+' C'+(sx+34)+' '+(sy+8)+' '+(sx+16)+' '+(sy+8)+' '+sx+' '+sy+'Z" fill="url(#mu-smooth)" stroke="#8e4585" stroke-width="1.2"/>'+
      '<ellipse cx="'+(sx+23)+'" cy="'+sy+'" rx="8" ry="3.8" fill="#5b21b6" opacity=".85"/>';}}
  // tendon: calf muscle -> Achilles tendon -> calcaneus (compact, inside panel)
  var tendon='<path d="M268 300 C258 318 260 338 274 348 C288 357 306 352 312 338 C318 322 310 302 296 296 C284 291 274 292 268 300Z" '+M+'/>'+
    fibres(282,300,292,344,6,5)+
    '<path d="M292 344 C306 350 320 352 334 350 L352 344 L356 356 L338 364 C322 366 306 362 294 354Z" fill="url(#mu-tendon)" stroke="#96835f" stroke-width="2.1"/>'+
    '<path d="M300 350 C316 356 334 355 350 350 M302 357 C318 361 334 360 348 356" fill="none" stroke="#d8cbb2" stroke-width="2.2"/>'+
    '<path d="M350 338 C364 336 376 344 378 354 C379 364 370 370 358 369 L348 366 C342 356 342 344 350 338Z" fill="url(#mu-bone)" stroke="#8a7a5c" stroke-width="1.4"/>'+
    anno(322,364,'Achilles · পেশি → হাড়','middle',12.5);
  // ligament: knee front, collateral + cruciate bands bone-to-bone
  var ligament='<path d="M282 386 L366 386 L360 424 C344 434 304 434 288 424Z" fill="url(#mu-bone)" stroke="#8a7a5c" stroke-width="1.5"/>'+
    '<circle cx="306" cy="424" r="17" fill="url(#mu-bone)" stroke="#8a7a5c" stroke-width="1.5"/>'+
    '<circle cx="342" cy="424" r="17" fill="url(#mu-bone)" stroke="#8a7a5c" stroke-width="1.5"/>'+
    '<path d="M288 446 L360 446 L364 486 L284 486Z" fill="url(#mu-bone)" stroke="#8a7a5c" stroke-width="1.5"/>'+
    '<path d="M292 446 C306 438 342 438 356 446 L354 456 C338 449 310 449 294 456Z" fill="#a8c8d8" stroke="#6d97ab"/>'+
    '<ellipse cx="324" cy="428" rx="10" ry="12" fill="#f3ead2" stroke="#8a7a5c" stroke-width="1.4" opacity=".55"/>'+
    '<path d="M312 420 L340 452 M340 420 L312 452" stroke="#c9a86a" stroke-width="10.5" stroke-linecap="round"/>'+
    '<path d="M312 420 L340 452 M340 420 L312 452" stroke="#a68f5f" stroke-width="1.5" fill="none"/>'+
    '<path d="M284 402 L288 462 M364 402 L360 462" stroke="#e8dcc0" stroke-width="9.5" stroke-linecap="round"/>'+
    '<path d="M284 402 L288 462 M364 402 L360 462" stroke="#a68f5f" stroke-width="1.5" fill="none"/>'+
    '';
  return svgOpen('Muscular system diagram')+
  '<defs>'+
  '<linearGradient id="mu-mus" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#d1545e"/><stop offset="55%" stop-color="#ad2f38"/><stop offset="100%" stop-color="#7c161e"/></linearGradient>'+
  '<linearGradient id="mu-mus2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#de8282"/><stop offset="60%" stop-color="#c04a50"/><stop offset="100%" stop-color="#933036"/></linearGradient>'+
  '<linearGradient id="mu-smooth" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e3a6c8"/><stop offset="100%" stop-color="#b5658f"/></linearGradient>'+
  '<linearGradient id="mu-tendon" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f7f1e2"/><stop offset="50%" stop-color="#fffdf6"/><stop offset="100%" stop-color="#e3d7bd"/></linearGradient>'+
  '<linearGradient id="mu-bone" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fbf4e0"/><stop offset="100%" stop-color="#dcc9a0"/></linearGradient>'+
  '<radialGradient id="mu-skin" cx="46%" cy="38%" r="75%"><stop offset="0%" stop-color="#f2c9a4"/><stop offset="100%" stop-color="#c98d5f"/></radialGradient>'+
  '</defs>'+
  '<ellipse cx="150" cy="512" rx="86" ry="6" fill="#e7dcc8"/>'+
  '<g class="svgPart" data-part="0">'+body+
    badge(24,28,1)+lab(46,24,'কঙ্কাল পেশি','Skeletal Muscle')+leader(50,54,118,128)+'</g>'+
  '<g class="anno">'+anno(42,140,'Deltoid','middle',12.5)+anno(34,190,'Biceps','middle',12.5)+
    anno(150,160,'Pectoralis major','middle',12.5)+anno(50,330,'Quadriceps','middle',12.5)+
    anno(150,320,'Sartorius','middle',12.5)+anno(52,440,'Tibialis','middle',12.5)+anno(52,456,'anterior','middle',12.5)+'</g>'+
  '<g class="svgPart" data-part="1">'+insetPanel(8,2,'হৃৎপেশি','Cardiac Muscle')+'<g transform="translate(0 -40)">'+cardiac+'</g>'+
    '<text x="322" y="118" text-anchor="middle" font-size="12" font-weight="600" fill="#607d8b" stroke="#fffdf8" stroke-width="3" style="'+FONT+';paint-order:stroke">Intercalated disc</text></g>'+
  '<g class="svgPart" data-part="2">'+insetPanel(132,3,'মসৃণ পেশি','Smooth Muscle')+'<g transform="translate(0 -34)">'+smooth+'</g>'+
    '<text x="322" y="242" text-anchor="middle" font-size="12" font-weight="600" fill="#607d8b" stroke="#fffdf8" stroke-width="3" style="'+FONT+';paint-order:stroke">মাকু আকৃতির কোষ · অন্ত্রের দেয়াল</text></g>'+
  '<g class="svgPart" data-part="3">'+insetPanel(256,4,'টেন্ডন','Tendon')+tendon+'</g>'+
  '<g class="svgPart" data-part="4">'+panel(252,380,140,132)+badge(268,397,5)+labS(289,393,'লিগামেন্ট','Ligament')+
    '<g transform="translate(58 84) scale(0.82)">'+ligament+'</g>'+
    '<text x="322" y="502" text-anchor="middle" font-size="12" font-weight="600" fill="#607d8b" stroke="#fffdf8" stroke-width="3" style="'+FONT+';paint-order:stroke">হাড়–হাড় বাঁধন (হাঁটু)</text></g>'+
  '</svg>';
}

window.LAB2D = window.LAB2D || {};
window.LAB2D.cpr = cprSVG;
window.LAB2D.cell = cellSVG;
window.LAB2D.skin = skinSVG;
window.LAB2D.skeletal = skeletalSVG;
window.LAB2D.muscular = muscularSVG;
})();
