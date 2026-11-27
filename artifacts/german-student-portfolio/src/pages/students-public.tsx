import { useEffect, useMemo, useState } from "react";
import { Link, useRoute } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileCheck,
  GraduationCap,
  Info,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Video,
  X,
} from "lucide-react";
import { useListPublicStudents, type PublicStudent } from "@workspace/api-client-react";
import { PublicNavbar } from "@/components/public-navbar";
import { PublicFooter } from "@/components/public-footer";
import { useLanguage } from "@/lib/language-context";
import { useSEO } from "@/lib/use-seo";
import { getSafeHref, getSafeMediaUrl } from "@/lib/safe-url";

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className={`flex items-center gap-3 font-mono-ui text-[10px] font-bold uppercase tracking-[0.2em] ${light ? "text-[#a9d5c8]" : "text-[#d35f46]"}`}>
      <span className={`h-px w-8 ${light ? "bg-[#a9d5c8]" : "bg-[#d35f46]"}`} />
      {children}
    </div>
  );
}

export default function StudentsPublic() {
  const { language, t } = useLanguage();
  const [matchDetail, params] = useRoute("/kandidaten/:id");

  const [search, setSearch] = useState("");
  const [fieldFilter, setFieldFilter] = useState<string>("all");
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [certFilter, setCertFilter] = useState<string>("all");
  const [interviewFilter, setInterviewFilter] = useState<string>("all");
  const [selectedStudent, setSelectedStudent] = useState<PublicStudent | null>(null);

  // Sync initial ?field= query param if linked from sector card
  useEffect(() => {
    try {
      const qs = new URLSearchParams(window.location.search);
      const qField = qs.get("field");
      if (qField) {
        setFieldFilter(qField);
      }
    } catch {
      // ignore
    }
  }, []);

  useSEO({
    title: `${t("candidates.title", "Unsere Kandidaten — Geprüfte Bewerberprofile")} — ICH LIEBE DEUTSCH MEDAN`,
    description: t(
      "candidates.subtitle",
      "Öffentliche Kandidatenprofile mit ausdrücklicher Einwilligung – inklusive transparenter Unterscheidung zwischen Zertifikat und laufendem Sprachkurs."
    ),
    canonicalPath: matchDetail && params?.id ? `/kandidaten/${params.id}` : "/kandidaten",
    lang: language,
  });

  const { data: students = [], isLoading } = useListPublicStudents({
    field: fieldFilter !== "all" ? fieldFilter : undefined,
    level: levelFilter !== "all" ? levelFilter : undefined,
    hasCertificate: certFilter !== "all" ? certFilter : undefined,
    onlineInterview: interviewFilter !== "all" ? interviewFilter : undefined,
    search: search.trim() || undefined,
  });

  // Auto-open modal when /kandidaten/:id matches a consented public student
  useEffect(() => {
    if (matchDetail && params?.id && students.length > 0) {
      const idParam = params.id.toLowerCase();
      const found = students.find(
        (s) => String(s.id) === idParam || s.publicCode.toLowerCase() === idParam
      );
      if (found) {
        setSelectedStudent(found);
      }
    }
  }, [matchDetail, params?.id, students]);

  const stats = useMemo(() => {
    const total = students.length;
    const certified = students.filter((s) => s.hasOfficialCertificate).length;
    const interviewReady = students.filter((s) => s.onlineInterviewAvailable).length;
    const b1b2 = students.filter((s) => s.level === "B1" || s.level === "B2").length;
    return { total, certified, interviewReady, b1b2 };
  }, [students]);

  const clearFilters = () => {
    setSearch("");
    setFieldFilter("all");
    setLevelFilter("all");
    setCertFilter("all");
    setInterviewFilter("all");
  };

  const hasActiveFilters =
    Boolean(search) ||
    fieldFilter !== "all" ||
    levelFilter !== "all" ||
    certFilter !== "all" ||
    interviewFilter !== "all";

  const renderCertificateBadge = (student: PublicStudent) => {
    if (student.hasOfficialCertificate) {
      const certLabel = `${t("candidates.badge_certified", "Zertifikat")} ${student.certificateType || ""} ${
        student.certificateLevel || student.level
      }`.trim();
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#173d3a]/20 bg-[#e7f0e9] px-2.5 py-1 font-mono-ui text-[10px] font-bold text-[#173d3a]">
          <Award size={12} className="text-[#d35f46]" />
          {certLabel}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f4c76b] bg-[#f4c76b]/35 px-2.5 py-1 font-mono-ui text-[10px] font-bold text-[#173d3a]">
        <Clock size={12} className="text-[#d35f46]" />
        {student.level} {t("candidates.badge_in_prep", "in Vorbereitung")}
      </span>
    );
  };

  const fallbackText =
    language === "de" ? "Nach Absprache" : language === "en" ? "Upon request" : "Sesuai kesepakatan";

  const isPflegeCandidate = (s: PublicStudent) => {
    const text = `${s.ausbildungField || ""} ${s.desiredProfession || ""}`.toLowerCase();
    return text.includes("pflege") || text.includes("perawat") || text.includes("nurs");
  };

  return (
    <div className="min-h-[100dvh] flex flex-col overflow-hidden bg-[#f5eee3] text-[#173d3a] selection:bg-[#f4c76b] selection:text-[#173d3a]">
      <PublicNavbar activeRoute="/kandidaten" />

      {/* Hero */}
      <section className="border-b border-[#173d3a]/15 bg-[#173d3a] px-5 pb-16 pt-16 text-[#f5eee3] lg:px-8 lg:pt-20">
        <div className="mx-auto max-w-[1240px]">
          <SectionLabel light>{t("candidates.eyebrow", "Kandidatenverzeichnis (mit Einwilligung)")}</SectionLabel>
          <div className="mt-6 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <h1 className="font-['Fraunces'] text-4xl font-medium leading-[.96] tracking-[-0.06em] sm:text-6xl">
                {t("candidates.title", "Unsere Kandidaten — Vorbereitete Bewerberprofile")}
              </h1>
              <p className="mt-5 max-w-2xl text-[15px] leading-7 text-[#cbe0d8] sm:text-[16px]">
                {t(
                  "candidates.subtitle",
                  "Profile von Teilnehmenden mit ausdrücklicher Einwilligung zur Veröffentlichung. Wir unterscheiden transparent zwischen bereits erworbenem Sprachzertifikat und laufendem Kursniveau."
                )}
              </p>
            </div>
            <Link
              href="/fuer-unternehmen"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#d35f46] px-5 py-3.5 font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#fff8ee] transition-transform hover:-translate-y-1"
            >
              {t("nav.b2b", "Für Unternehmen")} <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-[#a9c5bb]/25 bg-[#244f4a] p-4">
              <div className="font-['Fraunces'] text-3xl font-semibold text-[#f4c76b]">{stats.total}</div>
              <div className="mt-1 font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#cbe0d8]">
                {t("students.stat_total", "Öffentliche Profile")}
              </div>
            </div>
            <div className="rounded-2xl border border-[#a9c5bb]/25 bg-[#244f4a] p-4">
              <div className="font-['Fraunces'] text-3xl font-semibold text-[#9ccabc]">{stats.b1b2}</div>
              <div className="mt-1 font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#cbe0d8]">
                B1 / B2 Fokus
              </div>
            </div>
            <div className="rounded-2xl border border-[#a9c5bb]/25 bg-[#244f4a] p-4">
              <div className="font-['Fraunces'] text-3xl font-semibold text-[#f5eee3]">{stats.certified}</div>
              <div className="mt-1 font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#cbe0d8]">
                {t("candidates.cert_yes", "Mit Zertifikat")}
              </div>
            </div>
            <div className="rounded-2xl border border-[#a9c5bb]/25 bg-[#244f4a] p-4">
              <div className="font-['Fraunces'] text-3xl font-semibold text-[#f4c76b]">{stats.interviewReady}</div>
              <div className="mt-1 font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#cbe0d8]">
                {t("candidates.interview_yes", "Online-Interview möglich")}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-[1240px] flex-1 px-5 py-12 lg:px-8">
        {/* Filter Bar */}
        <div className="mb-8 rounded-[1.5rem] border border-[#173d3a]/15 bg-white p-5 shadow-sm">
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
            <div className="relative lg:col-span-2">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#829891]" size={17} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("candidates.search_placeholder", "Code (ILD-001), Wunschberuf oder Stärken suchen...")}
                className="w-full rounded-xl border border-[#173d3a]/20 bg-[#f5eee3]/45 py-2.5 pl-10 pr-8 text-sm text-[#173d3a] outline-none focus:border-[#d35f46]"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#829891] hover:text-[#d35f46]"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <select
              value={fieldFilter}
              onChange={(e) => setFieldFilter(e.target.value)}
              aria-label={t("candidates.filter_field", "Ausbildungsbereich")}
              className="rounded-xl border border-[#173d3a]/20 bg-[#f5eee3]/45 px-3 py-2.5 text-sm font-medium text-[#173d3a] outline-none focus:border-[#d35f46]"
            >
              <option value="all">{t("candidates.field_all", "Alle Ausbildungsbereiche")}</option>
              <option value="Pflege">Pflege</option>
              <option value="Hotel und Gastronomie">Hotel & Gastronomie</option>
              <option value="Logistik">Logistik</option>
              <option value="Andere">{language === "id" ? "Bidang Lainnya" : language === "en" ? "Other Trades" : "Andere Berufe"}</option>
            </select>

            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              aria-label={t("candidates.filter_level", "Deutsch-Niveau")}
              className="rounded-xl border border-[#173d3a]/20 bg-[#f5eee3]/45 px-3 py-2.5 text-sm font-medium text-[#173d3a] outline-none focus:border-[#d35f46]"
            >
              <option value="all">{t("candidates.level_all", "Alle Niveaus")}</option>
              <option value="A1">A1</option>
              <option value="A2">A2</option>
              <option value="B1">B1</option>
              <option value="B2">B2</option>
            </select>

            <select
              value={certFilter}
              onChange={(e) => setCertFilter(e.target.value)}
              aria-label={t("candidates.filter_certificate", "Zertifikatsstatus")}
              className="rounded-xl border border-[#173d3a]/20 bg-[#f5eee3]/45 px-3 py-2.5 text-sm font-medium text-[#173d3a] outline-none focus:border-[#d35f46]"
            >
              <option value="all">{t("candidates.cert_all", "Alle Zertifikatsstatus")}</option>
              <option value="true">{t("candidates.cert_yes", "Zertifikat vorhanden")}</option>
              <option value="false">{t("candidates.cert_no", "Kurs in Vorbereitung")}</option>
            </select>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#173d3a]/10">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#486961]">
              <input
                type="checkbox"
                checked={interviewFilter === "true"}
                onChange={(e) => setInterviewFilter(e.target.checked ? "true" : "all")}
                className="h-4 w-4 accent-[#d35f46]"
              />
              {t("candidates.interview_yes", "Online-Vorstellungsgespräch möglich")}
            </label>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#e7f0e9] px-3 py-1.5 font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#173d3a] hover:bg-[#d35f46] hover:text-white"
              >
                <RotateCcw size={12} /> Reset
              </button>
            )}
          </div>
        </div>

        {/* Loading or Grid */}
        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-72 animate-pulse rounded-[1.5rem] border border-[#173d3a]/10 bg-white/70 p-6" />
            ))}
          </div>
        ) : students.length === 0 ? (
          <div className="mx-auto max-w-lg rounded-[1.6rem] border border-[#173d3a]/15 bg-white p-10 text-center">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-[#e7f0e9] text-[#d35f46]">
              <Search size={24} />
            </div>
            <h3 className="font-['Fraunces'] text-2xl font-semibold text-[#173d3a]">
              {t("candidates.empty_title", "Keine passenden Kandidatenprofile gefunden")}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#66817a]">
              {t(
                "candidates.empty_desc",
                "Bitte passen Sie die Filter an oder senden Sie uns Ihre Anforderungen direkt über «Für Unternehmen»."
              )}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-full border border-[#173d3a] px-4 py-2 font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#173d3a]"
                >
                  Filter zurücksetzen
                </button>
              )}
              <Link
                href="/fuer-unternehmen"
                className="rounded-full bg-[#d35f46] px-5 py-2.5 font-mono-ui text-[10px] font-bold uppercase tracking-wider text-white"
              >
                {t("nav.b2b", "Für Unternehmen")}
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {students.map((student) => {
              const safePhoto = getSafeMediaUrl(student.photoUrl);
              return (
                <article
                  key={student.id}
                  className="group flex flex-col justify-between rounded-[1.5rem] border border-[#173d3a]/15 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#d35f46] hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        {safePhoto ? (
                          <img
                            src={safePhoto}
                            alt={student.displayName}
                            referrerPolicy="no-referrer"
                            className="h-14 w-14 rounded-2xl border border-[#173d3a]/20 object-cover"
                          />
                        ) : (
                          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-[#173d3a]/20 bg-[#f4c76b] font-['Fraunces'] text-lg font-semibold text-[#173d3a]">
                            {student.initials}
                          </div>
                        )}
                        <div>
                          <span className="font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#d35f46]">
                            {student.publicCode}
                          </span>
                          <h2 className="font-['Fraunces'] text-xl font-semibold leading-tight text-[#173d3a]">
                            {student.displayName}
                          </h2>
                          <p className="text-xs font-medium text-[#66817a]">
                            {student.ausbildungField || "Ausbildung"}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-xl bg-[#173d3a] px-2.5 py-1 font-mono-ui text-xs font-bold text-[#f4c76b]">
                        {student.level}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {renderCertificateBadge(student)}
                      {student.onlineInterviewAvailable && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#173d3a]/15 bg-[#f5eee3] px-2.5 py-1 font-mono-ui text-[10px] font-bold text-[#315c54]">
                          <Video size={11} className="text-[#173d3a]" />
                          {t("candidates.badge_online_interview", "Online-Interview")}
                        </span>
                      )}
                    </div>

                    <p className="mt-4 line-clamp-3 text-xs leading-6 text-[#55736b]">
                      {student.motivation || student.bio || student.strengths || fallbackText}
                    </p>

                    <div className="mt-4 space-y-1.5 border-t border-[#173d3a]/10 pt-3 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#829891]">{t("candidates.card_profession", "Wunschberuf")}:</span>
                        <span className="truncate font-semibold text-[#173d3a]">
                          {student.desiredProfession || student.ausbildungField || fallbackText}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#829891]">{t("candidates.card_availability", "Starttermin")}:</span>
                        <span className="truncate font-semibold text-[#173d3a]">
                          {student.desiredStart || fallbackText}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex gap-2 border-t border-[#173d3a]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedStudent(student)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#173d3a] px-3 py-2.5 font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#173d3a] transition-colors hover:bg-[#173d3a] hover:text-[#f5eee3]"
                    >
                      {t("candidates.card_view_profile", "Bewerberprofil")}
                    </button>
                    <Link
                      href={`/fuer-unternehmen?kandidat=${encodeURIComponent(student.publicCode)}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#d35f46] px-3.5 py-2.5 font-mono-ui text-[10px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#173d3a]"
                    >
                      {t("candidates.card_request", "Anfragen")} <ArrowRight size={13} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Consent & Privacy Footer Notice */}
        <div className="mt-12 flex items-start gap-3 rounded-[1.3rem] border border-[#173d3a]/15 bg-[#e7f0e9] p-5 text-xs leading-6 text-[#315c54]">
          <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#d35f46]" />
          <p>
            {t(
              "candidates.consent_footer",
              "Hinweis zum Datenschutz: Die auf dieser Seite veröffentlichten Profile werden ausschließlich mit ausdrücklicher Einwilligung der jeweiligen Teilnehmenden angezeigt. Private Kontaktdaten (E-Mail, Telefon, Wohnadresse, Ausweisdaten) werden niemals öffentlich ausgegeben."
            )}
          </p>
        </div>
      </main>

      {/* 9-Section Applicant Profile Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#173d3a]/65 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[1.7rem] border-2 border-[#173d3a] bg-[#f5eee3] shadow-2xl">
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#173d3a]/15 bg-[#173d3a] p-6 text-[#f5eee3]">
              <div className="flex items-center gap-4">
                {getSafeMediaUrl(selectedStudent.photoUrl) ? (
                  <img
                    src={getSafeMediaUrl(selectedStudent.photoUrl)}
                    alt={selectedStudent.displayName}
                    referrerPolicy="no-referrer"
                    className="h-16 w-16 rounded-2xl border-2 border-[#f4c76b] object-cover"
                  />
                ) : (
                  <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border-2 border-[#f4c76b] bg-[#d35f46] font-['Fraunces'] text-xl font-semibold text-[#fff8ee]">
                    {selectedStudent.initials}
                  </div>
                )}
                <div>
                  <span className="font-mono-ui text-[10px] font-bold uppercase tracking-[0.16em] text-[#f4c76b]">
                    {t("candidates.modal_title", "Bewerberprofil – Ausbildung in Deutschland")}
                  </span>
                  <h2 className="mt-1 font-['Fraunces'] text-2xl font-semibold text-white">
                    {selectedStudent.publicCode} · {selectedStudent.displayName}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#cbe0d8]">
                    {selectedStudent.ausbildungField || "Ausbildung"}
                    {selectedStudent.desiredProfession ? ` · ${selectedStudent.desiredProfession}` : ""}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                aria-label="Close"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X size={18} />
              </button>
            </div>

            {/* 9 Profile Sections */}
            <div className="space-y-4 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {/* 1. Sprachniveau */}
                <div className="rounded-2xl border border-[#173d3a]/15 bg-white p-4">
                  <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#d35f46]">
                    {t("candidates.sec_language", "1. Deutschkenntnisse")}
                  </p>
                  <p className="mt-2 font-['Fraunces'] text-2xl font-semibold text-[#173d3a]">
                    Niveau {selectedStudent.level}
                  </p>
                  {selectedStudent.levelHistory && selectedStudent.levelHistory.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selectedStudent.levelHistory.map((h, i) => (
                        <span
                          key={i}
                          className="rounded-full bg-[#e7f0e9] px-2.5 py-0.5 text-[11px] font-semibold text-[#173d3a]"
                        >
                          {h.level} ({h.completedAt})
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* 2. Zertifikatsstatus */}
                <div className="rounded-2xl border border-[#173d3a]/15 bg-white p-4">
                  <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#d35f46]">
                    {t("candidates.sec_certificate", "2. Zertifikatsstatus")}
                  </p>
                  <div className="mt-2">{renderCertificateBadge(selectedStudent)}</div>
                  {selectedStudent.certificateDate && (
                    <p className="mt-2 text-xs text-[#66817a]">
                      Datum: {selectedStudent.certificateDate}
                    </p>
                  )}
                  {getSafeHref(selectedStudent.certificateUrl, "") && (
                    <a
                      href={getSafeHref(selectedStudent.certificateUrl)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#d35f46] hover:underline"
                    >
                      <FileCheck size={13} /> Nachweis ansehen <ExternalLink size={12} />
                    </a>
                  )}
                </div>

                {/* 3. Schulbildung */}
                <div className="rounded-2xl border border-[#173d3a]/15 bg-white p-4">
                  <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#d35f46]">
                    {t("candidates.sec_school", "3. Schulbildung")}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#173d3a]">
                    {selectedStudent.schoolDegree || fallbackText}
                  </p>
                  {selectedStudent.schoolGraduationYear && (
                    <p className="mt-1 text-xs text-[#66817a]">
                      Abschlussjahr / Tahun Lulus: {selectedStudent.schoolGraduationYear}
                    </p>
                  )}
                </div>

                {/* 4. Praktische Erfahrung */}
                <div className="rounded-2xl border border-[#173d3a]/15 bg-white p-4">
                  <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#d35f46]">
                    {t("candidates.sec_experience", "4. Praktische Erfahrung / Orientierung")}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#486961]">
                    {selectedStudent.experienceNotes || fallbackText}
                  </p>
                </div>

                {/* 5. Persönliche Stärken */}
                <div className="rounded-2xl border border-[#173d3a]/15 bg-white p-4">
                  <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#d35f46]">
                    {t("candidates.sec_strengths", "5. Persönliche Stärken")}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#486961]">
                    {selectedStudent.strengths || fallbackText}
                  </p>
                </div>

                {/* 7. Verfügbarkeit & Online-Interview */}
                <div className="rounded-2xl border border-[#173d3a]/15 bg-white p-4">
                  <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#d35f46]">
                    {t("candidates.sec_availability", "7. Verfügbarkeit & Online-Interview")}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#173d3a]">
                    {selectedStudent.desiredStart || fallbackText}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#486961]">
                    <UserCheck size={14} className="text-[#d35f46]" />
                    {selectedStudent.onlineInterviewAvailable
                      ? t("candidates.interview_yes", "Online-Vorstellungsgespräch möglich")
                      : fallbackText}
                  </p>
                </div>
              </div>

              {/* 6. Motivation */}
              <div className="rounded-2xl border border-[#173d3a]/15 bg-white p-4">
                <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#d35f46]">
                  {t("candidates.sec_motivation", "6. Motivation")}
                </p>
                <p className="mt-2 text-sm leading-6 text-[#486961]">
                  {selectedStudent.motivation || selectedStudent.bio || fallbackText}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {/* 8. Unterlagenstatus */}
                <div className="rounded-2xl border border-[#173d3a]/15 bg-white p-4">
                  <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#d35f46]">
                    {t("candidates.sec_documents", "8. Unterlagenstatus")}
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#173d3a]">
                    {selectedStudent.documentsStatus || fallbackText}
                  </p>
                  {selectedStudent.visaStatus && (
                    <p className="mt-1 text-xs text-[#66817a]">Status: {selectedStudent.visaStatus}</p>
                  )}
                </div>

                {/* 9. Vorstellungsvideo / Hinweise */}
                <div className="rounded-2xl border border-[#173d3a]/15 bg-white p-4">
                  <p className="font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#d35f46]">
                    {t("candidates.sec_media", "9. Vorstellungsvideo / Hinweise")}
                  </p>
                  {getSafeHref(selectedStudent.speakingVideoUrl, "") ? (
                    <a
                      href={getSafeHref(selectedStudent.speakingVideoUrl)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#e7f0e9] px-4 py-2 text-xs font-bold text-[#173d3a] hover:bg-[#173d3a] hover:text-white"
                    >
                      <Video size={14} className="text-[#d35f46]" /> Vorstellungsvideo öffnen <ExternalLink size={12} />
                    </a>
                  ) : (
                    <p className="mt-2 text-xs text-[#66817a]">{fallbackText}</p>
                  )}
                </div>
              </div>

              {/* Pflege Recognition Notice */}
              {isPflegeCandidate(selectedStudent) && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-[#f4c76b] bg-[#f4c76b]/25 p-4 text-xs leading-5 text-[#173d3a]">
                  <Info size={16} className="mt-0.5 shrink-0 text-[#d35f46]" />
                  <p>
                    {t(
                      "candidates.nursing_note",
                      "Hinweis für Pflegeberufe: Soweit gesetzlich erforderlich, gelten die jeweiligen deutschen Anerkennungs- und Behördenregelungen (Anerkennung)."
                    )}
                  </p>
                </div>
              )}

              {/* Modal Footer CTA */}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <Link
                  href={`/fuer-unternehmen?kandidat=${encodeURIComponent(selectedStudent.publicCode)}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#d35f46] px-6 py-3.5 font-mono-ui text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#173d3a]"
                >
                  {t("candidates.request_cta", "Kandidat für Vorstellungsgespräch anfragen")} <ArrowRight size={15} />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedStudent(null)}
                  className="rounded-full border border-[#173d3a]/30 bg-white px-6 py-3.5 font-mono-ui text-[11px] font-bold uppercase tracking-[0.12em] text-[#173d3a] hover:bg-[#e7f0e9]"
                >
                  {language === "de" ? "Schließen" : language === "en" ? "Close" : "Tutup"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <PublicFooter />
    </div>
  );
}
