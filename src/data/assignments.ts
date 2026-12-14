import { L, LL } from "@/utils/i18nContent";
import type { T, TList } from "@/types";

export type AssignmentCategory = "history" | "ria" | "mindmap" | "multimedia" | "slideshow" | "calameo" | "glogster";

export interface Assignment {
  id: string;
  /** number in the official syllabus (section 6) */
  no: number;
  category: AssignmentCategory;
  hours: number;
  moduleId: string;
  topic: T;
  description: T;
  /** the syllabus asks that about one third of the work is done in small groups */
  group?: boolean;
}

/** Shared parts for every assignment of a category. Edit here to change all of them at once. */
export interface CategoryTemplate {
  objectives: TList;
  outcome: T;
  tools: string[];
  submission: T;
}

export const categoryTemplates: Record<AssignmentCategory, CategoryTemplate> = {
  history: {
    objectives: LL(
      ["Ishonchli manbalarni topish va solishtirish", "Asosiy sana va shaxslarni tartibga solish", "Xulosani o‘z so‘zlari bilan bayon qilish"],
      ["Находить и сопоставлять надёжные источники", "Упорядочивать ключевые даты и персоналии", "Излагать выводы собственными словами"],
      ["Find and compare reliable sources", "Organise the key dates and people", "State conclusions in your own words"]),
    outcome: L("Manbalar ko‘rsatilgan 1–2 betlik qisqa ma’ruza va vaqt chizig‘i.", "Краткий доклад на 1–2 страницы с линией времени и списком источников.", "A short 1–2 page report with a timeline and a list of sources."),
    tools: ["W3C", "CERN", "MDN Web Docs", "Wikipedia"],
    submission: L("Kamida 3 ta manbaga tayaning va har bir muhim faktni ikki manbada tekshiring. Topshirish shaklini o‘qituvchi bilan kelishing (fayl yoki havola).", "Опирайтесь минимум на 3 источника и проверяйте каждый важный факт по двум источникам. Форму сдачи (файл или ссылка) уточните у преподавателя.", "Use at least 3 sources and check every important fact in two of them. Agree the form of submission (file or link) with your instructor."),
  },
  ria: {
    objectives: LL(
      ["RIA va MVC tushunchalarini aniq ta’riflash", "Texnologiyalarni misol bilan tushuntirish", "Afzallik va cheklovlarni solishtirish"],
      ["Чётко определить понятия RIA и MVC", "Объяснить технологии на примерах", "Сравнить преимущества и ограничения"],
      ["Define RIA and MVC clearly", "Explain the technologies with examples", "Compare strengths and limitations"]),
    outcome: L("Diagramma va kamida bitta amaliy misol bilan qisqa hisobot.", "Краткий отчёт с диаграммой и минимум одним практическим примером.", "A short report with a diagram and at least one practical example."),
    tools: ["MDN Web Docs", "htmx.org", "Browser developer tools"],
    submission: L("Hisobotni PDF yoki hujjat ko‘rinishida topshiring; diagramma o‘zingiz chizgan bo‘lsin va manbalar ko‘rsatilsin.", "Сдайте отчёт в PDF или документом; диаграмма должна быть вашей, источники указаны.", "Hand in the report as a PDF or document; the diagram should be your own and sources cited."),
  },
  mindmap: {
    objectives: LL(
      ["Mavzuni asosiy tushunchalarga ajratish", "Onlayn xizmatda aqlli xarita yaratish", "Xaritani ulashish va izohlash"],
      ["Разбить тему на ключевые понятия", "Создать интеллект-карту в онлайн-сервисе", "Опубликовать карту и прокомментировать её"],
      ["Break a topic into key concepts", "Build a mind map in an online service", "Share and explain the map"]),
    outcome: L("Kamida 4 ta asosiy tarmoq va ularning tarmoqchalaridan iborat, ulashiladigan aqlli xarita.", "Общедоступная интеллект-карта минимум с 4 основными ветвями и их подветвями.", "A shareable mind map with at least 4 main branches and sub-branches."),
    tools: ["MindMeister"],
    submission: L("Xarita havolasini yoki eksport qilingan tasvirni topshiring va 5–7 jumlali qisqa izoh qo‘shing.", "Сдайте ссылку на карту или экспортированное изображение и добавьте краткий комментарий из 5–7 предложений.", "Submit the map link or an exported image plus a short comment of 5–7 sentences."),
  },
  multimedia: {
    objectives: LL(
      ["Multimedia komponentlarini maqsadga muvofiq tanlash", "Interaktivlik elementlarini qo‘shish", "Resursni mavjudlik nuqtai nazaridan tekshirish"],
      ["Выбирать компоненты мультимедиа в соответствии с целью", "Добавлять элементы интерактивности", "Проверять ресурс на доступность"],
      ["Choose multimedia components to fit the goal", "Add interactive elements", "Check the resource for accessibility"]),
    outcome: L("Kamida ikki turdagi media va bitta interaktiv elementli ishlaydigan o‘quv resursi.", "Работающий учебный ресурс минимум с двумя типами медиа и одним интерактивным элементом.", "A working learning resource with at least two kinds of media and one interactive element."),
    tools: ["LearningApps", "H5P", "Web browser"],
    submission: L("Resurs havolasini va maqsad–faoliyat–baholash haqida qisqa tavsifni topshiring.", "Сдайте ссылку на ресурс и краткое описание «цель – деятельность – оценивание».", "Submit the resource link and a short description of goal, activity and assessment."),
  },
  slideshow: {
    objectives: LL(
      ["Rasmlar ketma-ketligini mavzu bo‘yicha rejalashtirish", "Izoh va musiqa qo‘shish", "Slayd shouni ulashish"],
      ["Спланировать последовательность изображений по теме", "Добавить подписи и музыку", "Опубликовать слайд-шоу"],
      ["Plan an image sequence for a topic", "Add captions and music", "Share the slide show"]),
    outcome: L("Kamida 10 ta slayddan iborat, izohli va ulashiladigan slayd shou.", "Слайд-шоу минимум из 10 слайдов с подписями и возможностью публикации.", "A shareable slide show of at least 10 slides with captions."),
    tools: ["Photopeach"],
    submission: L("Slayd shou havolasini topshiring; agar xizmat mavjud bo‘lmasa, o‘qituvchi bilan muqobil vositani kelishing. Rasmlar litsenziyasini ko‘rsating.", "Сдайте ссылку на слайд-шоу; если сервис недоступен, согласуйте с преподавателем альтернативу. Укажите лицензии изображений.", "Submit the slide-show link; if the service is unavailable, agree an alternative tool with your instructor. State the image licences."),
  },
  calameo: {
    objectives: LL(
      ["Manba hujjatni nashrga tayyorlash", "Calameo da nashr, javon yoki kutubxona yaratish", "Nashr sozlamalarini asosli tanlash"],
      ["Подготовить исходный документ к публикации", "Создать издание, полку или библиотеку в Calameo", "Обоснованно выбрать настройки публикации"],
      ["Prepare a source document for publishing", "Create a publication, shelf or library in Calameo", "Choose publishing settings with reasons"]),
    outcome: L("Onlayn nashr (kamida 5 sahifa), kerak bo‘lsa javon yoki kutubxona bilan.", "Онлайн-издание (минимум 5 страниц), при необходимости с полкой или библиотекой.", "An online publication (at least 5 pages), with a shelf or library where required."),
    tools: ["Calameo", "Microsoft Word / PowerPoint", "PDF export"],
    submission: L("Nashr havolasini topshiring va yuklashdan oldingi hujjat (PDF) nusxasini saqlang.", "Сдайте ссылку на издание и сохраните копию исходного PDF.", "Submit the publication link and keep a copy of the source PDF."),
  },
  glogster: {
    objectives: LL(
      ["Plakat maqsadi va auditoriyasini belgilash", "Matn, rasm, audio va videoni uyg‘un joylashtirish", "Glogni ulashish va baholash"],
      ["Определить цель и аудиторию плаката", "Гармонично разместить текст, изображения, аудио и видео", "Опубликовать глог и оценить его"],
      ["Define the poster’s goal and audience", "Arrange text, images, audio and video harmoniously", "Share and evaluate the glog"]),
    outcome: L("Bitta asosiy g‘oyali, kamida 3 turdagi media va manbalar ko‘rsatilgan glog.", "Глог с одной главной идеей, минимум тремя видами медиа и указанными источниками.", "A glog with one main idea, at least three kinds of media and cited sources."),
    tools: ["Glogster"],
    submission: L("Glog havolasini yoki ekran tasvirlarini topshiring va dizayn qarorlari haqida qisqa izoh yozing.", "Сдайте ссылку на глог или скриншоты и кратко опишите дизайнерские решения.", "Submit the glog link or screenshots and briefly explain your design decisions."),
  },
};

const A = (
  no: number, category: AssignmentCategory, hours: number, moduleId: string,
  topic: [string, string, string], description: [string, string, string], group = false,
): Assignment => ({
  id: `as-${String(no).padStart(2, "0")}`, no, category, hours, moduleId, group,
  topic: L(...topic), description: L(...description),
});

export const assignments: Assignment[] = [
  A(1, "history", 4, "module-1",
    ["Web 1.0 texnologiyalarning asoslari", "Основы технологий Web 1.0", "Foundations of Web 1.0 technologies"],
    ["Web 1.0 ning asosiy tamoyillari (statik sahifalar, giperhavolalar, HTML) va ularni yaratgan shaxslar haqida ma’lumot to‘plang.", "Соберите сведения об основных принципах Web 1.0 (статические страницы, гиперссылки, HTML) и людях, которые его создали.", "Collect information on the main principles of Web 1.0 (static pages, hyperlinks, HTML) and the people behind it."]),
  A(2, "history", 4, "module-1",
    ["Web 1.0 texnologiyalarning yaratilishi tarixi", "История создания технологий Web 1.0", "History of the creation of Web 1.0 technologies"],
    ["1989-yildan 2000-yillar boshigacha bo‘lgan voqealar vaqt chizig‘ini tuzing.", "Составьте линию времени событий с 1989 года до начала 2000-х.", "Build a timeline of events from 1989 to the early 2000s."]),
  A(3, "history", 4, "module-2",
    ["Web 2.0 texnologiyalarning asoslari", "Основы технологий Web 2.0", "Foundations of Web 2.0 technologies"],
    ["Web 2.0 tamoyillari: foydalanuvchi kontenti, hamkorlik, teglar, AJAX. Har biriga misol keltiring.", "Принципы Web 2.0: пользовательский контент, сотрудничество, теги, AJAX. Приведите пример для каждого.", "Principles of Web 2.0: user content, collaboration, tags, AJAX. Give an example for each."]),
  A(4, "history", 4, "module-2",
    ["Web 2.0 texnologiyalarning yaratilishi tarixi", "История создания технологий Web 2.0", "History of the creation of Web 2.0 technologies"],
    ["“Web 2.0” atamasining paydo bo‘lishi va birinchi mashhur xizmatlar tarixini yozing.", "Опишите появление термина «Web 2.0» и историю первых популярных сервисов.", "Describe how the term “Web 2.0” appeared and the history of the first popular services."]),
  A(5, "history", 4, "module-3",
    ["Web 3.0 texnologiyalarning asoslari", "Основы технологий Web 3.0", "Foundations of Web 3.0 technologies"],
    ["Semantik Veb, RDF va bog‘langan ma’lumotlar g‘oyalarini tushuntiring.", "Объясните идеи семантического Веба, RDF и связанных данных.", "Explain the ideas of the Semantic Web, RDF and Linked Data."]),
  A(6, "history", 4, "module-3",
    ["Web 3.0 texnologiyalarning yaratilishi tarixi", "История создания технологий Web 3.0", "History of the creation of Web 3.0 technologies"],
    ["Semantik Veb g‘oyasining rivojlanishi va “Web3” atamasining turli ma’nolarini solishtiring.", "Сравните развитие идеи семантического Веба и разные значения термина «Web3».", "Compare how the Semantic Web idea developed with the different meanings of “Web3”."]),
  A(7, "history", 4, "module-3",
    ["Web 3.0 texnologiyalar va ularning imkoniyatlari", "Технологии Web 3.0 и их возможности", "Web 3.0 technologies and their possibilities"],
    ["Web 3.0 texnologiyalarining ta’limdagi imkoniyatlarini misollar bilan tavsiflang.", "Опишите возможности технологий Web 3.0 в образовании на примерах.", "Describe the possibilities of Web 3.0 technologies in education using examples."]),
  A(8, "history", 4, "module-3",
    ["Web 4.0 texnologiyalar va ularning imkoniyatlari", "Технологии Web 4.0 и их возможности", "Web 4.0 technologies and their possibilities"],
    ["Web 4.0 kontseptsiyasini, uning imkoniyatlari va xavflarini tahlil qiling.", "Проанализируйте концепцию Web 4.0, её возможности и риски.", "Analyse the Web 4.0 concept, its possibilities and its risks."], true),
  A(9, "ria", 4, "module-4",
    ["Rich Internet Applications tarixi", "История Rich Internet Applications", "History of Rich Internet Applications"],
    ["Flash, applet va Silverlightdan HTML5 gacha bo‘lgan yo‘lni bayon qiling.", "Опишите путь от Flash, апплетов и Silverlight к HTML5.", "Describe the path from Flash, applets and Silverlight to HTML5."]),
  A(10, "ria", 4, "module-4",
    ["Rich Internet Applications asoschisi", "Основы Rich Internet Applications", "Foundations of Rich Internet Applications"],
    ["RIA ning asosiy g‘oyalari: mijoz tomonida hisoblash, asinxron so‘rovlar, interaktiv interfeys.", "Основные идеи RIA: вычисления на клиенте, асинхронные запросы, интерактивный интерфейс.", "The core ideas of RIA: client-side processing, asynchronous requests, interactive interface."]),
  A(11, "ria", 4, "module-4",
    ["Rich Internet Applications qo‘shimcha imkoniyatlari", "Дополнительные возможности Rich Internet Applications", "Additional capabilities of Rich Internet Applications"],
    ["Oflayn ishlash, real vaqt yangilanishi va multimediya imkoniyatlarini misollar bilan ko‘rsating.", "Покажите на примерах офлайн-работу, обновление в реальном времени и мультимедиа.", "Show offline work, real-time updates and multimedia with examples."]),
  A(12, "ria", 4, "module-4",
    ["MVC-freymvorki imkoniyatlari", "Возможности фреймворков MVC", "Capabilities of MVC frameworks"],
    ["Ikkita MVC freymvorkini solishtiring va oddiy ilova uchun Model, View, Controller ni chizib bering.", "Сравните два фреймворка MVC и схематично опишите Model, View, Controller простого приложения.", "Compare two MVC frameworks and sketch Model, View and Controller for a simple application."], true),
  A(13, "mindmap", 4, "module-6",
    ["Web 2.0 xizmatlaridan foydalanib aqlli bilim kartasini yaratishning qo‘shimcha imkoniyatlari", "Дополнительные возможности создания интеллект-карты с помощью сервисов Web 2.0", "Additional possibilities of creating a mind map with Web 2.0 services"],
    ["Aqlli xarita xizmatlarini (hamkorlik, eksport, taqdimot rejimi) imkoniyatlari bo‘yicha solishtiring.", "Сравните сервисы интеллект-карт по возможностям (совместная работа, экспорт, режим презентации).", "Compare mind-map services by features (collaboration, export, presentation mode)."]),
  A(14, "mindmap", 4, "module-6",
    ["MindMeister – onlayn xizmatdan intellektual bilim kartasini yaratish", "MindMeister – создание карты знаний в онлайн-сервисе", "MindMeister – creating a knowledge map with an online service"],
    ["“Web-texnologiyalar” kursi uchun MindMeister da umumiy xarita tuzing.", "Постройте в MindMeister общую карту для курса «Веб-технологии».", "Build an overview map for the Web Technologies course in MindMeister."], true),
  A(15, "multimedia", 4, "module-7",
    ["Web-texnologiyalardan foydalangan holda interaktiv multimedia vositalarini yaratish", "Создание интерактивных мультимедийных средств с помощью веб-технологий", "Creating interactive multimedia using web technologies"],
    ["Bitta mavzu bo‘yicha matn, rasm va audio/video birlashgan interaktiv resurs yarating.", "Создайте интерактивный ресурс по теме, объединяющий текст, изображения и аудио/видео.", "Create an interactive resource on one topic that combines text, images and audio/video."]),
  A(16, "multimedia", 4, "module-7",
    ["Web-texnologiyalarda interaktiv multimedia vositalaridan foydalanish usullari", "Способы использования интерактивных мультимедийных средств в веб-технологиях", "Methods of using interactive multimedia in web technologies"],
    ["Interaktiv multimedia usullarini (navigatsiya, mashq, simulyatsiya) tasniflab, har biriga misol bering.", "Классифицируйте способы интерактивной мультимедиа (навигация, упражнение, симуляция) и дайте пример для каждого.", "Classify interactive multimedia methods (navigation, exercise, simulation) with one example each."], true),
  A(17, "slideshow", 4, "module-7",
    ["Photopeach.com – slayd shou yaratish xizmati", "Photopeach.com – сервис создания слайд-шоу", "Photopeach.com – a slide-show creation service"],
    ["Brauzer tarixi yoki Web 2.0 xizmatlari haqida slayd shou tayyorlang.", "Подготовьте слайд-шоу об истории браузеров или о сервисах Web 2.0.", "Prepare a slide show about browser history or Web 2.0 services."]),
  A(18, "calameo", 4, "module-9",
    ["Calameo.com – internetda interaktiv nashrlar yaratish", "Calameo.com – создание интерактивных изданий в Интернете", "Calameo.com – creating interactive publications online"],
    ["Qisqa qo‘llanmani PDF ga aylantirib, Calameo da nashr qiling.", "Превратите краткое пособие в PDF и опубликуйте его в Calameo.", "Turn a short guide into a PDF and publish it in Calameo."]),
  A(19, "calameo", 4, "module-9",
    ["Calameo tizimida kitob javoni hosil qilish", "Создание книжной полки в системе Calameo", "Creating a bookshelf in Calameo"],
    ["Mavzu bo‘yicha kamida 3 ta nashrdan iborat javon yarating va tavsiflang.", "Создайте тематическую полку минимум из 3 изданий и опишите её.", "Create a themed shelf of at least 3 publications and describe it."]),
  A(20, "glogster", 4, "module-8",
    ["Glogster – virtual plakat yaratish", "Glogster – создание виртуального плаката", "Glogster – creating a virtual poster"],
    ["Glogsterda “Web 1.0 → 4.0” mavzusida virtual plakat tayyorlang.", "Подготовьте в Glogster виртуальный плакат на тему «Web 1.0 → 4.0».", "Prepare a virtual poster on “Web 1.0 → 4.0” in Glogster."], true),
  A(21, "glogster", 4, "module-8",
    ["Glogster tizimida interfaol doska bilan ishlash imkoniyatlari", "Возможности работы с интерактивной доской в системе Glogster", "Working with an interactive whiteboard in Glogster"],
    ["Glogni interfaol doskada namoyish qilish rejasini va darsda foydalanish stsenariysini tuzing.", "Составьте план показа глога на интерактивной доске и сценарий его использования на уроке.", "Write a plan for showing a glog on an interactive whiteboard and a classroom scenario."]),
  A(22, "mindmap", 4, "module-6",
    ["Web 2.0 xizmatlaridan foydalanib aqlli bilim kartasini yaratish", "Создание интеллект-карты с помощью сервисов Web 2.0", "Creating a mind map using Web 2.0 services"],
    ["Web 2.0 xizmatlari turlari (blog, vikilar, ijtimoiy tarmoq…) bo‘yicha aqlli xarita tuzing.", "Постройте интеллект-карту по видам сервисов Web 2.0 (блоги, вики, соцсети…).", "Build a mind map of Web 2.0 service types (blogs, wikis, social networks…)."], true),
  A(23, "mindmap", 4, "module-6",
    ["Web 3.0 xizmatlaridan foydalanib aqlli bilim kartasini yaratish", "Создание интеллект-карты с помощью сервисов Web 3.0", "Creating a mind map using Web 3.0 services"],
    ["Web 3.0 texnologiyalari (semantik Veb, AI, IoT) bo‘yicha aqlli xarita tuzing.", "Постройте интеллект-карту по технологиям Web 3.0 (семантический Веб, ИИ, IoT).", "Build a mind map of Web 3.0 technologies (Semantic Web, AI, IoT)."]),
  A(24, "multimedia", 4, "module-7",
    ["Web-texnologiyalardan foydalangan holda interaktiv multimedia vositalarini yaratish", "Создание интерактивных мультимедийных средств с помощью веб-технологий", "Creating interactive multimedia using web technologies"],
    ["Mustaqil ish 15 ni davom ettiring: ikkinchi, murakkabroq interaktiv resurs (masalan, viktorina bilan).", "Продолжите работу 15: второй, более сложный интерактивный ресурс (например, с викториной).", "Continue assignment 15 with a second, richer interactive resource (for example with a quiz)."]),
  A(25, "multimedia", 4, "module-7",
    ["Web-texnologiyalarda interaktiv multimedia vositalaridan foydalanish usullari", "Способы использования интерактивных мультимедийных средств в веб-технологиях", "Methods of using interactive multimedia in web technologies"],
    ["Darsda interaktiv multimediadan foydalanish uchun metodik tavsiyalar to‘plamini tuzing.", "Составьте набор методических рекомендаций по использованию интерактивной мультимедиа на занятии.", "Write a set of methodological recommendations for using interactive multimedia in a lesson."], true),
  A(26, "calameo", 4, "module-9",
    ["Calameo tizimida kutubxona hosil qilish", "Создание библиотеки в системе Calameo", "Creating a library in Calameo"],
    ["Kurs uchun kamida ikkita javonli kutubxona tuzing va foydalanish qoidalarini yozing.", "Создайте библиотеку курса минимум из двух полок и опишите правила пользования.", "Build a course library with at least two shelves and write usage rules."], true),
  A(27, "glogster", 4, "module-8",
    ["Glogster – virtual sinf hosil qilish", "Glogster – создание виртуального класса", "Glogster – creating a virtual class"],
    ["Virtual sinf tuzish va unda talabalar uchun topshiriq berish rejasini ishlab chiqing.", "Разработайте план создания виртуального класса и выдачи в нём заданий студентам.", "Plan how to set up a virtual class and give students tasks in it."], true),
  A(28, "glogster", 6, "module-8",
    ["Glogster tizimidan masofaviy ta’limda foydalanish", "Использование системы Glogster в дистанционном обучении", "Using Glogster in distance education"],
    ["Masofaviy darsning to‘liq stsenariysini tuzing: maqsad, glog, topshiriq va baholash.", "Разработайте полный сценарий дистанционного занятия: цель, глог, задание и оценивание.", "Design a full distance lesson: goal, glog, task and assessment."], true),
  A(29, "calameo", 6, "module-9",
    ["Calameo.com – elektron kitoblar yaratish imkoniyati", "Calameo.com – возможности создания электронных книг", "Calameo.com – possibilities for creating e-books"],
    ["Mavzu bo‘yicha qisqa elektron kitob tayyorlang va sifat mezonlari bo‘yicha o‘zingizni baholang.", "Подготовьте короткую электронную книгу по теме и оцените её по критериям качества.", "Produce a short e-book on a topic and assess it against the quality criteria."]),
  A(30, "calameo", 6, "module-9",
    ["Calameo.com tizimida PowerPoint taqdimoti va PDF hujjatlar bilan ishlash imkoniyatlari", "Работа с презентациями PowerPoint и PDF-документами в системе Calameo.com", "Working with PowerPoint presentations and PDF documents in Calameo.com"],
    ["PowerPoint taqdimotini ham, PDF hujjatni ham nashrga aylantirib, natijalarni solishtiring.", "Опубликуйте презентацию PowerPoint и PDF-документ и сравните результаты.", "Publish both a PowerPoint presentation and a PDF document and compare the results."]),
];
