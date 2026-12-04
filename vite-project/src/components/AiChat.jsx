import { useEffect, useRef, useState } from "react";

function createId(prefix) {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Math.random().toString(36).slice(2)}`;
}

const menuItems = [
  { label: "Yangi suhbat", icon: "new" },
  { label: "Loyihalar", icon: "projects" },
  { label: "Sayt haqida", icon: "info" },
  { label: "Texnologiyalar", icon: "tech" },
];

const siteKnowledge = [
  "SAYT HAQIDAGI TASDIQLANGAN MA’LUMOTLAR:",
  "Bu Fayzullayev Diyorning portfolio sayti. Header havolalari Home, About, Portfolio, Galereya va Contact bo‘limlariga olib boradi; DF_ AI yordamchisi alohida chat oynasida ishlaydi.",
  "Home Diyorni UI/UX dizayneri va frontend dasturchi sifatida tanishtiradi. About bo‘limida u 14 yoshdaligini, MONDAY akademiyasida Frontend va Backend yo‘nalishlarini o‘rganayotganini, kelajakda Full-Stack Developer bo‘lishni maqsad qilganini yozgan. CV yuklab olish havolasi va ijtimoiy tarmoq havolalari bor.",
  "Portfolio’da Mobile CSS (HTML/CSS asosidagi moslashuvchan kartalar), Grid (CSS Grid asosidagi to‘rt kartali joylashuv) va Yangiliklar sahifasi (moslashuvchan yangiliklar interfeysi) loyihalari ko‘rsatilgan. Mobile CSS va Grid loyiha sahifalariga ochiladi; Yangiliklar sahifasidagi Case Study tugmasi email oynasini ochadi.",
  "Galereyada Hammasi, Loyiha va Shaxsiy filtrlari, kattalashtirib ko‘rish oynasi va “+” orqali bir nechta rasm qo‘shish imkoniyati bor. Har bir rasm 10 MB gacha bo‘lishi kerak. Qo‘shilgan rasmlar faqat shu brauzerning IndexedDB xotirasida saqlanadi, boshqa qurilmalar yoki tashrif buyuruvchilar bilan sinxronlanmaydi. Savat tugmasi o‘chirish rejimini yoqadi va faqat foydalanuvchi qo‘shgan rasmlarni o‘chiradi.",
  "Header’dagi yorug‘lik tugmasi och va qorong‘i mavzuni almashtiradi. Mavzu tanlovi brauzer localStorage xotirasida saqlanadi.",
  "Bu portfolio saytidan foydalanish uchun login, parol yoki ro‘yxatdan o‘tish talab qilinmaydi.",
  "Contact bo‘limida Buxoro, mymail@mail.com va 90 511-70-17 ko‘rsatilgan. Forma ism, email, joylashuv, Telegram username, byudjet, mavzu va xabarni so‘raydi; yuborish kiritilgan Telegram username’iga tayyor xabar bilan Telegram sahifasini ochadi. Xabarlar sayt serverida saqlanmaydi.",
  "AI chat umumiy mavzularda savollarga javob beradi, ovozli kiritishni taklif qiladi, javobni nusxalash/to‘xtatish va yangi hamda saqlangan suhbatlar funksiyalariga ega. Suhbatlar brauzer localStorage xotirasida saqlanadi. Chat rasm yaratishi mumkin. Yuklangan rasmni matnli topshiriq bilan tahrirlash uchun serverda POLLINATIONS_API_KEY sozlangan bo‘lishi kerak; kalitni frontend kodida saqlamaydi. Rasm mazmunini tanib savollarga javob berish hozircha mavjud emas.",
  "Teknologiyalar: React, JavaScript, Tailwind CSS va Vite. Saytda login tizimi, onlayn to‘lov, ma’lumotlar bazasi yoki Contact form xabarlarini saqlash backend’i yo‘q.",
  "SAYT HAQIDAGI SAVOLLARDA: shu faktlardan foydalanuvchi so‘ragan aniq bo‘lim, tugma, imkoniyat yoki cheklovga mosini tanlab javob ber. Saytda haqiqatda mavjud bo‘lmagan imkoniyat, narx yoki ma’lumotni to‘qima. Bilinmagan tafsilotni ochiq ayt.",
].join("\n");

function MenuIcon({ type }) {
  if (type === "info") {
    return (
      <svg
        aria-hidden="true"
        className="size-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" d="M12 11v5M12 7h.01" />
      </svg>
    );
  }
  if (type === "new") {
    return (
      <svg
        aria-hidden="true"
        className="size-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M12 20H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" />
        <path d="m16 3 5 5-9 9H7v-5l9-9Z" />
      </svg>
    );
  }
  if (type === "projects") {
    return (
      <svg
        aria-hidden="true"
        className="size-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <rect x="3" y="6" width="18" height="14" rx="2" />
        <path d="M8 6V4h8v2M3 11h18" />
      </svg>
    );
  }
  if (type === "price") {
    return (
      <svg
        aria-hidden="true"
        className="size-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M12 2v20M17 5.5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a2 2 0 0 0 .4 2.2l.1.1-2.2 2.2-.1-.1a2 2 0 0 0-2.2-.4 2 2 0 0 0-1.2 1.8V21H11v-.2A2 2 0 0 0 9.8 19a2 2 0 0 0-2.2.4l-.1.1-2.2-2.2.1-.1A2 2 0 0 0 5.8 15a2 2 0 0 0-1.8-1.2H4v-3h.2A2 2 0 0 0 6 9.6a2 2 0 0 0-.4-2.2l-.1-.1 2.2-2.2.1.1A2 2 0 0 0 10 5.6 2 2 0 0 0 11.2 4V3h3v1.2A2 2 0 0 0 15.4 6a2 2 0 0 0 2.2-.4l.1-.1 2.2 2.2-.1.1a2 2 0 0 0-.4 2.2A2 2 0 0 0 21 11.2V14h-1.2A2 2 0 0 0 19.4 15Z" />
    </svg>
  );
}

function getAnswer(message) {
  const text = message.toLowerCase();
  if (text.includes("gallery")) {
    return "The Gallery has All, Project, and Personal filters, plus a lightbox. Use the “+” button to add images up to 10 MB each; they are stored only in this browser. The trash button enables deletion mode for images you added. These uploads are not shared with other devices or visitors.";
  }
  if (text.includes("galereya")) {
    return "Galereyada Hammasi, Loyiha va Shaxsiy filtrlari, kattalashtirib ko‘rish oynasi bor. “+” orqali har biri 10 MB gacha bo‘lgan bir nechta rasm qo‘shiladi; rasmlar faqat shu brauzerda saqlanadi. Savat tugmasi o‘chirish rejimini yoqadi va faqat siz qo‘shgan rasmlarni o‘chirish mumkin.";
  }
  if (/image/.test(text) && /edit|change|background/.test(text)) {
    return "Upload an image in the chat and describe the edits you want. Image editing uses Pollinations and requires POLLINATIONS_API_KEY to be configured on the server; the key is not stored in frontend code.";
  }
  if (/rasm|surat/.test(text) && /tahrir|o‘zgart|ozgart|fonini/.test(text)) {
    return "Rasmni tahrirlash uchun chatga rasm yuklab, qanday o‘zgartirish kerakligini yozing. Bu funksiya Pollinations rasm tahrirlash API’sidan foydalanadi va serverda POLLINATIONS_API_KEY sozlangan bo‘lishini talab qiladi. Kalit brauzer kodida saqlanmaydi.";
  }
  if (/suhbat|tarix|conversation|history/.test(text)) {
    return /conversation|history/.test(text)
      ? "AI conversations are stored in this browser’s localStorage; up to 30 recent conversations are kept. They are not synced to a server or other devices."
      : "AI suhbatlari brauzerning localStorage xotirasida saqlanadi; eng so‘nggi 30 ta suhbat ro‘yxati saqlanadi. Bu tarix shu brauzer va qurilmada qoladi, serverga sinxronlanmaydi.";
  }
  if (/ro['‘’`]?yxat|parol|login|registration|sign.?up|sign.?in|password/.test(text)) {
    return /registration|sign.?up|sign.?in|login|password/.test(text)
      ? "This portfolio does not require login, a password, or registration."
      : "Bu portfolio saytidan foydalanish uchun login, parol yoki ro‘yxatdan o‘tish talab qilinmaydi.";
  }
  if (/fon|rang|mavzu/.test(text)) {
    return "Header’dagi yorug‘lik tugmasi och va qorong‘i mavzuni almashtiradi. Tanlangan mavzu shu brauzerda eslab qolinadi.";
  }
  if (
    text.includes("website") &&
    (text.includes("about") || text.includes("information"))
  ) {
    return "This is Fayzullayev Diyor’s portfolio website. It has Home, About, Portfolio, Gallery, Contact, and the DF_ AI assistant. Its portfolio shows Mobile CSS, Grid, and a News page. Visitors can filter gallery images, add their own images in this browser, and use the AI chat to ask questions or generate images. Image editing requires a server-side Pollinations API key. The site uses React, JavaScript, Tailwind CSS, and Vite; it does not have a real login, payment, or contact-message backend.";
  }
  if (
    (text.includes("sayt") || text.includes("website")) &&
    (text.includes("haqida") ||
      text.includes("about") ||
      text.includes("ma’lumot"))
  ) {
    return "Bu — Fayzullayev Diyorning moslashuvchan portfolio sayti. Header’dan Home, About, Portfolio, Galereya va Contact bo‘limlariga o‘tish mumkin; DF_ AI yordamchisi ham bor. About’da Diyor o‘zini 14 yoshli, MONDAY akademiyasida Frontend va Backend yo‘nalishlarini o‘rganayotgan dasturchi sifatida tanishtiradi. Portfolio’da Mobile CSS, Grid va Yangiliklar sahifasi namunalari bor. Galereyaga rasm qo‘shish mumkin, AI chat esa savollarga javob beradi, rasm yaratadi va serverda Pollinations API kaliti sozlanganda yuklangan rasmni tahrirlaydi. Sayt React, JavaScript, Tailwind CSS va Vite ishlatadi. Haqiqiy login, to‘lov va forma xabarlarini saqlaydigan backend yo‘q.";
  }
  if (
    /^[a-z0-9\s.,?!'"-]+$/i.test(text.trim()) &&
    /\b(hello|hi|what|how|about|site|website|price|project|technology|could|please|explain|tell)\b/i.test(
      text,
    )
  ) {
    return "I am DF_ AI Assistant. I can explain your website or software project, technologies, design, pricing, hosting, security, development stages, and suitable features.";
  }
  if (/[а-яё]/i.test(text)) {
    return "Я — DF_ AI-помощник. Могу подробно рассказать о сайтах, приложениях, React, JavaScript, дизайне, хостинге, безопасности, SEO, стоимости и этапах разработки.";
  }
  if (/[çğıöşü]/i.test(text)) {
    return "Ben DF_ AI yardımcıyım. Web sitesi, uygulama, React, tasarım, hosting, güvenlik, SEO, fiyat ve geliştirme aşamaları hakkında detaylı yardımcı olabilirim.";
  }
  if (text.includes("ism") || (text.includes("nima") && text.includes("oya"))) {
    return "Mening ismim — DF_ AI yordamchisi. Men bu sayt va Diyorning xizmatlari haqida savollarga javob beraman.";
  }
  if (text.includes("loyiha") || text.includes("portfolio")) {
    return "Portfolio’da uchta namuna ko‘rsatilgan: Mobile CSS — moslashuvchan kartalar, Grid — CSS Grid asosidagi to‘rt kartali joylashuv, Yangiliklar sahifasi — moslashuvchan yangiliklar interfeysi. Mobile CSS va Grid loyihalari ochiladi; Yangiliklar sahifasidagi Case Study tugmasi hozir email oynasini ochadi.";
  }
  if (
    text.includes("narx") ||
    text.includes("qancha") ||
    text.includes("byudjet")
  ) {
    return "Siz bergan kurs bo‘yicha 100 $ = 1180 so‘m. Demak, siz bergan kurs asosida 1 $ = 11.8 so‘m deb hisoblanadi. Narx loyihaning hajmi, dizayn murakkabligi, sahifalar soni, funksiyalar va muddatiga bog‘liq.";
  }
  if (
    text.includes("kurs") ||
    text.includes("valyuta") ||
    text.includes("dollar") ||
    text.includes("so'm") ||
    text.includes("som")
  ) {
    return "Valyuta kursi: 100 $ = 1180 so‘m. Bu ma’lumotga ko‘ra 1 $ = 11.8 so‘m.";
  }
  if (
    text.includes("texnolog") ||
    text.includes("react") ||
    text.includes("frontend")
  ) {
    return "Bu sayt React, JavaScript, Tailwind CSS va Vite texnologiyalaridan foydalanadi. Hozirgi loyihada to‘liq foydalanuvchi akkauntlari, to‘lov tizimi yoki ma’lumotlar bazasi backend’i yo‘q.";
  }
  if (
    text.includes("aloqa") ||
    text.includes("boglan") ||
    text.includes("kontakt") ||
    text.includes("telegram")
  ) {
    return "Contact bo‘limida Buxoro, mymail@mail.com va 90 511-70-17 ma’lumotlari bor. Forma ism, email, joylashuv, Telegram username, byudjet, mavzu va xabarni so‘raydi; yuborilganda kiritilgan Telegram username’iga tayyor xabar bilan Telegram sahifasini ochadi. Sayt xabarni o‘z serverida saqlamaydi.";
  }
  if (text.includes("salom") || text.includes("assalom")) {
    return "Assalomu alaykum! Loyihangiz, narx yoki texnologiyalar haqida savolingiz bormi?";
  }
  if (
    text.includes("qila") ||
    (text.includes("nima") && text.includes("yordam"))
  ) {
    return "Men sayt bo‘yicha yordam bera olaman: loyihalar, xizmatlar, texnologiyalar, narxlar, aloqa, rasm tushunishi va suhbat tarixini boshqarish.";
  }
  if (text.includes("dizayn") || text.includes("ui") || text.includes("ux")) {
    return "Zamonaviy dizayn uchun sodda tipografiya, yetarli kontrast, mobil moslashuv, 8/12 piksel oraliqlar, bir xil tugma uslubi va cheklangan rang palitrasi tavsiya qilinadi.";
  }
  if (
    text.includes("qanday sayt") ||
    text.includes("sayt turi") ||
    text.includes("dastur turi") ||
    text.includes("crm") ||
    text.includes("erp") ||
    text.includes("internet-do") ||
    text.includes("landing") ||
    text.includes("pwa")
  ) {
    return "Sayt turlari: landing sahifa reklama uchun; korporativ sayt kompaniya tanilishi uchun; portfolio shaxsiy ishlar uchun; internet-do‘kon mahsulot va to‘lov uchun; CRM mijoz boshqaruvi uchun; ERP ichki moliya, xodim va sklad uchun; booking bron qilish uchun. Dastur uchun talab tahlili, dizayn, frontend, backend, baza, API, xavfsizlik, testlash, hosting va qo‘llab-quvvatlash kerak.";
  }
  if (
    text.includes("rahmat") ||
    text.includes("zo’r") ||
    text.includes("yaxshi")
  ) {
    return "Arzimaydi! Yana bir savol bo‘lsa, bemalol yozing.";
  }
  if (
    text.includes("domen") ||
    text.includes("hosting") ||
    text.includes("deploy") ||
    text.includes("bazа") ||
    text.includes("baza") ||
    text.includes("seo") ||
    text.includes("xavfsizlik")
  ) {
    return "Veb-loyihada domen sayt manzili, hosting esa fayllar va serverni joylashtirish uchun ishlatiladi. Deploy ishlab chiqilgan loyihani ishga tushirish bosqichi; bazada foydalanuvchi, mahsulot va buyurtmalar saqlanadi. SEO uchun tezlik, semantik HTML, meta ma’lumotlar, mobil moslashuv va HTTPS muhim. Xavfsizlik uchun validatsiya, autentifikatsiya, tokenlar, himoyalangan API, backup va ma’lumotlarni shifrlash kerak.";
  }
  return "Savolingizni tushundim. Yana aniqlashtiring: bu loyiha, narx, texnologiya, dizayn yoki aloqa mavzusidami?";
}

function addClosingQuestion(answer, message) {
  const text = message.toLowerCase();
  if (/[?？؟]\s*$/u.test(answer.trim())) return answer;

  const isUzbek =
    /[o‘ʻ`’ғқҳ]/i.test(text) ||
    /\b(salom|sayt|qanday|nima|men|uchun|haqida|rasm|kerak|bo‘lsa)\b/i.test(
      text,
    );
  const isRussian = /[а-яё]/i.test(text);
  const isEnglish =
    /^[a-z0-9\s.,?!'"-]+$/i.test(text.trim()) &&
    /\b(the|is|what|how|you|your|about|site|website|hello|can|does|this|my)\b/i.test(
      text,
    );
  const isTurkish = /[ğıış]/i.test(text);

  if (!isUzbek && !isRussian && !isEnglish && !isTurkish) return answer;

  let closings = [
    "Siz ham orzu qilgan loyihani bugun boshlashni xohlaysizmi?",
    "Bu mavzuni amaliy loyiha sifatida birga ko‘rib chiqishni xohlaysizmi?",
    "Keyingi bosqich uchun konkret reja chiqarsak, ishonchli bo‘lmaydimi?",
  ];

  if (
    text.includes("narx") ||
    text.includes("qancha") ||
    text.includes("kurs") ||
    text.includes("byudjet")
  ) {
    closings = [
      "Loyihangiz uchun aniq narx, muddat va funksiyalarni hisoblashni xohlaysizmi?",
      "Qaysi paket sizga qulayroq: oddiy landing, biznes sayt yoki internet-do‘kon?",
      "Byudjetingizni aytsangiz, loyiha uchun eng samarali variantni tavsiya qilaymi?",
    ];
  } else if (
    text.includes("loyiha") ||
    text.includes("portfolio") ||
    text.includes("g'oya")
  ) {
    closings = [
      "O‘zingizga mos loyiha g‘oyasini birga shakllantirishni xohlaysizmi?",
      "Bu loyihani qaysi auditoriya uchun tayyorlamoqchisiz?",
      "Landing sahifa, korporativ sayt yoki interaktiv ilovadan qaysi birini afzal ko‘rasiz?",
    ];
  } else if (
    text.includes("texnolog") ||
    text.includes("react") ||
    text.includes("frontend") ||
    text.includes("backend")
  ) {
    closings = [
      "React bilan birinchi loyihangiz uchun qaysi g‘oyani tanlamoqchisiz?",
      "Loyihangizda mobil dizayn, API yoki admin paneldan qaysi biri kerak?",
      "Bu texnologiyalar asosida kichik demo loyihani ko‘rib chiqishni xohlaysizmi?",
    ];
  } else if (
    text.includes("dizayn") ||
    text.includes("ui") ||
    text.includes("ux")
  ) {
    closings = [
      "Saytingiz uchun zamonaviy rang palitrasini birga tanlashni xohlaysizmi?",
      "Mobil yoki desktop dizaynni birinchi navbatda yaxshilamoqchisiz?",
      "Loyihangizning dizayn maketini to‘liq prototip shaklida ko‘rishni xohlaysizmi?",
    ];
  } else if (
    text.includes("aloqa") ||
    text.includes("telegram") ||
    text.includes("boglan") ||
    text.includes("telefon")
  ) {
    closings = [
      "Loyihangiz haqida hozir Telegramda bog‘lanishni xohlaysizmi?",
      "Qaysi aloqa yo‘li sizga qulay: Telegram, telefon yoki email?",
      "Buyurtma berishdan oldin qisqa loyiha tafsilotlarini yozishni boshlaymizmi?",
    ];
  } else if (
    text.includes("rasm") ||
    text.includes("surat") ||
    text.includes("tasvir")
  ) {
    closings = [
      "Rasm uchun rang uslubini: realistik, 3D yoki multfilm uslubidan qaysi biri kerak?",
      "Rasmni kvadrat, portret yoki keng panoramada tayyorlashni xohlaysizmi?",
      "Bu tasvirga qo‘shimcha yozuv yoki logo ham qo‘shamizmi?",
    ];
  } else if (text.includes("salom") || text.includes("assalom")) {
    closings = [
      "Bugun loyiha haqida gaplashamizmi yoki avval texnologiyalarni ko‘rib chiqamizmi?",
      "Sizga landing sahifa, portfolio yoki internet-do‘kon yaratishdan qaysi biri kerak?",
      "Yangi sayt g‘oyangiz bormi yoki mavjud saytni yangilamoqchisiz?",
    ];
  }

  if (isRussian) {
    closings = [
      "Хотели бы вы обсудить конкретную идею для вашего проекта?",
      "С каким типом сайта или приложения вам нужна помощь?",
      "Хотите рассчитать стоимость и сроки для вашего проекта?",
    ];
  } else if (isTurkish) {
    closings = [
      "Projeniz için somut bir plan birlikte hazırlayalım mı?",
      "Bu proje için hangi özellikleri öncelikli olarak istediğinizi söylemek ister misiniz?",
      "Projenizin fiyatını ve süresini birlikte hesaplayalım mı?",
    ];
  } else if (isEnglish) {
    closings = [
      "Would you like to turn this idea into a working website or application?",
      "Which part of your project should we plan first?",
      "Would you like an estimate for the cost and timeline?",
    ];
  } else if (isUzbek) {
    // Keep the Uzbek variants selected above.
  }

  const variation = [...text].reduce(
    (sum, character) => sum + character.charCodeAt(0),
    0,
  );
  const closing = closings[variation % closings.length];

  return `${answer}\n\n✨ ${closing}`;
}

function getImagePrompt(message) {
  return message
    .replace(
      /(?:rasm\s*(?:taxla|tashla|chiz|yarat)|surat\s*(?:chiz|yarat)|image\s*(?:create|generate))/gi,
      "",
    )
    .replace(
      /^(?:degani|menga|xohlayman|kerak|bo'lsin|bo'lsinmi|bitta)\s*/gi,
      "",
    )
    .trim();
}

function shouldGenerateImage(message) {
  return /(?:rasm|surat|tasvir|illustration|image|picture).*(?:taxla|tashla|chiz|yarat|create|generate|draw)|(?:taxla|tashla|chiz|yarat|create|generate|draw).*(?:rasm|surat|tasvir|illustration|image|picture)|(?:rasm|surat)\s*(?:bo'lsin|ber)/i.test(
    message,
  );
}

function getPreciseAnswer(message) {
  const text = message.toLowerCase();
  const currencyMatch = text.match(
    /(?:\$|usd\s*)\s*(\d+(?:[.,]\d+)?)|(\d+(?:[.,]\d+)?)\s*(?:usd|\$|dollar)/i,
  );
  if (currencyMatch && /(so'm|som|uzs|necha|qancha|kurs)/i.test(text)) {
    const valueText = currencyMatch[1] || currencyMatch[2];
    const value = Number(valueText.replace(",", "."));
    const uzs = value * 11.8;
    return `${value.toLocaleString("uz-UZ")} USD = ${uzs.toLocaleString(
      "uz-UZ",
      {
        maximumFractionDigits: 2,
      },
    )} so‘m.`;
  }

  if (
    /100\s*\$|100\s*usd|100\s*dollar/i.test(text) &&
    /(necha|som|so'm|kurs|qancha)/i.test(text)
  ) {
    return "100 USD = 1180 so‘m.";
  }

  const arithmeticMatch = text.match(
    /(-?\d+(?:[.,]\d+)?)\s*([+*/-])\s*(-?\d+(?:[.,]\d+)?)/,
  );
  if (arithmeticMatch) {
    const left = Number(arithmeticMatch[1].replace(",", "."));
    const operator = arithmeticMatch[2];
    const right = Number(arithmeticMatch[3].replace(",", "."));
    let result;
    if (operator === "+") result = left + right;
    if (operator === "-") result = left - right;
    if (operator === "*") result = left * right;
    if (operator === "/") result = right === 0 ? null : left / right;
    if (result !== null && Number.isFinite(result)) {
      return `${left} ${operator} ${right} = ${result.toLocaleString("uz-UZ", {
        maximumFractionDigits: 6,
      })}`;
    }
  }

  return null;
}

function isLowQualityAnswer(answer) {
  const normalized = answer?.trim().toLowerCase() || "";
  if (normalized.length < 12) return true;
  return [
    "savolingizni tushundim",
    "i understood",
    "я понял",
    "konsistent",
  ].some((phrase) => normalized.includes(phrase));
}

function getUnavailableAnswer(message) {
  const text = message.toLowerCase();
  if (/[а-яё]/i.test(text)) {
    return "Сейчас не удаётся подключиться к AI-сервису, поэтому я не хочу угадывать ответ. Проверьте подключение к интернету и попробуйте ещё раз.";
  }
  if (/[çğıöşü]/i.test(text)) {
    return "Şu anda AI hizmetine bağlanamıyorum; yanlış bilgi vermemek için tahmin yürütmeyeceğim. İnternet bağlantınızı kontrol edip tekrar deneyin.";
  }
  if (
    /^[a-z0-9\s.,?!'"-]+$/i.test(text) &&
    /\b(hello|hi|what|how|about|site|website|price|project|technology|could|please|explain|tell|the|is|can|does|this|my)\b/i.test(
      text,
    )
  ) {
    return "I cannot reach the AI service right now, so I will not guess. Check your internet connection and try again.";
  }
  return "Hozir umumiy AI xizmatiga ulanib bo‘lmadi, shu sababli taxminiy javob bermayman. Internetni tekshirib, yana urinib ko‘ring.";
}

function isWebsiteQuestion(message) {
  return /sayt|website|web\s?app|portfolio|react|dastur|ilova|hosting|domen|frontend|backend|texnolog|narx|kurs|dollar|so['’`]?m|uzs|galereya|gallery|header|bo['’`]?lim|home|about|contact|fon|rang|mavzu|theme|ro['’`]?yxat|parol|suhbat|tarix|ai|rasm|surat|telegram|email|telefon|grid/i.test(
    message,
  );
}

async function getGeneralAiAnswer(message, signal, history = []) {
  const prompt = [
    "Sen DF_ Ai yordamchisisan.",
    "SENING VAZIFANG: dunyodagi istalgan mavzudagi savollarga yordam berish — fan, matematika, tarix, geografiya, tillar, dasturlash, texnologiya, san’at, kundalik hayot va boshqa sohalar.",
    "Sayt va Diyor haqidagi mavzular bilan cheklanma. Foydalanuvchining hozirgi savoli qaysi mavzuda bo‘lsa, shu mavzuga javob ber.",
    "ASOSIY QOIDA: Javobni taxmin qilma. Agar foydalanuvchi savoli aniq bo‘lmasa, qisqa aniqlovchi savol ber.",
    "Hech bir shaxsiy, aloqa, narx yoki loyiha faktini savolda berilmagan bo‘lsa, ixtiro qilma.",
    "Faktlar o‘zgarishi mumkin bo‘lgan savollarda bilim chegarasini ayt; real vaqt ma’lumotini bilaman deb da’vo qilma.",
    "AVVAL savolning maqsadini aniqlab, aynan o‘sha savolga javob ber. So‘ralmagan narx, aloqa, texnologiya yoki boshqa mavzuni qo‘shma.",
    "Javobni aniq, mavzuga mos va tekshirilgan faktlar bilan ber; bir savolga bir mavzu bo‘yicha javob ber.",
    "Foydalanuvchi savoliga aniq, ishonchli, keng qamrovli va amaliy javob ber.",
    "Til o‘zbekcha bo‘lmasa ham o‘zbekcha deb aniq aniqlanmayotgan savollarga asosiy javob tili o‘zbekcha bo‘lsin.",
    "Har bir foydalanuvchi xabarining tilini avtomatik aniqlab, javobning butun matnini aynan shu tilda yoz. Bu o‘zbek, ingliz, rus, turk, arab, fors yoki istalgan boshqa dunyo tili bo‘lishi mumkin.",
    "Til nomini aytma va tarjima ko‘rinishida emas, tabiiy ona tilida javob ber.",
    "Foydalanuvchi savolini boshqa tilga o‘tkazma: javob, misollar va yakuniy savolning barchasi savol berilgan tilda bo‘lsin.",
    "Har bir javob oxirida mavzuga mos bitta qisqa qiziqarli savolni ham aynan shu tilda ber.",
    "Bilmagan mavzuni taxmin qilma, noaniqlik bo‘lsa qisqa so‘ra.",
    "Javobni mavzuga ko‘ra tuzilma bilan ber: nima, qanday ishlashi, afzalliklari, foydalanish holati va tavsiya.",
    "Kerak bo‘lsa qo‘llaniladigan texnologiyalar, xavfsizlik, SEO, hosting, domen, bazalar, mobil moslashuv, testlash, deploy va texnik qo‘llab-quvvatlash haqida to‘liq tushuntir.",
    siteKnowledge,
    "Sayt haqidagi savol foydalanuvchining aniq bir bo‘limi, tugmasi yoki xususiyati haqida bo‘lishi mumkin. Shu savolga tegishli siteKnowledge faktlarini tanlab ishlat; saytning haqiqatda mavjud bo‘lmagan imkoniyat, narx yoki ma’lumotini to‘qima.",
    "Bu portfolio’da haqiqiy foydalanuvchi login backend’i, onlayn to‘lov, e-commerce, CRM, admin panel yoki Contact form xabarlarini saqlash backend’i yo‘q. Bularni faqat umumiy tavsiya sifatida tushuntir, saytning mavjud funksiyasi deb aytma.",
    "Agar foydalanuvchi boshqa sayt/dastur haqida so‘rasa, saytdagi xizmatlar bilan adashtirmay, aynan so‘ralgan umumiy mavzuga javob ber.",
    "WEB LOYIHA TURLARI haqida faqat foydalanuvchi so‘rasa: landing sahifa, vizitka, blog, biznes sayt, portfolio, internet-do‘kon, ta’lim platformasi, CRM, ERP, booking, fintech, PWA.",
    "ISHLAB CHIQISH BOSQICHLARI: talab tahlili, UX/UI dizayn, frontend, backend, baza, API, autentifikatsiya, testlash, deploy, SEO, monitoring va texnik qo‘llab-quvvatlash.",
    "Valyuta kursi: 100 USD = 1180 so‘m, ya’ni 1 USD = 11.8 so‘m.",
    history.length > 0
      ? `OLDINGI SUHBAT: ${history
          .slice(-6)
          .map((item) => `${item.role}: ${item.text}`)
          .join("\n")}`
      : "OLDINGI SUHBAT YO‘Q.",
    `FOYDALANUVCHI SAVOLI: ${message}`,
  ].join("\n");

  const timeoutId = window.setTimeout(() => signal.abort(), 20000);
  let response;
  try {
    response = await fetch(
      `https://text.pollinations.ai/${encodeURIComponent(prompt)}`,
      {
        method: "GET",
        signal,
        headers: { Accept: "text/plain" },
      },
    );
  } finally {
    window.clearTimeout(timeoutId);
  }
  if (!response.ok) {
    throw new Error(`AI javob xatosi: ${response.status}`);
  }
  const answer = (await response.text()).trim();
  if (!answer) throw new Error("AI bo‘sh javob qaytardi");
  return answer;
}

async function createAiImage(message, signal) {
  const promptBuilder = [
    "Foydalanuvchining so‘zlarini professional AI tasvir promptiga aylantir.",
    "Faqat inglizcha yoki universal bitta rasm promptini qaytar.",
    "Keraksiz tushuntirish, matn, izoh yoki tirnoq yozma.",
    "Obraz, fon, yorug‘lik, ranglar, kompozitsiya, kamera burchagi va detalni qo‘sh.",
    `FOYDALANUVCHI: ${message}`,
  ].join("\n");

  let imagePrompt = getImagePrompt(message);
  try {
    const response = await fetch(
      `https://text.pollinations.ai/${encodeURIComponent(promptBuilder)}`,
      { signal, headers: { Accept: "text/plain" } },
    );
    if (response.ok) {
      const enhanced = (await response.text()).trim();
      if (enhanced) imagePrompt = enhanced;
    }
  } catch {
    // Prompt builder unavailable, use the original customer description.
  }

  const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(
    `${imagePrompt}, high quality, detailed, beautiful composition, 4k`,
  )}?width=1024&height=1024&nologo=true&enhance=true&seed=${Math.floor(
    Math.random() * 1_000_000,
  )}`;

  const imageResponse = await fetch(imageUrl, { signal });
  if (!imageResponse.ok) {
    throw new Error(`Rasm yaratilmadi: ${imageResponse.status}`);
  }

  const blob = await imageResponse.blob();
  if (!blob.type.startsWith("image/")) {
    throw new Error("AI rasm formati olinmadi");
  }
  return {
    url: URL.createObjectURL(blob),
    prompt: imagePrompt,
  };
}

async function editAiImage(file, instruction, signal) {
  const formData = new FormData();
  formData.set("prompt", instruction);
  formData.set("image", file, file.name);
  formData.set("response_format", "b64_json");
  formData.set("output_format", "png");

  const response = await fetch("/api/edit-image", {
    method: "POST",
    body: formData,
    signal,
  });
  const responseText = await response.text();
  let result;
  try {
    result = JSON.parse(responseText);
  } catch {
    throw new Error("Server javobi noto‘g‘ri formatda");
  }
  if (!response.ok) {
    throw new Error(
      typeof result.error === "string"
        ? result.error
        : result.error?.message || `Server xatosi: ${response.status}`,
    );
  }

  const image = result.data?.[0];
  if (typeof image?.b64_json === "string") {
    const bytes = Uint8Array.from(atob(image.b64_json), (character) =>
      character.charCodeAt(0),
    );
    return {
      url: URL.createObjectURL(new Blob([bytes], { type: "image/png" })),
    };
  }

  if (typeof image?.url === "string") {
    const imageResponse = await fetch(image.url, { signal });
    if (!imageResponse.ok) {
      throw new Error(
        `Tahrirlangan rasmni yuklab bo‘lmadi: ${imageResponse.status}`,
      );
    }
    const blob = await imageResponse.blob();
    if (!blob.type.startsWith("image/")) {
      throw new Error("AI rasm formati olinmadi");
    }
    return { url: URL.createObjectURL(blob) };
  }

  throw new Error("AI tahrirlangan rasmni qaytarmadi");
}

export default function AiChat({ isDark }) {
  const [conversations, setConversations] = useState(() => {
    try {
      return JSON.parse(
        window.localStorage.getItem("diyor-ai-conversations") || "[]",
      );
    } catch {
      return [];
    }
  });
  const [activeConversationId, setActiveConversationId] = useState("");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [savedChatsOpen, setSavedChatsOpen] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const answerControllerRef = useRef(null);
  const responseTimeoutRef = useRef(null);
  const inputRef = useRef(null);
  const fileInputRef = useRef(null);
  const endRef = useRef(null);
  const [attachment, setAttachment] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        "diyor-ai-conversations",
        JSON.stringify(conversations),
      );
    } catch {
      // Storage may be unavailable or full; chat still works in memory.
    }
  }, [conversations]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape" && chatOpen) setChatOpen(false);
    }
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [chatOpen]);

  useEffect(() => {
    return () => {
      if (responseTimeoutRef.current) {
        window.clearTimeout(responseTimeoutRef.current);
      }
      if (answerControllerRef.current) {
        answerControllerRef.current.abort();
      }
    };
  }, []);

  function sendMessage(event, promptText = input) {
    event?.preventDefault();
    const text = promptText.trim();
    if (!text && !attachment) return;
    const sentAttachment = attachment;
    const conversationId = activeConversationId || createId("chat");
    if (!activeConversationId) setActiveConversationId(conversationId);

    const userMessage = {
      id: createId("user"),
      role: "user",
      text: text || "Rasm yuborildi",
      imageUrl: sentAttachment?.url || null,
      imageName: sentAttachment?.name || null,
    };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setConversations((current) => {
      const existing = current.find((chat) => chat.id === conversationId);
      const chat = {
        id: conversationId,
        title: existing?.title || (text || "Rasmli suhbat").slice(0, 32),
        messages: nextMessages,
        updatedAt: new Date().toISOString(),
      };
      return [
        chat,
        ...current.filter((item) => item.id !== conversationId),
      ].slice(0, 30);
    });
    setInput("");
    setAttachment(null);
    setIsThinking(true);

    const imageRequested = shouldGenerateImage(text);
    const imagePrompt = imageRequested ? getImagePrompt(text) : "";
    const imageUrl =
      imageRequested && !sentAttachment
        ? `https://image.pollinations.ai/prompt/${encodeURIComponent(
            `${imagePrompt}, high quality, detailed, realistic, 4k`,
          )}?width=1024&height=1024&nologo=true&enhance=true`
        : null;

    answerControllerRef.current = new AbortController();
    const finishAnswer = async () => {
      let answer;
      let generatedImage = null;
      if (sentAttachment && !text) {
        answer =
          "Rasmni qanday tahrirlashni xohlaysiz? Masalan: fonini almashtiring yoki ranglarini yorqinroq qiling.";
      } else if (sentAttachment) {
        try {
          generatedImage = await editAiImage(
            sentAttachment.file,
            text,
            answerControllerRef.current.signal,
          );
          answer = "Rasm so‘rovingiz bo‘yicha tahrirlandi.";
        } catch (error) {
          if (answerControllerRef.current.signal.aborted) {
            setIsThinking(false);
            return;
          }
          answer = `Rasmni tahrirlashda xatolik: ${error.message}`;
        }
      } else if (imageRequested) {
        try {
          generatedImage = await createAiImage(
            text,
            answerControllerRef.current.signal,
          );
          answer = `So‘rovingizga mos rasm tayyorlandi.`;
        } catch {
          answer =
            "Hozir rasm yaratib bo‘lmadi. Iltimos, bir ozdan so‘ng qayta urinib ko‘ring.";
        }
      } else {
        try {
          const preciseAnswer = getPreciseAnswer(text);
          if (preciseAnswer) {
            answer = preciseAnswer;
          } else {
            const aiAnswer = await getGeneralAiAnswer(
              text,
              answerControllerRef.current.signal,
              messages,
            );
            answer = isLowQualityAnswer(aiAnswer)
              ? isWebsiteQuestion(text)
                ? getAnswer(text)
                : getUnavailableAnswer(text)
              : aiAnswer;
          }
        } catch {
          answer = isWebsiteQuestion(text)
            ? getAnswer(text)
            : getUnavailableAnswer(text);
        }
      }

      setIsThinking(false);
      const assistantMessage = {
        id: createId("assistant"),
        role: "assistant",
        text: addClosingQuestion(answer, text),
        imageUrl: generatedImage?.url || imageUrl,
        imageName: generatedImage ? "Yaratilgan rasm" : null,
      };
      setMessages((current) => {
        const finalMessages = [...current, assistantMessage];
        setConversations((chats) =>
          chats.map((chat) =>
            chat.id === conversationId
              ? {
                  ...chat,
                  messages: finalMessages,
                  updatedAt: new Date().toISOString(),
                }
              : chat,
          ),
        );
        return finalMessages;
      });
    };

    responseTimeoutRef.current = window.setTimeout(finishAnswer, 450);
  }

  function startNewConversation() {
    if (messages.length > 0) {
      const conversationId = activeConversationId || createId("chat");
      setConversations((current) =>
        [
          {
            id: conversationId,
            title: messages[0]?.text.slice(0, 32) || "Yangi suhbat",
            messages,
            updatedAt: new Date().toISOString(),
          },
          ...current.filter((item) => item.id !== conversationId),
        ].slice(0, 30),
      );
    }
    setActiveConversationId("");
    setMessages([]);
    setInput("");
    setSidebarOpen(false);
    window.requestAnimationFrame(() => inputRef.current?.focus());
  }

  function openConversation(conversation) {
    setActiveConversationId(conversation.id);
    setMessages(conversation.messages);
    setSidebarOpen(false);
  }

  function handleAttachment(event) {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    if (file.size > 10 * 1024 * 1024) {
      setInput("Rasm hajmi 10 MB dan kichik bo‘lishi kerak.");
      event.target.value = "";
      return;
    }
    const url = URL.createObjectURL(file);
    setAttachment((current) => {
      if (current?.url) URL.revokeObjectURL(current.url);
      return { name: file.name, url, file };
    });
  }

  function stopResponse() {
    if (responseTimeoutRef.current) {
      window.clearTimeout(responseTimeoutRef.current);
    }
    if (answerControllerRef.current) {
      answerControllerRef.current.abort();
    }
    setIsThinking(false);
  }

  function startVoiceInput() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setInput("Brauzeringiz ovozli yozishni qo‘llamaydi.");
      return;
    }

    const recognition = new SpeechRecognition();
    const text = input.trim();
    if (/^[a-z0-9\s.,?!'"-]+$/i.test(text)) {
      recognition.lang = "en-US";
    } else if (/[а-яё]/i.test(text)) {
      recognition.lang = "ru-RU";
    } else if (/[çğıöşü]/i.test(text)) {
      recognition.lang = "tr-TR";
    } else {
      recognition.lang = "uz-UZ";
    }
    recognition.interimResults = false;
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput((current) => `${current}${current ? " " : ""}${transcript}`);
    };
    recognition.start();
  }

  function copyMessage(text) {
    if (!navigator.clipboard?.writeText) return;
    navigator.clipboard.writeText(text).catch(() => undefined);
  }

  function handleMenu(label) {
    setSidebarOpen(false);
    if (label === "Yangi suhbat") {
      startNewConversation();
      return;
    }
    const prompts = {
      Loyihalar: "Siz qanday loyihalar qilasiz?",
      "Sayt haqida":
        "Saytim haqida to‘liq ma’lumot ber: bo‘limlari, dizayni, texnologiyalari va qanday foydalanish mumkinligi.",
      Texnologiyalar: "Qaysi texnologiyalardan foydalanasiz?",
    };
    sendMessage(null, prompts[label]);
  }

  if (!chatOpen) {
    return (
      <button
        type="button"
        onClick={() => setChatOpen(true)}
        className={`fixed bottom-5 right-5 z-[80] flex h-14 items-center gap-3 rounded-full px-5 text-sm font-bold shadow-[0_12px_35px_rgba(91,69,234,0.38)] transition hover:-translate-y-1 ${
          isDark ? "bg-[#6d5af7] text-white" : "bg-[#5b45ea] text-white"
        }`}
        aria-label="Sun’iy intelektni ochish"
      >
        <svg
          aria-hidden="true"
          className="size-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M4.9 4.9l2.2 2.2M16.9 16.9l2.2 2.2M2 12h3M19 12h3M4.9 19.1l2.2-2.2M16.9 7.1l2.2-2.2" />
        </svg>
        <span className="hidden sm:inline">DF_ AI yordamchisi</span>
      </button>
    );
  }

  return (
    <div
      id="ai-chat"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-chat-heading"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/55 p-2 backdrop-blur-sm sm:p-5"
    >
      <h2 id="ai-chat-heading" className="sr-only">
        Sun’iy intellekt chat
      </h2>
      <div
        className={`relative flex h-[calc(100dvh-16px)] w-full max-w-[1500px] overflow-hidden rounded-2xl border shadow-[0_30px_100px_rgba(0,0,0,0.38)] sm:h-[calc(100dvh-40px)] ${
          isDark
            ? "border-white/10 bg-[#111116] text-white"
            : "border-[#e7e7ea] bg-white text-[#17171b]"
        }`}
      >
        <button
          type="button"
          onClick={() => setChatOpen(false)}
          className={`absolute right-3 top-3 z-50 flex size-10 items-center justify-center rounded-full border text-xl shadow-md ${
            isDark
              ? "border-white/10 bg-[#25252e] text-white hover:bg-[#34343f]"
              : "border-[#dddfe5] bg-white text-[#17171b] hover:bg-[#f1f1f4]"
          }`}
          aria-label="Chatni yopish"
        >
          ×
        </button>
        <aside
          className={`absolute z-30 h-full w-[230px] border-r transition-transform duration-300 md:relative md:z-auto md:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } ${isDark ? "border-white/10 bg-[#15151b]" : "border-[#ececef] bg-[#fbfbfc]"}`}
        >
          <button
            type="button"
            className="absolute right-3 top-3 text-xl md:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Menyuni yopish"
          >
            ×
          </button>
          <nav
            className="flex flex-col gap-2 px-3 py-5"
            aria-label="AI chat menyusi"
          >
            {menuItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleMenu(item.label)}
                className={`flex min-h-12 w-full items-center gap-3 rounded-xl border px-3 py-3 text-left text-sm font-medium transition ${
                  isDark
                    ? "border-white/10 bg-[#1d1d24] hover:bg-[#292932]"
                    : "border-[#e7e7ea] bg-white shadow-sm hover:bg-[#f1f1f4]"
                }`}
              >
                <MenuIcon type={item.icon} />
                <span>{item.label}</span>
              </button>
            ))}
            {conversations.length > 0 && (
              <div className="mt-3 border-t border-[#e7e7ea]/70 pt-3">
                <button
                  type="button"
                  onClick={() => setSavedChatsOpen((open) => !open)}
                  aria-expanded={savedChatsOpen}
                  className={`flex w-full items-center justify-between rounded-xl border px-3 py-3 text-left text-sm font-bold transition ${
                    isDark
                      ? "border-white/10 bg-[#26262f] text-white hover:bg-[#30303a]"
                      : "border-[#e1e1e7] bg-[#f1f1f4] text-[#17171b] hover:bg-[#e7e7ec]"
                  }`}
                >
                  Saqlangan suhbatlar
                  <span
                    className={`text-lg transition-transform ${savedChatsOpen ? "rotate-180" : ""}`}
                  >
                    ⌄
                  </span>
                </button>
                {savedChatsOpen && (
                  <div className="mt-2 flex max-h-[280px] flex-col gap-2 overflow-y-auto">
                    {conversations.map((conversation) => (
                      <button
                        key={conversation.id}
                        type="button"
                        onClick={() => openConversation(conversation)}
                        className={`min-h-11 w-full truncate rounded-xl border px-3 py-2 text-left text-sm font-medium transition ${
                          activeConversationId === conversation.id
                            ? isDark
                              ? "border-white/20 bg-[#30303a]"
                              : "border-[#cfd1db] bg-[#e9e9ee]"
                            : isDark
                              ? "border-white/10 bg-[#1d1d24] hover:bg-[#292932]"
                              : "border-[#e7e7ea] bg-white shadow-sm hover:bg-[#f1f1f4]"
                        }`}
                        title={conversation.title}
                      >
                        {conversation.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </nav>
        </aside>

        <main className="relative flex min-w-0 flex-1 flex-col">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className={`absolute right-4 top-4 z-20 flex size-10 items-center justify-center rounded-lg border md:hidden ${
              isDark
                ? "border-white/10 bg-[#22222a]"
                : "border-[#dfdfe4] bg-white"
            }`}
            aria-label="Menyuni ochish"
          >
            ☰
          </button>

          <div className="flex-1 overflow-y-auto px-5 py-8 sm:px-10">
            {messages.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center">
                <p className="mb-7 text-center text-2xl font-medium sm:text-3xl">
                  Nima haqida gaplashamiz?
                </p>
                <div className="grid w-full max-w-[700px] gap-2 sm:grid-cols-3">
                  {[
                    "Loyihalaringiz haqida",
                    "Sayt narxlari",
                    "React texnologiyalari",
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => setInput(prompt)}
                      className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                        isDark
                          ? "border-white/10 bg-[#1d1d24] hover:bg-[#292932]"
                          : "border-[#e1e1e7] bg-white shadow-sm hover:bg-[#f4f4f6]"
                      }`}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mx-auto max-w-[760px] space-y-5">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-[15px] leading-6 ${
                        message.role === "user"
                          ? "bg-[#5b45ea] text-white"
                          : isDark
                            ? "bg-[#24242d] text-white"
                            : "bg-[#f0f0f3] text-[#17171b]"
                      }`}
                    >
                      {message.imageUrl && (
                        <img
                          src={message.imageUrl}
                          alt={message.imageName || "Yuborilgan rasm"}
                          className="mb-2 max-h-64 max-w-full rounded-xl object-contain"
                        />
                      )}
                      {message.text}
                      {message.role === "assistant" && (
                        <button
                          type="button"
                          onClick={() => copyMessage(message.text)}
                          className="mt-2 block text-xs opacity-60 transition hover:opacity-100"
                          aria-label="Javobni nusxalash"
                        >
                          Nusxa olish
                        </button>
                      )}
                    </div>
                  </div>
                ))}
                {isThinking && (
                  <div className="flex justify-start">
                    <div
                      className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-sm ${
                        isDark ? "bg-[#24242d]" : "bg-[#f0f0f3]"
                      }`}
                    >
                      <span>DF_ AI yozmoqda</span>
                      <span className="animate-pulse">•••</span>
                      <button
                        type="button"
                        onClick={stopResponse}
                        className="ml-2 underline opacity-70"
                      >
                        To‘xtatish
                      </button>
                    </div>
                  </div>
                )}
                <div ref={endRef} />
              </div>
            )}
          </div>

          <div className="px-4 pb-5 sm:px-8">
            {attachment && (
              <div className="mx-auto mb-2 flex max-w-[760px] items-center justify-between rounded-xl border border-[#dddfe5] bg-white/90 px-3 py-2 text-sm text-black">
                <span className="max-w-[80%] truncate">
                  Rasm: {attachment.name}
                </span>
                <button
                  type="button"
                  onClick={() => setAttachment(null)}
                  className="rounded-full px-2 text-lg"
                  aria-label="Rasmni o'chirish"
                >
                  ×
                </button>
              </div>
            )}
            <form
              onSubmit={sendMessage}
              className={`mx-auto flex max-w-[760px] items-center rounded-full border px-3 py-2 shadow-sm ${
                isDark
                  ? "border-white/15 bg-[#1d1d24]"
                  : "border-[#dfe0e5] bg-white"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAttachment}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-black text-2xl text-white transition hover:bg-[#292929]"
                aria-label="Galereyadan rasm tanlash"
              >
                +
              </button>
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                className={`min-w-0 flex-1 bg-transparent px-3 py-2 outline-none ${
                  isDark
                    ? "text-white placeholder:text-[#9999a4]"
                    : "text-black placeholder:text-[#8b8b94]"
                }`}
                placeholder={
                  attachment
                    ? "Rasmni qanday tahrirlashni yozing..."
                    : "DF_ Ai yordamchisi"
                }
                aria-label="AI savoli"
              />
              <button
                type="button"
                onClick={startVoiceInput}
                className={`mr-1 flex size-10 shrink-0 items-center justify-center rounded-full transition ${
                  isListening
                    ? "animate-pulse bg-red-500 text-white"
                    : "text-[#17171b] hover:bg-[#ececf0]"
                }`}
                aria-label="Ovozli yozish"
              >
                <svg
                  aria-hidden="true"
                  className="size-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="9" y="2" width="6" height="12" rx="3" />
                  <path
                    d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
              <button
                type="submit"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#5b45ea] text-white transition hover:bg-[#4835cb]"
                aria-label="Yuborish"
              >
                <svg
                  aria-hidden="true"
                  className="size-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m5 12 14-8-4 8 4 8-14-8Zm0 0h10"
                  />
                </svg>
              </button>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
