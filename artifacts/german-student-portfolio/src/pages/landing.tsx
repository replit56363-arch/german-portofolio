import { useState, useMemo } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  Globe2,
  GraduationCap,
  Handshake,
  HeartPulse,
  Quote,
  ShieldCheck,
  Sparkles,
  Truck,
  UsersRound,
  UtensilsCrossed,
} from "lucide-react";
import { Link } from "wouter";
import { useGetSiteContent, getGetSiteContentQueryKey } from "@workspace/api-client-react";
import { useCmsSection } from "@/lib/use-cms";
import { useLanguage } from "@/lib/language-context";
import { useSEO } from "@/lib/use-seo";
import { getLocalizedArticle } from "@/lib/news-translations";
import { getSafeHref, getSafeMediaUrl, isExternalHref } from "@/lib/safe-url";
import { PublicNavbar } from "@/components/public-navbar";
import { PublicFooter } from "@/components/public-footer";
import { AlumniHero } from "@/components/alumni-hero";
import { InfiniteLogoSlider } from "@/components/infinite-logo-slider";

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className={`flex items-center gap-3 font-mono-ui text-[10px] font-bold uppercase tracking-[0.2em] ${light ? "text-[#a9d5c8]" : "text-[#d35f46]"}`}>
      <span className={`h-px w-8 ${light ? "bg-[#a9d5c8]" : "bg-[#d35f46]"}`} />
      {children}
    </div>
  );
}

export default function Landing() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { language, t } = useLanguage();
  const contentQuery = useGetSiteContent({ query: { queryKey: getGetSiteContentQueryKey() } });
  const { data: homeCms } = useCmsSection("home");
  const { data: newsCms } = useCmsSection("news");

  useSEO({
    title: t("hero.title", homeCms?.title || "ICH LIEBE DEUTSCH MEDAN — Kursus Bahasa Jerman & Persiapan Kandidat Ausbildung"),
    description: t(
      "hero.description",
      homeCms?.description ||
        "Kursus bahasa Jerman A1–B2 di Medan Polonia dan mitra persiapan kandidat Ausbildung bagi perusahaan di Jerman."
    ),
    canonicalPath: "/",
    lang: language,
  });

  const rawNewsList =
    newsCms?.items && Array.isArray(newsCms.items) && newsCms.items.length > 0
      ? newsCms.items.filter((it: any) => it.published !== false).slice(0, 3)
      : [
          {
            id: 1,
            date: "04 SEP 2024",
            category: "Program",
            tag: "Program",
            title: "Mengenal 5 Program Kursus & Jalur Ke Jerman di Ich Liebe Deutsch Medan",
            tone: "coral",
          },
          {
            id: 2,
            date: "20 AGU 2024",
            category: "Ausbildung",
            tag: "Ausbildung",
            title: "Pelatihan Khusus Kosakata Profesi bagi Pemegang Kontrak Kerja (Ausbildungsvertrag)",
            tone: "sea",
          },
        ];

  const newsList = useMemo(() => {
    return rawNewsList.map((item: any) => getLocalizedArticle(item, language));
  }, [rawNewsList, language]);

  const b2bSection = homeCms?.b2bSection || {};
  const b2bSectors = useMemo(() => {
    const defaultSectors = [
      {
        id: 1,
        field: "Pflege",
        icon: HeartPulse,
        title: "Pflege",
        description:
          language === "id"
            ? "Klinik, panti lansia, & layanan kesehatan (persiapan B1/B2 termasuk kosakata keperawatan)."
            : language === "en"
            ? "Hospitals, senior care homes, and outpatient services (B1/B2 prep including nursing terminology)."
            : "Seniorenheime, Kliniken und ambulante Dienste (B1/B2 Vorbereitung inkl. Pflegevokabular).",
      },
      {
        id: 2,
        field: "Hotel und Gastronomie",
        icon: UtensilsCrossed,
        title: "Hotel & Gastronomie",
        description:
          language === "id"
            ? "Perhotelan, restoran, dan dapur dengan latihan komunikasi layanan & instruksi kerja."
            : language === "en"
            ? "Hotel management, restaurant, and kitchen with practical service and teamwork communication."
            : "Hotelfach, Restaurant und Küche mit praxisnahem Kommunikations- und Servicetraining.",
      },
      {
        id: 3,
        field: "Logistik",
        icon: Truck,
        title: "Logistik",
        description:
          language === "id"
            ? "Pergudangan dan logistik dengan fokus instruksi kerja, keselamatan, dan ketepatan waktu."
            : language === "en"
            ? "Warehouse logistics focused on work instructions, safety protocols, and reliability."
            : "Fachkräfte für Lagerlogistik mit Fokus auf Arbeitsanweisungen, Sicherheit und Zuverlässigkeit.",
      },
      {
        id: 4,
        field: "Andere",
        icon: Building2,
        title: language === "id" ? "Bidang Lainnya" : language === "en" ? "Other Trades" : "Weitere Berufe",
        description:
          language === "id"
            ? "Teknik, mekatronika, handwerk, dan administrasi sesuai kebutuhan perusahaan."
            : language === "en"
            ? "Technical trades, mechatronics, crafts, and commercial apprenticeships upon request."
            : "Technik, Handwerk, Mechatronik und kaufmännische Ausbildungsberufe nach Bedarf.",
      },
    ];

    if (language === "id" && Array.isArray(b2bSection.sectors) && b2bSection.sectors.length > 0) {
      return b2bSection.sectors.map((sec: any, idx: number) => ({
        ...defaultSectors[idx % defaultSectors.length],
        ...sec,
        icon: defaultSectors[idx % defaultSectors.length].icon,
        field: defaultSectors[idx % defaultSectors.length].field,
      }));
    }
    return defaultSectors;
  }, [b2bSection.sectors, language]);

  const serviceCards = useMemo(() => {
    const defaults = [
      {
        number: "01",
        icon: UsersRound,
        title: t("programs.card1_title", "1. Ausbildung"),
        text: t("programs.card1_desc", "Sekolah kejuruan (Berufsschule) digabung praktik kerja di perusahaan Jerman dengan uang saku bulanan. Durasi 2–3,5 tahun (Perawat, Gastro, Logistik, Teknik, Bisnis)."),
        accent: "sea",
      },
      {
        number: "02",
        icon: Handshake,
        title: t("programs.card2_title", "2. Au Pair"),
        text: t("programs.card2_desc", "Program pertukaran budaya tinggal bersama keluarga Jerman (Host Family). Mendapat uang saku, kamar pribadi, makan gratis, dan kursus bahasa Jerman."),
        accent: "coral",
      },
      {
        number: "03",
        icon: Sparkles,
        title: t("programs.card3_title", "3. FSJ / BFD"),
        text: t("programs.card3_desc", "Freiwilliges Soziales Jahr / Bundesfreiwilligendienst: program sukarelawan sosial 1 tahun di rumah sakit, panti sosial, atau TK dengan uang saku."),
        accent: "butter",
      },
      {
        number: "04",
        icon: ShieldCheck,
        title: t("programs.card4_title", "4. G to G Perawat"),
        text: t("programs.card4_desc", "Persiapan bahasa Jerman bagi tenaga kesehatan dan perawat yang berencana mengikuti program kerja sama antar pemerintah Indonesia – Jerman."),
        accent: "ink",
      },
      {
        number: "05",
        icon: Globe2,
        title: t("programs.card5_title", "5. Kuliah / Studium"),
        text: t("programs.card5_desc", "Persiapan bahasa Jerman (B2/C1) bagi calon mahasiswa universitas atau Studienkolleg di Jerman."),
        accent: "lavender",
      },
    ];

    if (language === "id" && Array.isArray(homeCms?.programCards) && homeCms.programCards.length > 0) {
      return homeCms.programCards.map((c: any, idx: number) => ({
        number: c.number || `0${idx + 1}`,
        icon: defaults[idx % defaults.length].icon,
        title: c.title,
        text: c.text,
        accent: c.accent || defaults[idx % defaults.length].accent,
      }));
    }
    return defaults;
  }, [homeCms?.programCards, language, t]);

  const processSteps = useMemo(() => {
    const defaults = [
      { number: t("approach.step1_num", "01"), title: t("approach.step1_title", "Konsultasi Awal & Pemetaan"), text: t("approach.step1_text", "Menganalisis minat, latar belakang pendidikan, usia, dan memilih jalur persiapan yang paling tepat.") },
      { number: t("approach.step2_num", "02"), title: t("approach.step2_title", "Kursus Bahasa Jerman Intensif (A1–B2)"), text: t("approach.step2_text", "Pelatihan bahasa terarah A1–B2 dan persiapan menghadapi ujian bahasa yang diakui (Goethe-Zertifikat, telc), dipandu oleh lulusan UNIMED.") },
      { number: t("approach.step3_num", "03"), title: t("approach.step3_title", "Berkas Lamaran & Latihan Wawancara"), text: t("approach.step3_text", "Penyusunan Lebenslauf standar Jerman, Anschreiben, serta simulasi wawancara online bersama perusahaan di Jerman.") },
      { number: t("approach.step4_num", "04"), title: t("approach.step4_title", "Pendampingan Kontrak & Persiapan Visa"), text: t("approach.step4_text", "Pendampingan persiapan dokumen kontrak (Ausbildungsvertrag) dan pengajuan visa. Keputusan akhir berada di tangan otoritas Jerman.") },
      { number: t("approach.step5_num", "05"), title: t("approach.step5_title", "Pembekalan Budaya & Kemandirian"), text: t("approach.step5_text", "Pembekalan etos kerja Jerman, komunikasi di tempat kerja, dan adaptasi hidup mandiri.") },
    ];

    if (language === "id" && Array.isArray(homeCms?.processSteps) && homeCms.processSteps.length > 0) {
      return homeCms.processSteps.map((st: any, idx: number) => ({
        number: st.number || `0${idx + 1}`,
        title: st.title,
        text: st.text,
      }));
    }
    return defaults;
  }, [homeCms?.processSteps, language, t]);

  const visibleHomeStats = useMemo(() => {
    if (!Array.isArray(homeCms?.stats)) return [];
    return homeCms.stats.filter((st: any) => st && st.visible !== false);
  }, [homeCms?.stats]);

  const currentFaqs = [
    [t("faq.q1"), t("faq.a1")],
    [t("faq.q2"), t("faq.a2")],
    [t("faq.q3"), t("faq.a3")],
    [t("faq.q4"), t("faq.a4")],
  ];

  const quoteText =
    language !== "id"
      ? t("quote.text")
      : homeCms?.quoteText ||
        contentQuery.data?.trustText ||
        "“Belajar bahasa Jerman bukan sekadar menguasai tata bahasa, melainkan bekal penting untuk berkomunikasi, beradaptasi, dan mandiri di masyarakat Jerman.”";
  const quoteAuthor =
    language !== "id"
      ? t("quote.author")
      : homeCms?.quoteAuthor || "— Pendiri ICH LIEBE DEUTSCH MEDAN (UNIMED & Ausbildung 2020)";
  const ctaTitle =
    language !== "id" ? t("cta_banner.title") : homeCms?.ctaTitle || "Siap Melangkah atau Mencari Kandidat?";
  const ctaSubtitle =
    language !== "id"
      ? t("cta_banner.subtitle")
      : homeCms?.ctaSubtitle ||
        "Calon siswa dan perusahaan Jerman dapat menghubungi tim kami di Medan Polonia untuk konsultasi kursus maupun kebutuhan kandidat Ausbildung.";
  const ctaButtonText =
    language !== "id" ? t("cta_banner.button") : homeCms?.ctaButtonText || "Hubungi WhatsApp Kami";
  const ctaButtonHref = getSafeHref(homeCms?.ctaButtonHref, "https://wa.me/6282127324453");
  const licenseBadge = (homeCms?.legalLicenseNumber || "").trim();

  const navTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-[100dvh] overflow-hidden bg-[#f5eee3] text-[#173d3a] selection:bg-[#f4c76b] selection:text-[#173d3a]">
      <style>{`
        @keyframes landing-rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes landing-drift { from { opacity: 0; transform: translateX(12px) rotate(2deg); } to { opacity: 1; transform: translateX(0) rotate(2deg); } }
        .landing-rise { animation: landing-rise .7s cubic-bezier(.22,.8,.24,1) both; }
        .landing-rise-2 { animation: landing-rise .7s .12s cubic-bezier(.22,.8,.24,1) both; }
        .landing-rise-3 { animation: landing-rise .7s .22s cubic-bezier(.22,.8,.24,1) both; }
        .landing-drift { animation: landing-drift .8s .18s cubic-bezier(.22,.8,.24,1) both; }
        @media (prefers-reduced-motion: reduce) { .landing-rise,.landing-rise-2,.landing-rise-3,.landing-drift { animation: none; } }
      `}</style>

      <PublicNavbar activeRoute="/" />

      <main id="top">
        <AlumniHero onScrollToApproach={() => navTo("cara-kerja")} />

        <InfiniteLogoSlider />

        {/* B2B Section for German Companies */}
        <section className="border-b border-[#173d3a]/15 bg-[#e7f0e9] px-5 py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-[1240px]">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <SectionLabel>
                  {language !== "id"
                    ? t("b2b_home.eyebrow")
                    : b2bSection.eyebrow || "Für deutsche Ausbildungsbetriebe"}
                </SectionLabel>
                <h2 className="mt-5 font-['Fraunces'] text-3xl font-medium leading-[.96] tracking-[-0.06em] text-[#173d3a] sm:text-5xl">
                  {language !== "id"
                    ? t("b2b_home.title")
                    : b2bSection.title || "Kandidaten aus Medan – sprachlich und kulturell vorbereitet"}
                </h2>
                <p className="mt-5 max-w-xl text-[15px] leading-7 text-[#486961]">
                  {language !== "id"
                    ? t("b2b_home.subtitle")
                    : b2bSection.subtitle ||
                      "Anda perusahaan Jerman yang mencari calon Auszubildende untuk Pflege, Hotel & Gastronomie, atau Logistik? Peserta kami belajar bahasa Jerman intensif hingga B1/B2 dan dilatih etos kerja serta simulasi wawancara online."}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={getSafeHref(b2bSection.ctaHref, "/kandidaten")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#173d3a] px-5 py-3.5 font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#f5eee3] transition-colors hover:bg-[#d35f46]"
                >
                  {language !== "id" ? t("b2b_home.cta") : b2bSection.ctaText || "Lihat Profil Kandidat"}
                  <ArrowRight size={15} />
                </Link>
                <Link
                  href={getSafeHref(b2bSection.secondaryCtaHref, "/fuer-unternehmen")}
                  className="inline-flex items-center gap-2 rounded-full border border-[#173d3a] px-5 py-3.5 font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#173d3a] transition-colors hover:bg-[#173d3a] hover:text-[#f5eee3]"
                >
                  {language !== "id" ? t("b2b_home.secondary_cta") : b2bSection.secondaryCtaText || "Info Untuk Perusahaan"}
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {b2bSectors.map((sec: any) => {
                const SectorIcon = sec.icon || Building2;
                return (
                  <Link
                    key={sec.id || sec.title}
                    href={`/kandidaten?field=${encodeURIComponent(sec.field || "Pflege")}`}
                    className="group flex flex-col justify-between rounded-[1.4rem] border border-[#173d3a]/15 bg-[#f5eee3] p-6 transition-all hover:-translate-y-1 hover:border-[#d35f46]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#e7f0e9] text-[#d35f46]">
                          <SectorIcon size={20} />
                        </div>
                        <ArrowUpRight size={17} className="text-[#829891] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d35f46]" />
                      </div>
                      <h3 className="mt-6 font-['Fraunces'] text-2xl font-semibold leading-tight text-[#173d3a] group-hover:text-[#d35f46]">
                        {sec.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-6 text-[#66817a]">{sec.description}</p>
                    </div>
                  </Link>
                );
              })}
            </div>

            {visibleHomeStats.length > 0 && (
              <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {visibleHomeStats.map((st: any) => (
                  <div
                    key={st.id || st.number || st.label}
                    className="rounded-2xl border border-[#173d3a]/10 bg-white/75 px-5 py-4"
                  >
                    <p className="font-['Fraunces'] text-2xl font-semibold text-[#173d3a]">{st.value}</p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#d35f46]">{st.label}</p>
                    {st.detail && <p className="mt-1 text-xs text-[#66817a]">{st.detail}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="cara-kerja" className="mx-auto grid max-w-[1240px] gap-14 px-5 py-24 lg:grid-cols-[.8fr_1.2fr] lg:px-8 lg:py-32">
          <div>
            <SectionLabel>{t("approach.eyebrow", homeCms?.introLabel || "Persiapan Terstruktur")}</SectionLabel>
            <h2 className="mt-6 max-w-md font-['Fraunces'] text-3xl font-medium leading-[.98] tracking-[-.065em] text-[#173d3a] sm:text-5xl lg:text-6xl">
              {t("approach.title", homeCms?.introTitle || "Kami mempersiapkan bahasa, etos kerja, dan kesiapan wawancara.")}
            </h2>
            <p className="mt-7 max-w-sm text-[15px] leading-7 text-[#66817a]">
              {t(
                "approach.text",
                homeCms?.introText ||
                  "Pindah ke Jerman untuk Ausbildung, Au Pair, atau Kuliah adalah keputusan besar bagi peserta maupun perusahaan penerima. Karena itu setiap tahap dibuat transparan dan terstruktur."
              )}
            </p>
            <button
              type="button"
              onClick={() => navTo("layanan")}
              className="mt-8 inline-flex items-center gap-2 border-b border-[#d35f46] pb-2 font-mono-ui text-[10px] font-bold uppercase tracking-[0.16em] text-[#d35f46]"
            >
              {t("common.see_all_services", "Lihat semua program")} <ArrowRight size={14} />
            </button>
          </div>
          <div className="grid gap-0 border-t border-[#173d3a]/20">
            {processSteps.map((step: any) => (
              <div key={step.number} className="group grid gap-5 border-b border-[#173d3a]/20 py-6 sm:grid-cols-[58px_1fr] sm:items-start">
                <span className="font-mono-ui text-[11px] font-bold text-[#d35f46]">{step.number}</span>
                <div className="grid gap-2 sm:grid-cols-[.58fr_1fr] sm:gap-8">
                  <h3 className="font-['Fraunces'] text-[28px] font-semibold leading-none tracking-[-0.04em] text-[#173d3a] transition-colors group-hover:text-[#d35f46]">
                    {step.title}
                  </h3>
                  <p className="max-w-md text-sm leading-6 text-[#66817a]">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="layanan" className="bg-[#173d3a] px-5 py-24 text-[#f5eee3] lg:px-8 lg:py-32">
          <div className="mx-auto max-w-[1240px]">
            <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
              <div>
                <SectionLabel light>{t("programs.eyebrow", "5 Program Kursus & Jalur Ke Jerman")}</SectionLabel>
                <h2 className="mt-6 max-w-3xl font-['Fraunces'] text-3xl font-medium leading-[.94] tracking-[-0.065em] sm:text-5xl lg:text-7xl">
                  {t("programs.title", "Terencana dengan matang di Medan, siap beradaptasi di Jerman.")}
                </h2>
              </div>
              <p className="max-w-xs text-sm leading-6 text-[#a9c5bb]">
                {t("programs.subtitle", "Kursus bahasa Jerman di Medan Polonia untuk membangun kompetensi bahasa dan kesiapan budaya kerja.")}
              </p>
            </div>
            <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {serviceCards.map((card: any) => {
                const Icon = typeof card.icon === "function" ? card.icon : UsersRound;
                const backgrounds: Record<string, string> = {
                  sea: "bg-[#9ccabc] text-[#173d3a]",
                  coral: "bg-[#d86d50] text-[#fff8ee]",
                  butter: "bg-[#f4c76b] text-[#173d3a]",
                  ink: "bg-[#244f4a] text-[#f5eee3]",
                  lavender: "bg-[#c6c8dc] text-[#173d3a]",
                  sand: "bg-[#e7d1bd] text-[#173d3a]",
                };
                return (
                  <article
                    key={card.number + card.title}
                    className={`group flex min-h-[270px] flex-col justify-between rounded-[1.3rem] p-6 transition-transform duration-300 hover:-translate-y-2 ${backgrounds[card.accent] || backgrounds.sea}`}
                  >
                    <div className="flex items-start justify-between">
                      <Icon size={25} strokeWidth={1.7} />
                      <span className="font-mono-ui text-[10px] font-bold opacity-60">{card.number}</span>
                    </div>
                    <div>
                      <h3 className="max-w-[260px] font-['Fraunces'] text-[27px] font-semibold leading-[1.02] tracking-[-0.04em]">
                        {card.title}
                      </h3>
                      <p className="mt-4 max-w-[320px] text-[13px] leading-6 opacity-85">{card.text}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1240px] gap-12 px-5 py-24 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-8 lg:py-32">
          <div className="relative min-h-[440px] overflow-hidden rounded-[1.8rem] bg-[#f4c76b] p-7 sm:p-10">
            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[34px] border-[#d35f46]/80" />
            <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full border-[34px] border-[#9ccabc]/90" />
            <div className="relative z-10">
              <SectionLabel>{t("portfolio_highlight.eyebrow", "Kesiapan Kandidat")}</SectionLabel>
              <div className="mt-20 max-w-sm">
                <p className="font-['Fraunces'] text-3xl font-medium leading-[.95] tracking-[-0.06em] text-[#173d3a] sm:text-5xl">
                  {t("portfolio_highlight.title", "Tinjau profil kandidat sebelum wawancara.")}
                </p>
                <p className="mt-6 max-w-xs text-sm leading-6 text-[#4f6b64]">
                  {t(
                    "portfolio_highlight.description",
                    "Profil kandidat menampilkan status sertifikat bahasa vs kelas berjalan secara jujur, latar belakang pendidikan, dan kesiapan wawancara — hanya atas persetujuan peserta."
                  )}
                </p>
              </div>
              <div className="mt-12 flex flex-wrap gap-2">
                {[
                  t("portfolio_highlight.pill_lang", "Target Bahasa B1/B2"),
                  t("portfolio_highlight.pill_exp", "Fokus Bidang"),
                  t("portfolio_highlight.pill_mot", "Motivasi Terarah"),
                  t("portfolio_highlight.pill_readiness", "Siap Wawancara Online"),
                ].map((label) => (
                  <span
                    key={label}
                    className="rounded-full border border-[#173d3a]/25 px-3 py-1.5 font-mono-ui text-[9px] font-bold uppercase tracking-[0.1em] text-[#315c54]"
                  >
                    {label}
                  </span>
                ))}
              </div>
              <Link
                href="/kandidaten"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#173d3a] px-5 py-3 font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#f5eee3] transition-colors hover:bg-[#d35f46]"
              >
                {t("common.see_portfolio", "Lihat Profil Kandidat")} <ArrowRight size={14} />
              </Link>
            </div>
          </div>
          <div>
            <SectionLabel>{t("employer_sec.eyebrow", "Kerja Sama Perusahaan Jerman")}</SectionLabel>
            <h2 className="mt-6 max-w-lg font-['Fraunces'] text-3xl font-medium leading-[.98] tracking-[-0.065em] text-[#173d3a] sm:text-5xl">
              {t("employer_sec.title", "Kandidat yang dipersiapkan secara jujur — tanpa janji kosong.")}
            </h2>
            <p className="mt-7 max-w-md text-[15px] leading-7 text-[#66817a]">
              {t(
                "employer_sec.description",
                "Kami membekali peserta di Medan dengan komunikasi bahasa Jerman serta pemahaman budaya kerja sehingga proses wawancara dan adaptasi di perusahaan Anda berjalan lebih lancar."
              )}
            </p>
            <div className="mt-9 space-y-4 border-t border-[#173d3a]/20 pt-5">
              {[
                t("employer_sec.check1", "Transparansi jelas antara sertifikat bahasa resmi & kelas berjalan"),
                t("employer_sec.check2", "Pelatihan ketepatan waktu, tanggung jawab, dan simulasi wawancara online"),
                t("employer_sec.check3", "Profil kandidat dipublikasikan hanya berdasarkan persetujuan tertulis"),
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm font-semibold text-[#315c54]">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#e7f0e9] text-[#d35f46]">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  {item}
                </div>
              ))}
            </div>
            <Link
              href="/fuer-unternehmen"
              className="mt-9 inline-flex items-center gap-2 rounded-full border border-[#173d3a] px-5 py-3 font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#173d3a] transition-colors hover:bg-[#173d3a] hover:text-[#f5eee3]"
              data-testid="link-landing-catalog"
            >
              {t("employer_sec.cta", "Informasi Untuk Perusahaan")} <ArrowUpRight size={15} />
            </Link>
          </div>
        </section>

        <section className="border-y border-[#173d3a]/15 bg-[#e7f0e9] px-5 py-20 lg:px-8 lg:py-24">
          <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[.75fr_1.25fr]">
            <div>
              <SectionLabel>{t("quote.eyebrow", "Filosofi Pendiri")}</SectionLabel>
              <Quote className="mt-8 text-[#d35f46]" size={38} strokeWidth={1.2} />
              <blockquote className="mt-5 max-w-sm font-['Fraunces'] text-3xl font-medium leading-[1.08] tracking-[-0.045em] text-[#173d3a]">
                {quoteText}
              </blockquote>
              <p className="mt-6 font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#66817a]">{quoteAuthor}</p>
              <Link
                href="/ueber-die-gruenderin"
                className="mt-6 inline-flex items-center gap-2 border-b border-[#173d3a]/40 pb-1 font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#173d3a] hover:border-[#d35f46] hover:text-[#d35f46]"
              >
                {t("hero.founder_link", "Profil Pendiri")} <ArrowRight size={13} />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.3rem] bg-[#f5eee3] p-6 sm:translate-y-8">
                <GraduationCap className="text-[#d35f46]" size={24} />
                <p className="mt-14 font-['Fraunces'] text-3xl font-semibold leading-[.95] tracking-[-0.04em] text-[#173d3a]">
                  {t("quote.box1_title", "Persiapan Ujian Diakui")}
                </p>
                <p className="mt-4 text-sm leading-6 text-[#66817a]">
                  {t(
                    "quote.box1_text",
                    "Pembelajaran terarah 4 keterampilan bahasa untuk persiapan ujian sertifikasi (Goethe-Zertifikat, telc)."
                  )}
                </p>
                {licenseBadge && (
                  <p className="mt-4 inline-block rounded-full border border-[#173d3a]/20 bg-white px-3 py-1 font-mono-ui text-[10px] font-bold text-[#173d3a]">
                    {licenseBadge}
                  </p>
                )}
              </div>
              <div className="rounded-[1.3rem] bg-[#d35f46] p-6 text-[#fff8ee]">
                <Sparkles size={24} />
                <p className="mt-14 font-['Fraunces'] text-3xl font-semibold leading-[.95] tracking-[-0.04em]">
                  {t("quote.box2_title", "Pengalaman Nyata di Jerman")}
                </p>
                <p className="mt-4 text-sm leading-6 text-[#f7d5c5]">
                  {t(
                    "quote.box2_text",
                    "Dipimpin langsung oleh pendiri lulusan UNIMED yang tinggal 6 tahun dan menyelesaikan Ausbildung tahun 2020 di Jerman."
                  )}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="kabar" className="mx-auto max-w-[1240px] px-5 py-24 lg:px-8 lg:py-32">
          <div className="flex items-end justify-between gap-5">
            <div>
              <SectionLabel>{t("news_sec.eyebrow", "Kabar Terkini")}</SectionLabel>
              <h2 className="mt-5 font-['Fraunces'] text-3xl font-medium leading-none tracking-[-0.065em] text-[#173d3a] sm:text-5xl">
                {t("news_sec.title", "Catatan dan informasi penting seputar bahasa Jerman & Ausbildung.")}
              </h2>
            </div>
            <Link
              href="/berita"
              className="hidden items-center gap-2 font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#d35f46] sm:flex"
            >
              {t("news_sec.see_all", "Buka semua kabar")} <ArrowRight size={15} />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {newsList.map((update: any) => {
              const safeImg = getSafeMediaUrl(update.imageUrl);
              return (
                <Link key={update.id || update.title} href={`/berita/${update.id || 1}`} className="group block">
                  {safeImg ? (
                    <div className="relative aspect-[1.24] overflow-hidden rounded-[1.2rem] border-2 border-[#173d3a] bg-[#173d3a]">
                      <img
                        src={safeImg}
                        alt={update.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#173d3a]/60 via-transparent to-transparent" />
                      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[#f5eee3]">
                        <span className="rounded-full bg-[#173d3a]/80 px-3 py-1.5 font-mono-ui text-[9px] font-bold uppercase tracking-[0.12em] backdrop-blur-sm">
                          {update.category || update.tag || "Kabar"}
                        </span>
                        <ArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={24} />
                      </div>
                    </div>
                  ) : (
                    <div
                      className={`relative aspect-[1.24] overflow-hidden rounded-[1.2rem] ${
                        update.tone === "coral"
                          ? "bg-[#d86d50]"
                          : update.tone === "sea"
                          ? "bg-[#9ccabc]"
                          : "bg-[#f4c76b]"
                      }`}
                    >
                      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(135deg,transparent_45%,#173d3a_46%,#173d3a_49%,transparent_50%)] [background-size:30px_30px]" />
                      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                        <span className="rounded-full bg-[#f5eee3]/85 px-3 py-1.5 font-mono-ui text-[9px] font-bold uppercase tracking-[0.12em] text-[#173d3a]">
                          {update.category || update.tag || "Kabar"}
                        </span>
                        <ArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={24} />
                      </div>
                    </div>
                  )}
                  <div className="mt-5 flex items-center gap-3 font-mono-ui text-[9px] font-bold uppercase tracking-[0.13em] text-[#829891]">
                    <CalendarDays size={13} />
                    {update.date}
                  </div>
                  <h3 className="mt-3 max-w-sm font-['Fraunces'] text-2xl font-semibold leading-[1.02] tracking-[-0.04em] text-[#173d3a] transition-colors group-hover:text-[#d35f46]">
                    {update.title}
                  </h3>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mx-auto grid max-w-[1240px] gap-16 px-5 pb-24 lg:grid-cols-[.9fr_1.1fr] lg:px-8 lg:pb-32">
          <div>
            <SectionLabel>{t("faq.eyebrow", "Pertanyaan yang Sering Muncul")}</SectionLabel>
            <h2 className="mt-6 max-w-md font-['Fraunces'] text-3xl font-medium leading-[.95] tracking-[-0.065em] text-[#173d3a] sm:text-5xl">
              {t("faq.title", "Mari mulai dari apa yang ingin Anda ketahui.")}
            </h2>
          </div>
          <div className="border-t border-[#173d3a]/20">
            {currentFaqs.map(([question, answer], index) => (
              <div key={question} className="border-b border-[#173d3a]/20">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex w-full items-center justify-between gap-5 py-5 text-left"
                >
                  <span className="font-['Fraunces'] text-xl font-semibold tracking-[-0.035em] text-[#173d3a] sm:text-2xl">
                    {question}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-[#d35f46] transition-transform ${openFaq === index ? "rotate-180" : ""}`}
                  />
                </button>
                {openFaq === index && <p className="max-w-xl pb-6 pr-4 text-sm leading-6 text-[#66817a] sm:pr-10">{answer}</p>}
              </div>
            ))}
          </div>
        </section>

        <section className="relative mx-5 mb-10 overflow-hidden rounded-[1.8rem] bg-[#d35f46] px-6 py-16 text-[#fff8ee] sm:px-12 lg:mx-auto lg:max-w-[1240px] lg:px-20 lg:py-20">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border-[44px] border-[#f4c76b]/70" />
          <div className="absolute -bottom-28 right-[28%] h-56 w-56 rounded-full border-[28px] border-[#173d3a]/15" />
          <div className="relative z-10 max-w-2xl">
            <SectionLabel light>{t("cta_banner.eyebrow", "Langkah Berikutnya")}</SectionLabel>
            <h2 className="mt-6 font-['Fraunces'] text-3xl font-medium leading-[.94] tracking-[-0.065em] sm:text-5xl lg:text-7xl">
              {ctaTitle}
            </h2>
            <p className="mt-6 max-w-lg text-[15px] leading-7 text-[#f9d6c9]">{ctaSubtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={ctaButtonHref}
                target={isExternalHref(ctaButtonHref) ? "_blank" : undefined}
                rel={isExternalHref(ctaButtonHref) ? "noreferrer" : undefined}
                className="inline-flex items-center gap-3 rounded-full bg-[#f5eee3] px-5 py-3.5 font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#173d3a] transition-transform hover:-translate-y-1"
                data-testid="link-landing-contact"
              >
                {ctaButtonText} <ArrowUpRight size={16} />
              </a>
              <Link
                href="/fuer-unternehmen"
                className="inline-flex items-center gap-2 rounded-full border border-[#fff8ee]/40 px-5 py-3.5 font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#fff8ee] transition-colors hover:bg-[#fff8ee]/10"
              >
                {t("hero.cta_b2b", "Untuk Perusahaan")} <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}