import { useState, useEffect, useCallback, useMemo } from "react";
import { Link } from "wouter";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Building2,
  ShieldCheck,
  Award,
} from "lucide-react";
import { useCmsSection } from "@/lib/use-cms";
import { useLanguage } from "@/lib/language-context";
import { getSafeHref, getSafeMediaUrl } from "@/lib/safe-url";

export interface HeroAlumnus {
  id: string | number;
  name: string;
  imageUrl: string;
  publicConsent?: boolean;
}

const defaultHeroAlumni: HeroAlumnus[] = [
  {
    id: 1,
    name: "Siti Rahmawati",
    imageUrl: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&q=80",
    publicConsent: true,
  },
  {
    id: 2,
    name: "Ahmad Fauzi",
    imageUrl: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
    publicConsent: true,
  },
  {
    id: 3,
    name: "Nadia Anggraini",
    imageUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&q=80",
    publicConsent: true,
  },
];

interface AlumniHeroProps {
  onScrollToApproach?: () => void;
}

export function AlumniHero({ onScrollToApproach }: AlumniHeroProps) {
  const { language, t } = useLanguage();
  const { data: homeCms } = useCmsSection("home");
  const { data: alumniCms } = useCmsSection("alumni");

  const alumniList: HeroAlumnus[] = useMemo(() => {
    if (alumniCms?.items && Array.isArray(alumniCms.items)) {
      const consented = alumniCms.items.filter((item: any) => item.publicConsent !== false);
      if (consented.length > 0) {
        return consented.map((item: any, idx: number) => ({
          id: item.id || idx + 1,
          name: item.name || `Alumni ${idx + 1}`,
          imageUrl: getSafeMediaUrl(item.imageUrl),
          publicConsent: item.publicConsent,
        }));
      }
      return [];
    }
    return defaultHeroAlumni;
  }, [alumniCms]);

  const visibleStats = useMemo(() => {
    if (Array.isArray(alumniCms?.stats)) {
      const filtered = alumniCms.stats.filter((st: any) => st.visible !== false);
      if (filtered.length > 0) {
        return filtered.slice(0, 3);
      }
    }
    return [
      {
        id: "st-1",
        value: "A1–B2",
        label: language === "de" ? "Sprachvorbereitung" : language === "en" ? "German Training" : "Kursus Bahasa",
      },
      {
        id: "st-2",
        value: language === "de" ? "5 Wege" : language === "en" ? "5 Pathways" : "5 Program",
        label: language === "de" ? "Vorbereitungswege" : language === "en" ? "Target Pathways" : "Jalur Ke Jerman",
      },
      {
        id: "st-3",
        value: language === "de" ? "6 Jahre" : language === "en" ? "6 Years" : "6 Tahun",
        label: language === "de" ? "Erfahrung in DE" : language === "en" ? "Experience in DE" : "Pengalaman di DE",
      },
    ];
  }, [alumniCms?.stats, language]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (currentIndex >= alumniList.length && alumniList.length > 0) {
      setCurrentIndex(0);
    }
  }, [alumniList.length, currentIndex]);

  useEffect(() => {
    if (isPaused || alumniList.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % alumniList.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused, alumniList.length]);

  const handleNext = useCallback(() => {
    if (alumniList.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % alumniList.length);
  }, [alumniList.length]);

  const handlePrev = useCallback(() => {
    if (alumniList.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + alumniList.length) % alumniList.length);
  }, [alumniList.length]);

  const handleImageError = (id: string | number) => {
    setFailedImages((prev) => ({ ...prev, [String(id)]: true }));
  };

  const activeAlumnus = alumniList[currentIndex] || alumniList[0] || null;

  const title =
    language !== "id"
      ? t("hero.title", homeCms?.title)
      : homeCms?.title ||
        "Kursus Bahasa Jerman di Medan – Mempersiapkan Kandidat yang Siap Berkomunikasi untuk Ausbildung di Jerman";

  const description =
    language !== "id"
      ? t("hero.description", homeCms?.description)
      : homeCms?.description ||
        "Belajar bahasa Jerman, memahami dunia kerja dan budaya Jerman, serta mempersiapkan kandidat secara terstruktur hingga level B1/B2 bersama pendiri lulusan UNIMED yang berpengalaman 6 tahun tinggal dan menyelesaikan Ausbildung di Jerman.";

  const primaryCta =
    language !== "id"
      ? t("hero.cta_wa", homeCms?.primaryCta)
      : homeCms?.primaryCta || "Konsultasi WhatsApp";

  const primaryCtaHref = getSafeHref(homeCms?.primaryCtaHref, "https://wa.me/6282127324453");
  const b2bCta = language !== "id" ? t("hero.cta_b2b") : homeCms?.b2bCtaText || "Kerja Sama Perusahaan";
  const b2bCtaHref = getSafeHref(homeCms?.b2bCtaHref, "/fuer-unternehmen");

  const eyebrow =
    language !== "id"
      ? t("hero.eyebrow", homeCms?.eyebrow)
      : homeCms?.eyebrow || "Lembaga Kursus Bahasa Jerman · Medan Polonia";

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  const getLocalizedStat = (st: any) => {
    if (language === "id") return { value: st.value, label: st.label };
    const val = (st.value || "").toLowerCase();
    if (val.includes("a1") || val.includes("b2")) {
      return {
        value: "A1–B2",
        label: language === "de" ? "Sprachvorbereitung" : "German Training",
      };
    }
    if (val.includes("5")) {
      return {
        value: language === "de" ? "5 Wege" : "5 Pathways",
        label: language === "de" ? "Vorbereitungsprogramme" : "Preparation Pathways",
      };
    }
    return { value: st.value, label: st.label };
  };

  return (
    <section className="relative mx-auto grid max-w-[1240px] gap-12 px-5 pb-20 pt-12 lg:grid-cols-[1.12fr_0.95fr] lg:items-center lg:gap-12 lg:px-8 lg:pb-24 lg:pt-16">
      <div className="pointer-events-none absolute -left-40 top-24 -z-0 h-96 w-96 rounded-full bg-[#e7d1bd]/60 blur-3xl" />
      <div className="pointer-events-none absolute right-10 top-1/2 -z-0 h-80 w-80 rounded-full bg-[#9ccabc]/25 blur-3xl" />

      {/* Left Column */}
      <div className="relative z-10">
        <div className="landing-rise flex items-center gap-3 font-mono-ui text-[10px] font-bold uppercase tracking-[0.2em] text-[#d35f46]">
          <span className="h-px w-8 bg-[#d35f46]" />
          <span>{eyebrow}</span>
        </div>

        <h1
          className="landing-rise-2 mt-5 max-w-2xl font-['Fraunces'] text-[clamp(1.95rem,3.6vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-[#173d3a]"
          data-testid="text-landing-title"
        >
          {title}
        </h1>

        <p
          className="landing-rise-3 mt-5 max-w-xl text-[15px] sm:text-[16px] leading-relaxed text-[#4f6f67]"
          data-testid="text-landing-description"
        >
          {description}
        </p>

        {/* Action buttons: WA + B2B + Candidates/Approach */}
        <div className="landing-rise-3 mt-7 flex flex-wrap items-center gap-3.5">
          <a
            href={primaryCtaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#d35f46] px-5 py-3 font-mono-ui text-[11px] font-bold uppercase tracking-[0.12em] text-[#fff8ee] shadow-[4px_4px_0_#173d3a] transition-all hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#173d3a]"
            data-testid="link-landing-primary-cta"
          >
            {primaryCta}
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

          <Link
            href={b2bCtaHref}
            className="group inline-flex items-center gap-2 rounded-full border-2 border-[#173d3a] bg-[#173d3a] px-5 py-2.5 font-mono-ui text-[11px] font-bold uppercase tracking-[0.12em] text-[#fff8ee] shadow-[4px_4px_0_#d35f46] transition-all hover:-translate-y-0.5"
            data-testid="link-landing-b2b-cta"
          >
            <Building2 size={14} className="text-[#f4c76b]" />
            <span>{b2bCta}</span>
            <ArrowUpRight
              size={14}
              className="text-[#f4c76b] transition-transform group-hover:translate-x-0.5"
            />
          </Link>

          <Link
            href="/kandidaten"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-[#173d3a] bg-[#f5eee3] px-4 py-2.5 font-mono-ui text-[11px] font-bold uppercase tracking-[0.12em] text-[#173d3a] transition-all hover:bg-[#e7f0e9]"
            data-testid="link-landing-candidates"
          >
            <span>{t("nav.candidates")}</span>
            <ArrowRight
              size={14}
              className="text-[#d35f46] transition-transform group-hover:translate-x-1"
            />
          </Link>

          {onScrollToApproach && (
            <button
              type="button"
              onClick={onScrollToApproach}
              className="inline-flex items-center gap-1 px-2 py-2 font-mono-ui text-[10px] font-bold uppercase tracking-[0.12em] text-[#55736b] transition-colors hover:text-[#d35f46]"
              data-testid="button-landing-secondary-cta"
            >
              {t("hero.cta_approach")} <ArrowDownRight size={14} />
            </button>
          )}
        </div>

        {/* Founder subtle trust badge + link */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#173d3a]/15 bg-[#fff8ee]/80 px-4 py-3.5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#173d3a] text-[#f4c76b]">
              <Award size={19} />
            </div>
            <div className="text-xs">
              <p className="font-bold text-[#173d3a]">
                {language === "de"
                  ? "Leitung: UNIMED-Absolventin · 6 Jahre Deutschland · Ausbildung 2020"
                  : language === "en"
                    ? "Led by UNIMED Graduate · 6 Years in Germany · Ausbildung 2020"
                    : "Pendiri: Lulusan UNIMED · 6 Tahun di Jerman · Lulus Ausbildung 2020"}
              </p>
              <p className="text-[11px] text-[#5b7871]">
                {language === "de"
                  ? "Deutschvorbereitung A1–B2, Bewerbungstraining & Arbeitskultur-Orientierung"
                  : language === "en"
                    ? "German training A1–B2, interview prep & workplace culture coaching"
                    : "Persiapan bahasa A1–B2, simulasi wawancara & budaya kerja Jerman"}
              </p>
            </div>
          </div>
          <Link
            href="/ueber-die-gruenderin"
            className="inline-flex items-center gap-1 font-mono-ui text-[10px] font-bold uppercase tracking-[0.12em] text-[#d35f46] hover:underline"
          >
            <span>{t("hero.founder_link")}</span>
            <ArrowRight size={12} />
          </Link>
        </div>

        {/* Verified Factual Highlights (respecting CMS visible !== false) */}
        {visibleStats.length > 0 && (
          <div className="mt-7 grid grid-cols-3 gap-2 sm:gap-4 border-t border-[#173d3a]/20 pt-5">
            {visibleStats.map((st: any, idx: number) => {
              const loc = getLocalizedStat(st);
              return (
                <div key={st.id || idx}>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck size={15} className="text-[#d35f46] shrink-0" />
                    <p className="font-mono-ui text-base sm:text-lg font-bold text-[#173d3a]">{loc.value}</p>
                  </div>
                  <p className="mt-1 text-[11px] sm:text-xs text-[#6b867e] leading-tight">
                    {loc.label}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Right Column: Alumni Spotlight Card (only consented items) */}
      <div
        className="landing-drift relative z-10 w-full"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        <div className="relative mx-auto w-full max-w-[440px]">
          {activeAlumnus ? (
            <>
              <div className="group relative aspect-[4/5] sm:aspect-[3/4] w-full overflow-hidden rounded-[2.2rem] border-2 border-[#173d3a] bg-[#173d3a] shadow-[14px_16px_0_#173d3a] transition-all duration-300">
                {activeAlumnus.imageUrl && !failedImages[String(activeAlumnus.id)] ? (
                  <img
                    src={activeAlumnus.imageUrl}
                    alt={activeAlumnus.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    onError={() => handleImageError(activeAlumnus.id)}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#173d3a] via-[#21534f] to-[#122e2b] p-6 text-center text-[#f5eee3]">
                    <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-[#f4c76b]/20 font-['Fraunces'] text-3xl font-bold text-[#f4c76b] ring-2 ring-[#f4c76b]/40">
                      {getInitials(activeAlumnus.name)}
                    </div>
                    <p className="font-['Fraunces'] text-2xl font-semibold">{activeAlumnus.name}</p>
                    <p className="mt-2 font-mono-ui text-xs text-[#a9d5c8]">
                      {language === "de" ? "Alumni-Dokumentation" : language === "en" ? "Alumni Documentation" : "Dokumentasi Alumni"}
                    </p>
                  </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e2422]/95 via-[#0e2422]/40 to-transparent" />

                <div className="absolute left-4 right-4 top-4 z-20 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-[#173d3a]/85 px-3 py-1 font-mono-ui text-[10px] font-semibold tracking-wider text-[#f4c76b] shadow-sm backdrop-blur-md">
                    <Sparkles size={12} className="text-[#f4c76b]" />
                    <span>
                      {language !== "id" ? "Alumni in Deutschland" : "Alumni di Jerman"}
                    </span>
                  </div>

                  {alumniList.length > 1 && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePrev();
                        }}
                        aria-label="Alumni Sebelumnya"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#173d3a]/80 text-white shadow-sm backdrop-blur-md transition-all hover:bg-[#d35f46] hover:scale-105 active:scale-95"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleNext();
                        }}
                        aria-label="Alumni Berikutnya"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#173d3a]/80 text-white shadow-sm backdrop-blur-md transition-all hover:bg-[#d35f46] hover:scale-105 active:scale-95"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  )}
                </div>

                <div className="absolute bottom-5 left-5 right-5 z-20 flex items-end justify-between border-t border-white/15 pt-3.5">
                  <div>
                    <p className="font-mono-ui text-[9px] font-bold uppercase tracking-[0.18em] text-[#a9d5c8]">
                      {language !== "id" ? "Alumni-Profil (mit Einwilligung)" : "Profil Alumni (Dengan Persetujuan)"}
                    </p>
                    <h3
                      className="font-['Fraunces'] text-2xl sm:text-3xl font-bold leading-tight text-[#fff8ee] drop-shadow-sm"
                      data-testid="text-active-alumni-name"
                    >
                      {activeAlumnus.name}
                    </h3>
                  </div>

                  <Link
                    href="/alumni"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f4c76b] text-[#173d3a] shadow-md transition-transform hover:scale-110"
                    title={activeAlumnus.name}
                  >
                    <ArrowUpRight size={20} />
                  </Link>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-3 sm:-left-6 z-30 max-w-[calc(100%-1.5rem)] rounded-2xl border-2 border-[#173d3a] bg-[#f5eee3] p-3 text-[#173d3a] shadow-[5px_6px_0_#173d3a]">
                <div className="flex items-center gap-2 font-mono-ui text-[9px] font-bold uppercase tracking-[0.14em] text-[#173d3a]">
                  <span className="flex h-2 w-2 rounded-full bg-[#34d399]" />
                  <span>
                    {language === "de"
                      ? "Dokumentation (mit Einwilligung)"
                      : language === "en"
                        ? "Shared With Consent"
                        : "Dokumentasi (Dengan Persetujuan)"}
                  </span>
                </div>
              </div>

              {alumniList.length > 1 && (
                <div className="mt-8 pt-2">
                  <div className="mb-2 flex items-center justify-between text-xs text-[#55736b]">
                    <span className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#66837c]">
                      {language !== "id" ? "Alumni auswählen" : "Pilih Alumni:"}
                    </span>
                    <span className="font-mono-ui text-[10px] font-semibold text-[#173d3a]">
                      {currentIndex + 1} / {alumniList.length}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-1 scrollbar-none">
                    {alumniList.map((item, idx) => {
                      const isActive = idx === currentIndex;
                      const hasError = failedImages[String(item.id)];
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setCurrentIndex(idx)}
                          className={`group flex shrink-0 items-center gap-2 rounded-xl border p-1.5 transition-all text-left ${
                            isActive
                              ? "border-[#173d3a] bg-[#173d3a] text-[#fff8ee] shadow-[3px_3px_0_#d35f46] scale-[1.02]"
                              : "border-[#173d3a]/20 bg-[#fff8ee]/80 text-[#173d3a] hover:border-[#173d3a]/60 hover:bg-[#fff8ee]"
                          }`}
                          title={item.name}
                        >
                          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg bg-[#173d3a]/20">
                            {item.imageUrl && !hasError ? (
                              <img
                                src={item.imageUrl}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                className="h-full w-full object-cover object-top"
                                onError={() => handleImageError(item.id)}
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center bg-[#173d3a] font-mono-ui text-[10px] font-bold text-[#f4c76b]">
                                {getInitials(item.name)}
                              </div>
                            )}
                          </div>
                          <span
                            className={`max-w-[85px] truncate font-mono-ui text-[11px] font-bold ${
                              isActive ? "text-[#fff8ee]" : "text-[#173d3a]"
                            }`}
                          >
                            {item.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-[2.2rem] border-2 border-[#173d3a] bg-[#173d3a] p-8 text-[#fff8ee] shadow-[14px_16px_0_#173d3a]">
              <p className="font-mono-ui text-[10px] uppercase tracking-[0.18em] text-[#f4c76b]">
                ICH LIEBE DEUTSCH MEDAN
              </p>
              <h3 className="mt-3 font-['Fraunces'] text-2xl font-semibold">
                {language === "de" ? "Deutschkurse & Ausbildungsvorbereitung" : "Kursus Bahasa & Persiapan Ausbildung"}
              </h3>
              <p className="mt-3 text-sm text-[#c6dcd5]">
                {language === "de"
                  ? "Entdecken Sie unsere vorbereiteten Bewerberprofile mit Einwilligung."
                  : "Lihat profil kandidat yang siap wawancara."}
              </p>
              <Link
                href="/kandidaten"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#f4c76b] px-4 py-2 font-mono-ui text-xs font-bold uppercase text-[#173d3a]"
              >
                <span>{t("nav.candidates")}</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
