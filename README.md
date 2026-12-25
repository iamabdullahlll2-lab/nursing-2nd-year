# Nursing 2nd Year

Diploma in Nursing Science and Midwifery (BNMC) ২য় বর্ষের শিক্ষার্থীদের জন্য বাংলা PWA ওয়েব অ্যাপ।

## যা আছে

- রঙিন হোমপেজ
- ৫টি বই/কোর্স: Medical & Surgical Nursing, Pharmacology, Nutrition and Dietetics, Community Health Nursing, Pediatric Nursing
- BNMC সিলেবাস অনুযায়ী মোট ৯১টি ইউনিট
- ৯১টি ইউনিটের প্রতিটিতেই বিস্তারিত বাংলা পাঠ: সহজ ব্যাখ্যা, Nursing care, কঠিন শব্দের অর্থ, পরীক্ষার পয়েন্ট, SQ/EQ ও Viva প্রশ্নোত্তর
- Anatomy Lab-এ textbook-মানের লেবেলযুক্ত 2D ডায়াগ্রাম ১৪টি সিস্টেমের: Heart, Lungs, Kidney, Brain, Digestive System, CPR, Cell & Tissue, Skeletal, Muscular, Nervous, Endocrine, Lymphatic & Immune, Skin, Eye & Ear — প্রতিটি অংশে নম্বর ও বাংলা+English লেবেল, ধাপে ধাপে গাইডেড পাঠ (পরের ধাপ চাপলে অংশ হাইলাইট + সহজ বাংলা ব্যাখ্যা + পরীক্ষার পয়েন্ট), অংশে ট্যাপ, zoom/pan, Quiz Mode। সব ডায়াগ্রাম কোডে আঁকা SVG, কোনো বাইরের ছবি/মডেল নেই
- Experiment ও Lab Practice: ৭টি experiment-এর উদ্দেশ্য, প্রয়োজনীয় জিনিস, ধাপে ধাপে procedure ও সতর্কতা
- Exercise ও Practice: MCQ True/False, Best Answer, Viva, Flashcard, Exam Mode
- আসল পরীক্ষায় আসা ১৭১টি SQ/EQ টপিক মডেল উত্তরের কাঠামোসহ, বিষয় ধরে ফিল্টার
- Question Bank: যাচাই করা 162টি BNMC প্রশ্ন (২০২১–২০২৫, উৎসসহ) + অনুশীলন প্রশ্ন; বছর ও বিষয় ধরে ফিল্টার, উত্তর ও প্রতিটি অপশনের বাংলা ব্যাখ্যা
- Voice-এ পাঠ শোনা, Search, Bookmark, Progress, Score, Mistake Notebook
- Normal Values, Abbreviation, Dose Calculator, BMI Calculator, পড়ার রুটিন
- Dark Mode ও Offline PWA

## সততার নীতি

যাচাই করা আসল BNMC প্রশ্নে বছরসহ ট্যাগ থাকবে। যাচাই না হওয়া প্রশ্নে “অনুশীলন প্রশ্ন” লেখা থাকবে। ভুয়া বছর বা ভুয়া বোর্ড-ট্যাগ ব্যবহার করা হবে না।

## GitHub Pages-এ প্রকাশ

1. GitHub-এ নতুন repository তৈরি করো, যেমন `nursing-2nd-year`.
2. এই ফোল্ডারের সব ফাইল repository-তে push করো।
3. Repository-র **Settings → Pages**-এ যাও।
4. Source হিসেবে **Deploy from a branch** বেছে নাও।
5. Branch `main` ও folder `/ (root)` সিলেক্ট করে Save করো।
6. কিছুক্ষণ পর GitHub Pages-এর লিংক পাওয়া যাবে।

কমান্ড লাইন দিয়ে push করতে চাইলে:

```bash
git init
git add .
git commit -m "Nursing 2nd Year PWA"
git branch -M main
git remote add origin https://github.com/USERNAME/nursing-2nd-year.git
git push -u origin main
```

## পরের ধাপ

- আরও বছরের (২০১৯, ২০২০, ২০২৬) যাচাই করা প্রশ্ন ও SQ/EQ যোগ করে Question Bank আরও বড় করা
- আরও ডায়াগ্রাম ও অ্যানিমেশন যোগ করা

## Anatomy Lab ডায়াগ্রাম সম্পর্কে
- সব ডায়াগ্রামই এই অ্যাপের নিজের কোডে আঁকা SVG (HTML/CSS/JS)। কোনো তৈরি 3D মডেল বা বাইরের ছবি ব্যবহার করা হয়নি। এগুলো textbook ধাঁচের শিক্ষামূলক ডায়াগ্রাম — আসল অঙ্গের হুবহু ছবি নয়।
