window.NURSING_DATA = {
courses: [
{id:'med',code:'D231',short:'🩺',name:'Medical & Surgical Nursing',bn:'মেডিসিন ও সার্জারি নার্সিং',marks:300,hours:832,color:'linear-gradient(135deg,#e11d48,#fb7185)',solid:'#e11d48',units:[
'Concepts in Nursing Care with Acute and Chronic Illnesses','Nature of Diseases and Pathogenesis','Nursing Care of Adult Clients Undergone Surgical Interventions and Anesthesia','Pre-operative Skin Care (Lab)','Intra-operative Care','Intra-operative Care: Gowning, Gloving and Surgical Positioning (Lab)','Anesthesia','Post-operative Care','Burn','Percentage of Burn with Rule of Nines (Lab)','Nursing Care of Adult Clients with Infectious Diseases','Nursing Care of Adult Clients with Disorder in Digestive System','Nasogastric Suction, Drainage and Surgical Dressing (Lab)','Nursing Care of Adult Clients with Disorder in Genitourinary System','Urinary Elimination and Irrigation (Lab)','Nursing Care of Adult Clients with Disorder in Respiratory System','Post-surgical Management of Clients with Thoracic Surgery','Nursing Care of Adult Clients with Disorders of Eyes, Ears, Nose, Throat and Dental Problems','Nursing Care of Adult Clients with Alterations in Hematologic and Lymphatic System','Nursing Care of Adult Clients with Cancer','Ethical Issues Related to Care of Clients with Cancer','Nursing Care of Adult Clients with Disorder in Cardiovascular System','Cardiopulmonary Resuscitation (Lab)','Nursing Care of Adult Clients with Alterations in Immune System and HIV/AIDS','Nursing Care of Adult Clients with Disorder in Nervous System','Nursing Care of Adult Clients with Disorders in Endocrine System','Urine and Blood Sugar Test, Diabetic Chart and Diabetic Foot Care (Lab)','Nursing Care of Adult Clients with Alterations in Male and Female Reproductive System','Concept of Forensic Nursing']},
{id:'pharm',code:'D222',short:'💊',name:'Pharmacology',bn:'ওষুধবিজ্ঞান',marks:150,hours:80,color:'linear-gradient(135deg,#2563eb,#7c3aed)',solid:'#2563eb',units:[
'Introduction and Basic Concepts of Pharmacology','National Essential Drugs','Classification and Forms of Drugs','Antibiotics','Anti-parasite Drugs','Anti-inflammatory Drugs','Antipyretics and Analgesics','Drugs Affecting Gastro-biliary System','Drugs Affecting Urinary System','Drugs Affecting Cardiovascular System','Drugs Affecting Respiratory System','Drugs Affecting Endocrine System','Drugs Affecting Nervous System','Anti-psychotic Drugs','Anti-neoplastic Drugs','Immunosuppressive Agents']},
{id:'nutri',code:'D223',short:'🥗',name:'Nutrition and Dietetics',bn:'পুষ্টি ও খাদ্যবিজ্ঞান',marks:200,hours:240,color:'linear-gradient(135deg,#059669,#65a30d)',solid:'#059669',units:[
'Introduction to Nutrition and Dietetics','Nutrition Standards and Recommended Dietary Allowance','Dietary Patterns and Nutrition Throughout the Life Span','Food Preparation and Diet Planning','Food Preparation and Diet Planning (Lab)','Nutritional Assessment','Calculating and Measuring Nutritional Status (Lab)','Nutrition-related Health Problems','Special Diet Considerations in Certain Medical Conditions','Special Diet Preparation (Lab)','Parenteral Nutrition','Legal and Ethical Issues in Nutrition Care','Food Fair (Lab)']},
{id:'comm',code:'D234',short:'🏥',name:'Community Health Nursing',bn:'কমিউনিটি স্বাস্থ্য নার্সিং',marks:200,hours:292,color:'linear-gradient(135deg,#0891b2,#0f766e)',solid:'#0891b2',units:[
'Introduction to Community Health Nursing','Family Health Nursing','Primary Health Care','Immunization','Environmental Health','Health Education','Prevention','Family Counseling','Family Planning and Contraception','Health Promotion for Families','Gender Issues','Bangladesh National HNPSP','Nurses Roles and Interventions in Community Health','Basic Concepts in Community-based Health Care','Concept of Community Approaches','School Health','Concept of Sustainable Development Goals (SDGs)','Basic Concept of Occupational Health','Disaster and Disaster Management','Introduction to Epidemiology']},
{id:'pedia',code:'D235',short:'👶',name:'Pediatric Nursing',bn:'শিশু নার্সিং',marks:150,hours:260,color:'linear-gradient(135deg,#ec4899,#f59e0b)',solid:'#db2777',units:[
'Introduction to Pediatric Nursing','Growth and Development of Children','Child Health Promotion and Disease Prevention','Care of Sick Children','Health Assessment of the Child','Nursing Care of Children with Acute and Chronic Infection','Nursing Care of Children with Febrile Convulsion and Epilepsy','Nursing Care of Children with Congenital Anomalies','Autism','Nursing Care of Children with Alteration in Cardiovascular System','Nursing Care of Children with Alteration in Hematologic and Lymphatic System','Nursing Care of Children with Renal Diseases','Nursing Care of Children with Alteration in Endocrine System']}
],
models: [
{id:'heart',name:'Heart',bn:'হৃৎপিণ্ড',color:'#dc2626',symbol:'♥',parts:[
['Right Atrium','ডান অলিন্দ','শরীর থেকে অক্সিজেন-কম রক্ত SVC ও IVC দিয়ে এখানে আসে।','SVC ও IVC Right Atrium-এ খোলে।'],
['Right Ventricle','ডান নিলয়','Pulmonary Artery দিয়ে ফুসফুসে রক্ত পাঠায়।','Pulmonary Artery-তে অক্সিজেন-কম রক্ত যায়।'],
['Left Atrium','বাম অলিন্দ','Pulmonary Vein দিয়ে ফুসফুস থেকে অক্সিজেন-সমৃদ্ধ রক্ত আসে।','Pulmonary Vein-এ অক্সিজেন-সমৃদ্ধ রক্ত থাকে।'],
['Left Ventricle','বাম নিলয়','Aorta দিয়ে সারা শরীরে রক্ত পাঠায়; দেয়াল সবচেয়ে পুরু।','Left Ventricle-এর wall সবচেয়ে thick।'],
['Aorta','মহাধমনী','শরীরের সবচেয়ে বড় ধমনী।','Aorta largest artery।'],
['Valves','কপাটিকা','রক্তকে একদিকে যেতে দেয়, পেছনে ফিরতে বাধা দেয়।','Mitral valve বাম দিকে, Tricuspid ডান দিকে।']]},
{id:'lungs',name:'Lungs',bn:'ফুসফুস',color:'#0891b2',symbol:'◉',parts:[
['Trachea','শ্বাসনালী','বাতাসকে দুই Bronchus-এর দিকে নিয়ে যায়।','Trachea-তে C-shaped cartilage থাকে।'],
['Bronchus','ব্রংকাস','ডান ও বাম ফুসফুসে বাতাস ঢোকে।','ডান Bronchus বেশি খাড়া ও চওড়া।'],
['Alveoli','বায়ুথলি','এখানে Oxygen ও Carbon dioxide বদল হয়।','Gas exchange হয় Alveoli-তে।'],
['Pleura','প্লুরা','ফুসফুসকে ঘিরে থাকা পর্দা; ঘর্ষণ কমায়।','Pleural effusion মানে প্লুরায় পানি জমা।'],
['Diaphragm','মধ্যচ্ছদা','শ্বাস নেওয়ার প্রধান পেশি।','Diaphragm সংকুচিত হলে বাতাস ঢোকে।']]},
{id:'kidney',name:'Kidney',bn:'কিডনি',color:'#7c3aed',symbol:'⬭',parts:[
['Cortex','কর্টেক্স','কিডনির বাইরের অংশ; বেশিরভাগ Nephron এখানে।','Filtration শুরু হয় Glomerulus-এ।'],
['Medulla','মেডুলা','ভেতরের অংশ; urine ঘন করতে সাহায্য করে।','Loop of Henle urine concentration-এ ভূমিকা রাখে।'],
['Nephron','নেফ্রন','কিডনির গঠন ও কাজের একক।','প্রতি কিডনিতে প্রায় দশ লাখ Nephron।'],
['Ureter','ইউরেটার (মূত্রবাহী নালী)','Kidney থেকে urine Bladder-এ নিয়ে যায়।','Ureter-এ পাথর হলে তীব্র ব্যথা হয়।'],
['Bladder','মূত্রথলি','Urine জমা রাখে।','স্বাভাবিক urine output প্রায় 0.5 ml/kg/hour।']]},
{id:'brain',name:'Brain',bn:'মস্তিষ্ক',color:'#db2777',symbol:'◍',parts:[
['Cerebrum','সেরিব্রাম','চিন্তা, স্মৃতি, ইচ্ছামতো নড়াচড়া নিয়ন্ত্রণ করে।','সবচেয়ে বড় অংশ Cerebrum।'],
['Cerebellum','সেরিবেলাম','ভারসাম্য ও সমন্বয় ঠিক রাখে।','Cerebellum ক্ষতিগ্রস্ত হলে হাঁটা টলমল হয়।'],
['Brain Stem','ব্রেইন স্টেম','শ্বাস, হৃৎস্পন্দন, সচেতনতা নিয়ন্ত্রণে ভূমিকা রাখে।','Medulla-তে respiratory centre থাকে।'],
['Meninges','মেনিনজেস','মস্তিষ্ক ও spinal cord-এর আবরণী পর্দা।','Meningitis মানে এই পর্দার প্রদাহ।'],
['CSF','সেরিব্রোস্পাইনাল ফ্লুইড','মস্তিষ্ককে আঘাত থেকে রক্ষা করে ও পুষ্টি দেয়।','Lumbar puncture দিয়ে CSF পরীক্ষা হয়।']]},
{id:'digestive',name:'Digestive System',bn:'পরিপাকতন্ত্র',color:'#ea580c',symbol:'◎',parts:[
['Mouth','মুখ','খাবার চিবানো ও লালা মেশানো শুরু হয়।','Saliva-তে Amylase থাকে।'],
['Esophagus','খাদ্যনালী','খাবারকে পাকস্থলীতে পৌঁছে দেয়।','Peristalsis খাবার এগিয়ে নেয়।'],
['Stomach','পাকস্থলী','Acid ও enzyme দিয়ে খাবার ভাঙে।','Peptic ulcer সাধারণত stomach/duodenum-এ হয়।'],
['Small Intestine','ক্ষুদ্রান্ত্র','বেশিরভাগ পুষ্টি শোষণ এখানে হয়।','Villi শোষণের ক্ষেত্রফল বাড়ায়।'],
['Liver','যকৃৎ','Bile তৈরি, detoxification ও metabolism করে।','Hepatitis মানে যকৃতের প্রদাহ।'],
['Large Intestine','বৃহদান্ত্র','পানি শোষণ করে ও মল তৈরি করে।','Appendix বৃহদান্ত্রের শুরুতে থাকে।']]},
{id:'cpr',name:'CPR Simulator',bn:'সিপিআর অনুশীলন',color:'#059669',symbol:'+',parts:[
['Check Response','সাড়া দেখো','রোগীকে ডাকো ও কাঁধে হালকা ঝাঁকি দাও।','সাড়া না পেলে সাহায্য ডাকো।'],
['Call for Help','সাহায্য ডাকো','আশপাশের লোক ও emergency team ডাকো, AED আনতে বলো।','একা থাকলে আগে সাহায্যের ব্যবস্থা করো।'],
['Airway','শ্বাসপথ খোলো','Head tilt–chin lift দিয়ে airway খোলো।','ঘাড়ে আঘাত সন্দেহ হলে jaw thrust।'],
['Breathing','শ্বাস দেখো','স্বাভাবিক শ্বাস আছে কি না ১০ সেকেন্ডের বেশি নয় দেখো।','Gasping স্বাভাবিক শ্বাস নয়।'],
['Chest Compression','বুক চাপ দাও','বুকের মাঝখানে দ্রুত ও জোরে চাপ দাও, বুক উঠতে দাও।','প্রাপ্তবয়স্কে গতি মিনিটে ১০০–১২০ বার।'],
['AED','এইডি ব্যবহার','AED এলে নির্দেশনা অনুসরণ করো।','Shock দেওয়ার সময় কেউ রোগীকে ছোঁবে না।']]}
],
questions: [
{id:'q1',course:'med',year:'অনুশীলন প্রশ্ন',type:'Best Answer',q:'একজন রোগী হঠাৎ অজ্ঞান হয়ে গেলে নার্সের প্রথম কাজ কোনটি?',options:['Airway খোলা রাখা ও শ্বাস দেখা','খাবার খাওয়ানো','Discharge paper লেখা','শুধু পরিবারকে ডাকা'],answer:0,explain:['ঠিক। আগে Airway, Breathing, Circulation (ABC) দেখতে হয়।','ভুল। অজ্ঞান রোগীকে মুখে খাবার দিলে aspiration হতে পারে।','ভুল। এটা জরুরি কাজ নয়।','ভুল। পরিবারকে জানানো দরকার, কিন্তু প্রথম কাজ জীবন রক্ষা।']},
{id:'q2',course:'med',year:'অনুশীলন প্রশ্ন',type:'True/False MCQ',q:'Cardiovascular system সম্পর্কে সঠিক বক্তব্য কোনগুলো?',options:['Left Ventricle-এর দেয়াল সবচেয়ে পুরু','Pulmonary Artery-তে অক্সিজেন-সমৃদ্ধ রক্ত যায়','Mitral valve বাম দিকে থাকে','Aorta শরীরের সবচেয়ে বড় ধমনী','স্বাভাবিক প্রাপ্তবয়স্ক pulse ১২০–১৪০/min'],tf:[true,false,true,true,false],explain:['True — সারা শরীরে রক্ত পাঠাতে হয় বলে দেয়াল পুরু।','False — Pulmonary Artery-তে অক্সিজেন-কম রক্ত ফুসফুসে যায়।','True — Left Atrium ও Left Ventricle-এর মাঝে Mitral valve।','True — Aorta largest artery।','False — স্বাভাবিক pulse সাধারণত ৬০–১০০/min।']},
{id:'q3',course:'pharm',year:'অনুশীলন প্রশ্ন',type:'Best Answer',q:'ওষুধ দেওয়ার আগে নার্সের সবচেয়ে জরুরি যাচাই কোনটি?',options:['রোগী, ওষুধ, dose, route ও সময় ঠিক আছে কি না','শুধু ওষুধের রং','শুধু বোতলের আকার','শুধু রোগীর পোশাক'],answer:0,explain:['ঠিক। Five Rights যাচাই ওষুধের ভুল কমায়।','ভুল। রং দিয়ে ওষুধ চেনা নিরাপদ নয়।','ভুল। আকার দিয়ে dose বোঝা যায় না।','ভুল। পোশাকের সঙ্গে ওষুধের সম্পর্ক নেই।']},
{id:'q4',course:'nutri',year:'অনুশীলন প্রশ্ন',type:'True/False MCQ',q:'Nutrition সম্পর্কে সঠিক বক্তব্য কোনগুলো?',options:['BMI দিয়ে পুষ্টির অবস্থা বোঝার একটি ধারণা পাওয়া যায়','Vitamin D-এর অভাবে শিশুদের rickets হতে পারে','সব রোগীর diet একই হওয়া উচিত','Iron-এর অভাবে anemia হতে পারে','MUAC শিশুর পুষ্টি মূল্যায়নে ব্যবহৃত হয়'],tf:[true,true,false,true,true],explain:['True — BMI একটি screening tool।','True — Vitamin D ও calcium-এর ঘাটতিতে হাড় নরম হয়।','False — রোগ, বয়স ও অবস্থা অনুযায়ী diet বদলায়।','True — Iron deficiency anemia সাধারণ কারণ।','True — MUAC অপুষ্টি শনাক্তে ব্যবহৃত হয়।']},
{id:'q5',course:'comm',year:'অনুশীলন প্রশ্ন',type:'Best Answer',q:'Primary Health Care-এর মূল ধারণা কোনটি?',options:['সবার জন্য সহজলভ্য, প্রতিরোধমূলক ও community-ভিত্তিক স্বাস্থ্যসেবা','শুধু বড় হাসপাতালে চিকিৎসা','শুধু ওষুধ বিক্রি','শুধু শহরের মানুষের সেবা'],answer:0,explain:['ঠিক। PHC সবার কাছে পৌঁছানো ও প্রতিরোধে জোর দেয়।','ভুল। PHC হাসপাতাল-কেন্দ্রিক নয়।','ভুল। ওষুধ PHC-এর একটি অংশ মাত্র।','ভুল। গ্রাম ও শহর সবার জন্য।']},
{id:'q6',course:'pedia',year:'অনুশীলন প্রশ্ন',type:'True/False MCQ',q:'শিশু স্বাস্থ্য সম্পর্কে সঠিক বক্তব্য কোনগুলো?',options:['Growth chart দিয়ে শিশুর বৃদ্ধি পর্যবেক্ষণ করা যায়','ডায়রিয়ায় ORS জীবন বাঁচাতে সাহায্য করে','সব শিশুর ওজন একই গতিতে বাড়ে','টিকা অনেক সংক্রামক রোগ প্রতিরোধ করে','শিশুর জ্বর মানেই সবসময় antibiotic লাগবে'],tf:[true,true,false,true,false],explain:['True — নিয়মিত ওজন মাপলে বৃদ্ধির ধারা বোঝা যায়।','True — ORS dehydration প্রতিরোধ করে।','False — বয়স ও শিশুভেদে বৃদ্ধির গতি বদলায়।','True — EPI টিকা রোগ প্রতিরোধের প্রধান উপায়।','False — জ্বরের কারণ অনুযায়ী চিকিৎসা হয়।']}
],
normalValues:[['Blood Pressure','সাধারণত 120/80 mmHg-এর নিচে (প্রাপ্তবয়স্ক)'],['Pulse (adult)','60–100 /min'],['Respiration (adult)','12–20 /min'],['Temperature','36.5–37.5 °C'],['SpO2','সাধারণত 95–100%'],['Fasting blood sugar','70–99 mg/dL'],['Hemoglobin (female)','প্রায় 12–15.5 g/dL'],['Hemoglobin (male)','প্রায় 13.5–17.5 g/dL'],['Urine output','কমপক্ষে প্রায় 0.5 ml/kg/hour'],['BMI (adult)','18.5–24.9 স্বাভাবিক ধরা হয়']],
abbreviations:[['BNMC','Bangladesh Nursing and Midwifery Council'],['CPR','Cardiopulmonary Resuscitation'],['EPI','Expanded Programme on Immunization'],['ICU','Intensive Care Unit'],['IV','Intravenous'],['IM','Intramuscular'],['NG','Nasogastric'],['ORS','Oral Rehydration Salt/Solution'],['PHC','Primary Health Care'],['SDG','Sustainable Development Goals'],['UTI','Urinary Tract Infection'],['COPD','Chronic Obstructive Pulmonary Disease']]
};
