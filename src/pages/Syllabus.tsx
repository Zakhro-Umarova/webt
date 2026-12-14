
import { useTranslation } from "react-i18next";
import { FileText, Download, ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export default function Syllabus() {
  const { i18n } = useTranslation();

  const lang = i18n.language?.slice(0, 2) || "uz";

  const text = {
    uz: {
      title: "Fan sillabusi",
      subtitle: "WEBT5905 – Web-texnologiyalar fanining rasmiy sillabusi.",
      download: "PDF yuklab olish",
      open: "Yangi oynada ochish",
      note: "Ushbu hujjat fan bo‘yicha rasmiy o‘quv dasturini o‘z ichiga oladi."
    },
    ru: {
      title: "Силлабус дисциплины",
      subtitle: "Официальный силлабус дисциплины WEBT5905 – Веб-технологии.",
      download: "Скачать PDF",
      open: "Открыть в новом окне",
      note: "Документ содержит официальную учебную программу дисциплины."
    },
    en: {
      title: "Course Syllabus",
      subtitle: "Official syllabus for WEBT5905 – Web Technologies.",
      download: "Download PDF",
      open: "Open in new window",
      note: "This document contains the official course syllabus."
    }
  };

  const content = text[lang as keyof typeof text] || text.uz;
  const pdfUrl = `${import.meta.env.BASE_URL}documents/syllabus.pdf`;

  return (
    <div>
      <PageHeader
        title={content.title}
        subtitle={content.subtitle}
        icon={<FileText className="h-6 w-6" />}
      />

      <div className="mb-5 rounded-2xl border bg-card p-5">
        <p className="mb-4 text-sm text-muted-foreground">
          {content.note}
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href={pdfUrl}
            download="WEBT5905-Syllabus.pdf"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            <Download className="h-4 w-4" />
            {content.download}
          </a>

          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold hover:bg-muted"
          >
            <ExternalLink className="h-4 w-4" />
            {content.open}
          </a>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-card">
        <iframe
          src={pdfUrl}
          title="WEBT5905 Course Syllabus"
          className="h-[75vh] min-h-[500px] w-full"
        />
      </div>
    </div>
  );
}
