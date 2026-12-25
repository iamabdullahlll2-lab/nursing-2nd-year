const D=window.NURSING_DATA;
const $=s=>document.querySelector(s);
let state=JSON.parse(localStorage.getItem('nursing2State')||'{"done":{},"mistakes":[],"score":0,"bookmarks":{},"dark":false}');
let view={name:'home'}, sqCourse='সব', practiceIndex=0, practiceAnswer=null, tfAnswers={}, flashFlip=false, modelId='heart', partIndex=0, rotate=0, qYear='সব', qCourse='সব';
function save(){localStorage.setItem('nursing2State',JSON.stringify(state));document.body.classList.toggle('dark',!!state.dark)}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function course(id){return D.courses.find(c=>c.id===id)}
function totalUnits(){return D.courses.reduce((a,c)=>a+c.units.length,0)}
function doneCount(){return Object.keys(state.done).length}
function go(name,extra={}){view={name,...extra};practiceAnswer=null;tfAnswers={};flashFlip=false;if(name==='lesson')state.lastLesson={course:extra.course,unit:extra.unit};render();if(!(name==='tools'&&extra.tool))window.scrollTo({top:0,behavior:'smooth'})}
function header(){return `<div class="top"><div class="brand"><div class="mark">+</div><div><b>Nursing 2nd Year</b><span class="muted">Diploma in Nursing Science & Midwifery · BNMC 2024–25</span></div></div><div class="row"><span class="score">Score ${state.score}</span><button class="iconBtn" onclick="toggleDark()">${state.dark?'Light':'Dark'} Mode</button></div></div>`}
function toggleDark(){state.dark=!state.dark;save();render()}
function home(){
 const pct=Math.round(doneCount()/totalUnits()*100);
 return `${header()}
 <section class="hero"><span class="heroBadge">🩺 Diploma in Nursing · ২য় বর্ষ · BNMC</span><h1>বই ছাড়াই বুঝে বুঝে<br>পুরো ২য় বর্ষ শেষ করো</h1><p>৫টি বইয়ের প্রতিটি ইউনিট বাংলায় সহজ পাঠ, Anatomy Lab, Exercise, Practice আর ২০২১–২০২৫ সালের Question Bank অনুশীলনের ব্যবস্থা এক অ্যাপে।</p>
 <div class="stats"><div class="stat"><b>৫</b><span>বই / কোর্স</span></div><div class="stat"><b>${totalUnits()}</b><span>সিলেবাস ইউনিট</span></div><div class="stat"><b>১০০০</b><span>মোট নম্বর</span></div><div class="stat"><b>১৪টি</b><span>Anatomy Diagram</span></div></div></section>
 <input class="search" placeholder="খুঁজো: Diabetes, CPR, EPI, Insulin, Pharmacology..." oninput="searchUnits(this.value)">
 <div id="searchResults"></div>
 <div class="card"><b>তোমার অগ্রগতি: ${doneCount()} / ${totalUnits()} ইউনিট (${pct}%)</b><div class="bar"><i style="width:${pct}%"></i></div><span class="muted">প্রতিদিন ২টি ইউনিট পড়ে সঙ্গে সঙ্গে অনুশীলন করলে পড়া মনে থাকবে, বোরিংও লাগবে না।</span></div>
 <h2 class="sectionTitle">তোমার ৫টি বই</h2><div class="grid">${D.courses.map(c=>`<button class="book" style="background:${c.color}" onclick="go('course',{course:'${c.id}'})"><span class="ic">${c.short}</span><b>${c.name}</b><span>${c.code} · ${c.bn}<br>${c.units.length} ইউনিট · ${c.marks} নম্বর · ${c.hours} ঘণ্টা</span></button>`).join('')}</div>
 <h2 class="sectionTitle">Anatomy Lab</h2><div class="grid3">${D.models.map(m=>`<button class="tile" style="background:${m.color}" onclick="openModel('${m.id}')">${m.name}<small>${m.bn} · অংশ ধরে ধরে শেখো</small></button>`).join('')}</div>
 <h2 class="sectionTitle">Experiment ও Lab Practice</h2><div class="card" style="background:linear-gradient(120deg,#0f766e,#2563eb);color:#fff"><b>সব Lab Experiment বিস্তারিত ধাপে ধাপে</b><p style="line-height:1.75">উদ্দেশ্য, প্রয়োজনীয় জিনিস, procedure-এর ধাপ ও সতর্কতা—প্রতিটি experiment আলাদা করে দেওয়া আছে।</p><button class="btn green" onclick="go('experiments')">Experiment Lab খোলো</button></div>
 <h2 class="sectionTitle">Exercise ও Practice</h2><div class="grid3">
 ${[['MCQ','True/False + Best Answer','#0f766e','mcq'],['SQ Practice','৫ নম্বরের উত্তর','#0891b2','sq'],['EQ Practice','১০ নম্বরের বড় উত্তর','#2563eb','eq'],['Viva','মৌখিক প্রশ্ন','#059669','viva'],['Flashcard','দ্রুত রিভিশন','#65a30d','flash'],['Exam Mode','সময় ধরে মডেল টেস্ট','#e11d48','exam']].map(x=>`<button class="tile" style="background:${x[2]}" onclick="go('practice',{mode:'${x[3]}'})">${x[0]}<small>${x[1]}</small></button>`).join('')}</div>
 <h2 class="sectionTitle">Question Bank ২০২১–২০২৫</h2><div class="card" style="background:linear-gradient(120deg,#042f2e,#0f766e,#0369a1);color:#fff"><b>বছর ও বিষয় ধরে প্রশ্ন অনুশীলন</b><p style="line-height:1.75">প্রতিটি প্রশ্নে উত্তর থাকবে। MCQ True/False-এর প্রতিটি অপশনের বাংলা ব্যাখ্যা থাকবে। আসল প্রশ্ন যাচাই করা হলে বছরসহ ট্যাগ থাকবে, অনুশীলন প্রশ্নে আলাদা ট্যাগ থাকবে।</p><button class="btn green" onclick="go('qbank')">Question Bank খোলো</button></div>
 <h2 class="sectionTitle">আরও সুবিধা</h2><div class="grid3">
 ${[['Routine','পড়ার রুটিন','routine'],['Suggestion','গুরুত্বপূর্ণ টপিক','suggestion'],['Normal Values','স্বাভাবিক মান','normal'],['Abbreviation','সংক্ষেপের পূর্ণরূপ','abbr'],['Dose Calculator','ওষুধের হিসাব','dose'],['BMI Calculator','পুষ্টির হিসাব','bmi'],['Mistake Notebook','ভুলগুলো আবার পড়ো','mistakes']].map(x=>`<button class="tile" style="background:linear-gradient(135deg,#0f766e,#155e75)" onclick="go('tools',{tool:'${x[2]}'})">${x[0]}<small>${x[1]}</small></button>`).join('')}</div>`;
}
function searchUnits(q){q=q.trim().toLowerCase();const box=$('#searchResults');if(!q){box.innerHTML='';return}let hits=[];D.courses.forEach(c=>c.units.forEach((u,i)=>{if((c.name+' '+u).toLowerCase().includes(q))hits.push({c,u,i})}));box.innerHTML=hits.length?`<div class="card"><b>খোঁজার ফলাফল</b>${hits.slice(0,12).map(h=>`<button class="unit" onclick="go('lesson',{course:'${h.c.id}',unit:${h.i}})"><span class="num" style="background:${h.c.solid}">${h.i+1}</span><span><b>${esc(h.u)}</b><br><span class="muted">${h.c.name}</span></span></button>`).join('')}</div>`:`<div class="card">কিছু পাওয়া যায়নি। অন্য শব্দ দিয়ে খুঁজো।</div>`}
function courseView(){const c=course(view.course);return `${header()}<button class="btn secondary" onclick="go('home')">← হোম</button>
<section class="hero" style="background:${c.color};margin-top:14px"><h1>${c.name}</h1><p>${c.code} · ${c.bn} · ${c.units.length} ইউনিট · ${c.marks} নম্বর · ${c.hours} ঘণ্টা</p></section>
<h2 class="sectionTitle">সব ইউনিট</h2>${c.units.map((u,i)=>`<button class="unit" onclick="go('lesson',{course:'${c.id}',unit:${i}})"><span class="num" style="background:${c.solid}">${i+1}</span><span><b>${esc(u)}</b><br><span class="muted">${state.done[c.id+'-'+i]?'সম্পন্ন ✓':'পড়া বাকি'} · বাংলা পাঠ · Exercise · Viva</span></span></button>`).join('')}`}
function lessonView(){const c=course(view.course),i=view.unit,u=c.units[i],key=c.id+'-'+i;
 return `${header()}<div class="row"><button class="btn secondary" onclick="go('course',{course:'${c.id}'})">← সব ইউনিট</button><button class="btn secondary" onclick="toggleBookmark('${key}')">${state.bookmarks[key]?'Bookmark করা ✓':'Bookmark'}</button><button class="btn" onclick="speakLesson()">Voice-এ শোনো</button></div>
 <article class="panel lesson bookPage" style="margin-top:14px"><div class="chapterBanner"><span>${c.name}</span><b>${c.code} · অধ্যায় ${i+1}</b></div><h1>${esc(u)}</h1><p class="muted">${c.bn} · Diploma in Nursing Science & Midwifery · ২য় বর্ষ</p><hr class="bookRule">
 <div class="callout"><b>এই পাঠে যা শিখবে:</b> এই ইউনিটের মূল ধারণা, গুরুত্বপূর্ণ শব্দ, রোগী/সমাজের ক্ষেত্রে নার্সের ভূমিকা, পরীক্ষায় আসার মতো পয়েন্ট এবং SQ/EQ/Viva-র জন্য গোছানো উত্তর তৈরির কাঠামো।</div>
 ${detailedLesson(c,i)}
 <h2>সহজ বাংলায় বুঝে নাও</h2><p><b>${esc(u)}</b> পড়ার সময় প্রথমে বুঝতে হবে বিষয়টি কী, কেন গুরুত্বপূর্ণ, কার ক্ষেত্রে প্রয়োগ হয় এবং নার্স হিসেবে তোমার দায়িত্ব কী। শুধু মুখস্থ না করে ঘটনার ধারাবাহিকতা বুঝলে MCQ, SQ, EQ ও Viva—সব জায়গায় উত্তর করা সহজ হয়।</p>
 <p>পড়ার কৌশল হবে চার ধাপে: <b>১) সংজ্ঞা ও মূল ধারণা, ২) কারণ ও লক্ষণ/বৈশিষ্ট্য, ৩) পরীক্ষা-নিরীক্ষা ও ব্যবস্থাপনা, ৪) Nursing care ও health education।</b> প্রতিটি ধাপ আলাদা করে মনে রাখলে বড় উত্তরও গুছিয়ে লেখা যায়।</p>
 <h2>মনে রাখার কাঠামো</h2><ul><li><b>Definition:</b> এক লাইনে সহজ সংজ্ঞা।</li><li><b>Causes / Risk factors:</b> কেন হয় বা কারা ঝুঁকিতে থাকে।</li><li><b>Signs and symptoms:</b> কী দেখে বোঝা যাবে।</li><li><b>Investigations:</b> কোন পরীক্ষা দরকার।</li><li><b>Management:</b> চিকিৎসা ও সাধারণ ব্যবস্থাপনা।</li><li><b>Nursing care:</b> assessment, monitoring, medicine, comfort, safety ও health education।</li><li><b>Complications:</b> অবহেলা করলে কী ক্ষতি হতে পারে।</li><li><b>Prevention:</b> প্রতিরোধের উপায়।</li></ul>
 <h2>Nursing care-এর সাধারণ ধাপ</h2><ol><li>রোগীর অবস্থা assessment করো: vital signs, pain, breathing, consciousness ও প্রধান অভিযোগ।</li><li>সমস্যা অনুযায়ী nursing diagnosis ঠিক করো।</li><li>Care plan অনুযায়ী ওষুধ, পর্যবেক্ষণ, অবস্থান, খাবার ও নিরাপত্তা নিশ্চিত করো।</li><li>পরিবারকে সহজ ভাষায় বুঝিয়ে দাও কী করতে হবে ও কোন লক্ষণ দেখলে দ্রুত জানাতে হবে।</li><li>সব পর্যবেক্ষণ ও কাজ সঠিকভাবে record করো।</li></ol>
 <div class="callout danger"><b>সতর্কতা:</b> শ্বাসকষ্ট, বুকব্যথা, অজ্ঞান ভাব, অতিরিক্ত রক্তপাত, তীব্র ব্যথা বা vital signs-এর বড় পরিবর্তন দেখলে দেরি না করে senior nurse/doctor-কে জানাতে হবে।</div>
 <h2>পরীক্ষার জন্য গুরুত্বপূর্ণ</h2><ul><li>MCQ-র জন্য সংজ্ঞা, স্বাভাবিক মান, কারণ ও জটিলতা মনে রাখো।</li><li>SQ-র জন্য ৫টি পয়েন্টে ছোট উত্তর সাজাও।</li><li>EQ-র জন্য Definition → Causes → Features → Investigation → Management → Nursing care এই ক্রম ব্যবহার করো।</li><li>Viva-র জন্য এক লাইনের উত্তর ও একটি উদাহরণ তৈরি রাখো।</li></ul>
 <h2>নিজেকে যাচাই করো</h2><p><b>SQ:</b> ${esc(u)} সম্পর্কে সংক্ষেপে লেখো।<br><b>EQ:</b> ${esc(u)}-এর কারণ, লক্ষণ, ব্যবস্থাপনা ও nursing care বিস্তারিত আলোচনা করো।<br><b>Viva:</b> এই ইউনিটের সবচেয়ে গুরুত্বপূর্ণ একটি পয়েন্ট বলো।</p>
 <div class="row"><button class="btn green" onclick="markDone('${key}')">এই ইউনিট শেষ করেছি</button><button class="btn" onclick="go('practice',{mode:'mcq'})">Exercise করো</button>${i+1<c.units.length?`<button class="btn secondary" onclick="go('lesson',{course:'${c.id}',unit:${i+1}})">পরের ইউনিট →</button>`:''}</div>
 </article>`}

function detailedLesson(c,i){
 const L=(c.id==='med'&&window.MED_LESSONS&&window.MED_LESSONS[i])||(window.LESSONS&&window.LESSONS[c.id]&&window.LESSONS[c.id][i]); if(!L) return '';
 return `<div class="callout good"><b>বিস্তারিত পাঠ:</b> ${esc(L.intro)}</div>`+
 L.sections.map((sec,n)=>`<h2><span class="secNo">${n+1}</span>${esc(sec[0])}</h2><p>${esc(sec[1])}</p>`).join('')+
 `<h2>মূল পয়েন্ট</h2><ul>${L.keyPoints.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`+
 `<h2>Nursing Care</h2><ol>${L.nursingCare.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`+
 `<h2>কঠিন শব্দের বাংলা অর্থ</h2><table>${L.vocab.map(v=>`<tr><td><b>${esc(v[0])}</b></td><td>${esc(v[1])}</td></tr>`).join('')}</table>`+
 `<h2>পরীক্ষার পয়েন্ট</h2><ul>${L.examPoints.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`+
 `<h2>অনুশীলন প্রশ্ন</h2><p><b>SQ:</b> ${esc(L.sq)}<br><b>EQ:</b> ${esc(L.eq)}</p>`+
 `<h2>Viva প্রশ্নোত্তর</h2>${L.viva.map(v=>`<p><b>প্রশ্ন:</b> ${esc(v[0])}<br><b>উত্তর:</b> ${esc(v[1])}</p>`).join('')}`;
}

function toggleBookmark(k){state.bookmarks[k]=!state.bookmarks[k];save();render()}
function markDone(k){if(!state.done[k]){state.done[k]=true;state.score+=20}save();render()}
function speakLesson(){const text=document.querySelector('.lesson')?.innerText||'';speechSynthesis.cancel();const utter=new SpeechSynthesisUtterance(text.slice(0,3500));utter.lang='bn-BD';utter.rate=.92;speechSynthesis.speak(utter)}
let quizTarget=null;
function openModel(id){modelId=id;partIndex=0;rotate=0;quizTarget=null;go('lab')}
function is2D(id){return !!(window.LAB2D&&window.LAB2D[id])}
function labPanelHTML(){const m=D.models.find(x=>x.id===modelId),p=m.parts[partIndex];
 const pct=Math.round((partIndex+1)/m.parts.length*100);
 return `<span class="score">ধাপ ${partIndex+1} / ${m.parts.length}</span>
 <div style="height:10px;background:#e5e7eb;border-radius:999px;margin:10px 0 4px;overflow:hidden"><div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#0f766e,#22c55e);border-radius:999px;transition:width .3s"></div></div>
 <div style="display:flex;gap:6px;margin:8px 0">${m.parts.map((x,i)=>`<button aria-label="ধাপ ${i+1}" onclick="selectPart(${i})" style="flex:1;height:26px;border:0;border-radius:999px;font-weight:800;font-size:12px;background:${i===partIndex?'#0f766e':i<partIndex?'#99f6e4':'#e5e7eb'};color:${i===partIndex?'#fff':'#374151'}">${i+1}</button>`).join('')}</div>
 <h2 style="margin:6px 0 2px">${partIndex+1}. ${esc(p[0])}</h2><b style="font-size:18px">${esc(p[1])}</b>
 <p style="line-height:1.85;font-size:17px">${esc(p[2])}</p>
 <div class="callout"><b>পরীক্ষার পয়েন্ট:</b> ${esc(p[3])}</div>
 <div class="row" style="margin-top:14px"><button class="btn secondary" onclick="selectPart(${partIndex-1})">← আগের ধাপ</button><button class="btn" onclick="selectPart(${partIndex+1})">${partIndex===m.parts.length-1?'আবার শুরু থেকে ↺':'পরের ধাপ →'}</button><button class="btn green" onclick="quizPart()">Quiz Mode</button></div>
 <div id="quizMsg" style="margin-top:12px;line-height:1.7"></div>`}
function labView(){const m=D.models.find(x=>x.id===modelId);
 const stage=`<div class="modelBox" style="min-height:0;padding:10px 10px 58px"><div id="svgStage" style="width:100%;max-width:430px;overflow:hidden;touch-action:none;cursor:grab"><div id="svgZoom" style="transform-origin:0 0">${window.LAB2D[modelId]()}</div></div>
 <div style="position:absolute;right:10px;bottom:44px;display:flex;gap:6px">
 <button aria-label="Zoom in" onclick="labZoom(1.3)" style="width:38px;height:38px;border:0;border-radius:12px;background:rgba(15,118,110,.92);color:#fff;font-size:20px;font-weight:800">+</button>
 <button aria-label="Zoom out" onclick="labZoom(0.77)" style="width:38px;height:38px;border:0;border-radius:12px;background:rgba(15,118,110,.92);color:#fff;font-size:20px;font-weight:800">−</button>
 <button aria-label="Reset zoom" onclick="labZoom(0)" style="height:38px;border:0;border-radius:12px;background:rgba(15,118,110,.92);color:#fff;font-size:13px;font-weight:800;padding:0 10px">Reset</button></div>
 <span class="modelHint">👆 নম্বর/অংশে ট্যাপ করো · টেনে সরাও, +/− zoom</span></div>`;
 return `${header()}<h1>Anatomy Lab</h1><p class="muted">Textbook-মানের লেবেলযুক্ত ডায়াগ্রাম — হাতে ধরে ধরে পড়ো: <b>পরের ধাপ</b> চাপলে একে একে অংশ হাইলাইট হবে আর সহজ বাংলায় ব্যাখ্যা আসবে। ডায়াগ্রামের অংশে সরাসরি ট্যাপও করতে পারো, বড় করে দেখতে zoom করো।</p>
 <div class="chips scroll">${D.models.map(x=>`<button class="chip ${x.id===modelId?'active':''}" onclick="openModel('${x.id}')">${x.name}</button>`).join('')}</div>
 <div class="modelStage">${stage}
 <div class="panel" id="labPanel">${labPanelHTML()}</div></div>
 <h2 class="sectionTitle">সব অংশ</h2><div class="grid3" id="labTiles">${m.parts.map((x,i)=>`<button class="tile" data-tile="${i}" style="background:${i===partIndex?'#0f766e':m.color}" onclick="selectPart(${i})">${i+1}. ${esc(x[0])}<small>${esc(x[1])}</small></button>`).join('')}</div>`}
let labScale=1,labX=0,labY=0;
function labApplyZoom(){const z=document.getElementById('svgZoom');if(z)z.style.transform=`translate(${labX}px,${labY}px) scale(${labScale})`}
function labZoom(f){if(f===0){labScale=1;labX=0;labY=0}else{labScale=Math.min(4,Math.max(1,labScale*f));if(labScale===1){labX=0;labY=0}}labApplyZoom()}
function labInitPan(){const st=document.getElementById('svgStage');if(!st)return;labScale=1;labX=0;labY=0;labApplyZoom();
 let drag=null,moved=false;
 st.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,lx:labX,ly:labY};moved=false;st.setPointerCapture(e.pointerId)});
 st.addEventListener('pointermove',e=>{if(!drag||labScale<=1)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>6)moved=true;labX=drag.lx+dx;labY=drag.ly+dy;labApplyZoom()});
 st.addEventListener('pointerup',e=>{const wasDrag=moved;drag=null;
  if(!wasDrag){const el=document.elementFromPoint(e.clientX,e.clientY);const g=el&&el.closest?el.closest('.svgPart,.labHit'):null;
   if(g)selectPart(+g.dataset.part)}});
 st.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
 st.addEventListener('wheel',e=>{e.preventDefault();labZoom(e.deltaY<0?1.15:0.87)},{passive:false});}
function labAddHits(){const svg=document.querySelector('#svgStage svg');if(!svg)return;
 const NS='http://www.w3.org/2000/svg';const layer=document.createElementNS(NS,'g');layer.setAttribute('class','labHits');
 const seen={};
 document.querySelectorAll('#svgStage .svgPart').forEach(g=>{
  const part=g.dataset.part;if(seen[part])return;seen[part]=1;
  const c=g.querySelector('.svgBadge circle');if(!c)return;
  const hit=document.createElementNS(NS,'circle');
  hit.setAttribute('cx',c.getAttribute('cx'));hit.setAttribute('cy',c.getAttribute('cy'));
  hit.setAttribute('r','34');hit.setAttribute('class','labHit');hit.dataset.part=part;
  layer.appendChild(hit);});
 svg.appendChild(layer);}
function refreshLabHighlight(){const m=D.models.find(x=>x.id===modelId);
 document.querySelectorAll('#labTiles .tile').forEach((t,i)=>{t.style.background=i===partIndex?'#0f766e':m.color});
 {document.querySelectorAll('#svgStage .svgPart').forEach(g=>{const on=+g.dataset.part===partIndex;g.classList.toggle('on',on);g.classList.toggle('dim',!on)})}
 }
function selectPart(i){const m=D.models.find(x=>x.id===modelId);partIndex=(i+m.parts.length)%m.parts.length;
 const panel=document.getElementById('labPanel');
 if(view.name!=='lab'||!panel){render();return}
 panel.innerHTML=labPanelHTML();refreshLabHighlight();
 if(quizTarget!==null){const q=document.getElementById('quizMsg');
  if(partIndex===quizTarget){q.innerHTML=`<div class="callout good">✅ ঠিক ধরেছ! এটাই <b>${esc(m.parts[quizTarget][1])}</b>।</div>`;quizTarget=null}
  else q.innerHTML=`<div class="callout danger">❌ এটা ${esc(m.parts[partIndex][1])}। আবার খুঁজো: <b>${esc(m.parts[quizTarget][1])}</b> কোন নম্বর অংশ?</div>`}}
function quizPart(){const m=D.models.find(x=>x.id===modelId);quizTarget=Math.floor(Math.random()*m.parts.length);
 const q=document.getElementById('quizMsg');if(q)q.innerHTML=`<div class="callout">🎯 নিজে খুঁজে বের করো: <b>${esc(m.parts[quizTarget][1])} (${esc(m.parts[quizTarget][0])})</b> কোন নম্বর অংশ? মডেলে বা নিচের তালিকায় ওই অংশে ট্যাপ করো।</div>`}
function practiceView(){const mode=view.mode||'mcq';
 if(mode==='flash'){const cards=[['CPR-এর গতি','প্রাপ্তবয়স্কে মিনিটে ১০০–১২০ বার chest compression'],['Normal pulse','৬০–১০০/min'],['PHC','Primary Health Care — সবার জন্য সহজলভ্য স্বাস্থ্যসেবা'],['ORS','ডায়রিয়ায় dehydration প্রতিরোধ করে'],['Five Rights','Right patient, drug, dose, route, time']];const card=cards[practiceIndex%cards.length];
 return `${header()}<h1>Flashcard</h1><div class="panel flash" onclick="flashFlip=!flashFlip;render()">${flashFlip?esc(card[1]):esc(card[0])}<br><span class="muted">ট্যাপ করলে উল্টো পাশ দেখাবে</span></div><div class="row" style="margin-top:14px"><button class="btn" onclick="practiceIndex++;flashFlip=false;render()">পরের কার্ড</button></div>`}
 if(['sq','eq'].includes(mode)){const type=mode.toUpperCase();const title=mode==='sq'?'SQ Practice (৫ নম্বর)':'EQ Practice (১০ নম্বর)';
 const list=(window.SQEQ||[]).filter(x=>x.type===type&&(sqCourse==='সব'||x.course===sqCourse));
 return `${header()}<h1>${title}</h1><p class="muted">আসল BNMC পরীক্ষায় আসা টপিক, বছরসহ। টপিকে ট্যাপ করলে মডেল উত্তরের কাঠামো খুলবে — আগে নিজে মনে মনে সাজাও, তারপর মিলিয়ে নাও।</p>
 <div class="chips"><button class="chip ${sqCourse==='সব'?'active':''}" onclick="sqCourse='সব';render()">সব বিষয়</button>${D.courses.map(c=>`<button class="chip ${sqCourse===c.id?'active':''}" onclick="sqCourse='${c.id}';render()">${c.name}</button>`).join('')}</div>
 ${list.map((x,i)=>`<div class="panel" style="margin-bottom:12px"><span class="score">${esc(x.exam||x.year)} · ${type} · ${course(x.course).name}</span><h2 style="line-height:1.6">${esc(x.topic)}</h2><button class="btn" onclick="const el=document.getElementById('sqeq${i}');el.style.display=el.style.display==='block'?'none':'block'">মডেল উত্তরের কাঠামো দেখো</button><div id="sqeq${i}" style="display:none;line-height:1.85;margin-top:14px"><ol>${x.points.map(pt=>`<li>${esc(pt)}</li>`).join('')}</ol></div></div>`).join('')||'<div class="card">এই বিষয়ের প্রশ্ন এখনো যোগ হয়নি।</div>'}`}
 if(mode==='viva'){return `${header()}<h1>Viva Practice</h1><div class="panel"><p><b>প্রশ্ন:</b> Diabetes Mellitus-এর লক্ষণ, জটিলতা ও nursing care বলো।</p><button class="btn" onclick="document.getElementById('modelAns').style.display='block'">মডেল উত্তর দেখো</button><div id="modelAns" style="display:none;line-height:1.85;margin-top:16px"><ol><li>Definition: Insulin-এর ঘাটতি বা কার্যকারিতা কমে রক্তে glucose বেড়ে যাওয়া।</li><li>লক্ষণ: বেশি পিপাসা, বেশি প্রস্রাব, ওজন কমা, দুর্বলতা, ক্ষত শুকাতে দেরি।</li><li>জটিলতা: hypoglycemia, ketoacidosis, kidney, eye, nerve ও foot সমস্যা।</li><li>Nursing care: blood sugar monitoring, ওষুধ/insulin, diet, exercise, foot care, health education।</li></ol><p class="muted">প্রতিটি ইউনিটের পাঠের শেষেও ৩টি করে Viva প্রশ্নোত্তর আছে।</p></div></div>`}
 const q=D.questions[practiceIndex%D.questions.length];return questionCard(q,mode==='exam'?'Exam Mode':'MCQ Practice')}
function questionCard(q,title){const c=course(q.course);let body='';
 if(q.tf){body=q.options.map((o,i)=>{const chosen=tfAnswers[i];const cls=chosen===undefined?'':(chosen===q.tf[i]?'right':'wrong');return `<div class="panel" style="margin-top:10px"><b>${'কখগঘঙ'[i]}. ${esc(o)}</b><div class="row" style="margin-top:10px"><button class="btn ${cls==='right'&&chosen===true?'green':'secondary'}" onclick="answerTF('${q.id}',${i},true)">True</button><button class="btn ${cls==='right'&&chosen===false?'green':'secondary'}" onclick="answerTF('${q.id}',${i},false)">False</button></div>${chosen!==undefined?`<p style="line-height:1.75">${esc(q.explain[i])}</p>`:''}</div>`}).join('')}
 else{body=q.options.map((o,i)=>`<button class="option ${practiceAnswer!==null?(i===q.answer?'right':i===practiceAnswer?'wrong':''):''}" onclick="answerMCQ('${q.id}',${i})">${'কখগঘ'[i]}. ${esc(o)}</button>`).join('')+(practiceAnswer!==null?`<div class="callout ${practiceAnswer===q.answer?'good':'danger'}" style="margin-top:14px">${practiceAnswer===q.answer?'ঠিক হয়েছে।':'ভুল হয়েছে, সঠিক উত্তরটি সবুজ রঙে দেখানো হয়েছে।'}<br>${q.explain.map((e,i)=>`<b>${'কখগঘ'[i]}:</b> ${esc(e)}`).join('<br>')}</div>`:'')}
 return `${header()}<h1>${title}</h1><div class="panel"><span class="score">${esc(q.exam||q.year)} · ${esc(q.type)} · ${c.name}</span><h2 style="line-height:1.6">${esc(q.q)}</h2>${body}<div class="row" style="margin-top:16px"><button class="btn" onclick="practiceIndex++;practiceAnswer=null;tfAnswers={};render()">পরের প্রশ্ন</button></div></div>`}
function answerMCQ(id,i){const q=D.questions.find(x=>x.id===id);practiceAnswer=i;if(i===q.answer)state.score+=10;else if(!state.mistakes.includes(id))state.mistakes.push(id);save();render()}
function answerTF(id,i,val){const q=D.questions.find(x=>x.id===id);tfAnswers[i]=val;if(val===q.tf[i])state.score+=2;else if(!state.mistakes.includes(id))state.mistakes.push(id);save();render()}
function qbankView(){const years=['সব','2021','2022','2023','2024','2025'];
 const list=D.questions.filter(q=>(qYear==='সব'||q.year===qYear)&&(qCourse==='সব'||q.course===qCourse));
 return `${header()}<h1>Question Bank ২০২১–২০২৫</h1><p class="muted">বছর ও বিষয় বেছে অনুশীলন করো। যাচাই করা আসল প্রশ্নে বছরসহ ট্যাগ থাকবে; যাচাই না হওয়া প্রশ্নে “অনুশীলন প্রশ্ন” লেখা থাকবে।</p>
 <div class="chips">${years.map(y=>`<button class="chip ${qYear===y?'active':''}" onclick="qYear='${y}';render()">${y}</button>`).join('')}</div>
 <div class="chips"><button class="chip ${qCourse==='সব'?'active':''}" onclick="qCourse='সব';render()">সব বিষয়</button>${D.courses.map(c=>`<button class="chip ${qCourse===c.id?'active':''}" onclick="qCourse='${c.id}';render()">${c.name}</button>`).join('')}</div>
 ${list.length?list.map(q=>`<button class="unit" onclick="openQuestion('${q.id}')"><span class="num" style="background:${course(q.course).solid}">?</span><span><b>${esc(q.q)}</b><br><span class="muted">${esc(q.exam||q.year)} · ${esc(q.type)} · ${course(q.course).name} · উত্তর ও ব্যাখ্যাসহ</span></span></button>`).join(''):`<div class="card">এই বছরের যাচাই করা প্রশ্ন এখনো যোগ হয়নি। ভুয়া ট্যাগ না দিয়ে যাচাই শেষে এখানে যোগ করা হবে। আপাতত “সব” বেছে অনুশীলন প্রশ্নগুলো করো।</div>`}`}
function openQuestion(id){practiceIndex=D.questions.findIndex(q=>q.id===id);go('practice',{mode:'mcq'})}

function experimentsView(){return `${header()}<h1>Experiment ও Lab Practice</h1><p class="muted">প্রতিটি experiment-এর উদ্দেশ্য, প্রয়োজনীয় জিনিস, ধাপে ধাপে procedure ও সতর্কতা।</p>`+
 window.EXPERIMENTS.map((e,i)=>`<div class="panel" style="margin-bottom:14px"><span class="score">${esc(e.unit)}</span><h2>${i+1}. ${esc(e.title)}</h2><p><b>উদ্দেশ্য:</b> ${esc(e.aim)}</p><h3>প্রয়োজনীয় জিনিস</h3><ul>${e.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h3>ধাপে ধাপে procedure</h3><ol>${e.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><div class="callout danger"><b>সতর্কতা:</b><ul>${e.caution.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>`).join('')}

let deferredInstall=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;const b=document.getElementById('installBtn');if(b){b.disabled=false;b.textContent='📲 অ্যাপ ইনস্টল করো'}const m=document.getElementById('installMsg');if(m)m.textContent='ইনস্টল করা যাবে — বোতামে চাপ দাও।';setTimeout(()=>showInstallBanner(false),1200)});
window.addEventListener('appinstalled',()=>{deferredInstall=null;try{localStorage.setItem('nursingInstallDone','1')}catch(e){}hideInstallBanner();const m=document.getElementById('installMsg');if(m)m.textContent='✅ অ্যাপ ইনস্টল হয়ে গেছে। এখন অফলাইনেও চলবে।'});
function installApp(){const m=document.getElementById('installMsg');
 if(deferredInstall){deferredInstall.prompt();deferredInstall.userChoice.then(r=>{if(m)m.textContent=r.outcome==='accepted'?'✅ ইনস্টল শুরু হয়েছে।':'ইনস্টল বাতিল হয়েছে। পরে আবার চেষ্টা করতে পারো।';deferredInstall=null});return}
 if(m)m.innerHTML='এই ব্রাউজারে সরাসরি ইনস্টল বোতাম আসেনি। ব্রাউজারের মেনু (⋮) খুলে <b>“Install app”</b> বা <b>“Add to Home screen”</b> বেছে নাও। iPhone-এ Safari-র Share বোতাম থেকে <b>“Add to Home Screen”</b> দাও।';}
/* ইনস্টল ব্যানার — ওয়েবসাইটে ঢুকলেই আসে, "পরে" দিলে ৭ দিন আসে না */
function installDismissed(){try{const t=+localStorage.getItem('nursingInstallLater')||0;return Date.now()-t<7*24*60*60*1000}catch(e){return false}}
function isStandalone(){return window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true}
function isIOS(){return /iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)}
function hideInstallBanner(){const b=document.getElementById('installBanner');if(b)b.remove()}
function dismissInstall(){try{localStorage.setItem('nursingInstallLater',String(Date.now()))}catch(e){}hideInstallBanner()}
function showInstallBanner(ios){
 if(isStandalone()||installDismissed())return;
 try{if(localStorage.getItem('nursingInstallDone'))return}catch(e){}
 if(document.getElementById('installBanner'))return;
 const b=document.createElement('div');b.id='installBanner';b.className='installBanner';b.setAttribute('role','dialog');b.setAttribute('aria-label','অ্যাপ ইনস্টল করো');
 b.innerHTML=`<img src="assets/icon-192.png" alt="" class="installIcon">
  <div class="installText"><b>Nursing 2nd Year অ্যাপ ইনস্টল করো</b>
  <span>${ios?'Safari-র Share বোতামে চাপ দিয়ে “Add to Home Screen” বেছে নাও — তাহলেই ফোনে অ্যাপের মতো চলবে, অফলাইনেও।':'ফোনে ইনস্টল করলে হোম স্ক্রিন থেকে এক ট্যাপে খুলবে, ইন্টারনেট ছাড়াও চলবে।'}</span></div>
  <div class="installBtns">${ios?'':'<button class="btn installGo" onclick="installFromBanner()">ইনস্টল করো</button>'}<button class="btn secondary installLater" onclick="dismissInstall()">পরে</button></div>`;
 document.body.appendChild(b);
 requestAnimationFrame(()=>b.classList.add('show'));}
function installFromBanner(){hideInstallBanner();installApp()}
window.addEventListener('load',()=>{if(isIOS()&&!isStandalone())setTimeout(()=>showInstallBanner(true),1500)});
function suggestionHTML(){
 const sq=window.SQEQ||[];
 const byCourse=D.courses.map(c=>({c,sq:sq.filter(x=>x.course===c.id).length,q:D.questions.filter(x=>x.course===c.id).length})).sort((a,b)=>b.c.marks-a.c.marks);
 const topicMap={};sq.forEach(x=>{const k=x.topic.toLowerCase();topicMap[k]=topicMap[k]||{topic:x.topic,course:x.course,type:x.type,years:[],n:0};topicMap[k].n++;if(!topicMap[k].years.includes(x.year))topicMap[k].years.push(x.year)});
 const repeated=Object.values(topicMap).filter(t=>t.n>1).sort((a,b)=>b.n-a.n).slice(0,8);
 const recent=sq.slice().sort((a,b)=>String(b.year).localeCompare(String(a.year))).slice(0,8);
 const topicBtn=t=>`<button class="unit" onclick="sqCourse='${t.course}';go('practice',{mode:'${t.type.toLowerCase()}'})"><span class="num" style="background:${course(t.course).solid}">★</span><span><b>${esc(t.topic)}</b><br><span class="muted">${course(t.course).name} · ${t.type}${t.n>1?` · ${t.n} বার এসেছে (${t.years.join(', ')})`:` · ${t.years.join(', ')}`} — ট্যাপ করলে অনুশীলনে যাবে</span></span></button>`;
 return `<p class="muted">অ্যাপের নিজের তথ্য থেকে সাজানো: বেশি নম্বরের বই আগে, আর আসল পরীক্ষায় বারবার আসা SQ/EQ টপিক।</p>
 <h3>বেশি নম্বরের বই আগে পড়ো</h3>${byCourse.map(x=>`<button class="unit" onclick="go('course',{course:'${x.c.id}'})"><span class="num" style="background:${x.c.solid}">${x.c.marks}</span><span><b>${x.c.name}</b><br><span class="muted">${x.c.marks} নম্বর · ${x.c.units.length} ইউনিট · পরীক্ষার SQ/EQ টপিক ${x.sq}টি · Question Bank-এ ${x.q}টি প্রশ্ন</span></span></button>`).join('')}
 ${repeated.length?`<h3>বারবার আসা টপিক</h3>${repeated.map(topicBtn).join('')}`:''}
 <h3>সাম্প্রতিক পরীক্ষার টপিক</h3>${recent.map(x=>topicBtn({topic:x.topic,course:x.course,type:x.type,years:[x.year],n:1})).join('')}`;
}
function voiceHTML(){
 const last=state.lastLesson&&course(state.lastLesson.course)?state.lastLesson:{course:D.courses[0].id,unit:0};
 const c=course(last.course);
 return `<p class="muted">বই ও ইউনিট বেছে পাঠ শুনে শেখো। শেষ পড়া পাঠটা আগে থেকে বেছে দেওয়া আছে।</p>
 <label>বই <select class="search" id="voiceCourse" onchange="voiceUnits()">${D.courses.map(x=>`<option value="${x.id}" ${x.id===c.id?'selected':''}>${x.name}</option>`).join('')}</select></label>
 <label>ইউনিট <select class="search" id="voiceUnit">${c.units.map((u,i)=>`<option value="${i}" ${i===last.unit?'selected':''}>${i+1}. ${esc(u)}</option>`).join('')}</select></label>
 <div class="row"><button class="btn" onclick="speakSelected()">▶️ শোনো</button><button class="btn secondary" onclick="stopSpeak()">⏹ থামাও</button></div>
 <p id="voiceMsg" class="muted"></p>`;
}
function voiceUnits(){const c=course(document.getElementById('voiceCourse').value);document.getElementById('voiceUnit').innerHTML=c.units.map((u,i)=>`<option value="${i}">${i+1}. ${esc(u)}</option>`).join('')}
function speakSelected(){const c=course(document.getElementById('voiceCourse').value),i=+document.getElementById('voiceUnit').value;
 const tmp=document.createElement('div');tmp.innerHTML=detailedLesson(c,i);
 const text=(c.units[i]+'। '+tmp.innerText).slice(0,3500);
 speechSynthesis.cancel();const utter=new SpeechSynthesisUtterance(text);utter.lang='bn-BD';utter.rate=.92;
 const m=document.getElementById('voiceMsg');if(m)m.textContent='🔊 শোনানো হচ্ছে: '+c.units[i];
 utter.onend=()=>{const m2=document.getElementById('voiceMsg');if(m2)m2.textContent='শোনা শেষ।'};
 speechSynthesis.speak(utter);state.lastLesson={course:c.id,unit:i};save();}
function stopSpeak(){speechSynthesis.cancel();const m=document.getElementById('voiceMsg');if(m)m.textContent='থামানো হয়েছে।'}
function routineList(){if(!Array.isArray(state.routine))state.routine=[{time:'সকাল',task:'১টি নতুন ইউনিট পড়া'},{time:'দুপুর',task:'২০টি MCQ অনুশীলন'},{time:'বিকেল',task:'Anatomy Lab-এ একটি system'},{time:'রাত',task:'Flashcard ও ভুলের খাতা রিভিশন'},{time:'সপ্তাহে ১ দিন',task:'Exam Mode মডেল টেস্ট'}];return state.routine}
function routineHTML(){const list=routineList();
 return `<p class="muted">নিজের মতো রুটিন বানাও — যোগ করলে এই ফোন/ব্রাউজারেই সেভ থাকবে।</p>
 ${list.length?`<ul style="line-height:1.9;padding-left:18px">${list.map((r,i)=>`<li><b>${esc(r.time)}:</b> ${esc(r.task)} <button class="chip" style="padding:2px 10px" onclick="deleteRoutine(${i})">মুছো</button></li>`).join('')}</ul>`:'<p class="muted">রুটিন খালি। নিচে সময় ও কাজ লিখে যোগ করো।</p>'}
 <label>সময় <input class="search" id="routineTime" placeholder="যেমন: সকাল ৭টা"></label>
 <label>কাজ <input class="search" id="routineTask" placeholder="যেমন: Pharmacology ১ ইউনিট"></label>
 <button class="btn" onclick="addRoutine()">➕ রুটিনে যোগ করো</button><p id="routineMsg" class="muted"></p>`;
}
function addRoutine(){const t=document.getElementById('routineTime').value.trim(),k=document.getElementById('routineTask').value.trim();
 if(!t||!k){document.getElementById('routineMsg').textContent='সময় ও কাজ দুটোই লেখো।';return}
 routineList().push({time:t,task:k});save();render()}
function deleteRoutine(i){routineList().splice(i,1);save();render()}
function offlineHTML(){const online=navigator.onLine;
 return `<p class="muted">অ্যাপ ইনস্টল করলে হোম স্ক্রিন থেকে খুলবে এবং ইন্টারনেট ছাড়াও পাঠ, ডায়াগ্রাম ও অনুশীলন চলবে।</p>
 <p><b>এখনকার অবস্থা:</b> ${online?'🟢 অনলাইন আছো':'🔴 অফলাইন আছো — তবু অ্যাপ চলছে মানেই অফলাইন কাজ করছে ✅'}</p>
 <button class="btn" id="installBtn" onclick="installApp()">${deferredInstall?'📲 অ্যাপ ইনস্টল করো':'📲 ইনস্টল করার উপায় দেখো'}</button>
 <p id="installMsg" class="muted">${deferredInstall?'ইনস্টল করা যাবে — বোতামে চাপ দাও।':'ইনস্টল বোতাম এলে এখানেই দেখাবে। না এলে বোতামে চাপ দিলে ব্রাউজার মেনু থেকে ইনস্টলের নির্দেশনা পাবে।'}</p>`;
}
function scrollToTool(id){const el=document.getElementById('tool-'+id);if(!el)return;
 el.scrollIntoView({behavior:'smooth',block:'start'});
 el.style.outline='3px solid #22c55e';el.style.outlineOffset='3px';
 setTimeout(()=>{el.style.outline='';el.style.outlineOffset=''},2200);}
function toolTiles(){return [['Routine','পড়ার রুটিন','routine'],['Suggestion','গুরুত্বপূর্ণ টপিক','suggestion'],['Normal Values','স্বাভাবিক মান','normal'],['Abbreviation','সংক্ষেপের পূর্ণরূপ','abbr'],['Dose Calculator','ওষুধের হিসাব','dose'],['BMI Calculator','পুষ্টির হিসাব','bmi'],['Mistake Notebook','ভুলগুলো আবার পড়ো','mistakes']]}
function toolPanel(id){
 if(id==='routine')return `<div class="panel" id="tool-routine"><h2>Routine — পড়ার রুটিন</h2>${routineHTML()}</div>`;
 if(id==='suggestion')return `<div class="panel" id="tool-suggestion"><h2>Suggestion — গুরুত্বপূর্ণ টপিক</h2>${suggestionHTML()}</div>`;
 if(id==='normal')return `<div class="panel" id="tool-normal"><h2>Normal Values</h2><table>${D.normalValues.map(x=>`<tr><td><b>${x[0]}</b></td><td>${x[1]}</td></tr>`).join('')}</table></div>`;
 if(id==='abbr')return `<div class="panel" id="tool-abbr"><h2>Abbreviation</h2><table>${D.abbreviations.map(x=>`<tr><td><b>${x[0]}</b></td><td>${x[1]}</td></tr>`).join('')}</table></div>`;
 if(id==='dose')return `<div class="panel" id="tool-dose"><h2>Dose Calculator</h2><p class="muted">Ordered dose ÷ Available dose × Volume</p><label>Ordered dose <input class="search" id="ordered" type="number" value="250"></label><label>Available dose <input class="search" id="available" type="number" value="500"></label><label>Volume (ml) <input class="search" id="volume" type="number" value="5"></label><button class="btn" onclick="calcDose()">হিসাব করো</button><p id="doseResult" style="font-weight:800"></p></div>`;
 if(id==='bmi')return `<div class="panel" id="tool-bmi"><h2>BMI Calculator</h2><label>ওজন (kg) <input class="search" id="weight" type="number" value="60"></label><label>উচ্চতা (cm) <input class="search" id="height" type="number" value="160"></label><button class="btn" onclick="calcBMI()">BMI দেখো</button><p id="bmiResult" style="font-weight:800"></p></div>`;
 if(id==='mistakes')return `<div class="panel" id="tool-mistakes"><h2>Mistake Notebook</h2>${state.mistakes.length?state.mistakes.map(mid=>{const q=D.questions.find(x=>x.id===mid);return q?`<button class="unit" onclick="openQuestion('${q.id}')"><span class="num" style="background:#dc2626">!</span><span><b>${esc(q.q)}</b><br><span class="muted">আবার অনুশীলন করো</span></span></button>`:''}).join(''):'<p class="muted">এখনো কোনো ভুল জমা হয়নি। অনুশীলনে ভুল হলে এখানে আসবে।</p>'}</div>`;
 return '';}
function toolsView(){
 const t=view.tool;
 if(t&&toolPanel(t))return `${header()}<button class="btn secondary" onclick="go('tools')">← সব সুবিধা</button><h1>পড়াশোনার টুলস</h1>${toolPanel(t)}`;
 return `${header()}<button class="btn secondary" onclick="go('home')">← হোম</button><h1>আরও সুবিধা</h1><div class="grid3">${toolTiles().map(x=>`<button class="tile" style="background:linear-gradient(135deg,#0f766e,#155e75)" onclick="go('tools',{tool:'${x[2]}'})">${x[0]}<small>${x[1]}</small></button>`).join('')}</div>`;}
function calcDose(){const o=+$('#ordered').value,a=+$('#available').value,v=+$('#volume').value;$('#doseResult').textContent=(o>0&&a>0&&v>0)?`দিতে হবে: ${(o/a*v).toFixed(2)} ml (একই এককে dose থাকতে হবে)`:'সব ঘরে শূন্যের বেশি সঠিক সংখ্যা দাও'}
function calcBMI(){const w=+$('#weight').value,h=+$('#height').value/100;if(!(w>0&&h>0)){$('#bmiResult').textContent='ওজন ও উচ্চতায় শূন্যের বেশি সঠিক সংখ্যা দাও';return}const b=w/(h*h);$('#bmiResult').textContent=`BMI: ${b.toFixed(1)} (${b<18.5?'কম ওজন':b<25?'স্বাভাবিক':b<30?'বেশি ওজন':'স্থূলতা'}) — দক্ষিণ এশীয়দের ঝুঁকি তুলনামূলক কম BMI-তেও বাড়তে পারে`}
function profileView(){const pct=Math.round(doneCount()/totalUnits()*100);return `${header()}<h1>আমার অগ্রগতি</h1><div class="card"><b>${doneCount()} / ${totalUnits()} ইউনিট শেষ (${pct}%)</b><div class="bar"><i style="width:${pct}%"></i></div><p class="muted">Score: ${state.score} · ভুলের খাতায় ${state.mistakes.length}টি প্রশ্ন · Bookmark ${Object.values(state.bookmarks).filter(Boolean).length}টি</p><button class="btn" onclick="go('practice',{mode:'exam'})">Exam Mode শুরু করো</button></div>
<h2 class="sectionTitle">বিষয়ভিত্তিক অগ্রগতি</h2>${D.courses.map(c=>{const done=c.units.filter((u,i)=>state.done[c.id+'-'+i]).length;return `<div class="card" style="margin-bottom:10px"><b>${c.name}</b><div class="bar"><i style="width:${done/c.units.length*100}%"></i></div><span class="muted">${done} / ${c.units.length} ইউনিট</span></div>`}).join('')}`}
function render(){save();const app=$('#app');
 app.innerHTML=view.name==='home'?home():view.name==='course'?courseView():view.name==='lesson'?lessonView():view.name==='lab'?labView():view.name==='practice'?practiceView():view.name==='qbank'?qbankView():view.name==='experiments'?experimentsView():view.name==='tools'?toolsView():profileView();
 const nav=[['home','Home','হোম'],['books','Books','বই'],['lab','Anatomy Lab','ডায়াগ্রাম'],['practice','Practice','অনুশীলন'],['profile','Profile','অগ্রগতি']];
 if(view.name==='lab'){refreshLabHighlight();labInitPan();labAddHits()}
 $('#bottomNav').innerHTML=nav.map(n=>`<button class="${view.name===n[0]||(n[0]==='books'&&['course','lesson'].includes(view.name))?'active':''}" onclick="${n[0]==='books'?"go('home')":n[0]==='practice'?"go('practice',{mode:'mcq'})":`go('${n[0]}')`}">${n[1]}<br>${n[2]}</button>`).join('');
}
render();
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
