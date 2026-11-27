import { ArrowLeft, ArrowRight, ArrowUpRight, Award, BookOpen, Globe2, GraduationCap, Quote, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { useCmsSection } from "@/lib/use-cms";
import { useLanguage } from "@/lib/language-context";
import { useSEO } from "@/lib/use-seo";
import { getSafeMediaUrl } from "@/lib/safe-url";
import { PublicNavbar } from "@/components/public-navbar";
import { PublicFooter } from "@/components/public-footer";

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className={`flex items-center gap-3 font-mono-ui text-[10px] font-bold uppercase tracking-[0.2em] ${light ? "text-[#a9d5c8]" : "text-[#d35f46]"}`}>
      <span className={`h-px w-8 ${light ? "bg-[#a9d5c8]" : "bg-[#d35f46]"}`} />
      {children}
    </div>
  );
}

export default function FounderPage() {
  const { language, t } = useLanguage();
  const { data: founderCms } = useCmsSection("founder");

  const headerTitle =
    language === "id"
      ? founderCms?.headerTitle || "Pengalaman Nyata di Jerman sebagai Fondasi Pengajaran"
      : language === "de"
      ? "Eigene Ausbildung und 6 Jahre Deutschlanderfahrung als Fundament"
      : "Firsthand Ausbildung & 6 Years in Germany as Our Teaching Foundation";

  const headerSubtitle =
    language === "id"
      ? founderCms?.headerSubtitle ||
        "ICH LIEBE DEUTSCH MEDAN didirikan oleh alumni Pendidikan Bahasa Jerman UNIMED yang telah tinggal selama 6 tahun dan menyelesaikan Ausbildung di Jerman."
      : language === "de"
      ? "ICH LIEBE DEUTSCH MEDAN wurde von einer Absolventin der Deutschpädagogik (UNIMED) gegründet, die sechs Jahre in Deutschland gelebt und 2020 ihre Ausbildung sehr erfolgreich abgeschlossen hat."
      : "ICH LIEBE DEUTSCH MEDAN was founded by an UNIMED German Education graduate who lived in Germany for 6 years and completed her Ausbildung in 2020.";

  useSEO({
    title: `${founderCms?.name || t("hero.founder_link", "Profil Pendiri")} — ICH LIEBE DEUTSCH MEDAN`,
    description: headerSubtitle,
    canonicalPath: "/ueber-die-gruenderin",
    lang: language,
  });

  const safePhoto = getSafeMediaUrl(founderCms?.photoUrl);
  const safeQualImage = getSafeMediaUrl(founderCms?.qualificationImageUrl);

  const storyParagraphs: string[] =
    language === "id" && Array.isArray(founderCms?.storyParagraphs) && founderCms.storyParagraphs.length > 0
      ? founderCms.storyParagraphs
      : language === "de"
      ? [
          "Aufbauend auf dem Studium der Deutschpädagogik an der Universitas Negeri Medan (UNIMED) lebte die Gründerin von ICH LIEBE DEUTSCH MEDAN sechs Jahre lang in Deutschland.",
          "Während dieser Zeit absolvierte sie nicht nur theoretische Sprachstudien, sondern schloss im Jahr 2020 erfolgreich ihre eigene Ausbildung in Deutschland ab. Diese unmittelbare Praxis im deutschen Betriebsalltag prägt bis heute unseren Unterricht.",
          "In Medan Polonia wird diese Erfahrung in praxisnahes Sprachtraining übersetzt: Teilnehmende lernen nicht nur Grammatik für Prüfungen, sondern trainieren aktiv die Verständigung am Arbeitsplatz, Zuverlässigkeit und das selbstständige Leben in Deutschland.",
        ]
      : [
          "Building on her Bachelor's degree in German Language Education at Universitas Negeri Medan (UNIMED), the founder of ICH LIEBE DEUTSCH MEDAN spent six years living and working in Germany.",
          "During her stay, she completed a full German Ausbildung in 2020 with distinction, gaining firsthand insight into what German training companies expect and where Indonesian trainees need early support.",
          "At our institute in Medan Polonia, that experience directly shapes our curriculum: learners go beyond textbook grammar to master spoken workplace communication, punctuality, and everyday independence.",
        ];

  const highlights = [
    {
      icon: GraduationCap,
      label: t("founder.education_label", "Latar Belakang Pendidikan"),
      value:
        language === "id"
          ? founderCms?.education || "Sarjana Pendidikan Bahasa Jerman – UNIMED"
          : language === "de"
          ? "Bachelor of German Education – Universitas Negeri Medan (UNIMED)"
          : "Bachelor of German Education – Universitas Negeri Medan (UNIMED)",
    },
    {
      icon: Globe2,
      label: t("founder.experience_label", "Pengalaman di Jerman"),
      value:
        language === "id"
          ? founderCms?.germanyExperience || "6 Tahun Pengalaman Tinggal & Bekerja di Jerman"
          : language === "de"
          ? "6 Jahre Lebens- und Arbeitserfahrung in Deutschland"
          : "6 Years of Living & Working in Germany",
    },
    {
      icon: Award,
      label: t("founder.achievement_label", "Kualifikasi Ausbildung"),
      value:
        language === "id"
          ? founderCms?.ausbildungAchievement || "Lulus Ausbildung di Jerman (2020) dengan Predikat Sangat Memuaskan"
          : language === "de"
          ? "Abschluss Ausbildung in Deutschland (2020) mit sehr gutem Ergebnis"
          : "Completed German Ausbildung (2020) with Distinction",
    },
    {
      icon: BookOpen,
      label: t("founder.focus_label", "Fokus Pengajaran"),
      value:
        language === "id"
          ? founderCms?.teachingFocus || "Bahasa Jerman A1–B2, Kosakata Kerja & Budaya Jerman"
          : language === "de"
          ? "Deutsch A1–B2, Fachvokabular & Arbeitskultur-Vorbereitung"
          : "German A1–B2, Workplace Vocabulary & Cultural Prep",
    },
  ];

  const visionQuote =
    language === "id" && founderCms?.visionQuote
      ? founderCms.visionQuote
      : "“Deutsch lernen. Deutschland verstehen. Zukunft gestalten.”";

  return (
    <div className="min-h-[100dvh] overflow-hidden bg-[#f5eee3] text-[#173d3a]">
      <PublicNavbar activeRoute="/ueber-die-gruenderin" />

      <main>
        <section className="mx-auto grid max-w-[1240px] gap-14 px-5 pb-20 pt-14 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-8 lg:pb-24 lg:pt-20">
          <div>
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#77918b] hover:text-[#d35f46]"
            >
              <ArrowLeft size={14} /> {t("common.back_home", "Kembali ke beranda")}
            </Link>
            <SectionLabel>
              {language === "id"
                ? founderCms?.headerEyebrow || "Profil Pendiri & Pengajar"
                : language === "de"
                ? "Über die Gründerin"
                : "About the Founder"}
            </SectionLabel>
            <h1 className="mt-6 font-['Fraunces'] text-4xl font-medium leading-[.96] tracking-[-0.06em] sm:text-6xl">
              {headerTitle}
            </h1>
            <p className="mt-6 max-w-xl text-[16px] leading-8 text-[#55736b] sm:text-[17px]">
              {headerSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/fuer-unternehmen"
                className="inline-flex items-center gap-2 rounded-full bg-[#d35f46] px-5 py-3.5 font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-[5px_5px_0_#173d3a] transition-all hover:-translate-y-1"
              >
                {t("founder.cta_b2b", "Informasi Untuk Perusahaan")} <ArrowUpRight size={15} />
              </Link>
              <Link
                href="/kandidaten"
                className="inline-flex items-center gap-2 rounded-full border border-[#173d3a] px-5 py-3.5 font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#173d3a] hover:bg-[#173d3a] hover:text-[#f5eee3]"
              >
                {t("founder.cta_candidates", "Lihat Profil Kandidat")} <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="relative">
            {safePhoto ? (
              <div className="overflow-hidden rounded-[1.8rem] border-2 border-[#173d3a] bg-[#f4c76b] shadow-[8px_8px_0_#173d3a]">
                <img
                  src={safePhoto}
                  alt={founderCms?.photoAlt || founderCms?.name || "Founder ICH LIEBE DEUTSCH MEDAN"}
                  referrerPolicy="no-referrer"
                  className="aspect-[4/4.3] w-full object-cover"
                />
              </div>
            ) : (
              <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[1.8rem] border-2 border-[#173d3a] bg-[#f4c76b] p-8 shadow-[8px_8px_0_#173d3a]">
                <div className="absolute -right-14 -top-16 h-52 w-52 rounded-full border-[26px] border-[#d35f46]/70" />
                <div className="absolute -bottom-16 -left-14 h-44 w-44 rounded-full bg-[#9ccabc]/80" />
                <div className="relative z-10 flex items-center justify-between">
                  <span className="rounded-full border border-[#173d3a] bg-[#f5eee3] px-3 py-1 font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#173d3a]">
                    ILD MEDAN
                  </span>
                  <Sparkles size={22} className="text-[#d35f46]" />
                </div>
                <div className="relative z-10 mt-14">
                  <div className="grid h-24 w-24 place-items-center rounded-full border-2 border-[#173d3a] bg-[#173d3a] font-['Fraunces'] text-3xl font-semibold text-[#f4c76b]">
                    ILD
                  </div>
                  <p className="mt-6 font-['Fraunces'] text-3xl font-semibold leading-tight text-[#173d3a]">
                    {founderCms?.name || "Pendiri ICH LIEBE DEUTSCH MEDAN"}
                  </p>
                  <p className="mt-2 font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#4f6b64]">
                    {founderCms?.role || "UNIMED · 6 Jahre Deutschland · Ausbildung 2020"}
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="border-y border-[#173d3a]/15 bg-[#e7f0e9] px-5 py-14 lg:px-8">
          <div className="mx-auto grid max-w-[1240px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h) => {
              const Icon = h.icon;
              return (
                <div key={h.label} className="rounded-[1.3rem] border border-[#173d3a]/15 bg-[#f5eee3] p-6">
                  <Icon size={22} className="text-[#d35f46]" />
                  <p className="mt-4 font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#829891]">
                    {h.label}
                  </p>
                  <p className="mt-2 font-['Fraunces'] text-lg font-semibold leading-snug text-[#173d3a]">{h.value}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mx-auto grid max-w-[1240px] gap-12 px-5 py-20 lg:grid-cols-[1.15fr_.85fr] lg:px-8 lg:py-24">
          <div>
            <SectionLabel>{t("founder.story_heading", "Latar Belakang & Prinsip Pengajaran")}</SectionLabel>
            <div className="mt-6 space-y-5 text-[16px] leading-8 text-[#486961]">
              {storyParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {(founderCms?.qualificationNote || safeQualImage) && (
              <div className="mt-10 rounded-[1.4rem] border border-[#173d3a]/15 bg-white p-6">
                <h2 className="font-['Fraunces'] text-xl font-semibold text-[#173d3a]">
                  {t("founder.qualification_heading", "Bukti Kualifikasi & Sertifikasi")}
                </h2>
                {founderCms?.qualificationNote && (
                  <p className="mt-2 text-sm leading-6 text-[#55736b]">{founderCms.qualificationNote}</p>
                )}
                {safeQualImage && (
                  <img
                    src={safeQualImage}
                    alt="Qualification"
                    referrerPolicy="no-referrer"
                    className="mt-4 max-h-80 rounded-xl border border-[#173d3a]/15 object-contain"
                  />
                )}
              </div>
            )}
          </div>

          <div className="rounded-[1.6rem] bg-[#173d3a] p-8 text-[#f5eee3]">
            <Quote size={34} className="text-[#f4c76b]" strokeWidth={1.3} />
            <blockquote className="mt-6 font-['Fraunces'] text-2xl font-medium leading-snug sm:text-3xl">
              {visionQuote}
            </blockquote>
            <p className="mt-6 font-mono-ui text-[10px] font-bold uppercase tracking-[0.15em] text-[#a9c5bb]">
              {founderCms?.role || "Gründerin & Leiterin · ICH LIEBE DEUTSCH MEDAN"}
            </p>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
