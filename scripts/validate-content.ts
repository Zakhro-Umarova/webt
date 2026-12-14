/**
 * Content validation – run with:  npm run validate
 * Checks that every text exists in uz/ru/en, that the data files are consistent
 * and that every translation key used in the code exists in all three UI dictionaries.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { modules } from "../src/data/modules";
import { tests } from "../src/data/tests";
import { scenarios } from "../src/data/scenarios";
import { caseStudies } from "../src/data/caseStudies";
import { assignments, categoryTemplates } from "../src/data/assignments";
import { videos } from "../src/data/videos";
import { resources } from "../src/data/resources";
import { course, outcomes, syllabusPlan } from "../src/data/course";
import uz from "../src/locales/uz";
import ru from "../src/locales/ru";
import en from "../src/locales/en";

const errors: string[] = [];
const err = (m: string) => errors.push(m);
const CYR = /[\u0400-\u04FF]/;

function checkLang(where: string, lang: string, text: string) {
  if (!text.trim()) err(`${where}.${lang} is empty`);
  if (/\blang\.(uz|ru|en)\b/.test(where)) return; // language names are written in their own language
  if (lang === "ru" && !CYR.test(text) && text.length > 45) err(`${where}.ru has no Cyrillic: ${text.slice(0, 40)}`);
  if (lang !== "ru" && CYR.test(text)) err(`${where}.${lang} contains Cyrillic: ${text.slice(0, 50)}`);
}

/** Walk any structure and verify trilingual leaves. */
function walk(value: unknown, path: string) {
  if (Array.isArray(value)) return value.forEach((v, i) => walk(v, `${path}[${i}]`));
  if (value && typeof value === "object") {
    const o = value as Record<string, unknown>;
    if ("uz" in o && "ru" in o && "en" in o && Object.keys(o).length === 3) {
      const [a, b, c] = [o.uz, o.ru, o.en];
      if (typeof a === "string") { (["uz", "ru", "en"] as const).forEach((l) => checkLang(path, l, o[l] as string)); return; }
      if (Array.isArray(a) && Array.isArray(b) && Array.isArray(c)) {
        if (a.length !== b.length || b.length !== c.length) err(`${path}: lists differ in length (${a.length}/${b.length}/${c.length})`);
        (["uz", "ru", "en"] as const).forEach((l) => (o[l] as string[]).forEach((s, i) => checkLang(`${path}.${l}[${i}]`, l, s)));
        return;
      }
    }
    Object.entries(o).forEach(([k, v]) => walk(v, `${path}.${k}`));
  }
}

const ids = (list: { id: string }[], name: string) => { const s = new Set(list.map((x) => x.id)); if (s.size !== list.length) err(`${name}: duplicate ids`); return s; };

// structure & counts
const moduleIds = ids(modules, "modules");
const resourceIds = ids(resources, "resources");
ids(tests, "tests"); ids(videos, "videos"); ids(scenarios, "scenarios"); ids(caseStudies, "cases"); ids(assignments, "assignments");

if (modules.length < 8) err("fewer than 8 modules");
if (tests.length < 50) err(`only ${tests.length} test questions (need ≥ 50)`);
if (scenarios.length < 8) err(`only ${scenarios.length} scenarios (need ≥ 8)`);
if (caseStudies.length < 10) err(`only ${caseStudies.length} case studies (need ≥ 10)`);
for (const lv of ["beginner", "intermediate", "advanced"]) if (!caseStudies.some((c) => c.level === lv)) err(`no ${lv} case`);
if (assignments.length !== 30) err(`assignments: ${assignments.length} ≠ 30`);
const hours = assignments.reduce((s, a) => s + a.hours, 0);
if (hours !== course.independent) err(`assignment hours ${hours} ≠ ${course.independent}`);
if (course.lectures + course.practical + course.laboratory + course.independent !== course.totalHours) err("course hours do not add up to 150");

modules.forEach((m) => {
  m.resourceIds.forEach((r) => !resourceIds.has(r) && err(`${m.id}: unknown resource ${r}`));
  if (m.theory.length < 3) err(`${m.id}: fewer than 3 theory sections`);
  if (m.selfAssessment.uz.length < 3) err(`${m.id}: fewer than 3 self-assessment questions`);
});
tests.forEach((q) => {
  if (!moduleIds.has(q.moduleId)) err(`${q.id}: unknown module`);
  if (!(q.correct >= 0 && q.correct <= 3)) err(`${q.id}: correct out of range`);
  (["uz", "ru", "en"] as const).forEach((l) => { if (q.options[l].length !== 4) err(`${q.id}.${l}: needs exactly 4 options`); if (new Set(q.options[l]).size !== 4) err(`${q.id}.${l}: duplicate options`); });
});
modules.forEach((m) => { if (tests.filter((q) => q.moduleId === m.id).length < 3) err(`${m.id}: fewer than 3 test questions`); });
videos.forEach((v) => !moduleIds.has(v.moduleId) && err(`${v.id}: unknown module`));
scenarios.forEach((s) => s.moduleIds.forEach((m) => !moduleIds.has(m) && err(`${s.id}: unknown module ${m}`)));
caseStudies.forEach((c) => c.moduleIds.forEach((m) => !moduleIds.has(m) && err(`${c.id}: unknown module ${m}`)));
assignments.forEach((a) => { if (!moduleIds.has(a.moduleId)) err(`${a.id}: unknown module`); if (!categoryTemplates[a.category]) err(`${a.id}: unknown category`); });
[...syllabusPlan.lectures, ...syllabusPlan.practical, ...syllabusPlan.labs].forEach((x) => !moduleIds.has(x.moduleId) && err(`syllabus ${x.code}: unknown module`));
resources.forEach((r) => { if (r.url && !/^https:\/\//.test(r.url)) err(`${r.id}: url must be https`); });

// trilingual completeness
walk(modules, "modules"); walk(tests, "tests"); walk(scenarios, "scenarios"); walk(caseStudies, "cases");
walk(assignments, "assignments"); walk(categoryTemplates, "categories"); walk(videos, "videos");
walk(resources, "resources"); walk(outcomes, "outcomes"); walk(syllabusPlan, "syllabusPlan");

// UI dictionaries: same keys, no Cyrillic in uz/en
const flat = (o: unknown, p = ""): string[] => o && typeof o === "object" ? Object.entries(o as object).flatMap(([k, v]) => flat(v, p ? `${p}.${k}` : k)) : [p];
const enKeys = new Set(flat(en));
for (const [name, d] of [["uz", uz], ["ru", ru]] as const) {
  const k = new Set(flat(d));
  enKeys.forEach((x) => !k.has(x) && err(`locale ${name}: missing key ${x}`));
  k.forEach((x) => !enKeys.has(x) && err(`locale ${name}: extra key ${x}`));
}
const get = (o: any, p: string): unknown => p.split(".").reduce((a, k) => a?.[k], o);
for (const [name, d] of [["uz", uz], ["ru", ru], ["en", en]] as const) {
  flat(d).forEach((k) => { const v = get(d, k); if (typeof v === "string") checkLang(`locale ${name}.${k}`, name, v.replace(/\{\{\w+\}\}/g, "x")); });
}

// every translation key used in the source must exist
const files: string[] = [];
(function scan(dir: string) { for (const f of readdirSync(dir)) { const p = join(dir, f); statSync(p).isDirectory() ? scan(p) : /\.tsx?$/.test(f) && files.push(p); } })("src");
const used = new Set<string>();
for (const f of files) {
  const src = readFileSync(f, "utf8");
  for (const m of src.matchAll(/\bt\(\s*"([\w.]+)"/g)) used.add(m[1]);
  for (const m of src.matchAll(/\bt\(\s*`([\w.]+)\.\$\{/g)) {
    const prefix = m[1]; const obj = get(en, prefix);
    if (!obj || typeof obj !== "object") err(`dynamic key prefix ${prefix} does not exist`);
  }
}
used.forEach((k) => typeof get(en, k) !== "string" && err(`missing translation key in code: ${k}`));

// dynamic sets must be complete
for (const l of ["uz", "ru", "en"]) { if (!(l in en.lang)) err(`lang.${l} missing`); }
(["youtube", "vimeo", "mp4", "local"] as const).forEach((p) => !en.videos.provider[p] && err(`provider label ${p}`));
Object.keys(categoryTemplates).forEach((c) => !(c in en.assignments.category) && err(`category label ${c}`));
(["all", "book", "article", "documentation", "platform", "tutorial", "reference"]).forEach((x) => !(x in en.resources.type) && err(`resource type label ${x}`));

if (errors.length) { console.error(`✖ ${errors.length} problem(s):\n` + errors.map((e) => " - " + e).join("\n")); process.exit(1); }
const pos = [0, 1, 2, 3].map((i) => tests.filter((q) => q.correct === i).length);
console.log(`✔ content OK: ${modules.length} modules, ${tests.length} questions (correct-answer positions A–D: ${pos.join("/")}), ${scenarios.length} scenarios, ${caseStudies.length} cases, ${assignments.length} assignments (${hours} h), ${videos.length} videos, ${resources.length} resources, ${used.size} UI keys checked`);
