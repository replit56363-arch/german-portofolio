import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileCheck,
  GraduationCap,
  Info,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Video,
} from "lucide-react";
import type { PublicStudent } from "@workspace/api-client-react";
import { PublicNavbar } from "@/components/public-navbar";
import { PublicFooter } from "@/components/public-footer";
import { useLanguage } from "@/lib/language-context";
import { useSEO } from "@/lib/use-seo";
import { getSafeHref, getSafeMediaUrl } from "@/lib/safe-url";

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 font-mono-ui text-[10px] font-bold uppercase tracking-[0.2em] ${
        light ? "text-[#a9d5c8]" : "text-[#d35f46]"
      }`}
    >
      <span className={`h-px w-8 ${light ? "bg-[#a9d5c8]" : "bg-[#d35f46]"}`} />
      {children}
    </div>
  );
}

export default function CandidateDetail() {
  const params = useParams<{ id: string }>();
  const rawId = params.id || "";
  const { language, t } = useLanguage();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [rawId]);

  const {
    data: student,
    isLoading,
    isError,
  } = useQuery<PublicStudent>({
    queryKey: ["/api/public/students", rawId],
    enabled: Boolean(rawId),
    retry: false,
    queryFn: async () => {
      const res = await fetch(`/api/public/students/${encodeURIComponent(rawId)}`);
      if (!res.ok) {
        throw new Error("Kandidatenprofil nicht gefunden");
      }
      return res.json();
    },
  });

  useSEO({
    title: student
      ? `${student.publicCode} · ${student.displayName} — Bewerberprofil | ICH LIEBE DEUTSCH MEDAN`
      : `Bewerberprofil — ICH LIEBE DEUTSCH MEDAN`,
    description: student
      ? `${student.displayName} (${student.ausbildungField || "Ausbildung"}, Deutsch ${student.level}) — Vorbereitetes Bewerberprofil von ICH LIEBE DEUTSCH MEDAN.`
      : "Vorbereitetes Bewerberprofil für deutsche Ausbildungsbetriebe.",
    canonicalPath: `/kandidaten/${encodeURIComponent(rawId)}`,
    lang: language,
  });

  const fallbackText =
    language === "de" ? "Nach Absprache" : language === "en" ? "Upon request" : "Sesuai kesepakatan";

  const isPflegeCandidate = (s: PublicStudent) => {
    const text = `${s.ausbildungField || ""} ${s.desiredProfession || ""}`.toLowerCase();
    return text.includes("pflege") || text.includes("perawat") || text.includes("nurs");
  };

  const renderCertificateBadge = (s: PublicStudent) => {
    if (s.hasOfficialCertificate) {
      const certLabel = `${t("candidates.badge_certified", "Zertifikat")} ${s.certificateType || ""} ${
        s.certificateLevel || s.level
      }`.trim();
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#a9c5bb]/30 bg-[#244f4a] px-3 py-1.5 font-mono-ui text-[10px] font-bold text-[#f5eee3]">
          <Award size={13} className="text-[#f4c76b]" />
          {certLabel}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f4c76b]/60 bg-[#f4c76b]/20 px-3 py-1.5 font-mono-ui text-[10px] font-bold text-[#f4c76b]">
        <Clock size={13} />
        {s.level} {t("candidates.badge_in_prep", "in Vorbereitung")}
      </span>
    );
  };

  return (
    <div className="min-h-[100dvh] w-full flex flex-col bg-[#f5eee3] text-[#173d3a] selection:bg-[#f4c76b] selection:text-[#173d3a]">
      <PublicNavbar activeRoute="/kandidaten" />

      {isLoading ? (
        <main className="w-full flex-1">
          <div className="w-full bg-[#173d3a] px-5 py-14 sm:px-8 lg:px-14">
            <div className="h-6 w-48 animate-pulse rounded bg-white/15" />
            <div className="mt-6 h-12 w-96 max-w-full animate-pulse rounded bg-white/15" />
          </div>
          <div className="w-full px-5 py-10 sm:px-8 lg:px-14">
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-44 animate-pulse rounded-2xl border border-[#173d3a]/10 bg-white/70" />
              ))}
            </div>
          </div>
        </main>
      ) : isError || !student ? (
        <main className="w-full flex-1 flex items-center justify-center px-5 py-20 sm:px-8">
          <div className="w-full max-w-xl rounded-[1.8rem] border border-[#173d3a]/15 bg-white p-10 text-center shadow-sm">
            <SectionLabel>{t("candidates.eyebrow", "Bewerberprofil")}</SectionLabel>
            <h1 className="mt-5 font-['Fraunces'] text-3xl font-semibold text-[#173d3a] sm:text-4xl">
              {language === "de"
                ? "Kandidatenprofil nicht verfügbar"
                : language === "en"
                ? "Candidate profile not available"
                : "Profil kandidat tidak tersedia"}
            </h1>
            <p className="mt-3 text-sm leading-6 text-[#66817a]">
              {language === "de"
                ? "Dieses Profil existiert nicht oder wurde noch nicht für die öffentliche Ansicht freigegeben."
                : language === "en"
                ? "This profile does not exist or has not been approved for public display."
                : "Profil ini tidak ditemukan atau belum memiliki persetujuan tampil di halaman publik."}
            </p>
            <Link
              href="/kandidaten"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#173d3a] px-6 py-3 font-mono-ui text-[11px] font-bold uppercase tracking-wider text-[#f5eee3] transition-colors hover:bg-[#d35f46]"
            >
              <ArrowLeft size={14} />
              {language === "de"
                ? "Zurück zu allen Kandidaten"
                : language === "en"
                ? "Back to all candidates"
                : "Kembali ke daftar kandidat"}
            </Link>
          </div>
        </main>
      ) : (
        <main className="w-full flex-1 flex flex-col">
          {/* Full-Width Hero Header */}
          <section className="w-full border-b border-[#173d3a]/15 bg-[#173d3a] px-5 pb-12 pt-8 text-[#f5eee3] sm:px-8 lg:px-14 lg:pb-16 lg:pt-12">
            <div className="w-full">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                <Link
                  href="/kandidaten"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#cbe0d8] transition-colors hover:border-[#f4c76b] hover:text-white"
                >
                  <ArrowLeft size={14} />
                  {language === "de"
                    ? "Zurück zur Kandidatenübersicht"
                    : language === "en"
                    ? "Back to Candidates Overview"
                    : "Kembali ke Daftar Kandidat"}
                </Link>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#244f4a] px-3 py-1 font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#a9d5c8]">
                    {student.publicCode}
                  </span>
                  <span className="rounded-full bg-[#f4c76b] px-3 py-1 font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#173d3a]">
                    Deutsch {student.level}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                  {getSafeMediaUrl(student.photoUrl) ? (
                    <img
                      src={getSafeMediaUrl(student.photoUrl)}
                      alt={student.displayName}
                      referrerPolicy="no-referrer"
                      className="h-24 w-24 shrink-0 rounded-3xl border-2 border-[#f4c76b] object-cover shadow-lg sm:h-28 sm:w-28"
                    />
                  ) : (
                    <div className="grid h-24 w-24 shrink-0 place-items-center rounded-3xl border-2 border-[#f4c76b] bg-[#d35f46] font-['Fraunces'] text-3xl font-semibold text-[#fff8ee] shadow-lg sm:h-28 sm:w-28">
                      {student.initials}
                    </div>
                  )}

                  <div>
                    <SectionLabel light>
                      {t("candidates.modal_title", "Bewerberprofil – Ausbildung in Deutschland")}
                    </SectionLabel>
                    <h1 className="mt-3 font-['Fraunces'] text-4xl font-medium leading-[1] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
                      {student.displayName}
                    </h1>
                    <p className="mt-2.5 text-base font-medium text-[#cbe0d8]">
                      {student.ausbildungField || "Ausbildung"}
                      {student.desiredProfession ? ` · ${student.desiredProfession}` : ""}
                      {student.cohort ? ` · ${student.cohort}` : ""}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      {renderCertificateBadge(student)}
                      {student.onlineInterviewAvailable && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-mono-ui text-[10px] font-bold text-[#f5eee3]">
                          <Video size={13} className="text-[#f4c76b]" />
                          {t("candidates.interview_yes", "Online-Vorstellungsgespräch möglich")}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href={`/fuer-unternehmen?kandidat=${encodeURIComponent(student.publicCode)}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d35f46] px-6 py-4 font-mono-ui text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#e06d54]"
                  >
                    {t("candidates.request_cta", "Kandidat für Vorstellungsgespräch anfragen")}
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Full-Width 9-Section Content Body */}
          <section className="w-full flex-1 px-5 py-10 sm:px-8 lg:px-14 lg:py-14">
            <div className="w-full space-y-6">
              {/* Top 3-column grid for key qualifications */}
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {/* 1. Sprachniveau */}
                <div className="rounded-[1.5rem] border border-[#173d3a]/15 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#d35f46]">
                      {t("candidates.sec_language", "1. Deutschkenntnisse")}
                    </p>
                    <BookOpen size={17} className="text-[#173d3a]/50" />
                  </div>
                  <p className="mt-3 font-['Fraunces'] text-3xl font-semibold text-[#173d3a]">
                    Niveau {student.level}
                  </p>
                  {student.levelHistory && student.levelHistory.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {student.levelHistory.map((h, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 rounded-full bg-[#e7f0e9] px-3 py-1 text-xs font-semibold text-[#173d3a]"
                        >
                          <CheckCircle2 size={12} className="text-[#173d3a]" />
                          {h.level} ({h.completedAt})
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* 2. Zertifikatsstatus */}
                <div className="rounded-[1.5rem] border border-[#173d3a]/15 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#d35f46]">
                      {t("candidates.sec_certificate", "2. Zertifikatsstatus")}
                    </p>
                    <Award size={17} className="text-[#173d3a]/50" />
                  </div>
                  <div className="mt-3">
                    {student.hasOfficialCertificate ? (
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#173d3a]/20 bg-[#e7f0e9] px-3.5 py-1.5 font-mono-ui text-xs font-bold text-[#173d3a]">
                        <Award size={14} className="text-[#d35f46]" />
                        {`${t("candidates.badge_certified", "Zertifikat")} ${student.certificateType || ""} ${
                          student.certificateLevel || student.level
                        }`.trim()}
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#f4c76b] bg-[#f4c76b]/30 px-3.5 py-1.5 font-mono-ui text-xs font-bold text-[#173d3a]">
                        <Clock size={14} className="text-[#d35f46]" />
                        {student.level} {t("candidates.badge_in_prep", "in Vorbereitung")}
                      </div>
                    )}
                  </div>
                  {student.certificateDate && (
                    <p className="mt-3 text-xs text-[#66817a]">Datum: {student.certificateDate}</p>
                  )}
                  {getSafeHref(student.certificateUrl, "") && (
                    <a
                      href={getSafeHref(student.certificateUrl)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#d35f46] hover:underline"
                    >
                      <FileCheck size={14} /> Nachweis ansehen <ExternalLink size={12} />
                    </a>
                  )}
                </div>

                {/* 3. Schulbildung */}
                <div className="rounded-[1.5rem] border border-[#173d3a]/15 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#d35f46]">
                      {t("candidates.sec_school", "3. Schulbildung")}
                    </p>
                    <GraduationCap size={17} className="text-[#173d3a]/50" />
                  </div>
                  <p className="mt-3 font-['Fraunces'] text-xl font-semibold text-[#173d3a]">
                    {student.schoolDegree || fallbackText}
                  </p>
                  {student.schoolGraduationYear && (
                    <p className="mt-2 text-xs text-[#66817a]">
                      Abschlussjahr / Tahun Lulus: {student.schoolGraduationYear}
                    </p>
                  )}
                </div>

                {/* 4. Praktische Erfahrung */}
                <div className="rounded-[1.5rem] border border-[#173d3a]/15 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#d35f46]">
                      {t("candidates.sec_experience", "4. Praktische Erfahrung / Orientierung")}
                    </p>
                    <Sparkles size={17} className="text-[#173d3a]/50" />
                  </div>
                  <p className="mt-3 text-sm leading-7 text-[#486961]">
                    {student.experienceNotes || fallbackText}
                  </p>
                </div>

                {/* 5. Persönliche Stärken */}
                <div className="rounded-[1.5rem] border border-[#173d3a]/15 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#d35f46]">
                      {t("candidates.sec_strengths", "5. Persönliche Stärken")}
                    </p>
                    <CheckCircle2 size={17} className="text-[#173d3a]/50" />
                  </div>
                  <p className="mt-3 text-sm leading-7 text-[#486961]">
                    {student.strengths || fallbackText}
                  </p>
                </div>

                {/* 7. Verfügbarkeit & Online-Interview */}
                <div className="rounded-[1.5rem] border border-[#173d3a]/15 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#d35f46]">
                      {t("candidates.sec_availability", "7. Verfügbarkeit & Online-Interview")}
                    </p>
                    <Calendar size={17} className="text-[#173d3a]/50" />
                  </div>
                  <p className="mt-3 font-['Fraunces'] text-xl font-semibold text-[#173d3a]">
                    {student.desiredStart || fallbackText}
                  </p>
                  <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#486961]">
                    <UserCheck size={15} className="text-[#d35f46]" />
                    {student.onlineInterviewAvailable
                      ? t("candidates.interview_yes", "Online-Vorstellungsgespräch möglich")
                      : fallbackText}
                  </p>
                </div>
              </div>

              {/* 6. Motivation - Full Width Highlight */}
              <div className="rounded-[1.6rem] border border-[#173d3a]/15 bg-white p-6 shadow-sm sm:p-8">
                <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#d35f46]">
                  {t("candidates.sec_motivation", "6. Motivation")}
                </p>
                <p className="mt-3 text-base leading-8 text-[#315c54]">
                  {student.motivation || student.bio || fallbackText}
                </p>
              </div>

              {/* 8 & 9: Unterlagenstatus & Vorstellungsvideo */}
              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-[1.5rem] border border-[#173d3a]/15 bg-white p-6 shadow-sm">
                  <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#d35f46]">
                    {t("candidates.sec_documents", "8. Unterlagenstatus")}
                  </p>
                  <p className="mt-3 text-base font-semibold text-[#173d3a]">
                    {student.documentsStatus || fallbackText}
                  </p>
                  {student.visaStatus && (
                    <p className="mt-2 text-xs text-[#66817a]">Visa-Status: {student.visaStatus}</p>
                  )}
                </div>

                <div className="rounded-[1.5rem] border border-[#173d3a]/15 bg-white p-6 shadow-sm">
                  <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#d35f46]">
                    {t("candidates.sec_media", "9. Vorstellungsvideo / Hinweise")}
                  </p>
                  {getSafeHref(student.speakingVideoUrl, "") ? (
                    <a
                      href={getSafeHref(student.speakingVideoUrl)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#e7f0e9] px-5 py-2.5 text-xs font-bold text-[#173d3a] transition-colors hover:bg-[#173d3a] hover:text-white"
                    >
                      <Video size={15} className="text-[#d35f46]" /> Vorstellungsvideo öffnen{" "}
                      <ExternalLink size={13} />
                    </a>
                  ) : (
                    <p className="mt-3 text-sm text-[#66817a]">{fallbackText}</p>
                  )}
                </div>
              </div>

              {/* Pflege Recognition Notice */}
              {isPflegeCandidate(student) && (
                <div className="flex items-start gap-3 rounded-[1.4rem] border border-[#f4c76b] bg-[#f4c76b]/25 p-5 text-xs leading-6 text-[#173d3a]">
                  <Info size={18} className="mt-0.5 shrink-0 text-[#d35f46]" />
                  <p>
                    {t(
                      "candidates.nursing_note",
                      "Hinweis für Pflegeberufe: Soweit gesetzlich erforderlich, gelten die jeweiligen deutschen Anerkennungs- und Behördenregelungen (Anerkennung)."
                    )}
                  </p>
                </div>
              )}

              {/* Consent & Privacy Footer Notice */}
              <div className="flex items-start gap-3 rounded-[1.4rem] border border-[#173d3a]/15 bg-[#e7f0e9] p-5 text-xs leading-6 text-[#315c54]">
                <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#d35f46]" />
                <p>
                  {t(
                    "candidates.consent_footer",
                    "Hinweis zum Datenschutz: Die auf dieser Seite veröffentlichten Profile werden ausschließlich mit ausdrücklicher Einwilligung der jeweiligen Teilnehmenden angezeigt. Private Kontaktdaten (E-Mail, Telefon, Wohnadresse, Ausweisdaten) werden niemals öffentlich ausgegeben."
                  )}
                </p>
              </div>

              {/* Bottom CTA Bar */}
              <div className="flex flex-col justify-between gap-4 rounded-[1.6rem] border border-[#173d3a]/15 bg-[#173d3a] p-6 text-[#f5eee3] sm:flex-row sm:items-center sm:p-8">
                <div>
                  <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#f4c76b]">
                    {student.publicCode} · {student.displayName}
                  </p>
                  <h2 className="mt-1 font-['Fraunces'] text-2xl font-medium text-white">
                    {language === "de"
                      ? "Möchten Sie diesen Kandidaten kennenlernen?"
                      : language === "en"
                      ? "Interested in interviewing this candidate?"
                      : "Tertarik mewawancarai kandidat ini?"}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/kandidaten"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#f5eee3] hover:bg-white/10"
                  >
                    <ArrowLeft size={14} />
                    {language === "de" ? "Alle Kandidaten" : language === "en" ? "All Candidates" : "Semua Kandidat"}
                  </Link>
                  <Link
                    href={`/fuer-unternehmen?kandidat=${encodeURIComponent(student.publicCode)}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d35f46] px-6 py-3 font-mono-ui text-[10px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#e06d54]"
                  >
                    {t("candidates.request_cta", "Kandidat für Vorstellungsgespräch anfragen")}{" "}
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      <PublicFooter />
    </div>
  );
}
