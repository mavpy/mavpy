// All English copy. uk.ts has the same keys (typed as Dict).
// The footer's copyright years; the year is set at build time in astro.config.mjs.
declare const __BUILD_YEAR__: number;
export const copyright = `© 2022–${__BUILD_YEAR__} MAVPY Design & Dev`;

/** The New Year offer (Ukrainian page). Prices by plan goal: the promo price once and in 3 parts. */
export type Promo = {
  /** The banner above the cards: bold lead-in, the text, and a shorter text for phones (2 lines at 390px). */
  banner: [string, string, string];
  /** Before the January price under the promo price: «з 1 січня —». */
  later: string;
  /** Added to the lead's plan line in Telegram and Airtable. */
  label: string;
  prices: Record<string, { once: string; parts: string }>;
};

export const en = {
  meta: {
    // Tab, Google and the link preview (v3.18.9): short and clear.
    title: 'MAVPY — websites that get results',
    description:
      'Website design and development, turnkey. Fixed price before we start. 30+ projects since 2022.',
    ogImageAlt:
      'MAVPY — website design and development studio. Less noise. More sense.',
  },
  notFound: {
    title: 'Page not found',
    text: 'This page doesn’t exist or has moved.',
    cta: 'Back to the home page',
  },
  a11y: {
    skipToContent: 'Skip to content',
  },
  // Cookie banner; only shown when PostHog is configured (PUBLIC_POSTHOG_KEY).
  consent: {
    label: 'Cookie consent',
    text: 'We use cookies for anonymous analytics (PostHog) to improve the site.',
    accept: 'Accept',
    decline: 'Decline',
  },
  nav: {
    label: 'Main',
    home: 'MAVPY, home',
    howWeWork: 'How we work',
    cases: 'Cases',
    pricing: 'Pricing',
    contact: 'Contact',
    menuOpen: 'Open menu',
    cta: 'Get my estimate',
    // Name of the UA / EN link group (the links themselves: langNames in utils.ts).
    langGroup: 'Language',
  },
  footer: {
    navLabel: 'Footer',
    tagline: ['Less noise.', 'More substance.'],
    navTitle: 'Navigate',
    contactTitle: 'Contact',
    copyright,
    toTop: 'Back to top',
  },
  hero: {
    // The design sets the end of the line in bold, so it's split around it.
    h1: { before: 'Websites built around ', em: 'business results', after: '' },
    more: 'MORE',
    clients: 'clients',
    // Desktop breaks after every line; below 1024px only before the last one.
    statement: ['Not just', 'a new', 'website'],
    note: ['Scoped, priced upfront,', 'delivered end-to-end.'],
    cta: 'Get my estimate',
    // The banana lands on this letter of «clients» (Banana.astro, v3.18.8).
    banana: { letter: 'e' },
  },
  trust: {
    label: 'Why clients work with us',
    items: [
      '30+ projects since 2022',
      'Fixed price, no surprises',
      'Founder-led, direct',
      'A call within the hour',
      'Pay in 3 parts',
      'Booking, CRM and bot wired in',
      'You own the site and the code',
    ],
  },
  featured: {
    label: 'A case from our work',
    title: 'Doctor LOR',
    sub: 'ENT clinic in Kharkiv: from phone-only booking to a site that books itself',
    text: 'Before: patients could only book by phone, on a site from the early 2000s. Now booking runs itself and reminders go out on their own.',
    stats: [
      { value: '271', label: 'organic clicks in 2 months' },
      { value: '#1–2', label: 'in Google by clinic name and area' },
      { value: '$0', label: 'spent on ads' },
    ],
    cta: 'See all cases',
    live: 'Open live site',
    shotAlt: 'Doctor LOR website',
    url: 'https://www.drlor-kh.com/',
    host: 'drlor-kh.com',
  },
  pain: {
    label: 'Sound familiar?',
    title: 'Which of these sounds like you?',
    sub: 'Find yours — that’s where we start.',
    cards: [
      {
        title: 'Your site costs you deals',
        text: 'Visitors make up their minds in seconds, long before they ever read your pitch.',
      },
      {
        title: 'Referrals aren’t enough',
        text: 'Luck isn’t a plan. You need a steady, predictable stream of qualified leads.',
      },
      {
        title: 'Traffic, but no enquiries',
        text: 'People visit, but the site fails to turn them into real business enquiries.',
      },
    ],
  },
  process: {
    label: 'Process',
    title: 'How we do it',
    intro: 'One clear path. The right people for your goal, no more, no less.',
    // fig: the big number and its word.
    steps: [
      {
        fig: ['1', 'team'],
        title: 'Full cycle, done for you',
        text: 'From zero to a steady flow of clients. Nothing gets lost in hand-offs.',
        more: 'Strategy, copy, design, build, booking and ads. One team and one contract, so nothing gets lost between contractors.',
      },
      {
        fig: ['2', 'weeks'],
        title: 'Live in as little as 2 weeks',
        text: 'We set the timeline before we start, tie it to your scope, and hold to it.',
        more: 'Week 1: plan and design. Week 2: build, integrations and launch. The timeline is fixed in the contract.',
      },
      {
        fig: ['3', 'approvals'],
        title: 'Minimal load on your side',
        text: 'We agree on the decisions that matter, handle the rest, and leave you free to run your business.',
        more: 'You approve three things: the plan, the design and the launch. We do the rest and show you the result.',
      },
    ],
  },
  cases: {
    label: 'Cases',
    title: 'How our clients’\nbusiness changed',
    sub: 'Where each client started, what we did and what changed.',
    facts: ['Before', 'What we did', 'After'],
    live: 'Open live site',
    // facts: before, what we did, after. HTML: <b> marks the key figures.
    items: [
      // Order (v3.20, Serhii 04.12): Doctor LOR 2nd, Unilake 3rd, Unit Surface above Art Opening Minds,
      // Old Road above The Nook; Gvozdi last (undecided). Nikita's cases: own domains only.
      // TODO(copy): Nikita to confirm the facts of his cases.
      {
        name: 'Aurelia Dental',
        kind: 'Premium dentistry · Antalya',
        shot: 'case-aurelia-dental',
        url: 'https://aurelia-dental.webflow.io/',
        host: 'aurelia-dental.webflow.io',
        facts: [
          'Patients from abroad choose a clinic remotely and fear pain and hidden costs.',
          'A calm, photo-led design and a fear-free promise. A <b>free online consultation</b> before the flight. Only <b>two actions</b>: book or consult.',
          'Patients book the consultation <b>before they travel</b>. The site answers the questions the team used to repeat on every call.',
        ],
      },
      {
        name: 'Doctor LOR',
        kind: 'ENT clinic · Kharkiv',
        shot: 'case-doctor-lor',
        url: 'https://www.drlor-kh.com/',
        host: 'drlor-kh.com',
        facts: [
          'Patients take months to choose a surgeon and fear the operation. Booking was by phone only, on a site from the early 2000s.',
          'A first screen about the outcome: breathe freely, look natural. Price and sedation shown up front. Booking in <b>one click</b>.',
          '<b>271</b> organic clicks and <b>#1–2</b> in Google within <b>2 months</b>, with <b>$0</b> on ads. Calls come in from search.',
        ],
      },
      {
        name: 'Unilake',
        kind: 'Open-source data platform · B2B',
        shot: 'case-unilake',
        url: 'https://www.unilake.com/',
        host: 'unilake.com',
        facts: [
          'An open-source data and AI platform had to explain a complex product to engineering teams and get them to try it.',
          'The product site and the <b>documentation</b> (docs.unilake.com): products, architecture and deployment guides for <b>AWS, Azure, GCP</b>, Docker and Kubernetes.',
          'Engineers go from the pitch to <b>deployment guides</b> without leaving the site, and book a demo from the first screen.',
        ],
      },
      {
        name: 'SRT',
        kind: 'Chronic pain therapy',
        shot: 'case-srt-therapy',
        url: 'https://srt-bf60b5.webflow.io/',
        host: 'srt-bf60b5.webflow.io',
        facts: [
          'Clients come after years of pain and failed treatments. Booking took <b>half the administrator’s day</b>.',
          'The method explained step by step, <b>10+ years</b> of practice on the first screen. Online booking synced with the calendar.',
          'Booking runs on its own. The administrator got <b>half a day back</b>.',
        ],
      },
      {
        name: 'Unit Surface',
        kind: 'B2B rooftop solar',
        shot: 'case-unit-surface',
        url: 'https://unit-surface-c8e2de.webflow.io/',
        host: 'unit-surface.webflow.io',
        facts: [
          'Owners of industrial roofs don’t see solar as income, and B2B decisions take <b>months</b>.',
          'Headline: “Your roof is an untapped financial asset”. An ROI calculator on the first screen: payback in <b>5–7 years</b>.',
          'Visitors see <b>their own payback</b> before the first call, so sales talks start further along.',
        ],
      },
      {
        name: 'Art Opening Minds',
        kind: 'Film-based mental health classes for colleges',
        shot: 'case-art-opening-minds',
        url: 'https://artopeningminds.org/',
        host: 'artopeningminds.org',
        facts: [
          'A nonprofit with short-film classes on student mental health needed a site colleges would trust and instructors could teach from.',
          'A Next.js site with a browsable <b>curriculum library</b>: every class comes with a script, slides and notes. Separate logins for <b>instructors</b> and <b>participants</b>.',
          'Educators try the whole curriculum <b>free during the beta</b> and run a class straight from the site.',
        ],
      },
      {
        name: 'Old Road',
        kind: 'Online tea shop · e-commerce',
        shot: 'case-old-road',
        url: 'https://tea-shop-coral.vercel.app/',
        host: 'tea-shop-coral.vercel.app',
        facts: [
          'Rare teas come in small batches: the shop can’t sell the same cake twice or lose an order when a payment hangs.',
          'A full store on Next.js: <b>Stripe Checkout</b>, accounts, a Postgres catalogue and an <b>admin dashboard</b>. Stock is reserved at checkout, payment webhooks are safe to repeat.',
          'Every paid order is recorded <b>exactly once</b>, and a cake sold out in one tab can’t be bought in another.',
        ],
      },
      {
        name: 'The Nook',
        kind: '12-room hotel by the sea',
        shot: 'case-the-nook',
        url: 'https://the-nook----premium-coastal-coliving-we.webflow.io/',
        host: 'the-nook.webflow.io',
        facts: [
          'Guests saw just another beach hotel, and rooms stood empty <b>off-season</b>.',
          'New positioning for remote workers: “Work by the sea. Rest with purpose.” Quiet workspace, open <b>all year</b>, long-stay packages.',
          'The off-season has its own guests: remote workers who stay for <b>weeks, not days</b>.',
        ],
      },
      {
        name: 'Gvozdi',
        kind: 'Nail-board practice app · iOS, Android, web',
        shot: 'case-gvozdi',
        url: 'https://gvozdi.expo.app/',
        host: 'gvozdi.expo.app',
        facts: [
          'People who practise on a nail board wanted a simple companion, not another bloated wellness app.',
          '<b>One codebase</b> on Expo and React 19 for iOS, Android and an installable <b>offline web app</b>, in English, Ukrainian and Russian. A timer, a streak, notes, and sync across devices.',
          'Practice works <b>offline</b>, and the streak follows you from phone to laptop.',
        ],
      },
    ],
  },
  testimonials: {
    label: 'Reviews',
    title: 'Client reviews',
    sub: 'Reviews from people we’ve already launched with.',
    listLabel: 'Client reviews',
    // Phone pager (← 1 / 10 →).
    prev: 'Previous review',
    next: 'Next review',
    // Real reviews. The person's name is swapped for [the team] (brackets = edited quote,
    // 2026-12-05, Nikita): the site speaks as the studio. Display order follows the design (it starts the line at the third).
    items: [
      {
        avatar: 'review-bram-spacem',
        name: 'Bram V.',
        project: 'Space’M Online · web design',
        quote:
          '[The MAVPY team] is strong in communication, super fast in delivering the scope, overdelivers and is a real professional. Gladly recommend.',
        lang: undefined as 'en' | undefined,
      },
      {
        avatar: 'review-natalia-srt',
        name: 'Natalia M.',
        project: 'SRT · online booking',
        quote:
          'Booking used to eat half my administrator’s day. Now it runs on its own and patients just show up. [The team] handled everything, I barely had to step in.',
      },
      {
        avatar: 'review-ivan',
        name: 'Ivan V.',
        project: 'Doctor LOR · new site and booking',
        quote:
          'We had visitors but almost no enquiries. [The team] didn’t just redesign, they asked why people were leaving first. That’s the difference. The form finally started filling.',
      },
      // Nikita's Upwork reviews (2026-12-04). TODO(photo): all seven avatars are Unsplash
      // stock placeholders, not the clients; replace before release (same file name in
      // src/assets/v3/reviews/).
      {
        avatar: 'review-aldo',
        name: 'Aldo T.',
        project: 'Credience · Website uplift',
        quote:
          '[The MAVPY team] is so good at the job and listening to you that it is a joy to pay them more as they find new things to fix that you didn’t even think needed fixing. They never fix one thing and break another thing, they just keep fixing things.',
      },
      {
        avatar: 'review-hans',
        name: 'Hans S.',
        project: 'Credience · SEO programming',
        quote:
          'Whenever I need anything uplifted on any of my sites, I look at no one other than [the MAVPY team]. They are that good, and I myself am a developer.',
      },
      {
        avatar: 'review-wellb',
        name: 'WellB Lifestyle',
        project: 'iOS Safari checkout fix',
        quote:
          '[The team] did an excellent job! They quickly understood the issue, demonstrated strong technical expertise, and delivered an effective solution with minimal guidance. Communication was quick, smooth and professional throughout.',
      },
      {
        avatar: 'review-lightbeam',
        name: 'lightbeam',
        project: 'Next.js app',
        quote:
          '[MAVPY] is fantastic! A true talent for front-end engineering. Highly recommend!!',
      },
      {
        avatar: 'review-zach',
        name: 'Zach J.',
        project: 'Figma to Tailwind',
        quote:
          'Really high quality and quick work. [The team] is really talented when it comes to web development.',
      },
      {
        avatar: 'review-evoke',
        name: 'Evoke Mediaworks',
        project: 'HTML newsletter',
        quote:
          '[The team] was extremely efficient and reliable in communication and speed in addition to delivering what was precisely needed. Highly recommend!',
      },
      {
        avatar: 'review-remzi',
        name: 'Remzi D.',
        project: 'Dirty Money · Website edit',
        quote:
          'Great working with [the MAVPY team]. Very professional and prompt in their response. Will definitely hire again.',
      },
    ],
  },
  team: {
    label: 'Team',
    title: 'The people behind\nyour project',
    what: 'What I do',
    // photo: file name in src/assets/v3/team/. quote: one string per paragraph.
    members: [
      {
        photo: 'team-serhii',
        name: 'Serhii',
        role: 'Designer & product manager',
        quote: [
          'I start with why people leave your site, then design the page that keeps them.',
          'From the first call to launch, you talk to me. I keep the plan, the deadlines and the decisions in one place, so nothing gets lost between people.',
        ],
        tags: ['UX research', 'Structure', 'Design', 'Project lead'],
      },
      {
        photo: 'team-nikita',
        name: 'Nikita',
        role: 'Developer & automation',
        quote: [
          'I build the site and connect it to what you already use: booking, CRM, a Telegram bot.',
          'Every request lands where your team will see it. After launch I stay on the tech side, so updates and fixes don’t stall.',
        ],
        tags: ['Webflow & code', 'CRM & bots', 'Integrations', 'Support'],
      },
      {
        photo: 'team-julia',
        name: 'Julia',
        role: 'Marketing & copywriting',
        quote: [
          'I write in your clients’ words, not ours. Each headline answers one question: why choose you over the business next door.',
          'Before writing, I read your reviews, calls and competitors’ pages to find the phrases your clients actually use.',
        ],
        tags: ['Positioning', 'Website copy', 'Case studies', 'Ad copy'],
      },
      {
        photo: 'team-marina',
        name: 'Marina',
        role: 'Ads & analytics',
        quote: [
          'I run your ads and set up tracking, so you see which channel brings paying clients and which one only spends the budget.',
          'You get a short report in plain words: what we spent, what came in, and what we change next.',
        ],
        tags: [
          'Google & Meta Ads',
          'Analytics',
          'Cost per enquiry',
          'Ad budget',
        ],
      },
    ],
  },
  pricing: {
    label: 'Pricing',
    title: 'Pick your goal, see the price',
    sub: 'Pick a goal and see the price right away. We fix the final price before we start.',
    pay: { once: 'Pay once', parts: 'Pay in 3 parts' },
    from: 'from',
    badge: 'Popular',
    cta: 'Book a call',
    // Under the cards: to the form with «Not sure yet».
    unsure: 'Not sure which one? Serhii will help on a free call',
    note: 'Need a Telegram bot, CRM or another feature? It can be added to any package.',
    // New Year offer, Ukrainian page only (see src/data/promo.ts); undefined here.
    promo: undefined as Promo | undefined,
    // Price once and in 3 parts. goal: the contact form's preset.
    plans: [
      {
        kind: 'Landing page',
        title: 'A site that brings enquiries',
        text: 'One page that turns visitors into enquiries.',
        points: [
          'One-page site',
          'Copy that sells',
          'Form with instant alerts',
          '1 month of support after launch',
        ],
        once: '$499',
        parts: '3 × $167',
        goal: 'clients',
        popular: false,
      },
      {
        kind: 'Landing page + automation',
        title: 'A site that books clients for you',
        text: 'Clients book online, leads go straight to your team.',
        points: [
          'Everything in Landing page',
          'Online booking & calendar',
          'Leads to Telegram or CRM',
          '1 month of support after launch',
        ],
        once: '$799',
        parts: '3 × $267',
        goal: 'service',
        popular: true,
      },
      {
        kind: 'Multi-page website',
        title: 'A site for a growing business',
        text: 'A page for every service, booking built in.',
        points: [
          'Up to 5 pages',
          'Booking & lead handling',
          'Analytics & lead tracking',
          'Priority support for 1 month',
        ],
        once: '$1,299',
        parts: '3 × $433',
        goal: 'redesign',
        popular: false,
      },
    ],
  },
  contact: {
    label: 'Contact',
    title: 'Free\n15‑minute call',
    sub: 'Serhii will give you an exact price for your business and suggest what will bring more leads. No obligation.',
    // The contacts column next to the form.
    side: {
      title: 'Prefer to talk directly?',
      phone: 'Phone',
      viber: 'Viber',
      email: 'Email',
      instagram: 'Instagram',
      telegram: 'Telegram',
    },
    name: 'Name',
    namePlaceholder: 'How should we address you?',
    phone: 'Phone',
    // Country-code picker (screen-reader name) and the number hint for the default +380.
    country: 'Country code',
    phoneHint: '67 123 45 67',
    cta: 'Book a call',
    // While the form is sending.
    sending: 'Booking…',
    // Under the two call times: any other time is picked in Telegram (v3.18.4).
    otherTime: 'Pick another time on Telegram',
    // Next to the button: who calls (photo from the team section).
    caller: 'Serhii will call you',
    callerName: 'Serhii',
    // Choice chips (v3.18.2). Values are fixed; the labels are the copy.
    callTime: {
      label: 'When should we call?',
      options: {
        today_later: 'Today, by 7 pm',
        tomorrow_morning: 'Tomorrow, 9–12',
        tomorrow_afternoon: 'Tomorrow, 1–6 pm',
        next_morning: 'Monday, 9–12',
        next_afternoon: 'Monday, 1–6 pm',
      },
    },
    plan: { label: 'Package', unsure: 'Not sure yet' },
    // Next to the button once the banana game was won (Hero).
    errors: {
      required: 'Please fill this in',
      phone: 'Enter a valid phone number',
      short: 'Too short',
    },
    // The success screen in place of the form (v3.18.2): who calls and when, no further steps.
    // {name}, {caller}, {when}, {phone} are filled in. «when» by the call time picked.
    doneTitle: 'Done, {name}!',
    doneText: '{caller} will call you {when} from {phone}.',
    when: {
      today_later: 'today before 7 pm (Kyiv time)',
      tomorrow_morning: 'tomorrow between 9 am and 12 pm (Kyiv time)',
      tomorrow_afternoon: 'tomorrow between 1 pm and 6 pm (Kyiv time)',
      next_morning: 'on Monday between 9 am and 12 pm (Kyiv time)',
      next_afternoon: 'on Monday between 1 pm and 6 pm (Kyiv time)',
    },
    write: 'Rather text?',
    // Delivery failed: {phone} and {telegram} become links.
    error: 'It didn’t go through. Call us at {phone} or write to {telegram}.',
    // Telegram bot replies. {name} is replaced. TODO(copy)
    bot: {
      confirmed:
        "🎉 Thanks, {name}!\n\nYour request is confirmed. We'll get back to you within 24 hours.",
      // Instead of `confirmed` when the form had a call time. {when} as on «Done», {phone}: who calls from.
      confirmedCall:
        '🎉 Thanks, {name}!\n\nYour request is confirmed. Serhii will call you {when} from {phone}.',
      // /start without a valid lead (opened the bot directly, or an old link).
      hello:
        "👋 Hi! This is the MAVPY studio bot.\n\nLeave a request on our site and we'll get in touch: {site}",
      // Booking from a site link or a plain /start (spec docs/telegram-bot-v3.18.4.md, flow В):
      // name → phone → call window. {name}, {when}, {phone} are replaced.
      askName:
        "👋 Hi! This is the MAVPY team bot. I'll book you a free 15-minute call.\n\nWhat should we call you?",
      // Before askName after a failed form submit (site_error).
      formFailed: "😔 Sorry, the form didn't go through.",
      askPhone:
        '📱 Nice to meet you, {name}! Your phone number? Tap the button below or type it.',
      sharePhone: '📱 Share my number',
      badPhone:
        "That doesn't look like a phone number. Tap the button below or type it like +380 67 123 45 67.",
      askTime: '🕐 When should Serhii call you? (Kyiv time)',
      otherDay: 'Another day',
      back: '« Back',
      // Under the call windows, always: Serhii's Telegram (FLOW.serhiiTelegram), a person.
      manager: '💬 Message a manager',
      managerHint:
        'Tap the button below to message a manager. They’ll find a time that suits you.',
      // Window labels on the buttons: «Today, 9–12», «Thu 4.12, 1–6 pm».
      slots: { today: 'Today', tomorrow: 'Tomorrow', m: '9–12', a: '1–6 pm' },
      booked:
        '✅ Booked: {when}. Serhii will call you from {phone}. Talk soon!',
      // /start again after booking, with the windows to change it.
      bookedAlready: "📞 You're booked: {when}. Another time?",
      // Pre-call questionnaire, sent after `confirmed` (the first question in the same message).
      // Button labels are saved to Airtable in English. TODO(copy): agree with Serhii.
      intro:
        '🐒 A few quick questions help us prepare for the call (each can be skipped).\nTapped the wrong answer? Send /start to begin again.',
      // Button: answer the questionnaire again (repeat /start).
      restart: '🔄 Start over',
      // /start again after the questionnaire is finished, before the answer list. {name} is replaced.
      already: '🙌 Thanks, {name}!\n\n📋 We already have your answers:',
      // Button under the answer list: the answers are right. `kept` is the reply.
      allGood: '👍 All good',
      kept: "🎉 Great, thank you!\n\nThat helps us prepare. We'll contact you soon.",
      skip: '⏭ Skip',
      // Under a question on a redo: the saved answer (Skip keeps it). {answer} is replaced.
      current: '📌 Current answer: {answer}',
      // Button on a redo, every question but the last: end now, later questions stay as they are.
      finish: '🏁 Finish now',
      other: '✏️ Other',
      otherPrompt: '✏️ Type your answer:',
      // Finished: `done`, the answer list (`label: answer` lines), then `check` with All good / Start over.
      done: '✅ Done, thank you!\n\n📋 Here are your answers:',
      check:
        '🤔 Is everything correct?\nIf not, tap Start over: a question you skip keeps your earlier answer.',
      questions: {
        // Asked only when the form didn't give it, and all of them on «Start over».
        name: { label: '👤 Name', text: '👤 What should we call you?' },
        phone: {
          label: '📞 Phone',
          text: '📞 Your phone number? Type it, e.g. +380 67 123 45 67.',
        },
        // Answered with the call-window buttons (or a typed time).
        call: {
          label: '🕐 Call',
          text: '🕐 When should Serhii call you? (Kyiv time)',
        },
        // Answered with the pricing packages plus «Not sure yet».
        plan: {
          label: '📦 Package',
          text: '📦 Which package are you interested in?',
        },
        business: {
          label: '💼 Business',
          text: "💼 What's your business area?",
          options: [
            'Healthcare',
            'Beauty & wellness',
            'E-commerce',
            'Education',
            'Services',
          ],
          other: true,
        },
        site: {
          label: '🌐 Website',
          text: '🌐 Do you have a website now?',
          options: ['No website'],
          // The "Other" button here, and what it asks for.
          other: true,
          otherText: '🔗 I have a website',
          otherPrompt: '🔗 Send the link to your site:',
        },
      },
    },
  },
  // Chat widget (ui/Chat.astro, /api/chat). The answers themselves come from the model.
  chat: {
    open: 'Ask Oscar a question',
    // Oscar (v3.18.6): the studio's digital assistant (an AI, labelled as one). To book or reach
    // the team: the Telegram bot (v3.18.8), which finds a call time and, if none fits, passes them
    // to Serhii.
    title: 'Oscar',
    close: 'Close chat',
    status: 'MAVPY digital assistant',
    online: 'Online',
    // The greeting bubble next to the button (once per visit, tablets and up).
    teaser: 'Got a question? I’ll help in 10 seconds',
    dismiss: 'Hide',
    intro:
      'Hi! I’m Oscar, MAVPY’s digital assistant. I can quickly help with prices and timelines, or help you book a call on Telegram. What would you like to know?',
    // Two common questions (v3.18.5).
    starters: ['How much does it cost?', 'How long does it take?'],
    // Telegram, the bot (v3.18.8; text v3.18.9): with the starters, then always under the input.
    telegram: 'Message us on Telegram',
    label: 'Your question',
    placeholder: 'Type your question…',
    send: 'Send',
    note: 'I’m a digital assistant and can make mistakes. Serhii gives the exact price on the call.',
    errors: {
      limit: 'Too many messages. Please wait a minute and try again.',
      failed:
        'Oscar is unavailable right now. Book a call, or message our team on Telegram.',
    },
  },
};

export type Dict = typeof en;
