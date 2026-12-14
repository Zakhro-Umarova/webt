import { L } from "@/utils/i18nContent";
import type { T } from "@/types";

export type ResourceType = "book" | "article" | "documentation" | "platform" | "tutorial" | "reference";

export interface Resource {
  id: string;
  type: ResourceType;
  title: T;
  /** author / publisher / short source line (not translated) */
  source: string;
  description: T;
  /** omit for printed sources that have no link */
  url?: string;
  /** true if the item is listed in the official syllabus bibliography */
  syllabus?: boolean;
  /** ISO date used by "recently added" on the home page */
  added: string;
}

export const resources: Resource[] = [
  // ── Printed books and sources from the syllabus ──
  { id: "res-ayupov", type: "book", syllabus: true, added: "2026-09-01", source: "R.H. Ayupov, S.Q. Tursunov · Nodirabegim, 2020",
    title: L("Raqamli texnologiyalar: innovatsiyalar va rivojlanish istiqbollari", "Цифровые технологии: инновации и перспективы развития", "Digital Technologies: Innovations and Development Prospects"),
    description: L("Asosiy adabiyot: raqamli texnologiyalar va ularning rivojlanishi.", "Основная литература: цифровые технологии и их развитие.", "Main syllabus book on digital technologies and their development.") },
  { id: "res-fayziyeva", type: "book", syllabus: true, added: "2026-09-01", source: "M.R. Fayziyeva, S.A. Normatov · Tashkent, 2024",
    title: L("Raqamli texnologiyalar va sun’iy intellekt", "Цифровые технологии и искусственный интеллект", "Digital Technologies and Artificial Intelligence"),
    description: L("Asosiy adabiyot: sun’iy intellekt va raqamli texnologiyalar asoslari.", "Основная литература: основы искусственного интеллекта и цифровых технологий.", "Main syllabus book on the foundations of AI and digital technologies.") },
  { id: "res-macfedries", type: "book", syllabus: true, added: "2026-09-02", source: "Пол Макфедрис · Питер, 2025 (2-е изд.)",
    title: L("Web-dizayn noldan. HTML + CSS amalda", "Веб-дизайн с нуля. HTML + CSS на практике", "Web Design from Scratch: HTML + CSS in Practice"),
    description: L("HTML va CSS ni amaliy misollar bilan o‘rganish (rus tilida).", "Изучение HTML и CSS на практических примерах.", "Learn HTML and CSS through practical examples (Russian edition).") },
  { id: "res-webster", type: "book", syllabus: true, added: "2026-09-02", source: "Richard E. Webster · 2025",
    title: L("HTMX in Practice", "HTMX in Practice", "HTMX in Practice"),
    description: L("HTML-birinchi yondashuv bilan interaktiv veb-ilovalar yaratish bo‘yicha qo‘llanma.", "Руководство по созданию интерактивных веб-приложений по принципу HTML-first.", "A professional guide to interactive web apps using HTML-first principles.") },
  { id: "res-tursunov-nazarov", type: "book", syllabus: true, added: "2026-09-03", source: "S. Tursunov, I. Nazarov · Adabiyot uchqunlari, 2019",
    title: L("Ta’limda axborot texnologiyalari (2-tom)", "Информационные технологии в образовании (том 2)", "Information Technologies in Education (vol. 2)"),
    description: L("Pedagogika OTM talabalari uchun darslik.", "Учебник для студентов педагогических вузов.", "A textbook for students of pedagogical universities.") },
  { id: "res-yuldashev", type: "book", syllabus: true, added: "2026-09-03", source: "U. Yuldashev, S. Tursunov · Voris, 2013",
    title: L("Pedagogik Web dizayn", "Педагогический веб-дизайн", "Pedagogical Web Design"),
    description: L("Ta’limiy veb-resurslarni loyihalash bo‘yicha o‘quv qo‘llanma.", "Учебное пособие по проектированию образовательных веб-ресурсов.", "A study guide to designing educational web resources.") },
  { id: "res-dronov", type: "book", syllabus: true, added: "2026-09-04", source: "В.А. Дронов · БХВ-Петербург, 2025",
    title: L("HTML va CSS: yangi boshlovchilar uchun 33 dars", "HTML и CSS: 33 урока для начинающих", "HTML and CSS: 33 Lessons for Beginners"),
    description: L("Boshlovchilar uchun HTML va CSS bo‘yicha ketma-ket darslar.", "Последовательные уроки по HTML и CSS для начинающих.", "Step-by-step lessons on HTML and CSS for beginners.") },

  // ── Information sources from the syllabus ──
  { id: "res-ziyonet", type: "platform", syllabus: true, url: "https://www.ziyonet.uz", added: "2026-09-05", source: "ziyonet.uz",
    title: L("ZiyoNET – axborot-ta’lim portali", "ZiyoNET – информационно-образовательный портал", "ZiyoNET – information and education portal"),
    description: L("O‘zbekistondagi ta’lim axborot portali.", "Образовательный информационный портал Узбекистана.", "An information and education portal of Uzbekistan.") },
  { id: "res-npuu", type: "platform", syllabus: true, url: "https://www.npuu.uz", added: "2026-09-05", source: "npuu.uz",
    title: L("Nizomiy nomidagi O‘MPU rasmiy sayti", "Официальный сайт НУУз им. Низами (УзНПУ)", "Official website of Nizami Uzbekistan National Pedagogical University"),
    description: L("Universitetning rasmiy sayti.", "Официальный сайт университета.", "The university’s official website.") },
  { id: "res-eduuz", type: "platform", syllabus: true, url: "https://www.edu.uz", added: "2026-09-05", source: "edu.uz",
    title: L("Oliy ta’lim, fan va innovatsiyalar vazirligi portali", "Портал Министерства высшего образования, науки и инноваций", "Portal of the Ministry of Higher Education, Science and Innovation"),
    description: L("O‘zbekiston Respublikasi vazirligining rasmiy portali.", "Официальный портал министерства Республики Узбекистан.", "Official portal of the ministry of the Republic of Uzbekistan.") },
  { id: "res-w3schools-css", type: "tutorial", syllabus: true, url: "https://www.w3schools.com/css/", added: "2026-09-06", source: "W3Schools",
    title: L("W3Schools: CSS qo‘llanmasi", "W3Schools: руководство по CSS", "W3Schools: CSS tutorial"),
    description: L("CSS bo‘yicha interaktiv misollar bilan qo‘llanma.", "Руководство по CSS с интерактивными примерами.", "A CSS tutorial with interactive examples.") },
  { id: "res-mit-syllabus", type: "article", syllabus: true, url: "https://web.media.mit.edu/~randiw12/MASs65_S20_Syllabus.pdf", added: "2026-09-06", source: "MIT Media Lab (MAS.S65 syllabus)",
    title: L("MIT Media Lab: MAS.S65 o‘quv dasturi", "MIT Media Lab: программа курса MAS.S65", "MIT Media Lab: MAS.S65 course syllabus"),
    description: L("O‘quv dasturida havola sifatida ko‘rsatilgan xorijiy kurs dasturi.", "Зарубежная программа курса, указанная в программе как ссылка.", "A foreign course syllabus cited as a reference in the syllabus.") },

  // ── Official documentation ──
  { id: "res-mdn-html", type: "documentation", url: "https://developer.mozilla.org/en-US/docs/Web/HTML", added: "2026-10-01", source: "MDN Web Docs",
    title: L("MDN: HTML", "MDN: HTML", "MDN: HTML"),
    description: L("HTML bo‘yicha to‘liq hujjatlar va qo‘llanmalar.", "Полная документация и руководства по HTML.", "Complete documentation and guides for HTML.") },
  { id: "res-mdn-css", type: "documentation", url: "https://developer.mozilla.org/en-US/docs/Web/CSS", added: "2026-10-01", source: "MDN Web Docs",
    title: L("MDN: CSS", "MDN: CSS", "MDN: CSS"),
    description: L("CSS xususiyatlari, selektorlar va maketlash bo‘yicha ma’lumotnoma.", "Справочник по свойствам, селекторам и вёрстке CSS.", "Reference for CSS properties, selectors and layout.") },
  { id: "res-mdn-js", type: "documentation", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", added: "2026-10-01", source: "MDN Web Docs",
    title: L("MDN: JavaScript", "MDN: JavaScript", "MDN: JavaScript"),
    description: L("JavaScript tili bo‘yicha qo‘llanma va ma’lumotnoma.", "Руководство и справочник по языку JavaScript.", "Guide and reference for the JavaScript language.") },
  { id: "res-mdn-a11y", type: "documentation", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility", added: "2026-10-02", source: "MDN Web Docs",
    title: L("MDN: Veb mavjudligi (accessibility)", "MDN: Доступность веб-контента (accessibility)", "MDN: Web accessibility"),
    description: L("Hamma uchun qulay veb-kontent yaratish tamoyillari.", "Принципы создания веб-контента, доступного всем.", "Principles for creating web content that everyone can use.") },
  { id: "res-mdn-mvc", type: "reference", url: "https://developer.mozilla.org/en-US/docs/Glossary/MVC", added: "2026-10-02", source: "MDN Web Docs",
    title: L("MDN lug‘ati: MVC", "Словарь MDN: MVC", "MDN glossary: MVC"),
    description: L("MVC andozasining qisqa ta’rifi.", "Краткое определение шаблона MVC.", "A short definition of the MVC pattern.") },
  { id: "res-whatwg", type: "documentation", url: "https://html.spec.whatwg.org/", added: "2026-10-03", source: "WHATWG",
    title: L("HTML Living Standard", "HTML Living Standard", "HTML Living Standard"),
    description: L("HTML ning rasmiy, doimiy yangilanadigan standarti.", "Официальный, постоянно обновляемый стандарт HTML.", "The official, continuously updated HTML standard.") },
  { id: "res-w3c-standards", type: "documentation", url: "https://www.w3.org/standards/", added: "2026-10-03", source: "W3C",
    title: L("W3C standartlari", "Стандарты W3C", "W3C standards"),
    description: L("Veb standartlari ro‘yxati va ularning holati.", "Перечень веб-стандартов и их статус.", "A list of web standards and their status.") },
  { id: "res-w3c-semweb", type: "documentation", url: "https://www.w3.org/standards/semanticweb/", added: "2026-10-03", source: "W3C",
    title: L("W3C: Semantik Veb", "W3C: Семантический Веб", "W3C: Semantic Web"),
    description: L("RDF, OWL va bog‘langan ma’lumotlar standartlari haqida.", "О стандартах RDF, OWL и связанных данных.", "About the RDF, OWL and Linked Data standards.") },
  { id: "res-wcag", type: "documentation", url: "https://www.w3.org/WAI/standards-guidelines/wcag/", added: "2026-10-04", source: "W3C WAI",
    title: L("WCAG: veb-kontent mavjudligi ko‘rsatmalari", "WCAG: руководство по доступности веб-контента", "WCAG: Web Content Accessibility Guidelines"),
    description: L("Mavjudlik bo‘yicha xalqaro ko‘rsatmalar.", "Международные рекомендации по доступности.", "International accessibility guidelines.") },
  { id: "res-htmx", type: "documentation", url: "https://htmx.org", added: "2026-10-04", source: "htmx.org",
    title: L("htmx rasmiy hujjatlari", "Официальная документация htmx", "htmx documentation"),
    description: L("HTML atributlari bilan interaktivlik qo‘shish kutubxonasi.", "Библиотека добавления интерактивности атрибутами HTML.", "A library that adds interactivity through HTML attributes.") },
  { id: "res-webdev", type: "tutorial", url: "https://web.dev/learn", added: "2026-10-05", source: "web.dev",
    title: L("web.dev Learn", "web.dev Learn", "web.dev Learn"),
    description: L("HTML, CSS, mavjudlik va dizayn bo‘yicha bepul kurslar.", "Бесплатные курсы по HTML, CSS, доступности и дизайну.", "Free courses on HTML, CSS, accessibility and design.") },

  // ── History and background ──
  { id: "res-w3c-history", type: "article", url: "https://www.w3.org/History.html", added: "2026-10-05", source: "W3C",
    title: L("Butun Jahon O‘rgimchak to‘ri qisqa tarixi", "Краткая история Всемирной паутины", "A Little History of the World Wide Web"),
    description: L("Veb tarixidagi muhim sanalar.", "Ключевые даты истории Веба.", "Key dates in the history of the Web.") },
  { id: "res-cern", type: "article", url: "https://home.cern/science/computing/birth-web", added: "2026-10-05", source: "CERN",
    title: L("CERN: Vebning tug‘ilishi", "CERN: рождение Веба", "CERN: The birth of the Web"),
    description: L("Veb CERNda qanday paydo bo‘lgani haqida.", "О том, как Веб появился в CERN.", "How the Web began at CERN.") },
  { id: "res-wiki-web2", type: "article", url: "https://en.wikipedia.org/wiki/Web_2.0", added: "2026-10-06", source: "Wikipedia",
    title: L("Wikipedia: Web 2.0", "Википедия: Web 2.0", "Wikipedia: Web 2.0"),
    description: L("Web 2.0 tushunchasi, xususiyatlari va tanqidi.", "Понятие, особенности и критика Web 2.0.", "The concept, features and criticism of Web 2.0.") },
  { id: "res-wiki-semweb", type: "article", url: "https://en.wikipedia.org/wiki/Semantic_Web", added: "2026-10-06", source: "Wikipedia",
    title: L("Wikipedia: Semantik Veb", "Википедия: Семантический веб", "Wikipedia: Semantic Web"),
    description: L("Semantik Veb g‘oyasi va texnologiyalari.", "Идея и технологии семантического Веба.", "The idea and technologies of the Semantic Web.") },

  // ── Platforms named in the syllabus and related tools ──
  { id: "res-mindmeister", type: "platform", url: "https://www.mindmeister.com", added: "2026-10-10", source: "MindMeister",
    title: L("MindMeister – onlayn aqlli xaritalar", "MindMeister – онлайн-интеллект-карты", "MindMeister – online mind maps"),
    description: L("Aqlli xarita yaratish xizmati (A1, L1, mustaqil ish 14).", "Сервис создания интеллект-карт (A1, L1, самостоятельная работа 14).", "Mind-mapping service (A1, L1, independent assignment 14).") },
  { id: "res-photopeach", type: "platform", url: "https://photopeach.com", added: "2026-10-10", source: "PhotoPeach",
    title: L("Photopeach – slayd shou xizmati", "Photopeach – сервис слайд-шоу", "Photopeach – slide-show service"),
    description: L("Slayd shou yaratish xizmati (mustaqil ish 17). Mavjudligini tekshiring.", "Сервис слайд-шоу (самостоятельная работа 17). Проверьте доступность.", "Slide-show service (independent assignment 17). Check its availability.") },
  { id: "res-glogster", type: "platform", url: "https://www.glogster.com", added: "2026-10-11", source: "Glogster",
    title: L("Glogster – virtual plakatlar", "Glogster – виртуальные плакаты", "Glogster – virtual posters"),
    description: L("Interaktiv virtual plakat (A3, L3, mustaqil ishlar 20–21, 27–28).", "Интерактивные виртуальные плакаты (A3, L3, самостоятельные работы 20–21, 27–28).", "Interactive virtual posters (A3, L3, independent assignments 20–21, 27–28).") },
  { id: "res-calameo", type: "platform", url: "https://www.calameo.com", added: "2026-10-11", source: "Calaméo",
    title: L("Calameo – interaktiv nashrlar", "Calameo – интерактивные издания", "Calameo – interactive publications"),
    description: L("PDF va taqdimotlarni onlayn nashrga aylantirish (A4, L4).", "Превращение PDF и презентаций в онлайн-издания (A4, L4).", "Turn PDFs and presentations into online publications (A4, L4).") },
  { id: "res-learningapps", type: "platform", url: "https://learningapps.org", added: "2026-10-12", source: "LearningApps.org",
    title: L("LearningApps – interaktiv mashqlar", "LearningApps – интерактивные упражнения", "LearningApps – interactive exercises"),
    description: L("Ta’limiy mini-ilovalar va mashqlar yaratish.", "Создание учебных мини-приложений и упражнений.", "Create educational mini-apps and exercises.") },
  { id: "res-h5p", type: "platform", url: "https://h5p.org", added: "2026-10-12", source: "H5P",
    title: L("H5P – interaktiv kontent", "H5P – интерактивный контент", "H5P – interactive content"),
    description: L("Ochiq manbali interaktiv o‘quv kontent yaratish vositasi.", "Открытый инструмент создания интерактивного учебного контента.", "An open-source tool for interactive learning content.") },
];

export const getResource = (id: string) => resources.find((r) => r.id === id);
