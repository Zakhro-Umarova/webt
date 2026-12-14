import { L, LL } from "@/utils/i18nContent";

/** Facts from the official syllabus (section 1). */
export const course = {
  code: "WEBT5905",
  ects: 5,
  totalHours: 150,
  semester: 9,
  lectures: 8,
  practical: 8,
  laboratory: 8,
  independent: 126,
  formats: 3,
  direction: "60110600",
};

/** Learning outcomes (TN1–TN15) condensed into eight themes. */
export const outcomes = LL(
  [
    "Web-texnologiyalar va ularning tasnifi haqida tushunchaga ega bo‘lish (TN1–TN2)",
    "Web 1.0, 2.0, 3.0 va 4.0 imkoniyatlarini farqlash (TN2)",
    "Ta’limiy resurs yaratish platformalarini tanish (TN3, TN6)",
    "Interaktiv topshiriqlar yaratish (TN4, TN10)",
    "Intellektual bilim kartasini tuzish (TN5, TN11)",
    "Infografika yaratish (TN7, TN13)",
    "Virtual plakat yaratish (TN8, TN14)",
    "Slayd shou yaratish va ulardan foydalanish (TN9, TN15)",
  ],
  [
    "Иметь представление о веб-технологиях и их классификации (TN1–TN2)",
    "Различать возможности Web 1.0, 2.0, 3.0 и 4.0 (TN2)",
    "Знать платформы создания образовательных ресурсов (TN3, TN6)",
    "Создавать интерактивные задания (TN4, TN10)",
    "Строить интеллектуальные карты знаний (TN5, TN11)",
    "Создавать инфографику (TN7, TN13)",
    "Создавать виртуальные плакаты (TN8, TN14)",
    "Создавать слайд-шоу и использовать их (TN9, TN15)",
  ],
  [
    "Understand web technologies and how they are classified (TN1–TN2)",
    "Tell apart the possibilities of Web 1.0, 2.0, 3.0 and 4.0 (TN2)",
    "Know platforms for creating educational resources (TN3, TN6)",
    "Create interactive tasks (TN4, TN10)",
    "Build intellectual knowledge maps (TN5, TN11)",
    "Create infographics (TN7, TN13)",
    "Create virtual posters (TN8, TN14)",
    "Create and use slide shows (TN9, TN15)",
  ],
);

/** Lecture / practical / laboratory plan from section 5 of the syllabus (2 hours each). */
export const syllabusPlan = {
  lectures: [
    { code: "M1", moduleId: "module-1", title: L("Web texnologiyalar haqida tushuncha", "Понятие о веб-технологиях", "Introduction to web technologies") },
    { code: "M2", moduleId: "module-2", title: L("Web 1.0, 2.0 texnologiyalar va ularning imkoniyatlari", "Технологии Web 1.0, 2.0 и их возможности", "Web 1.0 and 2.0 technologies and their possibilities") },
    { code: "M3", moduleId: "module-3", title: L("Web 3.0, 4.0 texnologiyalar va ularning imkoniyatlari", "Технологии Web 3.0, 4.0 и их возможности", "Web 3.0 and 4.0 technologies and their possibilities") },
    { code: "M4", moduleId: "module-5", title: L("Web texnologiyalarning yaratish imkoniyatlari", "Возможности веб-технологий для создания ресурсов", "Creative possibilities of web technologies") },
  ],
  practical: [
    { code: "A1", moduleId: "module-6", title: L("Web 2.0 yordamida aqlli bilim kartasi yaratish", "Создание интеллект-карты средствами Web 2.0", "Creating a mind map with Web 2.0 services") },
    { code: "A2", moduleId: "module-7", title: L("Interaktiv multimedia vositalarini yaratish", "Создание интерактивных мультимедийных средств", "Creating interactive multimedia") },
    { code: "A3", moduleId: "module-8", title: L("Virtual plakat yaratish (Glogster)", "Создание виртуального плаката (Glogster)", "Creating a virtual poster (Glogster)") },
    { code: "A4", moduleId: "module-9", title: L("Interaktiv nashrlar yaratish platformalari (Calameo.com)", "Платформы интерактивных изданий (Calameo.com)", "Interactive publication platforms (Calameo.com)") },
  ],
  labs: [
    { code: "L1", moduleId: "module-6", title: L("Web 2.0 yordamida aqlli bilim kartasi yaratish", "Создание интеллект-карты средствами Web 2.0", "Creating a mind map with Web 2.0 services") },
    { code: "L2", moduleId: "module-7", title: L("Interaktiv multimedia vositalarini yaratish", "Создание интерактивных мультимедийных средств", "Creating interactive multimedia") },
    { code: "L3", moduleId: "module-8", title: L("Virtual plakat yaratish (Glogster)", "Создание виртуального плаката (Glogster)", "Creating a virtual poster (Glogster)") },
    { code: "L4", moduleId: "module-9", title: L("Interaktiv nashrlar yaratish platformalari (Calameo.com)", "Платформы интерактивных изданий (Calameo.com)", "Interactive publication platforms (Calameo.com)") },
  ],
};
