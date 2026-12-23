# HooBank — React Landing Page (Practice Project)

A dark, gradient banking landing page built with **React 19, Vite 6 and
Tailwind CSS 3.4**, deployed on Firebase Hosting.

> **Honest framing:** this is a frontend learning/practice project.
> "HooBank" is a fictional brand — there is no real bank, account system or
> payment processing behind this page. The stats, testimonials and company
> logos are placeholder demo content. I built it to practise component-based
> React, responsive Tailwind layouts and deploying a Vite app.

## 🔗 Live Demo

**[project-for-bank-20f2d.web.app](https://project-for-bank-20f2d.web.app)**
(verified loading, December 2026)

## 📸 Preview

![HooBank hero illustration](src/assets/robot.webp)

## ✨ What's on the page

- Sticky blurred header with responsive navigation (mobile hamburger menu)
- Hero, stats, features, billing, card-deal, testimonials, client-logo and
  call-to-action sections, each a reusable React component
- Data-driven sections: nav links, features, stats, feedback and footer
  links all come from `src/constants/index.js`
- Accessibility basics: semantic landmarks, ordered headings, real anchors
  and buttons, visible keyboard focus, `prefers-reduced-motion` support,
  meaningful alt text and lazy-loaded images
- WebP illustrations (the three large images went from ~2.25 MB of PNG to
  ~0.48 MB) and an ESLint setup (`npm run lint`)

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI library |
| [Vite 6](https://vitejs.dev/) | Build tool & dev server |
| [Tailwind CSS 3.4](https://tailwindcss.com/) | Utility-first styling |
| [Firebase Hosting](https://firebase.google.com/) | Deployment |

## 📁 Project Structure

```
src/
├── assets/          # Images, icons, SVGs (barrel export in index.js)
├── components/      # Navbar, Hero, Stats, Business, Billing, CardDeal,
│                    # Testimonials, Clients, CTA, Footer, Button, GetStarted
├── constants/       # Static data (nav links, features, stats, feedback…)
├── style.js         # Shared Tailwind class presets
├── App.jsx          # Root layout component
└── index.css        # Global styles & custom gradients
```

## 🚀 Getting Started

Prerequisites: [Node.js](https://nodejs.org/) v18+ and npm.

```bash
git clone https://github.com/zszoshosha/hoo-bank.git
cd hoo-bank
npm install
npm run dev      # start the dev server
npm run lint     # run ESLint
npm run build    # production build into dist/
npm run preview  # preview the production build
```

Deploying to Firebase Hosting (needs the Firebase CLI and access to the
project): `npm run build && firebase deploy --only hosting`.

## 🎯 What I practised

- Splitting a landing page into small, reusable components with shared
  style presets instead of repeating long class strings
- Responsive design with custom Tailwind breakpoints (`xs`, `ss`, `md`…)
- Rendering lists from a constants file with `map`
- Fixing a build that only worked on case-insensitive filesystems,
  converting images to WebP, and adding linting

## 📄 License / ملحوظة

Learning project — no license is granted for the design assets. Company
logos shown on the page are trademarks of their respective owners and are
used as placeholders only.

---

## 🇪🇬 بالعربي

صفحة هبوط (Landing Page) لبنك خيالي اسمه **HooBank**، مبنية بـ
**React 19 وVite 6 وTailwind CSS 3.4** ومنشورة على Firebase Hosting.

> **بصراحة:** ده مشروع تدريب وتعلّم فرونت إند، مش منتج بنكي حقيقي.
> مفيش بنك فعلي ولا حسابات ولا معالجة مدفوعات ورا الصفحة، والأرقام
> وآراء العملاء وشعارات الشركات اللي فيها محتوى تجريبي (Placeholder).
> عملته عشان أتدرّب على تقسيم الواجهة لمكوّنات React قابلة لإعادة
> الاستخدام، والتصميم المتجاوب بـ Tailwind، ونشر تطبيق Vite.

### 🔗 الديمو المباشر

**[project-for-bank-20f2d.web.app](https://project-for-bank-20f2d.web.app)**
(اتأكدت إنه شغال، ديسمبر 2026)

### ✨ اللي في الصفحة

- هيدر ثابت بخلفية ضبابية وتنقّل متجاوب (قائمة همبرجر على الموبايل)
- أقسام: Hero، إحصائيات، مميزات، فوترة، عروض كروت، آراء عملاء،
  شعارات شركات، ودعوة لاتخاذ إجراء — كل قسم مكوّن React مستقل
- الأقسام مبنية من بيانات في `src/constants/index.js` (روابط التنقّل،
  المميزات، الإحصائيات، الآراء، روابط الفوتر)
- أساسيات إمكانية الوصول: عناصر دلالية، ترتيب عناوين سليم، روابط
  وأزرار حقيقية، تركيز واضح بلوحة المفاتيح، دعم
  `prefers-reduced-motion`، نصوص بديلة للصور وتحميل كسول لها
- صور WebP (الثلاث صور الكبيرة نزلت من حوالي 2.25MB لـ 0.48MB)
  وإعداد ESLint (`npm run lint`)

### 🚀 التشغيل محلياً

محتاج [Node.js](https://nodejs.org/) إصدار 18+ وnpm:

```bash
git clone https://github.com/zszoshosha/hoo-bank.git
cd hoo-bank
npm install
npm run dev      # تشغيل سيرفر التطوير
npm run lint     # فحص ESLint
npm run build    # بناء نسخة الإنتاج في dist/
npm run preview  # معاينة نسخة الإنتاج
```

### 🎯 اتدرّبت على إيه

- تقسيم صفحة الهبوط لمكوّنات صغيرة قابلة لإعادة الاستخدام مع أنماط
  مشتركة بدل تكرار كلاسات طويلة
- التصميم المتجاوب بنقاط توقف مخصصة في Tailwind
- عرض القوائم من ملف ثوابت باستخدام `map`
- إصلاح بناء كان بيشتغل بس على أنظمة ملفات غير حساسة لحالة الأحرف،
  وتحويل الصور لـ WebP، وإضافة فحص ESLint
