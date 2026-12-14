import { L, LL } from "@/utils/i18nContent";
import type { T, TList } from "@/types";

export type ModuleIcon = "globe" | "history" | "users" | "network" | "layers" | "map" | "film" | "image" | "book" | "graduation";

export interface ModuleDiagram {
  kind: "flow" | "layers" | "radial";
  /** flow: steps in order · layers: bottom → top · radial: first item is the centre */
  items: TList;
  caption: T;
}

export interface Module {
  id: string;
  order: number;
  /** codes from the syllabus: M = lecture, A = practical, L = laboratory */
  syllabus: string[];
  icon: ModuleIcon;
  title: T;
  summary: T;
  objectives: TList;
  intro: T;
  theory: { heading: T; body: T }[];
  concepts: { term: T; definition: T }[];
  examples: { title: T; text: T }[];
  applications: TList;
  diagram: ModuleDiagram;
  takeaways: TList;
  selfAssessment: TList;
  /** ids from src/data/resources.ts */
  resourceIds: string[];
}

// ───────────────────────── Module 1 ─────────────────────────
const m1: Module = {
  id: "module-1", order: 1, syllabus: ["M1"], icon: "globe",
  title: L("Web-texnologiyalarga kirish va ularning rivojlanish tarixi", "Введение в веб-технологии и история их развития", "Introduction to Web Technologies and Their History"),
  summary: L("Veb nima, u Internetdan nimasi bilan farq qiladi va qanday asosiy texnologiyalarga tayanadi.", "Что такое Веб, чем он отличается от Интернета и на каких базовых технологиях основан.", "What the Web is, how it differs from the Internet and which core technologies it relies on."),
  objectives: LL(
    ["Internet va Veb tushunchalarini farqlash", "Veb tarixidagi asosiy bosqichlarni sanab berish", "URL, HTTP, HTML, CSS va JavaScript rolini tushuntirish"],
    ["Различать понятия Интернет и Веб", "Назвать ключевые этапы истории Веба", "Объяснить роль URL, HTTP, HTML, CSS и JavaScript"],
    ["Distinguish between the Internet and the Web", "List the key milestones in the history of the Web", "Explain the roles of URL, HTTP, HTML, CSS and JavaScript"]),
  intro: L(
    "Veb – bu Internet orqali ochiladigan, o‘zaro giperhavolalar bilan bog‘langan hujjatlar va resurslar tizimi. Bugun u ta’lim, fan, boshqaruv va muloqotning asosiy muhitiga aylangan. Ushbu modul keyingi barcha mavzular uchun poydevor bo‘ladi.",
    "Веб – это система связанных гиперссылками документов и ресурсов, доступных через Интернет. Сегодня он стал основной средой образования, науки, управления и общения. Этот модуль – фундамент для всех следующих тем.",
    "The Web is a system of documents and resources linked by hyperlinks and accessed through the Internet. Today it is the main environment for education, science, administration and communication. This module is the foundation for every later topic."),
  theory: [
    {
      heading: L("Internet va Veb: farqi nimada?", "Интернет и Веб: в чём разница?", "The Internet and the Web: what is the difference?"),
      body: L(
        "Internet – kompyuter tarmoqlarining global infratuzilmasi bo‘lib, TCP/IP protokollari asosida ishlaydi. Veb esa shu infratuzilma ustida ishlaydigan xizmatlardan biri: brauzer orqali ko‘riladigan sahifalar va ularni bog‘lovchi havolalar. Elektron pochta yoki fayl uzatish ham Internetdan foydalanadi, ammo Veb hisoblanmaydi.",
        "Интернет – глобальная инфраструктура компьютерных сетей, работающая на протоколах TCP/IP. Веб – одна из служб поверх этой инфраструктуры: страницы, которые открываются в браузере, и связывающие их ссылки. Электронная почта и передача файлов тоже используют Интернет, но не являются Вебом.",
        "The Internet is the global infrastructure of computer networks running on the TCP/IP protocols. The Web is one service built on top of it: pages viewed in a browser and the links connecting them. E-mail and file transfer also use the Internet but are not the Web."),
    },
    {
      heading: L("Veb qanday ishlaydi", "Как работает Веб", "How the Web works"),
      body: L(
        "Foydalanuvchi brauzerga URL manzilini kiritadi. Brauzer (mijoz) HTTP so‘rovini veb-serverga yuboradi, server esa HTML hujjati bilan javob qaytaradi. HTML mazmunni tuzilmalaydi, CSS ko‘rinishini belgilaydi, JavaScript esa xatti-harakatni (interaktivlikni) qo‘shadi.",
        "Пользователь вводит в браузере URL-адрес. Браузер (клиент) отправляет HTTP-запрос веб-серверу, а сервер возвращает HTML-документ. HTML структурирует содержимое, CSS задаёт внешний вид, а JavaScript добавляет поведение (интерактивность).",
        "A user types a URL into the browser. The browser (client) sends an HTTP request to a web server, and the server answers with an HTML document. HTML structures the content, CSS defines its appearance and JavaScript adds behaviour (interactivity)."),
    },
    {
      heading: L("Tarixiy bosqichlar", "Исторические этапы", "Historical milestones"),
      body: L(
        "1989-yilda Tim Berners-Li CERNda giperhavolali axborot tizimi taklifini beradi; 1991-yilda birinchi veb-sayt ishga tushadi; 1993-yilda Mosaic brauzeri Vebni ommalashtiradi; 1994-yilda W3C konsorsiumi tashkil etiladi; 2004-yildan boshlab “Web 2.0” atamasi keng qo‘llana boshlaydi.",
        "В 1989 году Тим Бернерс-Ли в CERN предложил гипертекстовую информационную систему; в 1991 году заработал первый веб-сайт; в 1993 году браузер Mosaic сделал Веб массовым; в 1994 году основан консорциум W3C; с 2004 года широко используется термин «Web 2.0».",
        "In 1989 Tim Berners-Lee proposed a hypertext information system at CERN; the first website went live in 1991; the Mosaic browser made the Web popular in 1993; the W3C consortium was founded in 1994; from 2004 the term “Web 2.0” came into wide use."),
    },
  ],
  concepts: [
    { term: L("URL", "URL", "URL"), definition: L("Resursning Internetdagi yagona manzili.", "Единый адрес ресурса в сети.", "The unique address of a resource on the network.") },
    { term: L("HTTP", "HTTP", "HTTP"), definition: L("Brauzer va server o‘rtasida so‘rov–javob almashinuvi protokoli.", "Протокол обмена «запрос–ответ» между браузером и сервером.", "The request–response protocol between browser and server.") },
    { term: L("Giperhavola", "Гиперссылка", "Hyperlink"), definition: L("Bir hujjatdan boshqasiga o‘tishni ta’minlovchi element.", "Элемент, позволяющий перейти от одного документа к другому.", "An element that lets the reader jump from one document to another.") },
    { term: L("W3C", "W3C", "W3C"), definition: L("Veb standartlarini ishlab chiqadigan xalqaro konsorsium.", "Международный консорциум, разрабатывающий стандарты Веба.", "The international consortium that develops Web standards.") },
  ],
  examples: [
    { title: L("Sahifa ochilishi", "Открытие страницы", "Opening a page"), text: L("Manzil → DNS orqali server topiladi → HTTP so‘rovi → HTML javobi → brauzer sahifani chizadi.", "Адрес → DNS находит сервер → HTTP-запрос → HTML-ответ → браузер отображает страницу.", "Address → DNS finds the server → HTTP request → HTML response → the browser renders the page.") },
    { title: L("Bir Internet, turli xizmatlar", "Один Интернет, разные службы", "One Internet, many services"), text: L("Veb-sayt (HTTP), elektron pochta (SMTP/IMAP) va video qo‘ng‘iroq bir tarmoqdan foydalanadi, ammo turli protokollarda ishlaydi.", "Сайт (HTTP), почта (SMTP/IMAP) и видеозвонок используют одну сеть, но разные протоколы.", "A website (HTTP), e-mail (SMTP/IMAP) and a video call share one network but use different protocols.") },
  ],
  applications: LL(
    ["Universitet o‘quv portallari va elektron kutubxonalar", "Masofaviy ta’lim va onlayn kurslar", "Ilmiy axborotni qidirish va almashish"],
    ["Университетские учебные порталы и электронные библиотеки", "Дистанционное обучение и онлайн-курсы", "Поиск и обмен научной информацией"],
    ["University learning portals and digital libraries", "Distance education and online courses", "Searching and sharing scientific information"]),
  diagram: { kind: "flow", items: LL(["Brauzer (mijoz)", "HTTP so‘rovi", "Veb-server", "HTML javobi", "Sahifa ko‘rinishi"], ["Браузер (клиент)", "HTTP-запрос", "Веб-сервер", "HTML-ответ", "Отображение страницы"], ["Browser (client)", "HTTP request", "Web server", "HTML response", "Rendered page"]), caption: L("Veb-sahifani yuklash jarayoni", "Процесс загрузки веб-страницы", "How a web page is loaded") },
  takeaways: LL(
    ["Veb – Internet ustida ishlaydigan xizmat, Internetning o‘zi emas.", "Veb URL, HTTP va HTML kabi ochiq standartlarga tayanadi.", "Veb tarixi statik sahifalardan interaktiv va aqlli xizmatlargacha rivojlangan."],
    ["Веб – служба поверх Интернета, а не сам Интернет.", "Веб опирается на открытые стандарты: URL, HTTP, HTML.", "История Веба – путь от статических страниц к интерактивным и интеллектуальным сервисам."],
    ["The Web is a service running on the Internet, not the Internet itself.", "The Web relies on open standards such as URL, HTTP and HTML.", "Its history runs from static pages to interactive and intelligent services."]),
  selfAssessment: LL(
    ["Internet va Veb o‘rtasidagi farqni misol bilan tushuntiring.", "Brauzer manzil kiritilgandan keyin qanday bosqichlardan o‘tadi?", "HTML, CSS va JavaScript qanday vazifalarni bajaradi?"],
    ["Объясните на примере разницу между Интернетом и Вебом.", "Какие этапы проходит браузер после ввода адреса?", "Какие задачи решают HTML, CSS и JavaScript?"],
    ["Explain the difference between the Internet and the Web with an example.", "What steps does a browser go through after an address is entered?", "What jobs do HTML, CSS and JavaScript do?"]),
  resourceIds: ["res-ayupov", "res-w3c-history", "res-cern", "res-mdn-html"],
};

// ───────────────────────── Module 2 ─────────────────────────
const m2: Module = {
  id: "module-2", order: 2, syllabus: ["M2"], icon: "users",
  title: L("Web 1.0 va Web 2.0 texnologiyalari", "Технологии Web 1.0 и Web 2.0", "Web 1.0 and Web 2.0 Technologies"),
  summary: L("Statik sahifalardan foydalanuvchi yaratadigan kontent va hamkorlikka o‘tish.", "Переход от статических страниц к пользовательскому контенту и сотрудничеству.", "The move from static pages to user-generated content and collaboration."),
  objectives: LL(
    ["Web 1.0 ning asosiy xususiyatlarini ta’riflash", "Web 2.0 xizmatlarini turlarga ajratish", "Web 2.0 ning afzallik va xavflarini baholash"],
    ["Описать ключевые черты Web 1.0", "Классифицировать сервисы Web 2.0", "Оценить преимущества и риски Web 2.0"],
    ["Describe the key features of Web 1.0", "Classify Web 2.0 services", "Evaluate the benefits and risks of Web 2.0"]),
  intro: L(
    "Web 1.0 giperhavolalar bilan bog‘langan statik sahifalar davri bo‘lib, “axborot inqilobi”ni amalga oshirdi. Web 2.0 esa foydalanuvchini kontent iste’molchisidan uning muallifiga aylantirdi.",
    "Web 1.0 – эпоха статических страниц, связанных гиперссылками, которая совершила «информационную революцию». Web 2.0 превратил пользователя из потребителя контента в его автора.",
    "Web 1.0 was the era of static pages connected by hyperlinks and brought the “information revolution”. Web 2.0 turned the user from a consumer of content into its author."),
  theory: [
    {
      heading: L("Web 1.0: o‘qish uchun Veb", "Web 1.0: Веб для чтения", "Web 1.0: the read-only Web"),
      body: L(
        "Sahifalar HTML tilida yoziladi va giperhavolalar bilan bog‘lanadi. Asosiy xizmatlar: saytlar, elektron pochta, forumlar va tezkor xabar almashinuv. Foydalanuvchi tarmoqda mustaqil ishlaydi, kontentni asosan veb-ustalar yaratadi. Resurslar ierarxiya va taksonomiya (katalog) bo‘yicha tartiblanadi.",
        "Страницы пишутся на HTML и связываются гиперссылками. Основные службы: сайты, электронная почта, форумы, мгновенные сообщения. Пользователь работает в сети самостоятельно, контент создают в основном веб-мастера. Ресурсы упорядочиваются по иерархии и таксономии (каталогам).",
        "Pages are written in HTML and linked by hyperlinks. Typical services: websites, e-mail, forums and instant messaging. Users work on their own while content is produced mostly by webmasters. Resources are organised by hierarchy and taxonomy (directories)."),
    },
    {
      heading: L("Web 2.0: ishtirok va hamkorlik", "Web 2.0: участие и сотрудничество", "Web 2.0: participation and collaboration"),
      body: L(
        "2004-yildan keyin atama ommalashdi. Xususiyatlari: foydalanuvchilar kontent yaratadi, jamoada ishlaydi, kontentni teglar bilan tasniflaydi (folksonomiya) va turli manbalarni birlashtiradi (mashup). Blog, vikilar, ijtimoiy tarmoqlar, media almashish xizmatlari – Web 2.0 vositalari. Texnik jihatdan AJAX sahifani to‘liq yangilamasdan ma’lumot almashishga imkon beradi.",
        "Термин стал популярным после 2004 года. Особенности: пользователи создают контент, работают в сообществе, классифицируют материалы тегами (фолксономия) и объединяют разные источники (mashup). Блоги, вики, социальные сети, медиасервисы – инструменты Web 2.0. Технически AJAX позволяет обмениваться данными без полной перезагрузки страницы.",
        "The term became popular after 2004. Its features: users create content, work in communities, classify material with tags (folksonomy) and combine sources (mashups). Blogs, wikis, social networks and media-sharing sites are Web 2.0 tools. Technically, AJAX exchanges data without reloading the whole page."),
    },
    {
      heading: L("Afzallik va xavflar", "Преимущества и риски", "Benefits and risks"),
      body: L(
        "Afzalliklari: oson nashr qilish, hamkorlikda o‘qish, tezkor aloqa. Xavflari: noto‘g‘ri axborot, shaxsiy ma’lumotlar maxfiyligi, platformaga qaramlik, mualliflik huquqi. Shu sababli talabalar manbalarni tanqidiy baholashi lozim.",
        "Преимущества: простая публикация, совместное обучение, быстрая связь. Риски: недостоверная информация, конфиденциальность данных, зависимость от платформы, авторские права. Поэтому студентам необходимо критически оценивать источники.",
        "Benefits: easy publishing, collaborative learning, fast communication. Risks: misinformation, data privacy, dependence on a platform, copyright. Students therefore need to evaluate sources critically."),
    },
  ],
  concepts: [
    { term: L("Folksonomiya", "Фолксономия", "Folksonomy"), definition: L("Foydalanuvchilar teglar yordamida jamoaviy tasniflashi.", "Коллективная классификация материалов пользователями с помощью тегов.", "Collective classification of content by users through tags.") },
    { term: L("Mashup", "Mashup", "Mashup"), definition: L("Bir necha manba ma’lumotlarini bitta xizmatda birlashtirish.", "Объединение данных нескольких источников в одном сервисе.", "Combining data from several sources into one service.") },
    { term: L("Vikilar", "Вики", "Wiki"), definition: L("Ko‘pchilik tahrir qila oladigan hamkorlikdagi sayt.", "Совместный сайт, который может редактировать множество людей.", "A collaborative site that many people can edit.") },
    { term: L("AJAX", "AJAX", "AJAX"), definition: L("Sahifani qayta yuklamay ma’lumot almashish texnikasi.", "Техника обмена данными без перезагрузки страницы.", "A technique for exchanging data without reloading the page.") },
  ],
  examples: [
    { title: L("Hamkorlikdagi konspekt", "Совместный конспект", "A shared set of notes"), text: L("Guruh vikida mavzu bo‘yicha konspekt yozadi; har bir talaba o‘zgartirish kiritadi, tarix saqlanadi.", "Группа ведёт конспект темы в вики; каждый вносит правки, история изменений сохраняется.", "A group writes notes for a topic in a wiki; everyone edits and the revision history is kept.") },
    { title: L("Teglar bilan tasniflash", "Классификация тегами", "Classifying with tags"), text: L("Talabalar maqolalarga #web2 #hamkorlik kabi teglar qo‘yib, mavzu bo‘yicha qidirishni osonlashtiradi.", "Студенты помечают статьи тегами #web2 #сотрудничество, облегчая поиск по теме.", "Students tag articles with #web2 #collaboration, making topic search easier.") },
  ],
  applications: LL(
    ["O‘quv blogi yoki portfolio yuritish", "Vikida loyiha hujjatlarini birgalikda yaratish", "Ijtimoiy tarmoqda o‘quv guruhi tashkil etish"],
    ["Ведение учебного блога или портфолио", "Совместное создание проектной документации в вики", "Организация учебной группы в социальной сети"],
    ["Keeping a learning blog or portfolio", "Writing project documentation together in a wiki", "Running a study group in a social network"]),
  diagram: { kind: "flow", items: LL(["Statik sahifalar", "Dinamik saytlar", "Ijtimoiy va hamkorlik xizmatlari", "Mobil va bulutli ilovalar"], ["Статические страницы", "Динамические сайты", "Социальные и совместные сервисы", "Мобильные и облачные приложения"], ["Static pages", "Dynamic sites", "Social and collaborative services", "Mobile and cloud apps"]), caption: L("Web 1.0 dan Web 2.0 gacha evolyutsiya", "Эволюция от Web 1.0 к Web 2.0", "Evolution from Web 1.0 to Web 2.0") },
  takeaways: LL(
    ["Web 1.0 – asosan o‘qish uchun, Web 2.0 – o‘qish va yozish uchun.", "Web 2.0 hamkorlik va foydalanuvchi kontentiga tayanadi.", "Ijtimoiy xizmatlardan foydalanishda manbalarni tanqidiy baholash zarur."],
    ["Web 1.0 – в основном для чтения, Web 2.0 – для чтения и записи.", "Web 2.0 опирается на сотрудничество и пользовательский контент.", "При работе с социальными сервисами нужно критически оценивать источники."],
    ["Web 1.0 is mostly read-only, Web 2.0 is read-and-write.", "Web 2.0 is built on collaboration and user-generated content.", "Sources in social services must be evaluated critically."]),
  selfAssessment: LL(
    ["Web 1.0 saytining tipik xususiyatlarini sanang.", "Folksonomiya katalogdan (taksonomiyadan) nimasi bilan farq qiladi?", "Web 2.0 xizmatlaridan birini tanlab, uning pedagogik afzalligini asoslang."],
    ["Перечислите типичные черты сайта эпохи Web 1.0.", "Чем фолксономия отличается от каталога (таксономии)?", "Выберите сервис Web 2.0 и обоснуйте его педагогическую пользу."],
    ["List the typical features of a Web 1.0 site.", "How does folksonomy differ from a directory (taxonomy)?", "Choose a Web 2.0 service and justify its pedagogical value."]),
  resourceIds: ["res-ayupov", "res-wiki-web2", "res-mit-syllabus", "res-tursunov-nazarov"],
};

// ───────────────────────── Module 3 ─────────────────────────
const m3: Module = {
  id: "module-3", order: 3, syllabus: ["M3"], icon: "network",
  title: L("Web 3.0 va Web 4.0 texnologiyalari", "Технологии Web 3.0 и Web 4.0", "Web 3.0 and Web 4.0 Technologies"),
  summary: L("Semantik Veb, sun’iy intellekt, ochiqlik va intellektual agentlar bilan hamkorlik.", "Семантический Веб, искусственный интеллект, открытость и взаимодействие с интеллектуальными агентами.", "The Semantic Web, artificial intelligence, openness and interaction with intelligent agents."),
  objectives: LL(
    ["Web 3.0 ning asosiy g‘oyalarini tushuntirish", "Semantik Veb va bog‘langan ma’lumotlar rolini ochib berish", "Web 4.0 kontseptsiyasi va uning cheklovlarini baholash"],
    ["Объяснить основные идеи Web 3.0", "Раскрыть роль семантического Веба и связанных данных", "Оценить концепцию Web 4.0 и её ограничения"],
    ["Explain the main ideas of Web 3.0", "Describe the role of the Semantic Web and linked data", "Assess the Web 4.0 concept and its limits"]),
  intro: L(
    "Web 3.0 ma’lumotlarni mashinalar “tushunadigan” qilishga intiladi: axborot foydalanuvchilar o‘rtasida taqsimlanadi, intellektual algoritmlar kerakli kontentni topishga yordam beradi. Web 4.0 esa odamlar, dasturlar va aqlli agentlarning chuqurroq o‘zaro ta’siri haqidagi kutilayotgan bosqich.",
    "Web 3.0 стремится сделать данные «понятными» для машин: информация распределяется между пользователями, интеллектуальные алгоритмы помогают находить нужный контент. Web 4.0 – ожидаемый этап более глубокого взаимодействия людей, программ и умных агентов.",
    "Web 3.0 aims to make data understandable to machines: information is distributed among users and intelligent algorithms help find the content people need. Web 4.0 is an anticipated stage of deeper interaction between people, programs and smart agents."),
  theory: [
    {
      heading: L("Web 3.0: semantik va aqlli Veb", "Web 3.0: семантический и умный Веб", "Web 3.0: the semantic and intelligent Web"),
      body: L(
        "Semantik Veb g‘oyasiga ko‘ra, ma’lumotlar RDF, OWL va bog‘langan ma’lumotlar (Linked Data) kabi standartlar yordamida mazmun bilan belgilanadi. Sun’iy intellekt va mashinali o‘qitish shaxsiylashtirilgan qidiruv va tavsiyalarni beradi. Ma’lumotlar bulutli ma’lumotlar markazlarida saqlanib, foydalanuvchining noutbuk, smartfon va aqlli gadjetlaridan ochiladi.",
        "Согласно идее семантического Веба, данные размечаются по смыслу с помощью стандартов RDF, OWL и связанных данных (Linked Data). Искусственный интеллект и машинное обучение дают персонализированный поиск и рекомендации. Данные хранятся в облачных центрах обработки данных и доступны с ноутбуков, смартфонов и умных гаджетов.",
        "In the Semantic Web idea, data is labelled with meaning using standards such as RDF, OWL and Linked Data. Artificial intelligence and machine learning provide personalised search and recommendations. Data lives in cloud data centres and is reached from laptops, smartphones and smart gadgets."),
    },
    {
      heading: L("Ochiqlik, erkinlik va hamma joyda mavjudlik", "Открытость, свобода и повсеместность", "Openness, freedom and ubiquity"),
      body: L(
        "Web 3.0 ning belgilari: ochiq standartlar, ma’lumotlarning erkin almashinuvi, shaffof xizmatlar va har qanday qurilmada mavjudlik. “Web3” atamasi bugungi kunda ko‘pincha blokcheynga asoslangan markazlashmagan ilovalarni ham bildiradi – bu semantik Veb bilan bir xil narsa emas, shuning uchun kontekstga e’tibor bering.",
        "Признаки Web 3.0: открытые стандарты, свободный обмен данными, прозрачные сервисы и доступность на любом устройстве. Термин «Web3» сегодня часто означает и децентрализованные приложения на блокчейне – это не то же самое, что семантический Веб, поэтому учитывайте контекст.",
        "Hallmarks of Web 3.0: open standards, free exchange of data, transparent services and availability on any device. Today the word “Web3” often also means blockchain-based decentralised applications – this is not the same as the Semantic Web, so always check the context."),
    },
    {
      heading: L("Web 4.0: kutilayotgan bosqich", "Web 4.0: ожидаемый этап", "Web 4.0: the expected stage"),
      body: L(
        "Web 4.0 – odamlar, jonivorlar va aqlli agentlarning o‘zaro ta’siriga asoslangan, hali yagona standarti yo‘q kontseptsiya. U Internet narsalar tarmog‘i (IoT), shaxsiy raqamli yordamchilar va neyrokommunikatsiya g‘oyalari bilan bog‘lanadi. Axloqiy savollar muhim: maxfiylik, algoritmlardagi tarafkashlik, javobgarlik.",
        "Web 4.0 – концепция взаимодействия людей, живых существ и умных агентов, у которой пока нет единого стандарта. Она связывается с интернетом вещей (IoT), персональными цифровыми помощниками и идеями нейрокоммуникации. Важны этические вопросы: приватность, предвзятость алгоритмов, ответственность.",
        "Web 4.0 is a concept of interaction between people, living beings and smart agents that does not yet have a single standard. It is linked to the Internet of Things (IoT), personal digital assistants and ideas of neurocommunication. Ethical questions matter: privacy, algorithmic bias and accountability."),
    },
  ],
  concepts: [
    { term: L("Semantik Veb", "Семантический Веб", "Semantic Web"), definition: L("Ma’lumotlarga mashina o‘qiy oladigan ma’no berish g‘oyasi.", "Идея наделения данных машиночитаемым смыслом.", "The idea of giving data machine-readable meaning.") },
    { term: L("Bog‘langan ma’lumotlar", "Связанные данные", "Linked Data"), definition: L("Ma’lumotlarni Veb manzillari orqali o‘zaro bog‘lash usuli.", "Способ связывать данные между собой через веб-адреса.", "A way of interlinking data through web addresses.") },
    { term: L("Internet narsalar tarmog‘i", "Интернет вещей", "Internet of Things"), definition: L("Internetga ulangan sensorli qurilmalar tarmog‘i.", "Сеть подключённых к Интернету устройств с датчиками.", "A network of Internet-connected devices with sensors.") },
    { term: L("Aqlli agent", "Интеллектуальный агент", "Intelligent agent"), definition: L("Muhitni qabul qilib, maqsad sari harakat qiluvchi dastur.", "Программа, воспринимающая среду и действующая ради цели.", "A program that perceives its environment and acts towards a goal.") },
  ],
  examples: [
    { title: L("Ma’noli qidiruv", "Смысловой поиск", "Meaning-based search"), text: L("“Universitet professorlari” so‘rovi nafaqat so‘zni, balki “professor” va “universitet” orasidagi munosabatni ham hisobga oladi.", "Запрос «профессора университета» учитывает не только слова, но и отношение между понятиями «профессор» и «университет».", "A query such as “university professors” uses the relationship between “professor” and “university”, not just the words.") },
    { title: L("Shaxsiy o‘quv yordamchisi", "Персональный учебный помощник", "A personal learning assistant"), text: L("Aqlli agent talabaning natijalariga qarab qo‘shimcha materiallar tavsiya qiladi.", "Умный агент рекомендует дополнительные материалы с учётом результатов студента.", "A smart agent recommends extra materials based on a student’s results.") },
  ],
  applications: LL(
    ["Adaptiv o‘qitish tizimlari va shaxsiy tavsiyalar", "Ochiq ma’lumotlar asosida ilmiy tadqiqot", "Aqlli sinflar va IoT qurilmalari"],
    ["Адаптивные обучающие системы и персональные рекомендации", "Научные исследования на основе открытых данных", "Умные классы и устройства IoT"],
    ["Adaptive learning systems and personal recommendations", "Research based on open data", "Smart classrooms and IoT devices"]),
  diagram: { kind: "layers", items: LL(["Web 1.0 – o‘qish uchun statik Veb", "Web 2.0 – ijtimoiy va hamkorlikdagi Veb", "Web 3.0 – semantik va aqlli Veb", "Web 4.0 – agentlar bilan o‘zaro ta’sir"], ["Web 1.0 – статический Веб для чтения", "Web 2.0 – социальный и совместный Веб", "Web 3.0 – семантический и умный Веб", "Web 4.0 – взаимодействие с агентами"], ["Web 1.0 – static, read-only Web", "Web 2.0 – social and collaborative Web", "Web 3.0 – semantic and intelligent Web", "Web 4.0 – interaction with agents"]), caption: L("Veb bosqichlari bir-birining ustiga quriladi", "Этапы Веба надстраиваются друг над другом", "Each stage of the Web builds on the previous one") },
  takeaways: LL(
    ["Web 3.0 ma’lumotlarga ma’no beradi va qidiruvni aqlli qiladi.", "“Web3” atamasi turli ma’nolarda ishlatiladi – kontekstni aniqlang.", "Web 4.0 hozircha kontseptsiya; uning xavflarini ham muhokama qilish kerak."],
    ["Web 3.0 придаёт данным смысл и делает поиск умнее.", "Термин «Web3» употребляется в разных значениях – уточняйте контекст.", "Web 4.0 пока остаётся концепцией; необходимо обсуждать и её риски."],
    ["Web 3.0 gives data meaning and makes search smarter.", "“Web3” is used in different senses – check the context.", "Web 4.0 is still a concept; its risks must be discussed too."]),
  selfAssessment: LL(
    ["Semantik Veb g‘oyasini o‘z so‘zlaringiz bilan tushuntiring.", "Web 3.0 va Web 4.0 o‘rtasidagi asosiy farq nima?", "Sun’iy intellektdan ta’limda foydalanishda qanday axloqiy muammolar bor?"],
    ["Объясните идею семантического Веба своими словами.", "В чём главное отличие Web 3.0 от Web 4.0?", "Какие этические проблемы возникают при использовании ИИ в образовании?"],
    ["Explain the idea of the Semantic Web in your own words.", "What is the main difference between Web 3.0 and Web 4.0?", "What ethical issues arise when AI is used in education?"]),
  resourceIds: ["res-fayziyeva", "res-w3c-semweb", "res-wiki-semweb", "res-ayupov"],
};

// ───────────────────────── Module 4 ─────────────────────────
const m4: Module = {
  id: "module-4", order: 4, syllabus: ["M3", "M4"], icon: "layers",
  title: L("Boy internet ilovalari (RIA) va MVC arxitekturasi", "Насыщенные интернет-приложения (RIA) и архитектура MVC", "Rich Internet Applications (RIA) and the MVC Architecture"),
  summary: L("Veb-ilovalar qanday qilib ish stoli ilovalariday qulay bo‘ladi va ularni qanday tuzish kerak.", "Как веб-приложения становятся удобными, как настольные, и как их правильно проектировать.", "How web applications become as comfortable as desktop ones and how to structure them."),
  objectives: LL(
    ["RIA tushunchasi va rivojlanish tarixini tushuntirish", "RIA ning qo‘shimcha imkoniyatlarini sanash", "MVC komponentlari rolini va ularning o‘zaro aloqasini ochib berish"],
    ["Объяснить понятие RIA и историю его развития", "Назвать дополнительные возможности RIA", "Раскрыть роли компонентов MVC и их взаимодействие"],
    ["Explain the RIA concept and its history", "List the extra capabilities of RIA", "Describe the roles of the MVC components and how they interact"]),
  intro: L(
    "Oddiy veb-sahifa har bir harakatdan keyin qayta yuklanadi. Boy internet ilovalari (RIA) esa brauzer ichida tezkor va interaktiv ishlaydi. Murakkab ilovalarni tartibli saqlash uchun MVC kabi arxitektura andozalari qo‘llaniladi.",
    "Обычная веб-страница перезагружается после каждого действия. Насыщенные интернет-приложения (RIA) работают в браузере быстро и интерактивно. Чтобы сложные приложения оставались упорядоченными, применяют архитектурные шаблоны, например MVC.",
    "An ordinary web page reloads after every action. Rich Internet Applications (RIA) work quickly and interactively inside the browser. To keep complex applications organised, architectural patterns such as MVC are used."),
  theory: [
    {
      heading: L("RIA tarixi", "История RIA", "A short history of RIA"),
      body: L(
        "“RIA” atamasi 2002-yilda Macromedia tomonidan ishlatilgan. Dastlab Flash/Flex, Java applet va Silverlight kabi plaginlarga tayanilgan. Keyinchalik AJAX, HTML5 va zamonaviy JavaScript plaginlarsiz ishlaydigan bir sahifali ilovalarga (SPA) yo‘l ochdi.",
        "Термин «RIA» использовала компания Macromedia в 2002 году. Сначала опирались на плагины – Flash/Flex, Java-апплеты, Silverlight. Позднее AJAX, HTML5 и современный JavaScript открыли путь одностраничным приложениям (SPA) без плагинов.",
        "The term “RIA” was used by Macromedia in 2002. At first it relied on plug-ins such as Flash/Flex, Java applets and Silverlight. Later AJAX, HTML5 and modern JavaScript made plug-in-free single-page applications (SPA) possible."),
    },
    {
      heading: L("RIA ning imkoniyatlari", "Возможности RIA", "What RIA adds"),
      body: L(
        "Mijoz tomonida hisoblash, asinxron so‘rovlar, tortib-tashlash, real vaqtda yangilanish, multimedia va ba’zan oflayn ishlash. Kamchiliklari: dastlabki yuklash hajmi, qidiruv tizimlarida indekslash va maxsus imkoniyatlar (accessibility) muammolari – ularni ongli loyihalash zarur.",
        "Вычисления на стороне клиента, асинхронные запросы, перетаскивание, обновление в реальном времени, мультимедиа, иногда работа офлайн. Недостатки: объём первоначальной загрузки, индексация поисковиками и проблемы доступности – их нужно учитывать при проектировании.",
        "Client-side processing, asynchronous requests, drag-and-drop, real-time updates, multimedia and sometimes offline work. Drawbacks: initial download size, search-engine indexing and accessibility problems – these need conscious design."),
    },
    {
      heading: L("MVC-freymvork", "Фреймворк MVC", "The MVC framework"),
      body: L(
        "MVC (Model–View–Controller) ilovani uchta qismga ajratadi: Model – ma’lumotlar va qoidalar; View – foydalanuvchiga ko‘rsatiladigan interfeys; Controller – foydalanuvchi harakatlarini qabul qilib, Model va View ni boshqaradi. Bu g‘oya 1970-yillarda Smalltalk muhitida paydo bo‘lgan; hozir Django, Laravel, ASP.NET MVC, Spring MVC kabi freymvorklarda qo‘llanadi.",
        "MVC (Model–View–Controller) делит приложение на три части: Model – данные и правила; View – интерфейс для пользователя; Controller – принимает действия пользователя и управляет Model и View. Идея появилась в 1970-х в среде Smalltalk; сегодня применяется во фреймворках Django, Laravel, ASP.NET MVC, Spring MVC.",
        "MVC (Model–View–Controller) splits an application into three parts: the Model – data and rules; the View – the interface shown to the user; the Controller – receives user actions and drives Model and View. The idea appeared in the 1970s in Smalltalk and is used today in frameworks such as Django, Laravel, ASP.NET MVC and Spring MVC."),
    },
  ],
  concepts: [
    { term: L("RIA", "RIA", "RIA"), definition: L("Brauzerda ish stoli ilovasi darajasidagi interaktivlikni beruvchi veb-ilova.", "Веб-приложение с интерактивностью уровня настольного приложения.", "A web application with desktop-level interactivity inside the browser.") },
    { term: L("SPA", "SPA", "SPA"), definition: L("Bitta sahifa ichida mazmunni dinamik almashtiradigan ilova.", "Приложение, динамически меняющее содержимое внутри одной страницы.", "An application that swaps content dynamically within one page.") },
    { term: L("MVC", "MVC", "MVC"), definition: L("Ma’lumot, ko‘rinish va boshqaruvni ajratuvchi andoza.", "Шаблон, разделяющий данные, представление и управление.", "A pattern separating data, presentation and control.") },
    { term: L("Freymvork", "Фреймворк", "Framework"), definition: L("Ilova qurish uchun tayyor tuzilma va kutubxonalar to‘plami.", "Готовая структура и набор библиотек для построения приложений.", "A ready-made structure and set of libraries for building applications.") },
  ],
  examples: [
    { title: L("Elektron jurnal", "Электронный журнал", "An electronic gradebook"), text: L("Model – baholar bazasi; View – jadval; Controller – “baho qo‘yish” tugmasini qayta ishlaydi.", "Model – база оценок; View – таблица; Controller – обрабатывает нажатие «поставить оценку».", "Model – the grades database; View – the table; Controller – handles the “enter grade” button.") },
    { title: L("Sahifa qismini yangilash", "Обновление части страницы", "Updating part of a page"), text: L("Test natijasi sahifa qayta yuklanmasdan ekranning faqat bir qismida paydo bo‘ladi.", "Результат теста появляется только в части экрана без перезагрузки страницы.", "A test result appears in just one area of the screen without a page reload.") },
  ],
  applications: LL(
    ["Onlayn test va viktorina tizimlari", "Universitet jadvali va elektron jurnal ilovalari", "HTMX yoki React bilan interaktiv o‘quv sahifalar"],
    ["Системы онлайн-тестов и викторин", "Приложения расписания и электронного журнала вуза", "Интерактивные учебные страницы на HTMX или React"],
    ["Online test and quiz systems", "University timetable and gradebook applications", "Interactive learning pages built with HTMX or React"]),
  diagram: { kind: "flow", items: LL(["Foydalanuvchi harakati", "Controller", "Model (ma’lumotlar)", "View (interfeys)", "Yangilangan ekran"], ["Действие пользователя", "Controller", "Model (данные)", "View (интерфейс)", "Обновлённый экран"], ["User action", "Controller", "Model (data)", "View (interface)", "Updated screen"]), caption: L("MVC da so‘rov yo‘li", "Путь запроса в MVC", "The path of a request in MVC") },
  takeaways: LL(
    ["RIA brauzerda tezkor va qulay ish tajribasini beradi.", "MVC mas’uliyatlarni ajratib, kodni tartibli va sinovga qulay qiladi.", "Interaktivlik bilan birga maxsus imkoniyatlar va samaradorlikni ham o‘ylash kerak."],
    ["RIA даёт быстрый и удобный опыт работы в браузере.", "MVC разделяет ответственность, делая код упорядоченным и тестируемым.", "Вместе с интерактивностью нужно думать о доступности и производительности."],
    ["RIA gives a fast and comfortable experience in the browser.", "MVC separates responsibilities, keeping code organised and testable.", "Alongside interactivity, accessibility and performance must be considered."]),
  selfAssessment: LL(
    ["RIA oddiy veb-sahifadan nimasi bilan farq qiladi?", "MVC ning har bir qismi uchun “onlayn test” misolida vazifani yozing.", "Plaginlarga asoslangan RIA nima uchun HTML5 ga o‘rin bo‘shatdi?"],
    ["Чем RIA отличается от обычной веб-страницы?", "Опишите задачу каждой части MVC на примере «онлайн-теста».", "Почему RIA на плагинах уступили место HTML5?"],
    ["How does RIA differ from an ordinary web page?", "Describe the task of each MVC part using an “online test” example.", "Why did plug-in-based RIA give way to HTML5?"]),
  resourceIds: ["res-webster", "res-htmx", "res-mdn-mvc", "res-mdn-js"],
};

// ───────────────────────── Module 5 ─────────────────────────
const m5: Module = {
  id: "module-5", order: 5, syllabus: ["M4"], icon: "graduation",
  title: L("Ta’limiy resurs yaratish platformalari va interaktiv topshiriqlar", "Платформы создания образовательных ресурсов и интерактивные задания", "Educational Resource Creation Platforms and Interactive Tasks"),
  summary: L("Onlayn xizmatlar yordamida viktorina, test va o‘yinlar yaratish hamda platformani to‘g‘ri tanlash.", "Создание викторин, тестов и игр в онлайн-сервисах и разумный выбор платформы.", "Building quizzes, tests and games with online services and choosing a platform wisely."),
  objectives: LL(
    ["Ta’limiy resurs yaratish platformalarini tasniflash", "Interaktiv topshiriq turlarini farqlash", "Platformani mezonlar asosida tanlash"],
    ["Классифицировать платформы для создания образовательных ресурсов", "Различать виды интерактивных заданий", "Выбирать платформу по критериям"],
    ["Classify platforms for creating educational resources", "Distinguish types of interactive tasks", "Choose a platform using clear criteria"]),
  intro: L(
    "Veb-texnologiyalar o‘qituvchiga dasturlashsiz ta’limiy resurs yaratishga imkon beradi. Viktorinalar, testlar va ta’limiy o‘yinlar o‘quv jarayonini qiziqarli qiladi, platformalar esa uni iloji boricha oson qiladi.",
    "Веб-технологии позволяют преподавателю создавать образовательные ресурсы без программирования. Викторины, тесты и обучающие игры делают процесс интереснее, а платформы – проще.",
    "Web technologies let teachers create educational resources without programming. Quizzes, tests and educational games make learning more engaging, and platforms make building them easy."),
  theory: [
    {
      heading: L("Platformalar tasnifi", "Классификация платформ", "Types of platforms"),
      body: L(
        "Maqsadiga ko‘ra: interaktiv topshiriq va viktorinalar (masalan, LearningApps, Kahoot, Wordwall), kontent muallifligi (H5P), infografika (Canva), taqdimot va virtual plakatlar, aqlli xaritalar, elektron nashrlar. Ko‘pchiligi brauzerda ishlaydi va o‘rnatishni talab qilmaydi.",
        "По назначению: интерактивные задания и викторины (например, LearningApps, Kahoot, Wordwall), авторинг контента (H5P), инфографика (Canva), презентации и виртуальные плакаты, интеллект-карты, электронные издания. Большинство работает в браузере и не требует установки.",
        "By purpose: interactive tasks and quizzes (for example LearningApps, Kahoot, Wordwall), content authoring (H5P), infographics (Canva), presentations and virtual posters, mind maps, e-publications. Most run in the browser and need no installation."),
    },
    {
      heading: L("O‘yinlashtirish va interaktivlik", "Геймификация и интерактивность", "Gamification and interactivity"),
      body: L(
        "Viktorinalar, testlar va ta’limiy o‘yinlar o‘quv jarayonini o‘yinga aylantirib, motivatsiyani oshiradi, ammo o‘yin o‘quv maqsadiga xizmat qilishi kerak. Tezkor qayta aloqa (to‘g‘ri/noto‘g‘ri va izoh) xatolar ustida ishlashga yordam beradi.",
        "Викторины, тесты и обучающие игры превращают обучение в игру и повышают мотивацию, но игра должна служить цели обучения. Быстрая обратная связь (верно/неверно и пояснение) помогает работать над ошибками.",
        "Quizzes, tests and educational games turn learning into play and raise motivation, but the game must serve the learning goal. Quick feedback (right/wrong plus an explanation) helps students work on mistakes."),
    },
    {
      heading: L("Platforma tanlash mezonlari", "Критерии выбора платформы", "Criteria for choosing a platform"),
      body: L(
        "Pedagogik mosligi, foydalanish osonligi, narxi va litsenziyasi, turli qurilmalarda ishlashi, shaxsiy ma’lumotlar xavfsizligi, eksport imkoniyati va xizmatning barqarorligi. Bepul tarifning cheklovlarini oldindan tekshirib ko‘ring.",
        "Педагогическая пригодность, простота использования, цена и лицензия, работа на разных устройствах, безопасность персональных данных, возможность экспорта и устойчивость сервиса. Заранее проверяйте ограничения бесплатного тарифа.",
        "Pedagogical fit, ease of use, price and licence, support for different devices, protection of personal data, export options and the service’s stability. Check the limits of the free plan in advance."),
    },
  ],
  concepts: [
    { term: L("Gamifikatsiya", "Геймификация", "Gamification"), definition: L("O‘yin elementlarini o‘quv jarayoniga kiritish.", "Использование игровых элементов в обучении.", "Using game elements in the learning process.") },
    { term: L("Interaktiv topshiriq", "Интерактивное задание", "Interactive task"), definition: L("Foydalanuvchi harakatiga javob beradigan mashq.", "Упражнение, реагирующее на действия пользователя.", "An exercise that responds to the user’s actions.") },
    { term: L("Qayta aloqa", "Обратная связь", "Feedback"), definition: L("Javobning to‘g‘riligi haqida tezkor axborot.", "Быстрая информация о правильности ответа.", "Prompt information about how correct an answer is.") },
    { term: L("Eksport", "Экспорт", "Export"), definition: L("Yaratilgan resursni boshqa formatga yoki joyga ko‘chirish.", "Перенос созданного ресурса в другой формат или место.", "Moving a created resource to another format or place.") },
  ],
  examples: [
    { title: L("Terminlar bo‘yicha moslashtirish", "Сопоставление терминов", "Term matching"), text: L("“HTML – tuzilma, CSS – ko‘rinish, JavaScript – xatti-harakat” juftliklarini moslashtirish mashqi.", "Упражнение на сопоставление пар «HTML – структура, CSS – внешний вид, JavaScript – поведение».", "A matching exercise: “HTML – structure, CSS – appearance, JavaScript – behaviour”.") },
    { title: L("Dars oxiridagi viktorina", "Викторина в конце урока", "An end-of-lesson quiz"), text: L("Besh savolli viktorina natijalari keyingi darsda takrorlanadigan mavzularni ko‘rsatadi.", "Результаты викторины из пяти вопросов показывают, какие темы повторить на следующем занятии.", "Results of a five-question quiz show which topics to revisit next lesson.") },
  ],
  applications: LL(
    ["Dars boshida bilimlarni tezkor tekshirish", "Mustaqil o‘rganish uchun mashqlar to‘plami", "Talabalar o‘z o‘quv o‘yinlarini yaratadigan loyihalar"],
    ["Быстрая проверка знаний в начале занятия", "Набор упражнений для самостоятельной работы", "Проекты, где студенты создают собственные учебные игры"],
    ["Quick knowledge checks at the start of a lesson", "Exercise sets for independent study", "Projects where students build their own learning games"]),
  diagram: { kind: "radial", items: LL(["Ta’limiy resurslar", "Interaktiv topshiriqlar", "Viktorina va testlar", "Ta’limiy o‘yinlar", "Infografika", "Slayd shou", "Virtual plakat"], ["Образовательные ресурсы", "Интерактивные задания", "Викторины и тесты", "Обучающие игры", "Инфографика", "Слайд-шоу", "Виртуальный плакат"], ["Educational resources", "Interactive tasks", "Quizzes and tests", "Educational games", "Infographics", "Slide shows", "Virtual posters"]), caption: L("Ta’limiy resurs turlari", "Виды образовательных ресурсов", "Types of educational resources") },
  takeaways: LL(
    ["Platforma vosita, maqsad esa o‘quv natijasidir.", "O‘yinlashtirish faqat o‘quv maqsadiga xizmat qilganda foydali.", "Tanlashdan oldin narx, xavfsizlik va eksport imkoniyatini tekshiring."],
    ["Платформа – инструмент, а цель – результат обучения.", "Геймификация полезна, только если служит цели обучения.", "Перед выбором проверьте цену, безопасность и возможность экспорта."],
    ["A platform is a tool; the goal is the learning outcome.", "Gamification helps only when it serves the learning goal.", "Before choosing, check price, security and export options."]),
  selfAssessment: LL(
    ["Interaktiv topshiriqning uchta turini sanang va maqsadini ayting.", "Platforma tanlashda sizning uchta eng muhim mezoningiz qaysilar?", "Ta’limiy o‘yin qachon o‘quv jarayoniga xalaqit berishi mumkin?"],
    ["Назовите три вида интерактивных заданий и их цель.", "Какие три критерия выбора платформы для вас главные?", "Когда обучающая игра может мешать учебному процессу?"],
    ["Name three types of interactive tasks and their purpose.", "Which three criteria matter most to you when choosing a platform?", "When can an educational game get in the way of learning?"]),
  resourceIds: ["res-learningapps", "res-h5p", "res-tursunov-nazarov", "res-yuldashev"],
};

// ───────────────────────── Module 6 ─────────────────────────
const m6: Module = {
  id: "module-6", order: 6, syllabus: ["M4", "A1", "L1"], icon: "map",
  title: L("Aqlli xaritalar va intellektual bilim kartalari", "Интеллект-карты и карты знаний", "Mind Maps and Intellectual Knowledge Maps"),
  summary: L("Axborotni tasviriy tuzilma ko‘rinishida tashkil etish va MindMeister bilan onlayn ishlash.", "Визуальная организация информации и работа в онлайн-сервисе MindMeister.", "Organising information visually and working online with MindMeister."),
  objectives: LL(
    ["Aqlli xarita, tashkiliy diagramma va ro‘yxat shakllarini farqlash", "Mavzu bo‘yicha intellektual bilim kartasini tuzish", "MindMeister da hamkorlikda ishlash"],
    ["Различать интеллект-карту, организационную диаграмму и список", "Построить карту знаний по теме", "Работать совместно в MindMeister"],
    ["Distinguish a mind map, an organisational chart and a list", "Build a knowledge map for a topic", "Collaborate in MindMeister"]),
  intro: L(
    "Intellektual bilim kartasi murakkab mavzuni ko‘rgazmali tuzilmaga aylantiradi: asosiy g‘oya markazda, uning tarmoqlari esa tushunchalar va ular orasidagi aloqalarni ko‘rsatadi. Onlayn xizmatlar xaritani birgalikda yaratish va ulashishga imkon beradi.",
    "Карта знаний превращает сложную тему в наглядную структуру: главная идея в центре, а ветви показывают понятия и связи между ними. Онлайн-сервисы позволяют создавать карту совместно и делиться ею.",
    "A knowledge map turns a complex topic into a visual structure: the main idea sits in the centre and branches show concepts and the links between them. Online services let people build and share maps together."),
  theory: [
    {
      heading: L("Kontentni uch xil ko‘rinishda berish", "Три формы представления содержания", "Three ways to present content"),
      body: L(
        "O‘quv dasturiga ko‘ra, onlayn xizmatlarda kontentni uch xil tartibda ko‘rsatish mumkin: aqlli xarita (markazdan tarqaluvchi), tashkiliy diagramma (yuqoridan pastga ierarxiya) yoki ro‘yxat (ketma-ket). Mavzuning xarakteriga qarab shakl tanlanadi: ierarxik mavzuga diagramma, g‘oyalar to‘plamiga aqlli xarita mos keladi.",
        "Согласно программе, в онлайн-сервисах содержание можно показать тремя способами: интеллект-карта (от центра), организационная диаграмма (иерархия сверху вниз) или список (последовательно). Форма выбирается по характеру темы: иерархии – диаграмма, набору идей – интеллект-карта.",
        "According to the syllabus, online services can show content in three arrangements: a mind map (radiating from the centre), an organisational chart (top-down hierarchy) or a list (sequential). The form depends on the topic: hierarchies suit a chart, collections of ideas suit a mind map."),
    },
    {
      heading: L("Xarita tuzish bosqichlari", "Этапы построения карты", "Steps for building a map"),
      body: L(
        "1) Markaziy mavzuni belgilang; 2) 4–7 ta asosiy tarmoq qo‘shing; 3) har bir tarmoqni kalit so‘zlar bilan davom ettiring; 4) rang, belgi va rasmlardan ma’noni ajratish uchun foydalaning; 5) tarmoqlar orasidagi bog‘lanishlarni ko‘rsating; 6) qayta ko‘rib chiqing va soddalashtiring.",
        "1) Определите центральную тему; 2) добавьте 4–7 основных ветвей; 3) продолжите каждую ключевыми словами; 4) используйте цвета, значки и изображения для выделения смысла; 5) покажите связи между ветвями; 6) пересмотрите и упростите.",
        "1) Define the central topic; 2) add 4–7 main branches; 3) extend each with keywords; 4) use colour, icons and images to highlight meaning; 5) show links between branches; 6) review and simplify."),
    },
    {
      heading: L("MindMeister va hamkorlik", "MindMeister и сотрудничество", "MindMeister and collaboration"),
      body: L(
        "MindMeister – brauzerda ishlaydigan aqlli xarita xizmati: xaritani bir necha kishi bilan birgalikda tahrirlash, eslatma va havolalar qo‘shish, taqdimot rejimida ko‘rsatish va eksport qilish mumkin. Aniq imkoniyatlar tarifga qarab o‘zgaradi, shuning uchun ishni boshlashdan oldin tekshiring.",
        "MindMeister – браузерный сервис интеллект-карт: карту можно совместно редактировать, добавлять заметки и ссылки, показывать в режиме презентации и экспортировать. Конкретные возможности зависят от тарифа, поэтому проверяйте их перед началом работы.",
        "MindMeister is a browser-based mind-mapping service: maps can be edited together, notes and links added, shown in presentation mode and exported. Exact features depend on the plan, so check them before you start."),
    },
  ],
  concepts: [
    { term: L("Aqlli xarita", "Интеллект-карта", "Mind map"), definition: L("Markaziy g‘oyadan tarqalgan tarmoqli diagramma.", "Диаграмма с ветвями, расходящимися от центральной идеи.", "A diagram with branches radiating from a central idea.") },
    { term: L("Tushunchalar xaritasi", "Концептуальная карта", "Concept map"), definition: L("Tushunchalar va ularning nomlangan aloqalari tarmog‘i.", "Сеть понятий с подписанными связями между ними.", "A network of concepts with labelled links between them.") },
    { term: L("Kalit so‘z", "Ключевое слово", "Keyword"), definition: L("Tarmoqning mohiyatini bildiruvchi qisqa so‘z.", "Короткое слово, передающее суть ветви.", "A short word that captures the essence of a branch.") },
    { term: L("Hamkorlikda tahrirlash", "Совместное редактирование", "Co-editing"), definition: L("Bir necha foydalanuvchi bir hujjatda bir vaqtda ishlashi.", "Одновременная работа нескольких пользователей над одним документом.", "Several users working on one document at the same time.") },
  ],
  examples: [
    { title: L("“Web 2.0” xaritasi", "Карта «Web 2.0»", "A “Web 2.0” map"), text: L("Markaz: Web 2.0. Tarmoqlar: blog, vikilar, ijtimoiy tarmoq, media almashish, teglar, afzalliklar va xavflar.", "Центр: Web 2.0. Ветви: блоги, вики, соцсети, медиасервисы, теги, преимущества и риски.", "Centre: Web 2.0. Branches: blogs, wikis, social networks, media sharing, tags, benefits and risks.") },
    { title: L("Imtihonga tayyorgarlik", "Подготовка к зачёту", "Exam revision"), text: L("Har bir ma’ruza uchun bitta xarita tuzib, ularni umumiy “fan xaritasi”ga ulash.", "Составить карту по каждой лекции и объединить их в общую «карту дисциплины».", "Make one map per lecture and join them in a single “course map”.") },
  ],
  applications: LL(
    ["Ma’ruzani qisqa konspektga aylantirish", "Loyihani rejalashtirish va g‘oyalarni jamoaviy yig‘ish", "O‘qituvchining mavzu rejasini talabalar bilan baham ko‘rishi"],
    ["Превращение лекции в краткий конспект", "Планирование проекта и коллективный сбор идей", "Показ плана темы студентам преподавателем"],
    ["Turning a lecture into a short summary", "Project planning and group brainstorming", "A teacher sharing a topic outline with students"]),
  diagram: { kind: "radial", items: LL(["Web 2.0", "Blog", "Vikilar", "Ijtimoiy tarmoq", "Media almashish", "Teglar", "Xavflar"], ["Web 2.0", "Блоги", "Вики", "Соцсети", "Медиасервисы", "Теги", "Риски"], ["Web 2.0", "Blogs", "Wikis", "Social networks", "Media sharing", "Tags", "Risks"]), caption: L("Aqlli xarita namunasi", "Пример интеллект-карты", "Sample mind map") },
  takeaways: LL(
    ["Xarita shakli mavzu mazmuniga mos tanlanadi.", "Kalit so‘zlar, ranglar va aloqalar xotirani mustahkamlaydi.", "Onlayn xizmat xaritani birgalikda yaratish va ulashishga imkon beradi."],
    ["Форма карты выбирается по содержанию темы.", "Ключевые слова, цвета и связи укрепляют память.", "Онлайн-сервис позволяет создавать карты вместе и делиться ими."],
    ["The form of the map is chosen to fit the topic.", "Keywords, colour and links strengthen memory.", "An online service lets you build and share maps together."]),
  selfAssessment: LL(
    ["Qaysi holatda tashkiliy diagramma aqlli xaritadan afzal?", "Yaxshi xaritada nima uchun tarmoqlar soni cheklanadi?", "Hamkorlikdagi xarita yakka xaritadan qanday afzalliklarga ega?"],
    ["В каких случаях организационная диаграмма лучше интеллект-карты?", "Почему в хорошей карте число ветвей ограничивают?", "Какие преимущества у совместной карты по сравнению с индивидуальной?"],
    ["When is an organisational chart better than a mind map?", "Why is the number of branches limited in a good map?", "What advantages does a shared map have over an individual one?"]),
  resourceIds: ["res-mindmeister", "res-mit-syllabus", "res-tursunov-nazarov", "res-yuldashev"],
};

// ───────────────────────── Module 7 ─────────────────────────
const m7: Module = {
  id: "module-7", order: 7, syllabus: ["A2", "L2"], icon: "film",
  title: L("Interaktiv multimedia vositalari va slayd shou", "Интерактивные мультимедиа и слайд-шоу", "Interactive Multimedia and Slide Shows"),
  summary: L("Matn, tasvir, ovoz va videoni birlashtirib, interaktiv o‘quv vositalarini yaratish.", "Объединение текста, изображений, звука и видео в интерактивные учебные средства.", "Combining text, images, sound and video into interactive learning tools."),
  objectives: LL(
    ["Multimedia komponentlarini sanash", "Multimedia dizayn tamoyillarini qo‘llash", "Onlayn xizmatda slayd shou yaratish"],
    ["Назвать компоненты мультимедиа", "Применять принципы мультимедийного дизайна", "Создать слайд-шоу в онлайн-сервисе"],
    ["Name the components of multimedia", "Apply multimedia design principles", "Create a slide show in an online service"]),
  intro: L(
    "Multimedia bir nechta axborot turini – matn, rasm, audio, video va animatsiyani – bitta resursda birlashtiradi. Interaktivlik talabaga faol rol beradi: u tanlaydi, bosadi va javob oladi.",
    "Мультимедиа объединяет несколько видов информации – текст, изображения, аудио, видео и анимацию – в одном ресурсе. Интерактивность даёт студенту активную роль: он выбирает, нажимает и получает ответ.",
    "Multimedia combines several kinds of information – text, images, audio, video and animation – in one resource. Interactivity gives the student an active role: choosing, clicking and getting a response."),
  theory: [
    {
      heading: L("Multimedia komponentlari va interaktivlik", "Компоненты мультимедиа и интерактивность", "Components of multimedia and interactivity"),
      body: L(
        "Asosiy komponentlar: matn, grafika, audio, video, animatsiya. Interaktivlik darajalari: ko‘rish (past), navigatsiya va tanlash (o‘rta), mashq va simulyatsiyalarda qatnashish (yuqori). Resursga mos daraja o‘quv maqsadi bilan belgilanadi.",
        "Основные компоненты: текст, графика, аудио, видео, анимация. Уровни интерактивности: просмотр (низкий), навигация и выбор (средний), участие в упражнениях и симуляциях (высокий). Подходящий уровень определяется целью обучения.",
        "Core components: text, graphics, audio, video and animation. Levels of interactivity: viewing (low), navigating and choosing (medium), taking part in exercises and simulations (high). The right level depends on the learning goal."),
    },
    {
      heading: L("Dizayn tamoyillari", "Принципы дизайна", "Design principles"),
      body: L(
        "Richard Mayer tadqiqotlariga ko‘ra, ortiqcha bezakdan voz kechish (izchillik), muhim joyni ajratib ko‘rsatish (signallash), rasm va unga tegishli matnni yonma-yon qo‘yish (yaqinlik) va materialni qisqa bo‘laklarga bo‘lish (segmentlash) o‘zlashtirishni yaxshilaydi. Rasmlarga alternativ matn, videolarga subtitr qo‘shing.",
        "По исследованиям Ричарда Майера, усвоение улучшают: отказ от лишних украшений (согласованность), выделение важного (сигнализация), размещение рисунка рядом с относящимся к нему текстом (близость) и деление материала на короткие части (сегментирование). Добавляйте альтернативный текст к изображениям и субтитры к видео.",
        "According to Richard Mayer’s research, learning improves when decoration is removed (coherence), important parts are highlighted (signalling), pictures sit next to their text (contiguity) and material is split into short segments (segmenting). Add alt text to images and subtitles to videos."),
    },
    {
      heading: L("Slayd shou xizmatlari", "Сервисы слайд-шоу", "Slide-show services"),
      body: L(
        "O‘quv dasturida Photopeach.com tilga olingan: rasmlarni yuklab, izoh va musiqa qo‘shib, slayd shou yaratish va uni havola yoki joylashtirish kodi orqali ulashish mumkin. Onlayn xizmatlar vaqt o‘tishi bilan o‘zgaradi yoki yopilishi mumkin – shuning uchun ish nusxasini saqlang va o‘xshash muqobil vositani ham biling.",
        "В программе упоминается Photopeach.com: загружаются изображения, добавляются подписи и музыка, получается слайд-шоу, которым делятся по ссылке или коду вставки. Онлайн-сервисы со временем меняются или закрываются – сохраняйте исходники и знайте похожую альтернативу.",
        "The syllabus mentions Photopeach.com: upload images, add captions and music, then share the slide show by link or embed code. Online services change or close over time – keep your source files and know a similar alternative."),
    },
  ],
  concepts: [
    { term: L("Multimedia", "Мультимедиа", "Multimedia"), definition: L("Bir nechta axborot turining birlashuvi.", "Сочетание нескольких видов информации.", "A combination of several kinds of information.") },
    { term: L("Interaktivlik", "Интерактивность", "Interactivity"), definition: L("Foydalanuvchi harakatiga resursning javob berishi.", "Реакция ресурса на действия пользователя.", "A resource’s response to the user’s actions.") },
    { term: L("Alternativ matn", "Альтернативный текст", "Alt text"), definition: L("Rasmning matnli tavsifi (ko‘ra olmaydiganlar uchun).", "Текстовое описание изображения (для незрячих пользователей).", "A text description of an image (for users who cannot see it).") },
    { term: L("Joylashtirish kodi", "Код встраивания", "Embed code"), definition: L("Resursni boshqa sahifaga qo‘yish uchun HTML parchasi.", "Фрагмент HTML для вставки ресурса на другую страницу.", "An HTML snippet for placing a resource on another page.") },
  ],
  examples: [
    { title: L("Brauzer tarixi slayd shousi", "Слайд-шоу «История браузеров»", "A slide show on browser history"), text: L("10 ta rasm, har biriga yil va qisqa izoh; oxirida 3 ta savol.", "10 изображений с годом и короткой подписью; в конце – 3 вопроса.", "Ten images, each with a year and a short caption; three questions at the end.") },
    { title: L("Interaktiv rasm", "Интерактивное изображение", "An interactive image"), text: L("Brauzer oynasi rasmida qismlar ustiga bosilsa, ularning vazifasi ko‘rinadi.", "В изображении окна браузера при нажатии на части показывается их назначение.", "On a picture of a browser window, clicking a part reveals its purpose.") },
  ],
  applications: LL(
    ["Mavzuga kirish uchun qisqa vizual hikoya", "Laboratoriya ishi natijalari taqdimoti", "Talabalar loyihalarini onlayn namoyish etish"],
    ["Короткий визуальный рассказ для введения в тему", "Презентация результатов лабораторной работы", "Онлайн-демонстрация студенческих проектов"],
    ["A short visual story to introduce a topic", "Presenting laboratory results", "Showing student projects online"]),
  diagram: { kind: "flow", items: LL(["Rejalashtirish", "Materiallarni yig‘ish", "Yig‘ish va tartiblash", "Interaktivlik qo‘shish", "Nashr va sinash"], ["Планирование", "Сбор материалов", "Сборка и упорядочивание", "Добавление интерактива", "Публикация и проверка"], ["Plan", "Collect media", "Assemble", "Add interaction", "Publish and test"]), caption: L("Multimedia resurs yaratish bosqichlari", "Этапы создания мультимедийного ресурса", "Stages of creating a multimedia resource") },
  takeaways: LL(
    ["Multimedia va interaktivlik o‘quv maqsadiga bo‘ysunishi kerak.", "Mayer tamoyillari ortiqcha yuklamani kamaytiradi.", "Alternativ matn va subtitr resursni hamma uchun ochiq qiladi."],
    ["Мультимедиа и интерактивность должны подчиняться цели обучения.", "Принципы Майера снижают лишнюю нагрузку.", "Альтернативный текст и субтитры делают ресурс доступным для всех."],
    ["Multimedia and interactivity must serve the learning goal.", "Mayer’s principles reduce unnecessary cognitive load.", "Alt text and subtitles make a resource accessible to everyone."]),
  selfAssessment: LL(
    ["Interaktivlikning uch darajasiga misol keltiring.", "Slaydda ortiqcha bezak nega zararli bo‘lishi mumkin?", "Onlayn xizmat yopilib qolsa, ishingizni qanday himoya qilasiz?"],
    ["Приведите примеры трёх уровней интерактивности.", "Почему лишние украшения на слайде могут вредить?", "Как защитить свою работу, если онлайн-сервис закроется?"],
    ["Give an example of each of the three levels of interactivity.", "Why can unnecessary decoration on a slide be harmful?", "How would you protect your work if an online service shut down?"]),
  resourceIds: ["res-photopeach", "res-mdn-a11y", "res-macfedries", "res-dronov"],
};

// ───────────────────────── Module 8 ─────────────────────────
const m8: Module = {
  id: "module-8", order: 8, syllabus: ["A3", "L3"], icon: "image",
  title: L("Virtual plakat: Glogster", "Виртуальный плакат: Glogster", "Virtual Posters: Glogster"),
  summary: L("Interaktiv virtual plakat (“glog”) yaratish, virtual sinf va masofaviy ta’limda foydalanish.", "Создание интерактивного виртуального плаката («глога»), виртуальный класс и дистанционное обучение.", "Creating an interactive virtual poster (“glog”), virtual classes and distance education."),
  objectives: LL(
    ["Virtual plakat tushunchasini tushuntirish", "Glogster da multimedia elementlarini joylashtirish", "Virtual sinf va masofaviy ta’lim uchun foydalanish yo‘llarini aniqlash"],
    ["Объяснить понятие виртуального плаката", "Размещать мультимедийные элементы в Glogster", "Определить способы использования для виртуального класса и дистанционного обучения"],
    ["Explain what a virtual poster is", "Place multimedia elements in Glogster", "Identify ways to use it in a virtual class and distance education"]),
  intro: L(
    "Virtual plakat qog‘oz plakatning raqamli, interaktiv shakli: unga matn, rasm, audio, video va havolalarni joylashtirish mumkin. Glogster shunday plakatlarni “glog” deb ataydi va ta’limda keng qo‘llanadi.",
    "Виртуальный плакат – цифровая интерактивная форма бумажного плаката: на него можно поместить текст, изображения, аудио, видео и ссылки. Glogster называет такие плакаты «глогами», и сервис широко используется в образовании.",
    "A virtual poster is a digital, interactive form of the paper poster: you can place text, images, audio, video and links on it. Glogster calls such posters “glogs” and it is widely used in education."),
  theory: [
    {
      heading: L("Glog nima?", "Что такое глог?", "What is a glog?"),
      body: L(
        "Glog – bitta sahifaga joylangan multimedia mozaika. Plakat mavzusi, vizual ierarxiyasi va elementlar orasidagi mantiqiy bog‘lanish uning samaradorligini belgilaydi. U interfaol doskada ham namoyish qilinishi mumkin.",
        "Глог – мультимедийная мозаика на одной странице. Эффективность определяют тема плаката, визуальная иерархия и логическая связь элементов. Его можно показывать и на интерактивной доске.",
        "A glog is a multimedia mosaic on a single page. Its effectiveness depends on the topic, the visual hierarchy and the logical links between elements. It can also be shown on an interactive whiteboard."),
    },
    {
      heading: L("Virtual sinf va masofaviy ta’lim", "Виртуальный класс и дистанционное обучение", "Virtual class and distance education"),
      body: L(
        "O‘qituvchi virtual sinf ochib, topshiriqlarni tarqatadi, talabalar esa o‘z glog‘larini yaratadi va natijalarni baholash uchun taqdim etadi. Masofaviy ta’limda glog mavzuni tushuntirish, loyiha ko‘rgazmasi va o‘zaro sharh uchun qulay.",
        "Преподаватель создаёт виртуальный класс и раздаёт задания, а студенты создают собственные глоги и представляют их на оценку. В дистанционном обучении глог удобен для объяснения темы, выставки проектов и взаимных отзывов.",
        "A teacher creates a virtual class and sets tasks; students make their own glogs and submit them for assessment. In distance education a glog suits explaining a topic, exhibiting projects and peer comments."),
    },
    {
      heading: L("Yaxshi plakat qoidalari", "Правила хорошего плаката", "Rules for a good poster"),
      body: L(
        "Bitta asosiy g‘oya; cheklangan rang palitrasi (2–3 rang); o‘qiladigan shrift o‘lchami va yuqori kontrast; kamroq matn, ko‘proq mazmunli vizual; manbalarni ko‘rsatish va litsenziyalangan rasmlardan foydalanish. Xizmatning joriy imkoniyatlari va tariflarini oldindan tekshiring.",
        "Одна главная идея; ограниченная палитра (2–3 цвета); читаемый размер шрифта и высокий контраст; меньше текста, больше содержательной визуализации; указание источников и использование лицензированных изображений. Заранее проверяйте актуальные возможности и тарифы сервиса.",
        "One main idea; a limited palette (2–3 colours); readable font size and high contrast; less text and more meaningful visuals; credit your sources and use licensed images. Check the service’s current features and plans in advance."),
    },
  ],
  concepts: [
    { term: L("Glog", "Глог", "Glog"), definition: L("Glogsterdagi interaktiv virtual plakat.", "Интерактивный виртуальный плакат в Glogster.", "An interactive virtual poster in Glogster.") },
    { term: L("Vizual ierarxiya", "Визуальная иерархия", "Visual hierarchy"), definition: L("Elementlarning muhimlik tartibida ko‘rsatilishi.", "Расположение элементов в порядке важности.", "Arranging elements by order of importance.") },
    { term: L("Interfaol doska", "Интерактивная доска", "Interactive whiteboard"), definition: L("Teginish orqali boshqariladigan katta o‘quv ekrani.", "Большой учебный экран с сенсорным управлением.", "A large touch-controlled teaching screen.") },
    { term: L("Litsenziya", "Лицензия", "Licence"), definition: L("Materialdan foydalanish shartlari.", "Условия использования материала.", "The terms under which material may be used.") },
  ],
  examples: [
    { title: L("“Web 1.0 → 4.0” plakati", "Плакат «Web 1.0 → 4.0»", "A “Web 1.0 → 4.0” poster"), text: L("Vaqt chizig‘i, har bosqichga qisqa video va misol saytlarga havolalar.", "Линия времени, короткое видео для каждого этапа и ссылки на примеры сайтов.", "A timeline, a short video for each stage and links to example sites.") },
    { title: L("Guruh loyihasi", "Групповой проект", "A group project"), text: L("Har bir guruh bitta Web 2.0 xizmati haqida glog yaratadi; sinf “galereya” sifatida ko‘radi.", "Каждая группа делает глог об одном сервисе Web 2.0; класс просматривает «галерею».", "Each group makes a glog about one Web 2.0 service and the class views the “gallery”.") },
  ],
  applications: LL(
    ["Yangi mavzuni vizual tushuntirish", "Talabalar loyihalari ko‘rgazmasi", "Masofaviy darsda interaktiv doska materiallari"],
    ["Наглядное объяснение новой темы", "Выставка студенческих проектов", "Материалы для интерактивной доски на дистанционном занятии"],
    ["Visual explanation of a new topic", "An exhibition of student projects", "Interactive-whiteboard materials for a remote lesson"]),
  diagram: { kind: "flow", items: LL(["Maqsad va auditoriya", "Maket va ierarxiya", "Media qo‘shish", "Havolalar va interaktivlik", "Ulashish va baholash"], ["Цель и аудитория", "Макет и иерархия", "Добавление медиа", "Ссылки и интерактивность", "Публикация и оценка"], ["Goal and audience", "Layout and hierarchy", "Add media", "Links and interactivity", "Share and assess"]), caption: L("Glog yaratish jarayoni", "Процесс создания глога", "Process of creating a glog") },
  takeaways: LL(
    ["Virtual plakat ko‘rgazmali va interaktiv taqdimot vositasi.", "Kuchli plakat bitta g‘oya va aniq vizual ierarxiyaga ega.", "Manbalarni ko‘rsatish va litsenziyaga rioya qilish majburiy."],
    ["Виртуальный плакат – наглядное и интерактивное средство презентации.", "Сильный плакат имеет одну идею и чёткую визуальную иерархию.", "Указание источников и соблюдение лицензий обязательны."],
    ["A virtual poster is a visual and interactive presentation tool.", "A strong poster has one idea and a clear visual hierarchy.", "Crediting sources and respecting licences is mandatory."]),
  selfAssessment: LL(
    ["Glog oddiy slayddan nimasi bilan farq qiladi?", "Plakatda matn hajmini nega cheklash kerak?", "Virtual sinfda glog yordamida topshiriqni qanday tashkil etasiz?"],
    ["Чем глог отличается от обычного слайда?", "Почему объём текста на плакате нужно ограничивать?", "Как организовать задание в виртуальном классе с помощью глога?"],
    ["How does a glog differ from an ordinary slide?", "Why should the amount of text on a poster be limited?", "How would you organise a task with glogs in a virtual class?"]),
  resourceIds: ["res-glogster", "res-mdn-a11y", "res-macfedries", "res-tursunov-nazarov"],
};

// ───────────────────────── Module 9 ─────────────────────────
const m9: Module = {
  id: "module-9", order: 9, syllabus: ["A4", "L4"], icon: "book",
  title: L("Interaktiv nashrlar: Calameo", "Интерактивные издания: Calameo", "Interactive Publications: Calameo"),
  summary: L("PDF va PowerPoint hujjatlarini onlayn nashrga aylantirish, kitob javoni va kutubxona yaratish.", "Превращение PDF и презентаций в онлайн-издания, создание книжных полок и библиотеки.", "Turning PDF and PowerPoint files into online publications; bookshelves and libraries."),
  objectives: LL(
    ["Interaktiv elektron nashr tushunchasini tushuntirish", "Hujjatni Calameo ga yuklab, nashr sozlamalarini belgilash", "Kitob javoni va kutubxona yaratish"],
    ["Объяснить понятие интерактивного электронного издания", "Загрузить документ в Calameo и настроить публикацию", "Создать книжную полку и библиотеку"],
    ["Explain what an interactive e-publication is", "Upload a document to Calameo and set publishing options", "Create a bookshelf and a library"]),
  intro: L(
    "Calameo.com xizmati oddiy hujjatni varaqlanadigan onlayn nashrga aylantiradi: u elektron darslik, jurnal yoki taqdimotni internetda ulashishga imkon beradi. O‘quv dasturida bu xizmatda kitoblar, kitob javonlari va kutubxona yaratish ko‘zda tutilgan.",
    "Сервис Calameo.com превращает обычный документ в листаемое онлайн-издание: электронный учебник, журнал или презентацию можно опубликовать в Интернете. Программа предусматривает создание в нём книг, книжных полок и библиотеки.",
    "Calameo.com turns an ordinary document into a page-turning online publication: an e-textbook, magazine or presentation can be shared on the Internet. The syllabus covers creating books, bookshelves and a library in this service."),
  theory: [
    {
      heading: L("Hujjatdan nashrgacha", "От документа к изданию", "From document to publication"),
      body: L(
        "Avval manba hujjat (Word, PowerPoint) PDF ga eksport qilinadi: sarlavhalar uslubi, xatcho‘plar, siqilgan rasmlar va o‘qiladigan shrift nashr sifatini belgilaydi. Keyin fayl yuklanadi, muqova, nom, tavsif, til va ko‘rinish (ochiq yoki yopiq) sozlanadi.",
        "Сначала исходный документ (Word, PowerPoint) экспортируется в PDF: стили заголовков, закладки, сжатые изображения и читаемый шрифт определяют качество издания. Затем файл загружается, настраиваются обложка, название, описание, язык и видимость (открытая или закрытая).",
        "First the source document (Word, PowerPoint) is exported to PDF: heading styles, bookmarks, compressed images and readable fonts determine the quality. Then the file is uploaded and the cover, title, description, language and visibility (public or private) are set."),
    },
    {
      heading: L("Kitob javoni va kutubxona", "Книжная полка и библиотека", "Bookshelf and library"),
      body: L(
        "Nashrlar mavzu yoki kurs bo‘yicha javonlarga guruhlanadi; javonlar yig‘ilib, talabalar uchun kutubxona bo‘ladi. Havola yoki joylashtirish kodi orqali javonni o‘quv saytiga ham qo‘yish mumkin. Imkoniyatlar tarifga bog‘liq – amalda tekshirib ko‘ring.",
        "Издания группируются по темам или курсам на полки; полки образуют библиотеку для студентов. Полку можно встроить в учебный сайт по ссылке или коду вставки. Возможности зависят от тарифа – проверяйте на практике.",
        "Publications are grouped into shelves by topic or course, and shelves form a library for students. A shelf can also be embedded in a course site using a link or embed code. Features depend on the plan – check them in practice."),
    },
    {
      heading: L("Elektron kitob sifati", "Качество электронной книги", "Quality of an e-book"),
      body: L(
        "Yaxshi elektron kitobda mundarija, izchil sarlavhalar, mualliflik huquqi va litsenziya haqida ma’lumot, alt-matnli rasmlar hamda mobil qurilmada qulay o‘qiladigan sahifa o‘lchami bo‘ladi. Boshqalarning matn va rasmlarini faqat ruxsat bilan joylashtiring.",
        "В хорошей электронной книге есть оглавление, единообразные заголовки, сведения об авторских правах и лицензии, изображения с альтернативным текстом и размер страницы, удобный на мобильном устройстве. Чужие тексты и изображения размещайте только с разрешения.",
        "A good e-book has a table of contents, consistent headings, copyright and licence information, images with alt text and a page size that reads well on mobile. Publish other people’s text and images only with permission."),
    },
  ],
  concepts: [
    { term: L("Elektron nashr", "Электронное издание", "E-publication"), definition: L("Elektron ko‘rinishda tarqatiladigan kitob, jurnal yoki qo‘llanma.", "Книга, журнал или пособие, распространяемые в электронном виде.", "A book, magazine or manual distributed electronically.") },
    { term: L("PDF", "PDF", "PDF"), definition: L("Joylashuvi o‘zgarmaydigan hujjat formati.", "Формат документов с неизменной вёрсткой.", "A document format with a fixed layout.") },
    { term: L("Kitob javoni", "Книжная полка", "Bookshelf"), definition: L("Nashrlarni mavzu bo‘yicha guruhlash.", "Группировка изданий по теме.", "A thematic grouping of publications.") },
    { term: L("Ochiq litsenziya", "Открытая лицензия", "Open licence"), definition: L("Materialni ko‘rsatilgan shartlarda erkin ishlatishga ruxsat.", "Разрешение свободно использовать материал на указанных условиях.", "Permission to use material freely under stated conditions.") },
  ],
  examples: [
    { title: L("Laboratoriya qo‘llanmasi", "Лабораторное пособие", "A laboratory manual"), text: L("Word dagi qo‘llanma PDF ga aylantirilib, “Web-texnologiyalar” javoniga qo‘yiladi.", "Пособие из Word экспортируется в PDF и помещается на полку «Веб-технологии».", "A manual written in Word is exported to PDF and placed on a “Web Technologies” shelf.") },
    { title: L("PowerPoint ma’ruzasi", "Лекция в PowerPoint", "A PowerPoint lecture"), text: L("Ma’ruza slaydlari varaqlanadigan nashrga aylanib, talabalar telefonida ochiladi.", "Слайды лекции становятся листаемым изданием, которое открывается на телефоне студента.", "Lecture slides become a page-turning publication that opens on a student’s phone.") },
  ],
  applications: LL(
    ["Elektron darslik va qo‘llanmalarni tarqatish", "Kurs kutubxonasi (javonlar) yaratish", "Talabalar jurnali yoki loyiha to‘plamini nashr etish"],
    ["Распространение электронных учебников и пособий", "Создание библиотеки курса (полок)", "Публикация студенческого журнала или сборника проектов"],
    ["Distributing e-textbooks and manuals", "Building a course library (shelves)", "Publishing a student magazine or project collection"]),
  diagram: { kind: "flow", items: LL(["Hujjatni tayyorlash", "PDF ga eksport", "Yuklash va sozlash", "Javonga qo‘yish", "Ulashish yoki joylashtirish"], ["Подготовка документа", "Экспорт в PDF", "Загрузка и настройка", "Размещение на полке", "Публикация или встраивание"], ["Prepare document", "Export to PDF", "Upload and set up", "Add to a shelf", "Share or embed"]), caption: L("Elektron nashr yaratish yo‘li", "Путь создания электронного издания", "From document to e-publication") },
  takeaways: LL(
    ["Yaxshi nashr yaxshi manba hujjatdan boshlanadi.", "Javonlar va kutubxona materiallarni tartibli saqlaydi.", "Mualliflik huquqi va litsenziyaga rioya qiling."],
    ["Хорошее издание начинается с хорошего исходного документа.", "Полки и библиотека упорядочивают материалы.", "Соблюдайте авторские права и лицензии."],
    ["A good publication starts from a good source document.", "Shelves and a library keep materials organised.", "Respect copyright and licences."]),
  selfAssessment: LL(
    ["Nega nashrdan oldin hujjatni PDF ga to‘g‘ri tayyorlash muhim?", "Kitob javoni kutubxonadan nimasi bilan farq qiladi?", "Elektron darslikda qaysi sifat mezonlariga e’tibor berasiz?"],
    ["Почему важно правильно подготовить PDF до публикации?", "Чем книжная полка отличается от библиотеки?", "На какие критерии качества вы обратите внимание в электронном учебнике?"],
    ["Why is it important to prepare the PDF well before publishing?", "How does a bookshelf differ from a library?", "Which quality criteria do you check in an e-textbook?"]),
  resourceIds: ["res-calameo", "res-mdn-a11y", "res-tursunov-nazarov", "res-yuldashev"],
};

// ───────────────────────── Module 10 ─────────────────────────
const m10: Module = {
  id: "module-10", order: 10, syllabus: ["M4", "A1", "A2", "A3", "A4"], icon: "graduation",
  title: L("Didaktik resurslar, infografika va platformalarni uyg‘unlashtirish", "Дидактические ресурсы, инфографика и интеграция платформ", "Didactic Resources, Infographics and Integrating Platforms"),
  summary: L("Sifatli raqamli o‘quv resursining mezonlari va turli vositalarni yagona o‘quv bloki ichida birlashtirish.", "Критерии качественного цифрового ресурса и объединение разных инструментов в единый учебный блок.", "Quality criteria for digital learning resources and combining different tools in one teaching unit."),
  objectives: LL(
    ["Raqamli didaktik resurs sifati mezonlarini qo‘llash", "Resurs maqsad–faoliyat–baholash bilan mos kelishini tekshirish", "Bir nechta platformani yagona o‘quv blokiga birlashtirish"],
    ["Применять критерии качества цифрового дидактического ресурса", "Проверять согласованность цели, деятельности и оценивания", "Объединять несколько платформ в единый учебный блок"],
    ["Apply quality criteria to a digital didactic resource", "Check that goals, activities and assessment are aligned", "Combine several platforms into one teaching unit"]),
  intro: L(
    "Alohida vositalarni bilish yetarli emas – ularni o‘quv maqsadi atrofida uyg‘unlashtirish kerak. Bu modul oldingi mavzularni umumlashtirib, resursni loyihalash, tekshirish va ulashish bo‘yicha yagona yondashuvni beradi.",
    "Знать отдельные инструменты недостаточно – их нужно объединить вокруг цели обучения. Этот модуль обобщает предыдущие темы и даёт единый подход к проектированию, проверке и публикации ресурса.",
    "Knowing individual tools is not enough – they must be combined around the learning goal. This module brings earlier topics together into one approach to designing, checking and sharing a resource."),
  theory: [
    {
      heading: L("Sifat mezonlari", "Критерии качества", "Quality criteria"),
      body: L(
        "Pedagogik moslik (maqsad, faoliyat va baholash bir-biriga mos), mazmun aniqligi, foydalanish qulayligi, mavjudlik (WCAG: sezilarli, boshqariladigan, tushunarli, mustahkam), turli ekranlarga moslashuvchanlik (responsive), tillar (o‘zbek, rus, ingliz) va litsenziyaga rioya.",
        "Педагогическая согласованность (цель, деятельность и оценивание соответствуют друг другу), точность содержания, удобство, доступность (WCAG: воспринимаемость, управляемость, понятность, надёжность), адаптивность к экранам (responsive), языки (узбекский, русский, английский) и соблюдение лицензий.",
        "Pedagogical alignment (goal, activity and assessment match), accuracy of content, usability, accessibility (WCAG: perceivable, operable, understandable, robust), responsiveness to different screens, languages (Uzbek, Russian, English) and compliance with licences."),
    },
    {
      heading: L("Infografika", "Инфографика", "Infographics"),
      body: L(
        "Infografika murakkab ma’lumot yoki jarayonni diagramma, ikonka va qisqa matn orqali tushuntiradi. Yaxshi infografika bitta savolga javob beradi, o‘qish yo‘nalishi aniq va manbasi ko‘rsatilgan bo‘ladi. U boshqa resurslarga – plakat, nashr yoki taqdimotga – ham kiritilishi mumkin.",
        "Инфографика объясняет сложные данные или процесс с помощью диаграмм, значков и краткого текста. Хорошая инфографика отвечает на один вопрос, имеет понятное направление чтения и указанный источник. Её можно включать в другие ресурсы – плакат, издание или презентацию.",
        "Infographics explain complex data or a process with charts, icons and short text. A good infographic answers one question, has a clear reading direction and a cited source. It can be embedded in other resources – a poster, a publication or a presentation."),
    },
    {
      heading: L("Platformalarni birlashtirish", "Интеграция платформ", "Integrating platforms"),
      body: L(
        "Misol: reja tuzish uchun aqlli xarita → tushuntirish uchun glog → to‘liq matn uchun Calameo nashri → bilimni baholash uchun viktorina. Har bir vosita bitta vazifani bajaradi; havolalar ularni yagona sahifada (masalan, o‘quv portali) birlashtiradi.",
        "Пример: интеллект-карта для планирования → глог для объяснения → издание в Calameo для полного текста → викторина для оценки знаний. Каждый инструмент решает одну задачу; ссылки объединяют их на одной странице (например, учебном портале).",
        "Example: a mind map for planning → a glog for explanation → a Calameo publication for the full text → a quiz for assessment. Each tool does one job; links tie them together on one page (for example a course portal)."),
    },
  ],
  concepts: [
    { term: L("WCAG", "WCAG", "WCAG"), definition: L("Veb-kontent mavjudligi bo‘yicha xalqaro ko‘rsatmalar.", "Международные рекомендации по доступности веб-контента.", "International guidelines for web content accessibility.") },
    { term: L("Responsive dizayn", "Адаптивный дизайн", "Responsive design"), definition: L("Sahifaning ekran o‘lchamiga moslashishi.", "Адаптация страницы под размер экрана.", "A page adapting to the screen size.") },
    { term: L("Pedagogik moslik", "Педагогическая согласованность", "Constructive alignment"), definition: L("Maqsad, faoliyat va baholashning o‘zaro mosligi.", "Согласованность цели, деятельности и оценивания.", "Match between goals, activities and assessment.") },
    { term: L("Creative Commons", "Creative Commons", "Creative Commons"), definition: L("Materialdan foydalanishni belgilovchi ochiq litsenziyalar oilasi.", "Семейство открытых лицензий на использование материалов.", "A family of open licences for using material.") },
  ],
  examples: [
    { title: L("Bir mavzu – to‘rt vosita", "Одна тема – четыре инструмента", "One topic – four tools"), text: L("“Web 2.0” mavzusi: aqlli xarita (reja), glog (taqdimot), Calameo (konspekt), viktorina (nazorat).", "Тема «Web 2.0»: интеллект-карта (план), глог (презентация), Calameo (конспект), викторина (контроль).", "Topic “Web 2.0”: mind map (plan), glog (presentation), Calameo (notes), quiz (check).") },
    { title: L("Resurs tekshiruvi", "Проверка ресурса", "A resource check"), text: L("Telefonda ochib ko‘ring, shriftni kattalashtiring, rasmlarda alt-matnni tekshiring, havolalarni sinang.", "Откройте на телефоне, увеличьте шрифт, проверьте альтернативный текст изображений, протестируйте ссылки.", "Open it on a phone, enlarge the font, check alt text on images and test the links.") },
  ],
  applications: LL(
    ["Fan bo‘yicha yagona o‘quv portali yaratish", "Mavjud resurslarni sifat jihatidan baholash", "Talabalarning yakuniy loyihasini rasmiylashtirish"],
    ["Создание единого учебного портала по дисциплине", "Оценка качества существующих ресурсов", "Оформление итогового студенческого проекта"],
    ["Building one learning portal for a course", "Evaluating the quality of existing resources", "Preparing a student final project"]),
  diagram: { kind: "layers", items: LL(["O‘quv maqsadlari", "Mazmun va faoliyat", "Interaktiv vositalar", "Mavjudlik va moslashuvchan dizayn", "Baholash va qayta aloqa"], ["Цели обучения", "Содержание и деятельность", "Интерактивные инструменты", "Доступность и адаптивный дизайн", "Оценка и обратная связь"], ["Learning objectives", "Content and activities", "Interactive tools", "Accessibility and responsive design", "Assessment and feedback"]), caption: L("Sifatli resurs qatlamlari", "Слои качественного ресурса", "Layers of a quality resource") },
  takeaways: LL(
    ["Vosita emas, o‘quv maqsadi birinchi o‘rinda turadi.", "Mavjudlik va moslashuvchanlik – ixtiyoriy emas, sifat shartidir.", "Platformalar bir-birini to‘ldirsin, takrorlamasin."],
    ["На первом месте цель обучения, а не инструмент.", "Доступность и адаптивность – не опция, а условие качества.", "Платформы должны дополнять друг друга, а не дублировать."],
    ["The learning goal comes first, not the tool.", "Accessibility and responsiveness are conditions of quality, not options.", "Platforms should complement each other, not duplicate."]),
  selfAssessment: LL(
    ["Resurs uchun maqsad–faoliyat–baholash zanjirini yozing.", "Infografikaning yaxshi va yomon namunasi o‘rtasidagi farq nimada?", "Sizning resursingizni ko‘zi ojiz talaba qanday ishlatadi?"],
    ["Составьте цепочку «цель – деятельность – оценивание» для ресурса.", "Чем хорошая инфографика отличается от плохой?", "Как вашим ресурсом сможет пользоваться незрячий студент?"],
    ["Write the goal–activity–assessment chain for a resource.", "What separates a good infographic from a poor one?", "How would a blind student use your resource?"]),
  resourceIds: ["res-wcag", "res-mdn-a11y", "res-webdev", "res-dronov"],
};

export const modules: Module[] = [m1, m2, m3, m4, m5, m6, m7, m8, m9, m10];
export const getModule = (id: string | undefined) => modules.find((m) => m.id === id);
