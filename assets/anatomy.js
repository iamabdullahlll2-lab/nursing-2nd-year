// Anatomy & Physiology 3D Lab + Experiment details
(function(){
const extraModels=[
{id:'cell',name:'Cell & Tissue',bn:'কোষ ও টিস্যু',color:'#db2777',symbol:'◉',parts:[
['Cell Membrane','কোষপর্দা','কোষের বাইরের পর্দা; কোন জিনিস ঢুকবে বা বের হবে তা নিয়ন্ত্রণ করে।','Selectively permeable membrane।'],
['Nucleus','নিউক্লিয়াস','কোষের নিয়ন্ত্রণ কেন্দ্র; DNA থাকে এখানে।','DNA nucleus-এ থাকে।'],
['Mitochondria','মাইটোকন্ড্রিয়া','শক্তি (ATP) তৈরি করে; কোষের powerhouse।','ATP তৈরি হয় mitochondria-তে।'],
['Cytoplasm','সাইটোপ্লাজম','কোষের ভেতরের জেলির মতো অংশ যেখানে organelle থাকে।','Organelle cytoplasm-এ ভাসে।'],
['Epithelial Tissue','আবরণী টিস্যু','শরীরের বাইরে ও ভেতরের পৃষ্ঠ ঢেকে রাখে, সুরক্ষা দেয়।','Skin ও mucous membrane epithelial tissue।'],
['Muscle Tissue','পেশি টিস্যু','সংকুচিত হয়ে নড়াচড়া ঘটায়।','তিন ধরনের: skeletal, cardiac, smooth।']]},
{id:'skeletal',name:'Skeletal System',bn:'কঙ্কালতন্ত্র',color:'#b45309',symbol:'♟',parts:[
['Skull','খুলি','মস্তিষ্ককে সুরক্ষা দেয়।','প্রাপ্তবয়স্ক শরীরে ২০৬টি হাড়।'],
['Vertebral Column','মেরুদণ্ড','শরীরকে সোজা রাখে ও spinal cord রক্ষা করে।','মেরুদণ্ডে মূলত ৩৩টি vertebra; প্রাপ্তবয়স্কে sacrum/coccyx জোড়া লেগে ২৬টি হাড় ধরা হয়।'],
['Ribs','পাঁজর','হৃৎপিণ্ড ও ফুসফুস রক্ষা করে।','১২ জোড়া ribs থাকে।'],
['Femur','ফিমার','ঊরুর হাড়; শরীরের সবচেয়ে লম্বা ও শক্ত হাড়।','Femur longest bone।'],
['Joint','সন্ধি/জয়েন্ট','দুই হাড়ের মিলনস্থল; নড়াচড়া সম্ভব করে।','Knee একটি hinge joint।'],
['Bone Marrow','অস্থিমজ্জা','রক্তকণিকা তৈরি হয় এখানে।','Red bone marrow-তে RBC তৈরি হয়।']]},
{id:'muscular',name:'Muscular System',bn:'পেশিতন্ত্র',color:'#dc2626',symbol:'≋',parts:[
['Skeletal Muscle','কঙ্কাল পেশি','ইচ্ছামতো নড়াচড়া করে; হাড়ের সঙ্গে যুক্ত।','Voluntary muscle।'],
['Cardiac Muscle','হৃৎপেশি','শুধু হৃৎপিণ্ডে থাকে; নিজে নিজে সংকুচিত হয়।','Involuntary ও striated।'],
['Smooth Muscle','মসৃণ পেশি','অন্ত্র, রক্তনালী, মূত্রথলির দেয়ালে থাকে।','Involuntary ও non-striated।'],
['Tendon','টেন্ডন','পেশিকে হাড়ের সঙ্গে যুক্ত করে।','Tendon = muscle to bone।'],
['Ligament','লিগামেন্ট','হাড়কে হাড়ের সঙ্গে যুক্ত করে।','Ligament = bone to bone।']]},
{id:'nervous',name:'Nervous System',bn:'স্নায়ুতন্ত্র',color:'#7c3aed',symbol:'✦',parts:[
['Neuron','নিউরন','স্নায়ুর গঠন ও কাজের একক; সংকেত বহন করে।','Neuron structural ও functional unit।'],
['Cerebrum','সেরিব্রাম','চিন্তা, স্মৃতি, ইচ্ছামতো কাজ নিয়ন্ত্রণ করে।','সবচেয়ে বড় অংশ।'],
['Cerebellum','সেরিবেলাম','ভারসাম্য ও সমন্বয় রক্ষা করে।','ক্ষতি হলে হাঁটা টলমল হয়।'],
['Spinal Cord','সুষুম্নাকাণ্ড','মস্তিষ্ক ও শরীরের মধ্যে সংকেত আদান-প্রদান করে।','Reflex arc spinal cord দিয়ে হয়।'],
['Autonomic System','স্বয়ংক্রিয় স্নায়ুতন্ত্র','হৃৎস্পন্দন, হজমের মতো অনিচ্ছাকৃত কাজ নিয়ন্ত্রণ করে।','Sympathetic ও parasympathetic দুই ভাগ।']]},
{id:'endocrine',name:'Endocrine System',bn:'অন্তঃক্ষরা তন্ত্র',color:'#0891b2',symbol:'⬢',parts:[
['Pituitary','পিটুইটারি','Master gland; অন্য গ্রন্থিকে নিয়ন্ত্রণ করে।','Pituitary = master gland।'],
['Thyroid','থাইরয়েড','Thyroxine তৈরি করে; metabolism নিয়ন্ত্রণ করে।','Iodine দরকার thyroxine তৈরিতে।'],
['Pancreas','অগ্ন্যাশয়','Insulin ও glucagon তৈরি করে; রক্তে sugar নিয়ন্ত্রণ করে।','Insulin beta cell থেকে আসে।'],
['Adrenal','অ্যাড্রিনাল','Adrenaline ও cortisol তৈরি করে; চাপে সাড়া দেয়।','Adrenaline = emergency hormone।'],
['Parathyroid','প্যারাথাইরয়েড','রক্তে calcium-এর মাত্রা নিয়ন্ত্রণ করে।','PTH calcium বাড়ায়।']]},
{id:'lymphatic',name:'Lymphatic & Immune',bn:'লসিকা ও রোগপ্রতিরোধ',color:'#059669',symbol:'⬡',parts:[
['Lymph Node','লসিকা গ্রন্থি','জীবাণু ছেঁকে ফেলে; সংক্রমণে ফুলে ওঠে।','Lymph node infection-এ বড় হয়।'],
['Spleen','প্লীহা','পুরোনো RBC ধ্বংস করে ও রোগপ্রতিরোধে সাহায্য করে।','Spleen blood filter।'],
['Thymus','থাইমাস','T-cell পরিপক্ব হয় এখানে, বিশেষ করে শিশু বয়সে।','T lymphocyte thymus-এ mature হয়।'],
['Antibody','অ্যান্টিবডি','জীবাণুকে চিহ্নিত করে ধ্বংসে সাহায্য করে।','B-cell antibody তৈরি করে।'],
['Tonsil','টনসিল','মুখ ও গলার প্রবেশপথে জীবাণু আটকায়।','Tonsillitis মানে টনসিলের প্রদাহ।']]},
{id:'skin',name:'Skin (Integumentary)',bn:'ত্বক',color:'#ea580c',symbol:'▦',parts:[
['Epidermis','এপিডার্মিস','ত্বকের বাইরের স্তর; সুরক্ষা দেয়।','সবচেয়ে বাইরের স্তর।'],
['Dermis','ডার্মিস','রক্তনালী, স্নায়ু, ঘামগ্রন্থি থাকে এখানে।','Pain ও touch receptor dermis-এ।'],
['Sweat Gland','ঘামগ্রন্থি','ঘাম তৈরি করে শরীর ঠান্ডা রাখে।','ঘামে তাপ বের হয়ে যায়।'],
['Hair Follicle','চুলের গোড়া','চুল গজায় এখান থেকে।','Sebaceous gland তেল তৈরি করে।'],
['Subcutaneous Fat','চর্বির স্তর','তাপ ধরে রাখে ও আঘাত থেকে রক্ষা করে।','Insulation-এর কাজ করে।']]},
{id:'eye-ear',name:'Eye & Ear',bn:'চোখ ও কান',color:'#2563eb',symbol:'◐',parts:[
['Cornea','কর্নিয়া','চোখের সামনের স্বচ্ছ অংশ; আলো ঢোকে।','Corneal ulcer দৃষ্টি নষ্ট করতে পারে।'],
['Lens','লেন্স','আলোকে retina-তে focus করে।','Cataract মানে lens ঘোলা হওয়া।'],
['Retina','রেটিনা','আলোকে স্নায়ু সংকেতে বদলে দেয়।','Rod ও cone cell retina-তে থাকে।'],
['Eardrum','কর্ণপটহ','শব্দে কেঁপে ওঠে।','Tympanic membrane ছিদ্র হলে শুনতে সমস্যা হয়।'],
['Cochlea','ককলিয়া','শব্দকে স্নায়ু সংকেতে বদলায়।','Inner ear-এর অংশ।']]}
];
window.NURSING_DATA.models.push(...extraModels);
window.EXPERIMENTS=[
{unit:'Medical & Surgical · Unit 4 (Lab)',title:'Pre-operative Skin Preparation',aim:'অপারেশনের জায়গার ত্বক জীবাণুমুক্ত করে সংক্রমণের ঝুঁকি কমানো।',items:['Sterile gloves','Antiseptic solution','Sterile gauze','Kidney tray','Towel/drape'],steps:['রোগীকে বুঝিয়ে বলো ও privacy রক্ষা করো।','হাত ধুয়ে sterile gloves পরো।','অপারেশনের জায়গা কেন্দ্র থেকে বাইরের দিকে বৃত্তাকারে পরিষ্কার করো।','একবার ব্যবহৃত gauze আবার কেন্দ্রে ফিরিয়ে এনো না।','ত্বক শুকাতে দাও, তারপর sterile drape দাও।','কাজ শেষে record করো।'],caution:['Allergy আছে কি না আগে জেনে নাও।','ভেজা antiseptic-এর ওপর diathermy ব্যবহারে সতর্ক থাকো।','Sterile field ভাঙলে আবার শুরু করো।']},
{unit:'Medical & Surgical · Unit 6 (Lab)',title:'Surgical Gowning, Gloving and Positioning',aim:'Sterile পদ্ধতিতে gown ও gloves পরে রোগীকে নিরাপদ অবস্থানে রাখা।',items:['Sterile gown','Sterile gloves','Mask ও cap','Positioning aids/pillow','Strap'],steps:['Mask ও cap পরে surgical hand scrub করো।','Sterile gown পরে সহকারীর সাহায্যে পেছনে বাঁধো।','Closed gloving পদ্ধতিতে gloves পরো।','রোগীর অপারেশন অনুযায়ী position দাও: supine, prone, lithotomy ইত্যাদি।','চাপ পড়ার জায়গায় padding দাও, শ্বাস ও circulation দেখো।'],caution:['Gown-এর সামনের অংশ ও হাতা sterile ধরা হয়।','কোমরের নিচে হাত নামালে sterile ভাঙে।','Position বদলানোর সময় tube ও line খেয়াল রাখো।']},
{unit:'Medical & Surgical · Unit 10 (Lab)',title:'Burn Percentage: Rule of Nines',aim:'পোড়ার পরিমাণ শতকরা হিসেবে বের করে fluid ও চিকিৎসার পরিকল্পনায় সাহায্য করা।',items:['Body chart','Pen','Calculator'],steps:['মাথা ও ঘাড় = ৯%','প্রতিটি হাত = ৯%','বুক ও পেটের সামনে = ১৮%, পেছনে = ১৮%','প্রতিটি পা = ১৮%','Perineum = ১%','পোড়া অংশগুলো যোগ করে মোট শতকরা বের করো।'],caution:['শিশুদের ক্ষেত্রে মাথার অনুপাত বড়, তাই হিসাব বদলায়।','শুধু লাল হয়ে যাওয়া (erythema) গভীর পোড়ার হিসাবে সবসময় ধরা হয় না।','Airway burn সন্দেহ হলে আগে airway দেখো।']},
{unit:'Medical & Surgical · Unit 13 (Lab)',title:'Nasogastric Suction, Drainage and Surgical Dressing',aim:'NG tube দিয়ে পাকস্থলীর তরল বের করা ও ক্ষতের sterile dressing করা।',items:['NG tube','Syringe','Drainage bag','Sterile dressing set','Gloves','Antiseptic'],steps:['রোগীকে বসিয়ে বুঝিয়ে বলো, tube-এর দৈর্ঘ্য মাপো।','নাক দিয়ে ধীরে tube ঢুকিয়ে pH পরীক্ষা/প্রোটোকল অনুযায়ী অবস্থান যাচাই করো (শুধু বাতাসের শব্দে নয়)।','Suction/drainage bag যুক্ত করে পরিমাণ ও রং record করো।','Dressing-এর আগে হাত ধুয়ে sterile gloves পরো।','পুরোনো dressing সাবধানে খুলে ক্ষত দেখো, পরিষ্কার করে নতুন sterile dressing দাও।'],caution:['Tube ভুল জায়গায় গেলে শ্বাসকষ্ট হতে পারে—সন্দেহ হলে খাবার/ওষুধ দিও না।','Drainage-এর পরিমাণ intake-output chart-এ লেখো।','ক্ষতে লালভাব, পুঁজ বা দুর্গন্ধ থাকলে জানাও।']},
{unit:'Medical & Surgical · Unit 15 (Lab)',title:'Urinary Elimination and Irrigation',aim:'মূত্র বের হতে সাহায্য করা ও catheter irrigation করে blockage প্রতিরোধ করা।',items:['Catheter set','Sterile gloves','Antiseptic','Urine bag','Irrigation fluid ও syringe'],steps:['Privacy রেখে রোগীকে বুঝিয়ে বলো।','Sterile পদ্ধতিতে catheter ঢুকিয়ে urine bag যুক্ত করো।','Bag সবসময় bladder-এর নিচে রাখো।','Irrigation দরকার হলে নির্দেশ অনুযায়ী ধীরে fluid দাও ও বের হতে দাও।','Urine-এর পরিমাণ, রং ও গন্ধ record করো।'],caution:['জোর করে catheter ঢুকিও না।','ব্যথা বা রক্ত দেখলে থামো ও জানাও।','Bag মেঝেতে রাখা যাবে না।']},
{unit:'Medical & Surgical · Unit 23 (Lab)',title:'Cardiopulmonary Resuscitation (CPR)',aim:'হৃৎস্পন্দন ও শ্বাস বন্ধ হলে মস্তিষ্ক ও হৃৎপিণ্ডে রক্ত চলাচল চালু রাখা।',items:['CPR manikin','AED','Pocket mask','Gloves'],steps:['সাড়া দেখো, সাহায্য ডাকো, AED আনতে বলো।','Airway খুলে শ্বাস দেখো (১০ সেকেন্ডের বেশি নয়)।','বুকের মাঝখানে মিনিটে ১০০–১২০ বার, প্রায় ৫–৬ cm গভীর চাপ দাও।','প্রতিবার বুক পুরোপুরি উঠতে দাও, বিরতি কম রাখো।','প্রশিক্ষণ থাকলে ৩০ compression : ২ breath অনুপাতে চলো।','AED এলে নির্দেশনা মেনে shock দাও, তারপর সঙ্গে সঙ্গে CPR আবার শুরু করো।'],caution:['নরম বিছানায় CPR কার্যকর হয় না—শক্ত পৃষ্ঠ দরকার।','Compression থামানো যত কম হয় তত ভালো।','আসল রোগীর ক্ষেত্রে emergency team ডাকতে দেরি করো না।']},
{unit:'Medical & Surgical · Unit 27 (Lab)',title:'Urine and Blood Sugar Test, Diabetic Chart and Foot Care',aim:'Diabetes রোগীর sugar পর্যবেক্ষণ, chart পূরণ ও পায়ের যত্ন শেখা।',items:['Glucometer ও strip','Lancet','Urine test strip','Diabetic chart','সাবান, পানি, তোয়ালে, moisturizer'],steps:['হাত ধুয়ে strip-এর মেয়াদ দেখো।','আঙুলের পাশে prick করে রক্তের ফোঁটা strip-এ দাও।','ফলাফল পড়ে diabetic chart-এ সময়সহ লেখো।','Urine strip ডুবিয়ে রং মিলিয়ে sugar/ketone দেখো।','পা ধুয়ে ভালো করে শুকাও, আঙুলের ফাঁক দেখো, ক্ষত আছে কি না খুঁজো।'],caution:['Hypoglycemia-র লক্ষণ দেখলে দ্রুত ব্যবস্থা নাও।','পায়ে গরম পানি ব্যবহারে সতর্ক থাকো, অনুভূতি কম থাকতে পারে।','খালি পায়ে হাঁটা নিষেধ করো।']}
];
})();
