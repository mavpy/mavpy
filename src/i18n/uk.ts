import { copyright, type Dict } from './en';

// Ukrainian copy approved by Serhii 2026-11-28 (was a draft translation).
export const uk: Dict = {
  meta: {
    // Tab, Google and the link preview (v3.18.9, Serhii 2026-12-03): short and clear.
    title: 'MAVPY — сайти, що працюють на результат',
    description:
      'Дизайн і розробка сайтів під ключ. Фіксована ціна до старту. 30+ проєктів з 2022 року.',
    ogImageAlt:
      'MAVPY — студія дизайну й розробки сайтів. Менше шуму. Більше сенсу.',
  },
  notFound: {
    title: 'Сторінку не знайдено',
    text: 'Такої сторінки немає або її перенесли.',
    cta: 'На головну',
  },
  a11y: {
    skipToContent: 'Перейти до змісту',
  },
  consent: {
    label: 'Згода на cookie',
    text: 'Ми використовуємо cookie для анонімної аналітики (PostHog), щоб покращувати сайт.',
    accept: 'Прийняти',
    decline: 'Відхилити',
  },
  nav: {
    label: 'Головне',
    home: 'MAVPY, на головну',
    howWeWork: 'Як ми працюємо',
    cases: 'Кейси',
    pricing: 'Ціни',
    contact: 'Контакти',
    menuOpen: 'Відкрити меню',
    cta: 'Дізнатися вартість',
    langGroup: 'Мова',
  },
  footer: {
    navLabel: 'Навігація у футері',
    tagline: ['Менше шуму.', 'Більше сенсу.'],
    navTitle: 'Навігація',
    contactTitle: 'Контакти',
    copyright,
    toTop: 'Нагору',
  },
  hero: {
    h1: { before: 'Сайти, що працюють ', em: 'на результат', after: '' },
    more: 'НОВІ',
    clients: 'клієнти',
    statement: ['Не просто', 'новий', 'сайт'],
    note: ['Обсяг і ціна — до старту.', 'Робимо все під ключ.'],
    cta: 'Дізнатися вартість',
    banana: { letter: 'л' },
  },
  trust: {
    label: 'Чому обирають нас',
    items: [
      '30+ проєктів з 2022 року',
      'Фіксована ціна без сюрпризів',
      'Працюєте безпосередньо із засновником',
      'Дзвінок протягом години',
      'Оплата трьома частинами',
      'Запис, CRM і бот — під ключ',
      'Сайт і код належать вам',
    ],
  },
  featured: {
    label: 'Приклад із практики',
    title: 'Doctor LOR',
    sub: 'ЛОР-клініка в Харкові. Раніше — запис лише телефоном, тепер сайт записує пацієнтів сам.',
    text: 'Старий сайт пам’ятав початок 2000-х. Тепер пацієнти записуються онлайн, а нагадування надходять автоматично.',
    stats: [
      { value: '271', label: 'перехід із Google за 2 місяці' },
      { value: '№ 1–2', label: 'у Google за назвою й районом' },
      { value: '$0', label: 'на рекламу' },
    ],
    cta: 'Дивитися кейси',
    live: 'Відкрити сайт',
    shotAlt: 'Сайт Doctor LOR',
    url: 'https://www.drlor-kh.com/',
    host: 'drlor-kh.com',
  },
  pain: {
    label: 'Знайомо?',
    title: 'Що з цього є у вас?',
    sub: 'Знайдіть своє — з цього ми й почнемо.',
    cards: [
      {
        title: 'Рекомендацій уже замало',
        text: 'Сарафанне радіо не сплануєш: то п’ять клієнтів, то жодного. Потрібен стабільний потік.',
      },
      {
        title: 'Відвідувачі є, а заявок немає',
        text: 'Люди заходять, гортають сторінку й ідуть, так і не залишивши заявки.',
      },
      {
        title: 'Рутина з’їдає ваш день',
        text: 'Дзвінки, переписки й запис вручну. На розвиток бізнесу й на себе часу не лишається.',
      },
    ],
  },
  process: {
    label: 'Процес',
    title: 'Як ми працюємо',
    intro:
      'Зрозумілий процес і лише ті фахівці, які потрібні саме для вашого завдання.',
    steps: [
      {
        fig: ['1', 'команда'],
        title: 'Усе під ключ',
        text: 'Від стратегії до перших заявок. Нічого не губиться між підрядниками.',
        more: 'Стратегія, тексти, дизайн, розробка, запис і реклама. Одна команда, один договір — і ніхто не губиться між підрядниками.',
      },
      {
        fig: ['2', 'тижні'],
        title: 'Чіткі строки',
        text: 'Строки фіксуємо до старту. Лендинг запускаємо за 2 тижні.',
        more: 'Перший тиждень — план і дизайн. Другий — розробка, інтеграції й запуск. Строки фіксуємо в договорі.',
      },
      {
        fig: ['3', 'погодження'],
        title: 'Мінімум вашого часу',
        text: 'Ваш час — на бізнес і близьких. Решту беремо на себе.',
        more: 'Ви погоджуєте три речі: план, дизайн і запуск. Решту робимо самі й показуємо результат.',
      },
    ],
  },
  cases: {
    label: 'Кейси',
    title: 'Як змінився\nбізнес клієнтів',
    sub: 'З чим прийшли, що ми зробили й що змінилося.',
    facts: ['Було', 'Що зробили', 'Стало'],
    live: 'Відкрити сайт',
    // facts: before, what we did, after. HTML: <b> marks the key figures.
    // Order (Serhii, 2026-12-01): Aurelia first and open, Doctor LOR third (it's featured above).
    items: [
      {
        name: 'Aurelia Dental',
        kind: 'Преміальна стоматологія · Анталія',
        shot: 'case-aurelia-dental',
        url: 'https://aurelia-dental.webflow.io/',
        host: 'aurelia-dental.webflow.io',
        facts: [
          'Пацієнти з інших країн обирають клініку дистанційно й бояться болю та прихованих доплат.',
          'Спокійний дизайн із фото й обіцянка лікування без страху. <b>Безкоштовна онлайн-консультація</b> ще до перельоту. Лише <b>дві дії</b>: записатися або проконсультуватися.',
          'Пацієнти записуються на консультацію <b>ще до поїздки</b>. На типові питання тепер відповідає сайт, а не адміністратор на кожному дзвінку.',
        ],
      },
      {
        name: 'SRT',
        kind: 'Терапія хронічного болю',
        shot: 'case-srt-therapy',
        url: 'https://srt-bf60b5.webflow.io/',
        host: 'srt-bf60b5.webflow.io',
        facts: [
          'Клієнти приходять після років болю й невдалого лікування. Запис забирав у адміністратора <b>пів робочого дня</b>.',
          'Метод пояснено крок за кроком, на першому екрані — <b>понад 10 років</b> практики. Онлайн-запис синхронізовано з календарем.',
          'Запис працює сам. Адміністратор повернув собі <b>пів дня</b>.',
        ],
      },
      {
        name: 'Doctor LOR',
        kind: 'ЛОР-клініка · Харків',
        shot: 'case-doctor-lor',
        url: 'https://www.drlor-kh.com/',
        host: 'drlor-kh.com',
        facts: [
          'Пацієнти місяцями обирають хірурга й бояться операції. Записатися можна було лише телефоном, а сайт застряг на початку 2000-х.',
          'Перший екран — про результат: вільне дихання й природний вигляд. Ціну й седацію видно одразу. Запис <b>в один клік</b>.',
          '<b>271</b> перехід із Google і <b>№ 1–2</b> у пошуку за назвою й районом. За <b>2 місяці</b> й без жодного долара на рекламу.',
        ],
      },
      {
        name: 'The Nook',
        kind: 'Готель на 12 номерів біля моря',
        shot: 'case-the-nook',
        url: 'https://the-nook----premium-coastal-coliving-we.webflow.io/',
        host: 'the-nook.webflow.io',
        facts: [
          'Гості бачили ще один пляжний готель, а <b>поза сезоном</b> номери пустували.',
          'Нове позиціонування для віддаленої роботи: «Працюй біля моря. Відпочивай зі змістом». Тихі робочі місця, відкрито <b>цілий рік</b>, пакети для тривалого проживання.',
          'У міжсезоння з’явилися свої гості: люди на віддаленій роботі, які приїжджають на <b>тижні, а не дні</b>.',
        ],
      },
      {
        name: 'Unit Surface',
        kind: 'Сонячні станції на дахах · B2B',
        shot: 'case-unit-surface',
        url: 'https://unit-surface-c8e2de.webflow.io/',
        host: 'unit-surface.webflow.io',
        facts: [
          'Власники промислових дахів не бачать у сонячній станції доходу, а рішення в B2B ухвалюють <b>місяцями</b>.',
          'Заголовок «Ваш дах — фінансовий актив, який простоює». Калькулятор окупності на першому екрані: <b>5–7 років</b>.',
          'Ще до дзвінка відвідувач бачить <b>власні цифри окупності</b>, тож переговори починаються не з нуля.',
        ],
      },
    ],
  },
  testimonials: {
    label: 'Відгуки',
    title: 'Відгуки наших клієнтів',
    sub: 'Відгуки тих, з ким ми вже запустили сайт.',
    listLabel: 'Відгуки клієнтів',
    // Phone pager (← 1 / 10 →).
    prev: 'Попередній відгук',
    next: 'Наступний відгук',
    // Real reviews. UA starts with a Ukrainian one; Bram's (English) goes last (2026-11-28).
    items: [
      {
        avatar: 'review-natalia-srt',
        name: 'Наталія М.',
        project: 'SRT · онлайн-запис',
        quote:
          'Запис забирав у мого адміністратора пів робочого дня. Тепер він працює сам, а пацієнти просто приходять. Сергій зробив усе, мені майже не довелося втручатися.',
      },
      {
        avatar: 'review-ivan',
        name: 'Іван В.',
        project: 'Doctor LOR · новий сайт і запис',
        quote:
          'Відвідувачі були, а заявок — майже ні. Сергій спершу з’ясував, чому люди йдуть, і лише потім узявся за дизайн. Форма нарешті почала заповнюватися.',
      },
      {
        avatar: 'review-bram-spacem',
        name: 'Bram V.',
        project: 'Space’M Online · вебдизайн · відгук з Upwork',
        quote:
          'Serhii is strong in communication, super fast in delivering the scope, overdelivers and is a real professional. Gladly recommend.',
        lang: 'en', // Upwork review, kept in the original
      },
      // Nikita's Upwork reviews (2026-12-04). No photo yet: the card shows initials;
      // drop <avatar>.png into src/assets/v3/reviews/ to replace them.
      {
        avatar: 'review-aldo',
        name: 'Aldo T.',
        project: 'Оновлення сайту · відгук з Upwork',
        quote:
          'Nikita is so good at his job and listening to you that it is a joy to pay him more as he finds new things to fix that you didn’t even think needed fixing. He never fixes one thing and breaks another thing, he just keeps fixing things.',
        lang: 'en',
      },
      {
        avatar: 'review-aldo',
        name: 'Hans S.',
        project: 'SEO-доопрацювання · відгук з Upwork',
        quote:
          'Whenever I need anything uplifted on any of my sites, I look at no one other than Nikita. He is that good, and I myself am a developer.',
        lang: 'en',
      },
      {
        avatar: 'review-wellb',
        name: 'WellB Lifestyle',
        project: 'Виправлення оплати в iOS Safari · відгук з Upwork',
        quote:
          'Nikita did an excellent job! He quickly understood the issue, demonstrated strong technical expertise, and delivered an effective solution with minimal guidance. Communication was quick, smooth and professional throughout.',
        lang: 'en',
      },
      {
        avatar: 'review-lightbeam',
        name: 'lightbeam',
        project: 'Застосунок на Next.js · відгук з Upwork',
        quote:
          'Nikita is fantastic! A true talent for front-end engineering. Highly recommend!!',
        lang: 'en',
      },
      {
        avatar: 'review-zach',
        name: 'Zach J.',
        project: 'Figma в Tailwind · відгук з Upwork',
        quote:
          'Really high quality and quick work. Nikita is really talented when it comes to web development.',
        lang: 'en',
      },
      {
        avatar: 'review-evoke',
        name: 'Evoke Mediaworks',
        project: 'HTML-розсилка · відгук з Upwork',
        quote:
          'Nikita was extremely efficient and reliable in communication and speed in addition to delivering what was precisely needed. Highly recommend!',
        lang: 'en',
      },
      {
        avatar: 'review-remzi',
        name: 'Remzi D.',
        project: 'Правки сайту · відгук з Upwork',
        quote:
          'Great working with Nikita. Very professional and prompt in his response. Will definitely hire again.',
        lang: 'en',
      },
    ],
  },
  team: {
    label: 'Команда',
    title: 'Люди, які працюватимуть\nнад вашим проєктом',
    // Tags shortened, same meaning (Serhii, 2026-11-28).
    what: 'Чим займаюся',
    members: [
      {
        photo: 'team-serhii',
        name: 'Сергій',
        role: 'Дизайнер і продакт-менеджер',
        quote: [
          'Спершу з’ясовую, чому люди йдуть із сайту, і лише потім проєктую сторінку, яка їх утримає.',
          'Від першого дзвінка до запуску ви спілкуєтеся зі мною. План, строки й рішення — в одному місці.',
        ],
        tags: ['UX-дослідження', 'Структура', 'Дизайн', 'Ведення проєкту'],
      },
      {
        photo: 'team-nikita',
        name: 'Нікіта',
        role: 'Розробка й автоматизація',
        quote: [
          'Розробляю сайт і підключаю його до того, чим ви вже користуєтеся: запис, CRM чи Telegram-бот.',
          'Кожна заявка потрапляє туди, де її побачить ваша команда. Після запуску відповідаю за технічну частину, тож оновлення й виправлення не затягуються.',
        ],
        tags: ['Webflow і код', 'CRM і боти', 'Інтеграції', 'Підтримка'],
      },
      {
        photo: 'team-julia',
        name: 'Юлія',
        role: 'Маркетинг і тексти',
        quote: [
          'Пишу словами ваших клієнтів, а не нашими. Кожен заголовок відповідає на одне питання: чому варто обрати саме вас.',
          'Перш ніж писати, вивчаю ваші відгуки, дзвінки й сайти конкурентів, щоб знайти фрази, якими говорять ваші клієнти.',
        ],
        tags: ['Позиціонування', 'Тексти сайту', 'Кейси', 'Рекламні тексти'],
      },
      {
        photo: 'team-marina',
        name: 'Марина',
        role: 'Реклама й аналітика',
        quote: [
          'Запускаю рекламу й налаштовую аналітику, щоб ви бачили, який канал приводить клієнтів, а який лише витрачає бюджет.',
          'Ви отримуєте короткий звіт простими словами: скільки витратили, що отримали й що змінюємо далі.',
        ],
        tags: [
          'Google і Meta Ads',
          'Аналітика',
          'Ціна заявки',
          'Бюджет реклами',
        ],
      },
    ],
  },
  pricing: {
    label: 'Ціни',
    title: 'Ціни без дзвінків і форм',
    sub: 'Оберіть мету — й одразу побачите суму. Ціну фіксуємо до старту.',
    pay: { once: 'Одним платежем', parts: 'Трьома частинами' },
    from: 'від',
    badge: 'Популярний',
    cta: 'Записатися на дзвінок',
    unsure: 'Не знаєте, що обрати? Сергій підкаже на безкоштовному дзвінку',
    note: 'Потрібен Telegram-бот, CRM чи інша функція? Додамо до будь-якого пакета. Ціну в гривнях фіксуємо в договорі до старту.',
    // Новорічна ціна до 31.12.2026 (Serhii, 2026-11-30); з 1.01 сайт сам показує ціни з plans.
    promo: {
      banner: [
        'Новорічна ціна:',
        '−20% для тих, хто запишеться через сайт до 31 грудня. Почати роботу можна в січні.',
        // review: Serhii — коротка версія для телефона, щоб плашка вмістилася у 2 рядки.
        '−20% при записі через сайт до 31.12. Старт — у січні.',
      ],
      later: 'з 1 січня —',
      label: 'новорічна ціна',
      prices: {
        clients: { once: '₴17 100', parts: '3 × ₴5 700' },
        service: { once: '₴30 000', parts: '3 × ₴10 000' },
        redesign: { once: '₴51 600', parts: '3 × ₴17 200' },
      },
    },
    plans: [
      {
        kind: 'Лендинг',
        title: 'Сайт, який приносить заявки',
        text: 'Одна сторінка, що перетворює відвідувачів на заявки.',
        points: [
          'Односторінковий сайт',
          'Тексти під ваших клієнтів',
          'Форма зі сповіщеннями',
          'Місяць підтримки після запуску',
        ],
        once: '₴21 600',
        parts: '3 × ₴7 200',
        goal: 'clients',
        popular: false,
      },
      {
        kind: 'Лендинг + автоматизація',
        title: 'Сайт, який записує клієнтів сам',
        text: 'Клієнт сам обирає час, заявка — одразу вашій команді.',
        points: [
          'Усе з пакета «Лендинг»',
          'Онлайн-запис і календар',
          'Заявки в Telegram або CRM',
          'Місяць підтримки після запуску',
        ],
        once: '₴37 800',
        parts: '3 × ₴12 600',
        goal: 'service',
        popular: true,
      },
      {
        kind: 'Багатосторінковий сайт',
        title: 'Сайт для бізнесу, що росте',
        text: 'Окрема сторінка для кожної послуги, запис уже всередині.',
        points: [
          'До 5 сторінок',
          'Запис і обробка заявок',
          'Аналітика й відстеження заявок',
          'Місяць пріоритетної підтримки',
        ],
        once: '₴64 800',
        parts: '3 × ₴21 600',
        goal: 'redesign',
        popular: false,
      },
    ],
  },
  contact: {
    label: 'Контакти',
    title: 'Безкоштовний дзвінок\nна\u00a015 хвилин',
    sub: 'Сергій порахує точну ціну для вашого бізнесу й підкаже, що приведе більше заявок. Це ні до чого не зобов’язує.',
    side: {
      title: 'Зручніше без форми?',
      phone: 'Телефон',
      viber: 'Viber',
      email: 'Email',
      instagram: 'Instagram',
      telegram: 'Telegram',
    },
    name: 'Ім’я',
    namePlaceholder: 'Як до вас звертатися?',
    phone: 'Телефон',
    country: 'Код країни',
    phoneHint: '67 123 45 67',
    cta: 'Записатися на дзвінок',
    sending: 'Записуємо…',
    // Under the two call times: any other time is picked in Telegram (v3.18.4).
    otherTime: 'Обрати інший час у Telegram',
    caller: 'Вам зателефонує Сергій',
    callerName: 'Сергій',
    callTime: {
      label: 'Коли зателефонувати?',
      options: {
        today_later: 'Сьогодні, до 19:00',
        tomorrow_morning: 'Завтра, 9–12',
        tomorrow_afternoon: 'Завтра, 13–18',
        next_morning: 'Понеділок, 9–12',
        next_afternoon: 'Понеділок, 13–18',
      },
    },
    plan: { label: 'Пакет', unsure: 'Ще не знаю' },
    errors: {
      required: 'Заповніть це поле',
      phone: 'Введіть коректний номер телефону',
      short: 'Занадто коротко',
    },
    doneTitle: 'Готово, {name}!',
    doneText: '{caller} зателефонує вам {when} з номера {phone}.',
    when: {
      today_later: 'сьогодні до 19:00',
      tomorrow_morning: 'завтра з 9:00 до 12:00',
      tomorrow_afternoon: 'завтра з 13:00 до 18:00',
      next_morning: 'у понеділок з 9:00 до 12:00',
      next_afternoon: 'у понеділок з 13:00 до 18:00',
    },
    write: 'Зручніше писати?',
    error:
      'Не вдалося надіслати. Зателефонуйте нам: {phone} або напишіть у {telegram}.',
    bot: {
      confirmed:
        '🎉 Дякуємо, {name}!\n\nЗаявку підтверджено. Ми зв’яжемося з вами протягом 24 годин.',
      // review: Serhii
      confirmedCall:
        '🎉 Дякуємо, {name}!\n\nЗаявку підтверджено. Сергій зателефонує вам {when} з номера {phone}.',
      hello:
        '👋 Вітаємо! Це бот студії MAVPY.\n\nЗалиште заявку на сайті, і ми з вами зв’яжемося: {site}',
      // review: Serhii
      askName:
        '👋 Вітаємо! Це бот команди MAVPY. Запишу вас на безкоштовний дзвінок на 15 хвилин.\n\nЯк до вас звертатися?',
      // review: Serhii
      formFailed: '😔 Вибачте, форма не надіслалася.',
      // review: Serhii
      askPhone:
        '📱 Приємно познайомитися, {name}! Ваш номер телефону? Натисніть кнопку нижче або напишіть його.',
      sharePhone: '📱 Поділитися номером',
      // review: Serhii
      badPhone:
        'Схоже, це не номер телефону. Натисніть кнопку нижче або напишіть його так: +380 67 123 45 67.',
      askTime: '🕐 Коли Сергію вам зателефонувати? (за київським часом)',
      otherDay: 'Інший день',
      back: '« Назад',
      manager: '💬 Написати менеджеру',
      managerHint:
        'Натисніть кнопку нижче, щоб написати менеджеру. Він підбере зручний для вас час.',
      slots: { today: 'Сьогодні', tomorrow: 'Завтра', m: '9–12', a: '13–18' },
      // review: Serhii
      booked:
        '✅ Записали: {when}. Сергій зателефонує вам з номера {phone}. До зв’язку!',
      // review: Serhii
      bookedAlready: '📞 Ви вже записані: {when}. Змінити час?',
      intro:
        '🐒 Кілька коротких запитань допоможуть нам підготуватися до дзвінка (будь-яке можна пропустити).\nПомилилися з відповіддю? Надішліть /start, щоб почати знову.',
      restart: '🔄 Почати спочатку',
      already: '🙌 Дякуємо, {name}!\n\n📋 Ваші відповіді вже в нас:',
      allGood: '👍 Усе правильно',
      kept: '🎉 Чудово, дякуємо!\n\nЦе допоможе нам підготуватися. Скоро зв’яжемося.',
      skip: '⏭ Пропустити',
      current: '📌 Поточна відповідь: {answer}',
      finish: '🏁 Завершити зараз',
      other: '✏️ Інше',
      otherPrompt: '✏️ Напишіть вашу відповідь:',
      done: '✅ Готово, дякуємо!\n\n📋 Ось ваші відповіді:',
      check:
        '🤔 Усе правильно?\nЯкщо ні, натисніть «Почати спочатку»: якщо пропустите запитання, залишиться попередня відповідь.',
      questions: {
        // review: Serhii
        name: { label: '👤 Ім’я', text: '👤 Як до вас звертатися?' },
        // review: Serhii
        phone: {
          label: '📞 Телефон',
          text: '📞 Ваш номер телефону? Напишіть його, наприклад +380 67 123 45 67.',
        },
        call: {
          label: '🕐 Дзвінок',
          text: '🕐 Коли Сергію вам зателефонувати? (за київським часом)',
        },
        // review: Serhii
        plan: { label: '📦 Пакет', text: '📦 Який пакет вас цікавить?' },
        business: {
          label: '💼 Сфера',
          text: '💼 У якій сфері ваш бізнес?',
          options: [
            'Медицина',
            'Краса й здоров’я',
            'Інтернет-магазин',
            'Освіта',
            'Послуги',
          ],
          other: true,
        },
        site: {
          label: '🌐 Сайт',
          text: '🌐 Чи є у вас сайт зараз?',
          options: ['Сайту немає'],
          other: true,
          otherText: '🔗 У мене є сайт',
          otherPrompt: '🔗 Надішліть посилання на ваш сайт:',
        },
      },
    },
  },
  // review: Serhii — чат-віджет (ui/Chat.astro).
  chat: {
    open: 'Поставити запитання Оскару',
    // review: Serhii — Оскар (v3.18.6): цифровий помічник студії (AI, так і підписаний).
    // Записатися чи написати команді — бот у Telegram (v3.18.8).
    title: 'Оскар',
    close: 'Закрити чат',
    status: 'Цифровий помічник MAVPY',
    online: 'На зв’язку',
    teaser: 'Є запитання? Підкажу за 10 секунд',
    dismiss: 'Сховати',
    intro:
      'Вітаю! Я Оскар, цифровий помічник MAVPY. Швидко підкажу щодо цін і строків або допоможу записатися на дзвінок у Telegram. Що вас цікавить?',
    // Два частих запитання (v3.18.5).
    starters: ['Скільки коштує?', 'Які терміни?'],
    // Telegram-бот (v3.18.8): разом із запитаннями, потім — завжди під полем.
    telegram: 'Написати в Telegram',
    label: 'Ваше запитання',
    placeholder: 'Напишіть запитання…',
    send: 'Надіслати',
    note: 'Я цифровий помічник і можу помилятися. Точну ціну називає Сергій на дзвінку.',
    errors: {
      limit: 'Забагато повідомлень. Зачекайте хвилину й спробуйте ще раз.',
      failed:
        'Оскар зараз недоступний. Запишіться на дзвінок або напишіть команді в Telegram.',
    },
  },
};
