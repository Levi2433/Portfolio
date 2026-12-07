import { useEffect, useState } from 'react'

const read = () => {
  try {
    return localStorage.getItem('lang') || 'EN'
  } catch {
    return 'EN'
  }
}

/* Navbar tilni o'zgartirganda 'langchange' hodisasi yuboradi, shu hook tinglaydi */
export const useLang = () => {
  const [lang, setLang] = useState(read)
  useEffect(() => {
    const h = () => setLang(read())
    window.addEventListener('langchange', h)
    return () => window.removeEventListener('langchange', h)
  }, [])
  return lang
}

export const T = {
  EN: {
    nav: { home: 'Home', about: 'About', skills: 'Skills', projects: 'Projects', experience: 'Experience', contact: 'Contact' },
    cta: "Let's talk",
    hero: {
      badge: 'AVAILABLE FOR OPPORTUNITIES',
      hi: "Hi, I'm",
      role: 'Junior Full-Stack Developer',
      text: 'I build modern web experiences — from clean, responsive interfaces to practical server-side applications.',
      work: 'View my work',
      resume: 'Download résumé',
      place: 'Tashkent, Uzbekistan',
      status: 'Learning & building',
    },
    about: {
      label: 'ABOUT ME',
      title: 'A little about me',
      p1: "I'm a 17-year-old developer studying at Najot Ta'lim. I enjoy turning ideas into useful digital products and continuously improving my frontend and backend skills.",
      p2: 'I also spent 6 months as an Intern Instructor at CoddyCamp, where I taught programming fundamentals and helped students take their first steps in coding.',
      p3: 'My approach is simple: keep learning, write understandable code, and build things that solve real problems.',
      cards: [
        { label: 'EDUCATION', title: "Najot Ta'lim", sub: 'IT & Software Development' },
        { label: 'EXPERIENCE', title: 'CoddyCamp · 6 months', sub: 'Intern Instructor' },
        { label: 'CURRENT FOCUS', title: 'Frontend + Backend', sub: 'React · Node.js · NestJS' },
      ],
    },
    tools: {
      label: 'TECH STACK',
      title: 'Tools I work with.',
      lead: 'A growing toolkit for building end-to-end web applications.',
      hint: 'Swipe or use the arrows to explore the full tech stack.',
      roles: {
        Markup: 'Markup', Styling: 'Styling', Language: 'Language', Backend: 'Backend', Frontend: 'Frontend',
        Runtime: 'Runtime', 'Backend framework': 'Backend framework', Database: 'Database',
        Authentication: 'Authentication', 'Build tool': 'Build tool', 'Version control': 'Version control',
      },
    },
    projects: {
      label: 'SELECTED PROJECTS',
      title: "Things I've been building.",
      lead: 'Learning projects and practical experiments, built to grow my skills.',
      texts: [
        'An education platform concept for courses, mentors and student learning.',
        'A fan wiki about characters, titans and the story of Attack on Titan.',
        'Write a short description of this project here.',
      ],
      live: 'Live demo',
      shot: 'Add screenshot',
    },
    studies: {
      label: 'EXPERIENCE',
      title: 'Learning by teaching.',
      period: '6 MONTHS',
      type: 'Internship',
      role: 'Intern Instructor · CoddyCamp',
      text: 'Introduced students to programming fundamentals through hands-on lessons and beginner-friendly projects.',
    },
    contact: {
      label: 'GET IN TOUCH',
      badge: 'HAVE A PROJECT IN MIND?',
      title: ["Let's build", 'something great.'],
      text: "Have a question, opportunity, or idea? Send me a message and I'll get back to you.",
      email: 'EMAIL',
      formTitle: 'Send a message',
      name: 'YOUR NAME',
      namePh: 'e.g. Alex Johnson',
      emailLabel: 'EMAIL ADDRESS',
      msg: 'MESSAGE',
      msgPh: 'Tell me about your project...',
      sending: 'Sending...',
      sent: 'Message sent',
      send: 'Send message',
      ok: "Thanks! I'll reply as soon as I can.",
      err: 'Something went wrong. Please try again or email me directly.',
     msgPh: 'Tell me about your project: what you need, goals, deadline...',
      errName: 'Please enter your real name (letters only, at least 2).',
      errEmail: 'Please enter a valid email, e.g. name@gmail.com.',
      errMsg: 'Please describe your project in more detail (at least 20 characters).',
      minHint: 'min. 20',
    },
    footer: {
      tag: 'Designed with purpose. Built with curiosity.',
      top: 'Back to top',
      copy: '© 2026 · All rights reserved',
    },
  },

  UZ: {
        
    nav: { home: 'Bosh sahifa', about: 'Men haqimda', skills: "Ko'nikmalar", projects: 'Loyihalar', experience: 'Tajriba', contact: "Bog'lanish" },
    cta: 'Gaplashamiz',
    hero: {
      badge: 'TAKLIFLARGA OCHIQMAN',
      hi: 'Salom, men',
      role: 'Junior Full-Stack dasturchi',
      text: "Zamonaviy veb-tajribalar yarataman — toza, moslashuvchan interfeyslardan amaliy server ilovalarigacha.",
      work: "Ishlarimni ko'rish",
      resume: 'Rezyumeni yuklab olish',
      place: "Toshkent, O'zbekiston",
      status: "O'rganaman va yarataman",
    },
    about: {
      label: 'MEN HAQIMDA',
      title: 'Men haqimda qisqacha',
      p1: "Men Najot Ta'limda o'qiyotgan 17 yoshli dasturchiman. G'oyalarni foydali raqamli mahsulotlarga aylantirishni yoqtiraman va frontend hamda backend ko'nikmalarimni doimiy rivojlantirib boraman.",
      p2: "Shuningdek, CoddyCampda 6 oy Stajyor instruktor bo'lib ishladim: dasturlash asoslarini o'rgatdim va o'quvchilarga kodlashdagi ilk qadamlarini qo'yishda yordam berdim.",
      p3: "Mening yondashuvim oddiy: doim o'rganish, tushunarli kod yozish va haqiqiy muammolarni hal qiladigan narsalar yaratish.",
      cards: [
        { label: "TA'LIM", title: "Najot Ta'lim", sub: "IT va dasturiy ta'minot ishlab chiqish" },
        { label: 'TAJRIBA', title: 'CoddyCamp · 6 oy', sub: 'Stajyor instruktor' },
        { label: "HOZIRGI E'TIBOR", title: 'Frontend + Backend', sub: 'React · Node.js · NestJS' },
      ],
    },
    tools: {
      label: 'TEXNOLOGIYALAR',
      title: 'Men ishlatadigan vositalar.',
      lead: "Boshidan oxirigacha veb-ilovalar yaratish uchun o'sib borayotgan vositalar to'plami.",
      hint: "Barcha texnologiyalarni ko'rish uchun suring yoki strelkalardan foydalaning.",
      roles: {
        Markup: 'Belgilash', Styling: 'Dizayn', Language: 'Til', Backend: 'Backend', Frontend: 'Frontend',
        Runtime: 'Ishga tushirish muhiti', 'Backend framework': 'Backend freymvork', Database: "Ma'lumotlar bazasi",
        Authentication: 'Autentifikatsiya', 'Build tool': "Yig'ish vositasi", 'Version control': 'Versiyalarni boshqarish',
      },
    },
    projects: {
      label: 'TANLANGAN LOYIHALAR',
      title: 'Men yaratayotgan narsalar.',
      lead: "O'quv loyihalari va amaliy tajribalar — ko'nikmalarimni oshirish uchun yaratilgan.",
      texts: [
        "Kurslar, mentorlar va o'quvchilar uchun ta'lim platformasi kontseptsiyasi.",
        "Attack on Titan qahramonlari, titanlari va syujeti haqida fan-viki.",
        'Bu loyiha haqida qisqacha tavsif yozing.',
      ],
      live: 'Jonli demo',
      shot: "Rasm qo'shing",
    },
    studies: {
      label: 'TAJRIBA',
      title: "O'rgatib o'rganish.",
      period: '6 OY',
      type: 'Stajirovka',
      role: 'Stajyor instruktor · CoddyCamp',
      text: "O'quvchilarni amaliy darslar va boshlovchilar uchun loyihalar orqali dasturlash asoslari bilan tanishtirdim.",
    },
    contact: {
      label: "BOG'LANISH",
      badge: 'LOYIHANGIZ BORMI?',
      title: ['Keling, ajoyib', 'narsa yaratamiz.'],
      text: "Savol, taklif yoki g'oyangiz bormi? Xabar yuboring, tez orada javob beraman.",
      email: 'EMAIL',
      formTitle: 'Xabar yuborish',
      name: 'ISMINGIZ',
      namePh: 'masalan, Alex Johnson',
      emailLabel: 'EMAIL MANZILINGIZ',
      msg: 'XABAR',
      msgPh: 'Loyihangiz haqida yozing...',
      sending: 'Yuborilmoqda...',
      sent: 'Xabar yuborildi',
      send: 'Xabar yuborish',
      ok: 'Rahmat! Imkon qadar tez javob beraman.',
      err: "Xatolik yuz berdi. Qayta urinib ko'ring yoki to'g'ridan-to'g'ri email yuboring.",
        msgPh: "Loyihangiz haqida yozing: nima kerak, maqsad, muddat...",
      errName: "Haqiqiy ismingizni kiriting (faqat harflar, kamida 2 ta).",
      errEmail: "To'g'ri email kiriting, masalan: nom@gmail.com.",
      errMsg: "Loyihangiz haqida batafsilroq yozing (kamida 20 ta belgi).",
      minHint: 'kamida 20',
    },
    footer: {
      tag: 'Maqsad bilan loyihalangan. Qiziqish bilan yaratilgan.',
      top: 'Tepaga qaytish',
      copy: '© 2026 · Barcha huquqlar himoyalangan',
    },
  },

  RU: {
    nav: { home: 'Главная', about: 'Обо мне', skills: 'Навыки', projects: 'Проекты', experience: 'Опыт', contact: 'Контакты' },
    cta: 'Связаться',
    hero: {
      badge: 'ОТКРЫТ К ПРЕДЛОЖЕНИЯМ',
      hi: 'Привет, я',
      role: 'Junior Full-Stack разработчик',
      text: 'Создаю современные веб-решения — от аккуратных адаптивных интерфейсов до практичных серверных приложений.',
      work: 'Мои работы',
      resume: 'Скачать резюме',
      place: 'Ташкент, Узбекистан',
      status: 'Учусь и создаю',
    },
    about: {
      label: 'ОБО МНЕ',
      title: 'Немного обо мне',
      p1: "Мне 17 лет, я разработчик и учусь в Najot Ta'lim. Мне нравится превращать идеи в полезные цифровые продукты и постоянно развивать навыки frontend и backend.",
      p2: 'Также я 6 месяцев работал стажёром-инструктором в CoddyCamp: преподавал основы программирования и помогал ученикам сделать первые шаги в коде.',
      p3: 'Мой подход прост: постоянно учиться, писать понятный код и создавать то, что решает реальные задачи.',
      cards: [
        { label: 'ОБРАЗОВАНИЕ', title: "Najot Ta'lim", sub: 'IT и разработка ПО' },
        { label: 'ОПЫТ', title: 'CoddyCamp · 6 месяцев', sub: 'Стажёр-инструктор' },
        { label: 'ТЕКУЩИЙ ФОКУС', title: 'Frontend + Backend', sub: 'React · Node.js · NestJS' },
      ],
    },
    tools: {
      label: 'СТЕК ТЕХНОЛОГИЙ',
      title: 'Инструменты, с которыми я работаю.',
      lead: 'Растущий набор инструментов для создания веб-приложений от начала до конца.',
      hint: 'Листайте или используйте стрелки, чтобы увидеть весь стек.',
      roles: {
        Markup: 'Разметка', Styling: 'Стилизация', Language: 'Язык', Backend: 'Бэкенд', Frontend: 'Фронтенд',
        Runtime: 'Среда выполнения', 'Backend framework': 'Бэкенд-фреймворк', Database: 'База данных',
        Authentication: 'Аутентификация', 'Build tool': 'Сборщик', 'Version control': 'Контроль версий',
      },
    },
    projects: {
      label: 'ИЗБРАННЫЕ ПРОЕКТЫ',
      title: 'Что я создаю.',
      lead: 'Учебные проекты и практические эксперименты, созданные для развития навыков.',
      texts: [
        'Концепт образовательной платформы с курсами, менторами и обучением студентов.',
        'Фан-вики о персонажах, титанах и сюжете «Атаки титанов».',
        'Напишите здесь краткое описание проекта.',
      ],
      live: 'Демо',
      shot: 'Добавьте скриншот',
    },
    studies: {
      label: 'ОПЫТ',
      title: 'Учусь, обучая.',
      period: '6 МЕСЯЦЕВ',
      type: 'Стажировка',
      role: 'Стажёр-инструктор · CoddyCamp',
      text: 'Знакомил учеников с основами программирования через практические занятия и простые проекты для новичков.',
    },
    contact: {
      label: 'СВЯЗЬ',
      badge: 'ЕСТЬ ПРОЕКТ?',
      title: ['Давайте создадим', 'что-то крутое.'],
      text: 'Есть вопрос, предложение или идея? Напишите мне, и я отвечу.',
      email: 'ПОЧТА',
      formTitle: 'Отправить сообщение',
      name: 'ВАШЕ ИМЯ',
      namePh: 'например, Алекс Джонсон',
      emailLabel: 'ВАШ EMAIL',
      msg: 'СООБЩЕНИЕ',
      msgPh: 'Расскажите о вашем проекте...',
      sending: 'Отправка...',
      sent: 'Сообщение отправлено',
      send: 'Отправить сообщение',
      ok: 'Спасибо! Отвечу, как только смогу.',
      err: 'Что-то пошло не так. Попробуйте ещё раз или напишите мне на почту.',
            msgPh: 'Расскажите о проекте: что нужно, цели, сроки...',
      errName: 'Введите настоящее имя (только буквы, минимум 2).',
      errEmail: 'Введите корректный email, например: name@gmail.com.',
      errMsg: 'Опишите проект подробнее (минимум 20 символов).',
      minHint: 'мин. 20',
    },
    footer: {
      tag: 'Продумано с целью. Создано с любопытством.',
      top: 'Наверх',
      copy: '© 2026 · Все права защищены',
    },
    
  },
}
