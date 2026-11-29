export const CATEGORIES = [
  { id: 'all', label: 'Все' },
  { id: 'ai', label: 'AI & Инструменты' },
  { id: 'desktop', label: 'Desktop & Mobile' },
  { id: 'web', label: 'Web & Автоматизация' },
  { id: 'creative', label: 'Творчество' },
];

export const STATUS_LABELS = {
  dev: 'В разработке',
  prototype: 'Прототип',
  beta: 'Бета',
  demo: 'Демо',
};

export const PROJECTS = [
  // ── 4 Флагманских продукта ─────────────────────────────────────────────────
  {
    slug: 'dr-alex-edge',
    title: 'Dr.Alex Edge',
    subtitle: 'Dr.Alex LMS',
    category: 'ai',
    featured: true,
    status: 'dev',
    statusLabel: 'Дипломный проект · в разработке',
    stack: ['C#', 'WPF', 'WebView2', 'Ollama (LLM)', 'SQLite', 'MVVM'],
    summary:
      'Локальный десктоп-ассистент для сотрудников медицинского центра с базой знаний и поддержкой локальных языковых моделей (без отправки данных в облако). Включает детерминированный поиск по регламентам и модуль защиты персональных данных (соответствие 152-ФЗ).',
    problem:
      'Сотрудникам медицинского центра нужен быстрый доступ к внутренним регламентам и справочным материалам, при этом передача медицинских и персональных данных во внешние облачные LLM недопустима по требованиям 152-ФЗ.',
    solution:
      'Разработал нативную Windows-оболочку на C# / WPF с гибридным интерфейсом через WebView2 и JsBridge, подключил локальный инференс моделей через Ollama, локальную базу SQLite (EF Core), детерминированный поиск по справочнику и модуль фильтрации персональных данных ChatSecurityGuard.',
    role:
      'Автор проекта: архитектура приложения, desktop-разработка на C# / WPF, интеграция локальных LLM и модуль защиты данных.',
    results: [
      'TODO: добавить измеримый итог (время поиска регламента / скорость ответа локальной модели)',
      'TODO: добавить измеримый итог (объём базы знаний / статус тестирования)',
    ],
    links: {},
    image: 'assets/projects/dr-alex-edge/shot-1.webp',
    images: [
      { src: 'assets/projects/dr-alex-edge/shot-1.webp', alt: 'Dr.Alex Edge — интерфейс ассистента и база знаний' },
      { src: 'assets/projects/dr-alex-edge/shot-2.webp', alt: 'Dr.Alex Edge — поиск по регламентам' },
      { src: 'assets/projects/dr-alex-edge/shot-3.webp', alt: 'Dr.Alex Edge — экран работы с локальной моделью' },
    ],
    placeholder: { motif: 'assistant', code: 'DR.ALEX' },
  },
  {
    slug: 'loncontext-v2',
    title: 'LonContext v2',
    category: 'ai',
    featured: true,
    status: 'dev',
    stack: ['Python', 'Vector Graphics', 'GIS / Geo-data'],
    summary:
      'Генератор векторных градостроительных схем контекста земельного участка. Автоматизирует сбор картографической подосновы и отрисовку окружения для архитектурных и градостроительных проектов.',
    problem:
      'Ручная подготовка градостроительного контекста по OpenStreetMap занимает часы: приходится раздельно выгружать застройку, транспорт, озеленение, подписи улиц и вручную собирать слои под CorelDRAW и печать.',
    solution:
      'Создал Python-пайплайн с локальным веб-интерфейсом на Leaflet и Geoman: инструмент загружает GeoJSON-данные, разделяет слои по масштабам и автоматически экспортирует векторные листы (SVG, PDF, EPS, PNG) с отдельными контурами зданий, дорогами и редактируемыми подписями улиц.',
    role:
      'Full-Stack разработчик: Python-генератор векторной графики, обработка ГИС-данных и локальный веб-интерфейс.',
    results: [
      'TODO: добавить измеримый итог (сокращение времени подготовки одного комплекта схем)',
      'TODO: добавить измеримый итог (количество сгенерированных участков / листов)',
    ],
    links: {},
    image: 'assets/projects/loncontext/sheet-buildings.webp',
    images: [
      { src: 'assets/projects/loncontext/sheet-buildings.webp', alt: 'LonContext v2 — схема застройки и озеленения М1:10 000' },
      { src: 'assets/projects/loncontext/sheet-transport.webp', alt: 'LonContext v2 — транспортная и пешеходная схема' },
      { src: 'assets/projects/loncontext-v2/shot-1.webp', alt: 'LonContext v2 — веб-интерфейс генератора схем' },
    ],
    placeholder: { motif: 'gis', code: 'LONCTX' },
  },
  {
    slug: 'ai-cadastre',
    title: 'AI Cadastre',
    subtitle: 'Геопривязка кадастра',
    category: 'ai',
    featured: true,
    status: 'prototype',
    stack: ['Python', 'OCR / Computer Vision', 'Web'],
    summary:
      'Клиент-серверный инструмент для работы с кадастровыми планами: распознаёт текстовые обозначения через OCR и автоматически выполняет геопривязку улиц и земельных участков.',
    problem:
      'Кадастровые планы и схемы зонирования часто представлены в виде крупных растровых листов или PDF без геопривязки, что затрудняет поиск кварталов и сопоставление границ с картой.',
    solution:
      'Собрал локальный HTTP-сервер на Python с аппаратно ускоренным RapidOCR (ONNX Runtime / CUDA), обработкой изображений через OpenCV и PyMuPDF, модулем перевода пиксельных координат в географические и веб-вьюером для визуальной проверки зон и участков.',
    role:
      'Разработчик системы: OCR/CV-пайплайн, сервис геопривязки координат и клиентский веб-вьюер.',
    results: [
      'TODO: добавить измеримый итог (точность распознавания обозначений / геопривязки)',
      'TODO: добавить измеримый итог (количество обработанных кадастровых листов)',
    ],
    links: {},
    image: 'assets/projects/ai-cadastre/zone-georef.webp',
    images: [
      { src: 'assets/projects/ai-cadastre/zone-georef.webp', alt: 'AI Cadastre — геопривязанный участок и зона Л-03-11' },
      { src: 'assets/projects/ai-cadastre/full-sheet.webp', alt: 'AI Cadastre — распознанный кадастровый лист О-04-03' },
      { src: 'assets/projects/ai-cadastre/shot-1.webp', alt: 'AI Cadastre — веб-вьюер и результаты привязки' },
    ],
    placeholder: { motif: 'cadastre', code: 'CAD·OCR' },
  },
  {
    slug: 'trace',
    title: 'Trace',
    category: 'desktop',
    featured: true,
    status: 'dev',
    stack: ['Kotlin', 'Jetpack Compose', 'Room DB'],
    summary:
      'Нативный Android-трекер личных финансов с учётом доходов/расходов, категориями и визуальной аналитикой.',
    problem:
      'Большинство трекеров перегружены баннерами и платными подписками, при этом не дают быстрого визуального контроля месячных лимитов и структуры трат по категориям.',
    solution:
      'Разработал нативное Android-приложение на Kotlin и Jetpack Compose с локальным хранением транзакций в Room DB, экраном обзора баланса и бюджетов, вкладкой аналитики со спарклайнами и модулем прогнозирования расходов.',
    role:
      'Android-разработчик и UI/UX-дизайнер: архитектура приложения, интерфейс на Jetpack Compose и локальная БД Room.',
    results: [
      'TODO: добавить измеримый итог (результаты личного или пользовательского тестирования)',
      'TODO: добавить измеримый итог (скорость добавления операции / офлайн-стабильность)',
    ],
    links: {},
    image: 'assets/projects/trace/overview.webp',
    images: [
      { src: 'assets/projects/trace/overview.webp', alt: 'Trace — главный экран обзора баланса и бюджетов' },
      { src: 'assets/projects/trace/analytics.webp', alt: 'Trace — вкладка аналитики и категорий расходов' },
      { src: 'assets/projects/trace/ai-insights.webp', alt: 'Trace — экран AI-аналитики и прогноза трат' },
      { src: 'assets/projects/trace/history.webp', alt: 'Trace — история операций' },
      { src: 'assets/projects/trace/shot-1.webp', alt: 'Trace — мобильный экран (1)' },
      { src: 'assets/projects/trace/shot-2.webp', alt: 'Trace — мобильный экран (2)' },
      { src: 'assets/projects/trace/shot-3.webp', alt: 'Trace — мобильный экран (3)' },
      { src: 'assets/projects/trace/shot-4.webp', alt: 'Trace — мобильный экран (4)' },
      { src: 'assets/projects/trace/shot-5.webp', alt: 'Trace — мобильный экран (5)' },
    ],
    placeholder: { motif: 'finance', code: 'TRACE' },
  },

  // ── Остальные проекты ──────────────────────────────────────────────────────
  {
    slug: 'ai-translator',
    title: 'AI Translator',
    category: 'ai',
    stack: ['Python', 'Local LLM', 'GUI'],
    summary:
      'Локальный офлайн-переводчик с графическим интерфейсом и фоновым вотчером для быстрого перевода текста без зависимости от облачных API.',
    problem:
      'При локализации больших дампов диалогов и игровых текстов облачные API быстро упираются в лимиты, стоят денег и не держат локальный контекст словаря.',
    solution:
      'Собрал десктопный интерфейс на CustomTkinter поверх локального сервера llama.cpp (модель Qwen 2.5) и фоновый модуль отслеживания изменений с поддержкой пользовательских словарей и лог-панелью.',
    links: {},
    image: '',
    images: [],
    placeholder: { motif: 'translator', code: 'LLM·TR' },
  },
  {
    slug: 'lonix',
    title: 'Lonix & LonixWeb',
    category: 'desktop',
    status: 'beta',
    stack: ['C#', 'WPF (Fluent Design)', 'React 19', 'TypeScript'],
    summary:
      'Кроссплатформенная экосистема мессенджера, объединяющая нативный десктопный клиент в стилистике Fluent Design и современный веб-клиент на React/TypeScript.',
    problem:
      'Объединить единый протокол обмена сообщениями для нативного Windows-клиента и браузерной версии, сохранив цельный современный интерфейс.',
    solution:
      'Десктопная часть реализована на C# / WPF с Wpf.Ui (Fluent Design) и EF Core, веб-клиент — на React 19, TypeScript и Vite. Веб-версия находится на стадии ранней беты и постепенно дорабатывается.',
    links: {},
    image: 'assets/projects/lonix/shot-1.webp',
    images: [
      { src: 'assets/projects/lonix/shot-1.webp', alt: 'Lonix & LonixWeb — интерфейс мессенджера (1)' },
      { src: 'assets/projects/lonix/shot-2.webp', alt: 'Lonix & LonixWeb — интерфейс мессенджера (2)' },
      { src: 'assets/projects/lonix/shot-3.webp', alt: 'Lonix & LonixWeb — интерфейс мессенджера (3)' },
      { src: 'assets/projects/lonix/shot-4.webp', alt: 'Lonix & LonixWeb — интерфейс мессенджера (4)' },
    ],
    placeholder: { motif: 'messenger', code: 'LONIX' },
  },
  {
    slug: 'chats-p2p',
    title: 'ChatsP2P',
    category: 'desktop',
    status: 'prototype',
    stack: ['.NET 10', 'C#', 'UDP Hole Punching', 'Cloudflare STUN'],
    summary:
      'Бессерверный P2P-мессенджер с прямым соединением между пользователями (NAT traversal через STUN и UDP Hole Punching) без центрального сервера хранения сообщений.',
    problem:
      'Исследовать на практике прямое соединение двух клиентов за домашними NAT-маршрутизаторами без промежуточного ретранслятора сообщений.',
    solution:
      'Реализовал экспериментальное WPF-приложение на .NET 10 (MVVM): определение внешнего IP/порта через Cloudflare STUN и встречную отправку UDP-пакетов для пробивания NAT.',
    links: {},
    image: '',
    images: [],
    placeholder: { motif: 'p2p', code: 'P2P·UDP' },
  },
  {
    slug: 'sqworgram',
    title: 'Sqworgram Messenger',
    category: 'desktop',
    status: 'prototype',
    stack: ['C#', 'WPF', '.NET'],
    summary:
      'Десктопный мессенджер с кастомным интерфейсом, разработанный на C# и WPF.',
    problem:
      'Первая итерация собственного десктопного мессенджера, из архитектуры и UI-экспериментов которой впоследствии вырос проект Lonix.',
    solution:
      'Построил WPF-клиент на C# и .NET с кастомными шаблонами окон, стилями контролов и базовым клиент-серверным обменом сообщениями.',
    links: {
      github: 'https://github.com/lonsvi/Sqworgram',
    },
    image: 'assets/projects/sqworgram/shot-1.webp',
    images: [
      { src: 'assets/projects/sqworgram/shot-1.webp', alt: 'Sqworgram Messenger — экран (1)' },
      { src: 'assets/projects/sqworgram/shot-2.webp', alt: 'Sqworgram Messenger — экран (2)' },
      { src: 'assets/projects/sqworgram/shot-3.webp', alt: 'Sqworgram Messenger — экран (3)' },
    ],
    placeholder: { motif: 'sqworgram', code: 'SQW' },
  },
  {
    slug: 'bsu-schedule',
    title: 'BSU Schedule & API',
    category: 'desktop',
    stack: ['Kotlin', 'Jetpack Compose', 'Room DB', 'API'],
    summary:
      'Нативное Android-приложение с расписанием занятий для студентов Байкальского государственного университета с локальным кэшированием (офлайн-режим) и собственным бэкенд-парсером.',
    problem:
      'Веб-расписание университета неудобно открывать со смартфона в пути или при слабом мобильном интернете в корпусах.',
    solution:
      'Разработал собственный бэкенд-парсер (bsu-schedule-api), отдающий структурированный JSON, и Android-клиент на Kotlin + Jetpack Compose с кэшированием в Room DB для офлайн-доступа.',
    links: {
      github: 'https://github.com/lonsvi/bsu-schedule-api',
    },
    image: 'assets/projects/bsu-schedule/shot-1.webp',
    images: [
      { src: 'assets/projects/bsu-schedule/shot-1.webp', alt: 'BSU Schedule — экран расписания (1)' },
      { src: 'assets/projects/bsu-schedule/shot-2.webp', alt: 'BSU Schedule — экран расписания (2)' },
    ],
    placeholder: { motif: 'schedule', code: 'BSU·API' },
  },
  {
    slug: 'glassmorphism-calculator',
    title: 'Glassmorphism Scientific Calculator',
    subtitle: 'CalculatorBigBossWindow',
    category: 'desktop',
    stack: ['C#', 'WPF', 'MVVM', 'Cloudflare AI'],
    summary:
      'Научный десктоп-калькулятор в стилистике Warhammer 40k Grimdank с кастомными элементами управления, анимациями и встроенным ИИ-помощником.',
    problem:
      'Превратить типовой инженерный калькулятор на WPF в выразительный тематический интерфейс с полупрозрачным стеклом и подсказками по формулам.',
    solution:
      'Реализовал приложение на C# / WPF в архитектуре MVVM с безрамочным прозрачным окном, кастомными XAML-анимациями, научными вычислениями и интеграцией Cloudflare AI.',
    links: {
      github: 'https://github.com/lonsvi/GlassmorphismCalculator',
    },
    image: '',
    images: [],
    placeholder: { motif: 'calculator', code: 'CALC·40K' },
  },
  {
    slug: 'optigost',
    title: 'OptiGOST v2.0',
    category: 'web',
    stack: ['TypeScript', 'HTML5', 'CSS3'],
    summary:
      'Веб-инструмент для оценки параметров и оптимизации/сжатия изображений (JPEG/PNG) под технические требования.',
    problem:
      'При подготовке графики для технической документации и веб-систем важно уложиться в строгие лимиты веса и разрешения без критической потери качества.',
    solution:
      'Создал клиентское веб-приложение на TypeScript, React 19 и Vite с пакетным сжатием изображений через HTML5 Canvas, расчётом метрик качества и встроенным генератором сопроводительных отчётов.',
    links: {},
    image: 'assets/projects/optigost/shot-1.webp',
    images: [
      { src: 'assets/projects/optigost/shot-1.webp', alt: 'OptiGOST v2.0 — интерфейс сжатия и оценки изображений' },
    ],
    placeholder: { motif: 'optigost', code: 'OPTIGOST' },
  },
  {
    slug: 'ritm-nedeli',
    title: 'Ритм недели',
    subtitle: 'Ежедневник и планировщик',
    category: 'web',
    status: 'demo',
    stack: ['HTML5', 'CSS3', 'Vanilla JS', 'LocalStorage', 'CSV Export'],
    summary:
      'Минималистичный веб-ежедневник для управления личной эффективностью: режимы «День» и «Неделя», до трёх приоритетов, временные блоки, календарь, вечерние итоги и экспорт записей в CSV.',
    problem:
      'Большинство таск-трекеров перегружают интерфейс лишними сущностями и не связывают дневные приоритеты с недельным ритмом и разбором план/факт.',
    solution:
      'Собрал автономное одностраничное веб-приложение без фреймворков с переключением режимов «День» / «Неделя», календарной навигацией, примерами и личным режимом данных в LocalStorage и выгрузкой истории в CSV.',
    links: {
      demo: './ritm-nedeli/',
    },
    image: 'assets/projects/ritm-nedeli/preview.webp',
    images: [
      { src: 'assets/projects/ritm-nedeli/preview.webp', alt: 'Ритм недели — режим дня, приоритеты и расписание' },
      { src: 'assets/projects/ritm-nedeli/week.webp', alt: 'Ритм недели — недельный обзор и итоги' },
    ],
    placeholder: { motif: 'schedule', code: 'RITM' },
  },
  {
    slug: 'bgu-redesign',
    title: 'БГУ ЭИОС — Liquid Glass Redesign',
    category: 'web',
    stack: ['JavaScript', 'CSS3', 'Browser Extension'],
    summary:
      'Кастомное браузерное расширение и набор стилей, полностью перерабатывающие интерфейс личного кабинета студента БГУ в современную тёмную стеклянную тему.',
    problem:
      'Стандартный портал ЭИОС БГУ (me.bgu.ru) построен на устаревшей ASP.NET-разметке, плохо адаптирован под современные экраны и перегружен таблицами.',
    solution:
      'Собрал расширение Manifest V3 и userscript-версию с парсингом DOM исходного кабинета и перерисовкой профиля, расписания, зачётки и сообщений в чистый модульный интерфейс.',
    links: {},
    image: '',
    images: [],
    placeholder: { motif: 'bgu', code: 'ЭИОС·UI' },
  },
  {
    slug: 'vitaflow',
    title: 'VitaFlow',
    category: 'web',
    status: 'demo',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'PWA'],
    summary:
      'Мобильное PWA-приложение для трекинга здоровья и привычек в стилистике Glassmorphism с адаптивным Mobile-First интерфейсом.',
    problem:
      'Собрать лёгкий автономный веб-трекер воды, привычек и ежедневной активности, который можно установить на главный экран смартфона как PWA.',
    solution:
      'Сделал одностраничное PWA-приложение с Web App Manifest, Service Worker для офлайн-кэширования, интерактивным графиком водного баланса и переключением цветовых тем.',
    links: {
      demo: './vitaflow/',
    },
    image: '',
    images: [],
    placeholder: { motif: 'vitaflow', code: 'VITAFLOW' },
  },
  {
    slug: 'commercial-web',
    title: 'Коммерческая веб-разработка',
    subtitle: 'WordPress / MODX',
    category: 'web',
    stack: ['PHP', 'WordPress (ACF)', 'MODX Evolution', 'SCSS', 'Gulp'],
    summary:
      'Полный цикл разработки, доработки, сборки фронтенда и миграции коммерческих сайтов на продакшн-хостинг.',
    problem:
      'Бизнесу нужны предсказуемые, быстрые корпоративные сайты и посадочные страницы с удобной админкой без лишних конструкторов.',
    solution:
      'Настроил сборку фронтенда на Gulp + SCSS, интеграцию динамических полей через WordPress (ACF) и MODX Evolution, оптимизацию ассетов, SSL и безопасный перенос на продакшн-хостинг.',
    links: {},
    image: 'assets/projects/commercial-web/shot-1.webp',
    images: [
      { src: 'assets/projects/commercial-web/shot-1.webp', alt: 'Коммерческая веб-разработка — пример сайта (1)' },
      { src: 'assets/projects/commercial-web/shot-2.webp', alt: 'Коммерческая веб-разработка — пример сайта (2)' },
      { src: 'assets/projects/commercial-web/shot-3.webp', alt: 'Коммерческая веб-разработка — пример сайта (3)' },
    ],
    placeholder: { motif: 'web', code: 'WP · MODX' },
  },
  {
    slug: 'between-the-lines',
    title: 'Between the lines',
    subtitle: 'Визуальная новелла',
    category: 'creative',
    stack: ['GameDev', 'C#', 'WPF', 'UI/UX'],
    summary:
      'Психологический триллер в формате визуальной новеллы (146 графических сцен, 467 текстовых сцен) с автосохранениями, быстрой перемоткой и debug-меню.',
    problem:
      'Реализовать собственный движок визуальной новеллы с ветвящимся сюжетом, нелинейными состояниями и удобным диалоговым интерфейсом поверх атмосферных сцен.',
    solution:
      'Написал нативное десктоп-приложение на C# (.NET / WPF) со своей системой сцен, слоями спрайтов и фонов, автосохранениями, быстрой перемоткой и debug-меню для отладки веток.',
    links: {
      github: 'https://github.com/lonsvi/-1.0-',
    },
    image: 'assets/projects/between-the-lines/shot-1.webp',
    images: [
      { src: 'assets/projects/between-the-lines/shot-1.webp', alt: 'Between the lines — игровой интерфейс и сцена' },
      { src: 'assets/projects/between-the-lines/bg-night.webp', alt: 'Between the lines — ночная интерьерная сцена' },
      { src: 'assets/projects/between-the-lines/bg-rain.webp', alt: 'Between the lines — дождливая сцена в классе' },
      { src: 'assets/projects/between-the-lines/cg-cafe.webp', alt: 'Between the lines — CG-иллюстрация в кафе' },
    ],
    placeholder: { motif: 'novel', code: 'NOVEL' },
  },
  {
    slug: 'music-production',
    title: 'Музыкальный продакшн и саунд-дизайн',
    category: 'creative',
    stack: ['FL Studio', 'Sound Design', 'Mixing'],
    summary:
      'Написание инструменталов и битов, обработка вокала и создание электронных ремиксов.',
    problem:
      'Сочетание технического бэкграунда со звуковым дизайном: от аранжировки и синтеза до сведения вокальных дорожек.',
    solution:
      'Выстроил продакшн-пайплайн в FL Studio с собственной библиотекой ударных и сэмплов, цепочками динамической и пространственной обработки, сведением вокала и мастерингом.',
    links: {},
    image: '',
    images: [],
    placeholder: { motif: 'music', code: 'FL · AUDIO' },
  },
  {
    slug: 'generative-3d',
    title: 'Генеративная графика и 3D-печать',
    category: 'creative',
    stack: ['ComfyUI', 'FLUX.1', 'Krita AI', 'Twinmotion', '3D Printing'],
    summary:
      'Локальная генерация концепт-арта, визуализация сцен и прототипирование физических моделей на 3D-принтере.',
    problem:
      'Быстро переводить идеи в визуальные концепты, архитектурные рендеры и готовые физические прототипы без привязки к закрытым облакам.',
    solution:
      'Собрал локальные нодовые workflow в ComfyUI с моделями FLUX.1, доработку в Krita AI, 3D-визуализацию в Twinmotion и цикл подготовки прикладных моделей к 3D-печати.',
    links: {},
    image: '',
    images: [],
    placeholder: { motif: '3d', code: 'GEN · 3D' },
  },
];
