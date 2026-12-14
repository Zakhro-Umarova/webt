
import { L } from "@/utils/i18nContent";
import type { Lang, T } from "@/types";
import type { VideoProvider } from "@/utils/video";

export interface VideoItem {
  id: string;
  title: T;
  description: T;
  moduleId: string;
  language: Lang;
  provider: VideoProvider;
  videoUrl: string;
  thumbnail: string;
  duration: string;
  sample?: boolean;
}

export const videos: VideoItem[] = [

  // MODULE 1 — Internet va Web asoslari
  {
    id: "web-101",
    moduleId: "module-1",
    language: "en",
    title: L(
      "Internet va Web: asosiy tushunchalar",
      "Интернет и Веб: основные понятия",
      "Internet and the Web: Basic Concepts"
    ),
    description: L(
      "Internet, World Wide Web, HTTP va mijoz-server aloqasi haqida video dars.",
      "Видеоурок об Интернете, Всемирной паутине, HTTP и взаимодействии клиента и сервера.",
      "An educational introduction to the Internet, World Wide Web, HTTP and client-server communication."
    ),
    provider: "youtube",
    videoUrl: "https://www.youtube.com/watch?v=wW2A5SZ3GkI",
    thumbnail: "/videos/thumbnails/web-101.jpg",
    duration: "--:--",
  },

  // MODULE 1 — Web tarixi
  {
    id: "web-102",
    moduleId: "module-1",
    language: "en",
    title: L(
      "Veb tarixi: Berners-Lidan bugungacha",
      "История Веба: от Бернерса-Ли до наших дней",
      "History of the Web: From Berners-Lee to Today"
    ),
    description: L(
      "1989-yilda World Wide Web yaratilishi va uning rivojlanish bosqichlari.",
      "Создание World Wide Web в 1989 году и основные этапы его развития.",
      "The invention of the World Wide Web in 1989 and its major stages of development."
    ),
    provider: "youtube",
    videoUrl: "https://www.youtube.com/watch?v=k0gvAyCubGQ",
    thumbnail: "/videos/thumbnails/web-102.jpg",
    duration: "03:00",
  },

  // MODULE 2 — Web 1.0 va Web 2.0
  {
    id: "web-201",
    moduleId: "module-2",
    language: "en",
    title: L(
      "Web 1.0 va Web 2.0: farqlar",
      "Web 1.0 и Web 2.0: различия",
      "Web 1.0 vs Web 2.0: Key Differences"
    ),
    description: L(
      "Statik veb-sahifalardan interaktiv va foydalanuvchilar hamkorligiga asoslangan platformalargacha.",
      "От статических веб-страниц к интерактивным платформам и пользовательскому взаимодействию.",
      "The evolution from static web pages to interactive platforms and user-generated content."
    ),
    provider: "youtube",
    videoUrl: "https://www.youtube.com/watch?v=YXFYkbQRgY4",
    thumbnail: "/videos/thumbnails/web-201.jpg",
    duration: "--:--",
  },

  // MODULE 3 — Semantik Web va Web 3.0
  {
    id: "web-301",
    moduleId: "module-3",
    language: "en",
    title: L(
      "Semantik Veb va Web 3.0",
      "Семантический Веб и Web 3.0",
      "Semantic Web and Web 3.0"
    ),
    description: L(
      "Web texnologiyalarining evolyutsiyasi, ma'lumotlarning o'zaro bog'lanishi va aqlli veb-muhit tushunchalari.",
      "Эволюция веб-технологий, взаимосвязанные данные и концепции интеллектуальной веб-среды.",
      "The evolution of web technologies, connected data and the concepts behind an intelligent web environment."
    ),
    provider: "youtube",
    videoUrl: "https://www.youtube.com/watch?v=RgUF9Ix73_4",
    thumbnail: "/videos/thumbnails/web-301.jpg",
    duration: "--:--",
  },

  // MODULE 4 — RIA va MVC
  {
    id: "web-401",
    moduleId: "module-4",
    language: "en",
    title: L(
      "RIA va MVC: amaliy arxitektura asoslari",
      "RIA и MVC: основы практической архитектуры",
      "RIA and MVC: Practical Architecture Fundamentals"
    ),
    description: L(
      "MVC arxitekturasining Model, View va Controller komponentlari hamda ularning veb-ilovalardagi vazifalari.",
      "Компоненты Model, View и Controller архитектуры MVC и их функции в веб-приложениях.",
      "Understanding the Model, View and Controller components and their roles in web application architecture."
    ),
    provider: "youtube",
    videoUrl: "https://www.youtube.com/watch?v=04xGE47faUY",
    thumbnail: "/videos/thumbnails/web-401.jpg",
    duration: "05:18",
  },

  // MODULE 5 — Interaktiv topshiriqlar va viktorinalar
  {
    id: "web-501",
    moduleId: "module-5",
    language: "en",
    title: L(
      "Interaktiv topshiriq va viktorina yaratish",
      "Создание интерактивных заданий и викторин",
      "Creating Interactive Tasks and Quizzes"
    ),
    description: L(
      "Google Forms yordamida test savollari, javoblar, ball tizimi va avtomatik baholashni tashkil etish.",
      "Создание тестов, настройка ответов, системы баллов и автоматического оценивания с помощью Google Forms.",
      "A practical tutorial on creating quizzes, configuring answers, assigning points and automatically evaluating responses in Google Forms."
    ),
    provider: "youtube",
    videoUrl: "https://www.youtube.com/watch?v=1y9pxHQRMp0",
    thumbnail: "/videos/thumbnails/web-501.jpg",
    duration: "09:18",
  },

  // MODULE 6 — MindMeister
  {
    id: "web-601",
    moduleId: "module-6",
    language: "en",
    title: L(
      "MindMeister: aqlli xarita yaratish (L1)",
      "MindMeister: создание интеллект-карты (L1)",
      "MindMeister: Creating a Mind Map (L1)"
    ),
    description: L(
      "MindMeister platformasida yangi aqliy xarita yaratish, mavzularni tarmoqlash va g'oyalarni vizual tashkil etish.",
      "Создание интеллект-карты в MindMeister, построение ветвей и визуальная организация идей.",
      "A practical introduction to creating mind maps, organizing branches and visually structuring ideas in MindMeister."
    ),
    provider: "youtube",
    videoUrl: "https://www.youtube.com/watch?v=6yISyepFqyA",
    thumbnail: "/videos/thumbnails/web-601.jpg",
    duration: "--:--",
  },

  // MODULE 7 — Slayd shou va multimedia
  {
    id: "web-701",
    moduleId: "module-7",
    language: "en",
    title: L(
      "Slayd shou va multimedia resurslar (L2)",
      "Слайд-шоу и мультимедийные ресурсы (L2)",
      "Slideshows and Multimedia Resources (L2)"
    ),
    description: L(
      "PowerPoint yordamida slaydlar yaratish, matn, rasm, audio, video, animatsiya va o'tish effektlaridan foydalanish.",
      "Создание слайдов в PowerPoint, работа с текстом, изображениями, аудио, видео, анимацией и эффектами перехода.",
      "A practical guide to creating presentations with text, images, audio, video, animations and transitions in PowerPoint."
    ),
    provider: "youtube",
    videoUrl: "https://www.youtube.com/watch?v=l5Ij7nUy9UQ",
    thumbnail: "/videos/thumbnails/web-701.jpg",
    duration: "20:28",
  },

  // MODULE 8 — Glogster
  {
    id: "web-801",
    moduleId: "module-8",
    language: "en",
    title: L(
      "Glogster: virtual multimedia plakat yaratish (L3)",
      "Glogster: создание виртуального мультимедийного плаката (L3)",
      "Glogster: Creating a Virtual Multimedia Poster (L3)"
    ),
    description: L(
      "Glogster yordamida matn, tasvir, video va havolalarni birlashtirgan interaktiv multimedia plakat yaratish.",
      "Создание интерактивного мультимедийного плаката с текстом, изображениями, видео и ссылками в Glogster.",
      "A practical demonstration of creating interactive multimedia posters with text, images, videos and hyperlinks in Glogster."
    ),
    provider: "youtube",
    videoUrl: "https://www.youtube.com/watch?v=8EtDBf4arb4",
    thumbnail: "/videos/thumbnails/web-801.jpg",
    duration: "--:--",
  },

  // MODULE 9 — Calameo
  {
    id: "web-901",
    moduleId: "module-9",
    language: "en",
    title: L(
      "Calameo: PDF dan elektron nashr (L4)",
      "Calameo: электронное издание из PDF (L4)",
      "Calameo: An E-publication from a PDF (L4)"
    ),
    description: L(
      "PDF ni yuklash, elektron nashr yaratish, uning ko'rinishini sozlash va ulashish.",
      "Загрузка PDF, создание электронного издания, настройка его внешнего вида и публикация.",
      "Uploading a PDF, creating an electronic publication, customizing its appearance and sharing it."
    ),
    provider: "youtube",
    videoUrl: "https://www.youtube.com/watch?v=CM6Qo8COG1s",
    thumbnail: "/videos/thumbnails/web-901.jpg",
    duration: "01:14",
  },

  // MODULE 10 — Raqamli resurs sifati va mavjudlik
  {
    id: "web-1001",
    moduleId: "module-10",
    language: "en",
    title: L(
      "Raqamli resurs sifati va mavjudlik",
      "Качество цифрового ресурса и доступность",
      "Digital Resource Quality and Accessibility"
    ),
    description: L(
      "WCAG standartlari, raqamli kontentning barcha foydalanuvchilar uchun qulayligi va POUR tamoyillari.",
      "Стандарты WCAG, доступность цифрового контента для всех пользователей и принципы POUR.",
      "Understanding WCAG standards, digital accessibility and the four POUR principles: perceivable, operable, understandable and robust."
    ),
    provider: "youtube",
    videoUrl: "https://www.youtube.com/watch?v=NuLujjopyuc",
    thumbnail: "/videos/thumbnails/web-1001.jpg",
    duration: "--:--",
  },

];

export const getVideo = (id: string | undefined) =>
  videos.find((v) => v.id === id);
