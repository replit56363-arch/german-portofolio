import { type FormEvent, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  FileCheck2,
  HeartPulse,
  Mail,
  MessageCircle,
  MessageSquareText,
  Phone,
  Send,
  ShieldAlert,
  ShieldCheck,
  Truck,
  UserRound,
  UtensilsCrossed,
} from "lucide-react";
import { Link } from "wouter";
import { useCreateInquiry } from "@workspace/api-client-react";
import { useCmsSection } from "@/lib/use-cms";
import { useLanguage } from "@/lib/language-context";
import { useSEO } from "@/lib/use-seo";
import { getSafeHref } from "@/lib/safe-url";
import { PublicNavbar } from "@/components/public-navbar";
import { PublicFooter } from "@/components/public-footer";

function EmployerLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className={`flex items-center gap-3 font-mono-ui text-[10px] font-bold uppercase tracking-[0.2em] ${light ? "text-[#f5eee3]" : "text-[#d35f46]"}`}>
      <span className={`h-px w-8 ${light ? "bg-[#f5eee3]" : "bg-[#d35f46]"}`} />
      {children}
    </div>
  );
}

function ContactPortrait({ note }: { note: string }) {
  const { t } = useLanguage();
  return (
    <div className="relative min-h-[370px] overflow-hidden rounded-[1.7rem] bg-[#f4c76b] p-7 sm:p-10">
      <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full border-[26px] border-[#d35f46]/75" />
      <div className="absolute -bottom-20 -left-12 h-48 w-48 rounded-full bg-[#9ccabc]/80" />
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(#173d3a_1px,transparent_1px),linear-gradient(90deg,#173d3a_1px,transparent_1px)] [background-size:38px_38px]" />
      <div className="relative z-10 flex items-start justify-between">
        <EmployerLabel>{t("employer.contact_label", "Für Ausbildungsbetriebe")}</EmployerLabel>
        <span className="font-mono-ui text-[9px] font-bold uppercase tracking-[0.14em] text-[#4f6b64]">
          MEDAN · DE
        </span>
      </div>
      <div className="absolute bottom-8 left-8 right-8 z-10 flex flex-wrap items-end justify-between gap-5 sm:left-10 sm:right-10">
        <div>
          <div className="grid h-24 w-24 place-items-center rounded-full border-2 border-[#173d3a] bg-[#d86d50] text-[#173d3a] shadow-[5px_5px_0_#173d3a]">
            <UserRound size={48} strokeWidth={1.2} />
          </div>
          <p className="mt-6 font-['Fraunces'] text-3xl font-semibold leading-none tracking-[-0.05em] text-[#173d3a] sm:text-4xl">
            ICH LIEBE
            <br />
            DEUTSCH MEDAN
          </p>
        </div>
        <div className="mb-1 max-w-[200px] border-l border-[#173d3a]/30 pl-4 text-xs leading-6 text-[#4f6b64] sm:text-sm">
          {note}
        </div>
      </div>
    </div>
  );
}

const AUSBILDUNG_FIELDS = [
  { value: "Pflege", labelDe: "Pflege (Kliniken / Pflegeheime)", labelId: "Pflege (Keperawatan)", labelEn: "Nursing / Healthcare (Pflege)" },
  { value: "Hotel und Gastronomie", labelDe: "Hotel und Gastronomie", labelId: "Hotel & Gastronomi", labelEn: "Hotel & Gastronomy" },
  { value: "Logistik", labelDe: "Logistik / Lagerlogistik", labelId: "Logistik & Pergudangan", labelEn: "Logistics & Warehouse" },
  { value: "Andere", labelDe: "Andere Ausbildungsberufe", labelId: "Bidang Ausbildung Lainnya", labelEn: "Other Ausbildung Trades" },
];

export default function EmployerInquiry() {
  const { language, t } = useLanguage();
  const { data: partnerCms } = useCmsSection("partner");
  const { data: homeCms } = useCmsSection("home");
  const createInquiry = useCreateInquiry();

  const [companyName, setCompanyName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [ausbildungField, setAusbildungField] = useState("Pflege");
  const [candidateCode, setCandidateCode] = useState("");
  const [message, setMessage] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Pre-fill candidate code from URL (?kandidat=ILD-001)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const kand = params.get("kandidat");
      if (kand) {
        setCandidateCode(kand.trim());
      }
    } catch {
      // ignore
    }
  }, []);

  const heroTitle =
    language === "de"
      ? partnerCms?.headerTitle || "Ihr Partner für motivierte Ausbildungskandidaten aus Indonesien"
      : t("employer.title", partnerCms?.headerTitle);

  const heroSubtitle =
    language === "de"
      ? partnerCms?.headerSubtitle ||
        "ICH LIEBE DEUTSCH MEDAN bereitet junge Talente sprachlich bis Niveau B1/B2, fachlich und kulturell auf eine duale Ausbildung in Deutschland vor."
      : t("employer.description", partnerCms?.headerSubtitle);

  useSEO({
    title: `${language === "de" ? "Für Unternehmen" : t("nav.b2b", "Untuk Perusahaan")} — ICH LIEBE DEUTSCH MEDAN`,
    description: heroSubtitle,
    canonicalPath: "/fuer-unternehmen",
    lang: language,
  });

  const contact = partnerCms?.contactPerson || {};
  const targetEmail = contact.email || "ichliebedtschmedan@gmail.com";
  const targetPhone = contact.phone || "082127324453";
  const waHref = getSafeHref(
    `https://wa.me/6282127324453?text=${encodeURIComponent(
      language === "de"
        ? "Guten Tag ICH LIEBE DEUTSCH MEDAN, wir interessieren uns für vorbereitete Ausbildungskandidaten."
        : "Halo ICH LIEBE DEUTSCH MEDAN, kami tertarik menjalin kerja sama kandidat Ausbildung."
    )}`
  );

  const licenseNumber = (partnerCms?.legalLicenseNumber || homeCms?.legalLicenseNumber || "").trim();

  const challenges = useMemo(() => {
    if (language === "de" && Array.isArray(partnerCms?.challenges) && partnerCms.challenges.length > 0) {
      return partnerCms.challenges;
    }
    if (language === "id") {
      return [
        {
          id: 1,
          sector: "Pflege (Rumah Sakit, Panti Lansia, Layanan Rawat Jalan)",
          title: "Komunikasi yang Andal di Dunia Keperawatan",
          description: "Kami melatih bahasa Jerman B1/B2 sejak dini termasuk situasi keseharian perawatan, dokumentasi, dan komunikasi empatik.",
        },
        {
          id: 2,
          sector: "Hotel & Gastronomi",
          title: "Orientasi Layanan & Daya Tangkap Cepat",
          description: "Kandidat berlatih percakapan dapur, restoran, serta resepsionis sekaligus memahami instruksi kerja yang cepat.",
        },
        {
          id: 3,
          sector: "Logistik",
          title: "Pemahaman Alur Kerja & Keselamatan",
          description: "Fokus pada komunikasi gudang yang jelas, ketepatan waktu, kerja tim, dan rasa tanggung jawab.",
        },
        {
          id: 4,
          sector: "Bidang Ausbildung Lainnya",
          title: "Penyesuaian Kosakata Profesi",
          description: "Setelah kontrak kerja atau komitmen tersedia, kami memperdalam kosakata spesifik sesuai bidang usaha Anda.",
        },
      ];
    }
    return [
      {
        id: 1,
        sector: "Healthcare / Pflege (Hospitals, Care Homes, Outpatient Services)",
        title: "Reliable Everyday Care Communication",
        description: "Early B1/B2 language preparation incorporating care routines, documentation phrases, and respectful patient dialogue.",
      },
      {
        id: 2,
        sector: "Hotel & Gastronomy",
        title: "Service Orientation & Fast Comprehension",
        description: "Practical roleplays for kitchen, restaurant, and front-desk teams plus understanding fast-paced instructions.",
      },
      {
        id: 3,
        sector: "Logistics",
        title: "Clear Understanding of Workflows & Safety",
        description: "Focused training on warehouse communication, punctuality, teamwork, and workplace reliability.",
      },
      {
        id: 4,
        sector: "Other Ausbildung Trades",
        title: "Tailored Industry Vocabulary",
        description: "Once a training contract or offer is issued, we deepen sector-specific terminology tailored to your operation.",
      },
    ];
  }, [language, partnerCms?.challenges]);

  const processSteps = useMemo(() => {
    if (language === "de" && Array.isArray(partnerCms?.processSteps) && partnerCms.processSteps.length > 0) {
      return partnerCms.processSteps;
    }
    if (language === "id") {
      return [
        { id: 1, number: "01", title: "Analisis Kebutuhan Perusahaan", description: "Menentukan bidang Ausbildung, target level bahasa (B1/B2), jadwal mulai, dan kriteria kandidat." },
        { id: 2, number: "02", title: "Persiapan Bahasa & Budaya di Medan", description: "Kursus intensif, persiapan ujian diakui (Goethe-Zertifikat / telc), dan pembekalan etos kerja Jerman." },
        { id: 3, number: "03", title: "Seleksi Awal & Wawancara Online", description: "Perusahaan meninjau profil kandidat yang memiliki persetujuan publik dan mengadakan wawancara digital." },
        { id: 4, number: "04", title: "Koordinasi Dokumen & Persiapan Visa", description: "Mendampingi kandidat menyusun berkas lamaran, terjemahan, dan persiapan jadwal pengajuan visa." },
      ];
    }
    return [
      { id: 1, number: "01", title: "Requirements Alignment", description: "We clarify your Ausbildung trade, target German level (B1/B2), onboarding timeline, and expectations." },
      { id: 2, number: "02", title: "Language & Culture Prep in Medan", description: "Intensive German training, recognized exam prep (Goethe-Zertifikat / telc), and punctuality/work-ethic coaching." },
      { id: 3, number: "03", title: "Pre-Selection & Online Interviews", description: "Review consented candidate profiles and conduct direct video interviews with candidates." },
      { id: 4, number: "04", title: "Document & Visa Readiness", description: "Supporting candidates with organized application files, translations, and visa appointment readiness." },
    ];
  }, [language, partnerCms?.processSteps]);

  const benefits = useMemo(() => {
    if (language === "de" && Array.isArray(partnerCms?.benefits) && partnerCms.benefits.length > 0) {
      return partnerCms.benefits;
    }
    if (language === "id") {
      return [
        { id: 1, title: "Pelatihan Bahasa Terstruktur (B1/B2)", description: "Persiapan ujian bahasa yang diakui dan kemampuan berbicara aktif di lingkungan kerja." },
        { id: 2, title: "Siap Wawancara Online", description: "CV bergaya Jerman yang rapi serta simulasi wawancara realistis sebelum bertemu HR." },
        { id: 3, title: "Orientasi Budaya oleh Alumni Jerman", description: "Dipimpin lulusan UNIMED dengan 6 tahun tinggal & lulus Ausbildung 2020 di Jerman." },
        { id: 4, title: "Data Transparan & Jujur", description: "Membedakan secara jelas antara sertifikat yang sudah dimiliki dan level kelas yang sedang ditempuh." },
      ];
    }
    return [
      { id: 1, title: "Structured German Training (B1/B2)", description: "Preparation for recognized exams plus spoken communication tailored to workplace reality." },
      { id: 2, title: "Prepared for Online Interviews", description: "German-standard CVs and realistic mock interviews before meeting your hiring team." },
      { id: 3, title: "Firsthand Cultural Guidance", description: "Led by an UNIMED graduate with 6 years in Germany and a 2020 Ausbildung graduation." },
      { id: 4, title: "Honest & Transparent Profiles", description: "Clear separation between earned certificates and currently ongoing language training." },
    ];
  }, [language, partnerCms?.benefits]);

  const scopeDo: string[] = useMemo(() => {
    if (language === "de" && Array.isArray(partnerCms?.scopeDo) && partnerCms.scopeDo.length > 0) {
      return partnerCms.scopeDo;
    }
    if (language === "id") {
      return [
        "Pelatihan bahasa Jerman intensif di Medan (A1 hingga B1/B2) termasuk persiapan ujian",
        "Penyusunan CV, surat motivasi, dan simulasi wawancara online",
        "Pendalaman kosakata profesi setelah Ausbildungsvertrag ditandatangani",
        "Komunikasi terbuka dan langsung antara perusahaan dan kandidat",
      ];
    }
    return [
      "Intensive German language instruction in Medan (A1 to B1/B2) including exam preparation",
      "German-format CV, motivation letter coaching, and online interview simulations",
      "Trade-specific vocabulary coaching after a training contract is signed",
      "Direct, transparent coordination between your company and the candidate",
    ];
  }, [language, partnerCms?.scopeDo]);

  const scopeDont: string[] = useMemo(() => {
    if (language === "de" && Array.isArray(partnerCms?.scopeDont) && partnerCms.scopeDont.length > 0) {
      return partnerCms.scopeDont;
    }
    if (language === "id") {
      return [
        "Tidak ada janji atau jaminan visa: keputusan visa & penyetaraan ijazah sepenuhnya kewenangan otoritas Jerman.",
        "Tidak memungut biaya penempatan ilegal yang membebani calon peserta Ausbildung.",
        "Profil kandidat hanya ditayangkan apabila peserta memberikan persetujuan tertulis.",
      ];
    }
    return [
      "No blanket visa or success guarantees: visa and credential decisions rest solely with German authorities.",
      "No unlawful recruitment fees charged to prospective apprentices.",
      "Candidate profiles are published strictly with explicit written participant consent.",
    ];
  }, [language, partnerCms?.scopeDont]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (!companyName.trim() || !contactPerson.trim() || !email.trim() || !ausbildungField || !message.trim()) {
      setFormError(t("b2b.required_fields", "Bitte füllen Sie alle Pflichtfelder aus."));
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError(t("b2b.invalid_email", "Bitte geben Sie eine gültige E-Mail-Adresse ein."));
      return;
    }

    if (!privacyAccepted) {
      setFormError(t("b2b.privacy_required", "Bitte stimmen Sie der Datenschutzerklärung zu."));
      return;
    }

    try {
      await createInquiry.mutateAsync({
        companyName: companyName.trim(),
        contactPerson: contactPerson.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        ausbildungField,
        candidateCode: candidateCode.trim() || undefined,
        message: message.trim(),
        privacyAccepted: true,
      });
      setSubmitted(true);
    } catch (err: any) {
      setFormError(err?.message || "Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut.");
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setCompanyName("");
    setContactPerson("");
    setEmail("");
    setPhone("");
    setMessage("");
    setPrivacyAccepted(false);
    setFormError(null);
  };

  const sectorIcons = [HeartPulse, UtensilsCrossed, Truck, Building2];

  return (
    <div className="min-h-[100dvh] overflow-hidden bg-[#f5eee3] text-[#173d3a]">
      <PublicNavbar activeRoute="/fuer-unternehmen" />

      <main>
        {/* 1. Hero Section */}
        <section className="mx-auto grid max-w-[1240px] gap-14 px-5 pb-20 pt-14 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:px-8 lg:pb-24 lg:pt-20">
          <div>
            <Link
              href="/kandidaten"
              className="mb-8 inline-flex items-center gap-2 font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#77918b] hover:text-[#d35f46]"
            >
              <ArrowLeft size={14} /> {t("b2b.hero_cta_candidates", "Kandidatenprofile ansehen")}
            </Link>
            <EmployerLabel>
              {language === "de"
                ? partnerCms?.headerEyebrow || "Für deutsche Unternehmen & Ausbildungsbetriebe"
                : t("employer.eyebrow", partnerCms?.headerEyebrow)}
            </EmployerLabel>
            <h1 className="mt-6 max-w-2xl font-['Fraunces'] text-4xl font-medium leading-[.96] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              {heroTitle}
            </h1>
            <p className="mt-6 max-w-xl text-[16px] leading-8 text-[#55736b] sm:text-[17px]">
              {heroSubtitle}
            </p>
            {licenseNumber && (
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#173d3a]/25 bg-white px-3.5 py-1.5 font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#173d3a]">
                <ShieldCheck size={14} className="text-[#d35f46]" />
                {licenseNumber}
              </div>
            )}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href={getSafeHref(partnerCms?.heroCtaPrimaryHref, "/kandidaten")}
                className="inline-flex w-fit items-center gap-2.5 rounded-full bg-[#d35f46] px-5 py-3.5 font-mono-ui text-[11px] font-bold uppercase tracking-[0.12em] text-[#fff8ee] shadow-[5px_5px_0_#173d3a] transition-all hover:-translate-y-1 hover:shadow-[7px_8px_0_#173d3a]"
              >
                {language === "de"
                  ? partnerCms?.heroCtaPrimary || "Kandidatenprofile ansehen"
                  : t("b2b.hero_cta_candidates", "Lihat Profil Kandidat")}
                <ArrowRight size={15} />
              </Link>
              <a
                href="#formulir-partner"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-[#173d3a] bg-white px-5 py-3.5 font-mono-ui text-[11px] font-bold uppercase tracking-[0.12em] text-[#173d3a] transition-colors hover:bg-[#173d3a] hover:text-[#f5eee3]"
              >
                {language === "de"
                  ? partnerCms?.heroCtaSecondary || "Unverbindliche Anfrage senden"
                  : t("b2b.hero_cta_inquiry", "Kirim Permintaan Informasi")}
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <ContactPortrait
            note={
              language === "de"
                ? contact.description ||
                  "Direkte Abstimmung auf Deutsch, Englisch oder Indonesisch zu Kandidatenprofilen und Kooperationsmöglichkeiten."
                : t("employer.contact_note")
            }
          />
        </section>

        {/* 2. Challenges by Sector */}
        <section className="border-y border-[#173d3a]/15 bg-[#e7f0e9] px-5 py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-[1240px]">
            <div className="max-w-2xl">
              <EmployerLabel>
                {language === "de" ? "Branchen & Anforderungen" : language === "id" ? "Sektor & Kebutuhan" : "Sectors & Requirements"}
              </EmployerLabel>
              <h2 className="mt-5 font-['Fraunces'] text-3xl font-medium leading-[.98] tracking-[-0.055em] sm:text-5xl">
                {language === "de"
                  ? partnerCms?.challengesTitle || "Ihre Herausforderung – unsere Unterstützung"
                  : language === "id"
                  ? "Tantangan Perusahaan – Dukungan Persiapan Kami"
                  : "Your Recruitment Challenge – Our Preparation Support"}
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-[#55736b]">
                {language === "de"
                  ? partnerCms?.challengesSubtitle ||
                    "Viele Betriebe finden engagierte Bewerberinnen und Bewerber, doch sprachliche Missverständnisse erschweren den Einstieg."
                  : language === "id"
                  ? "Kendala bahasa dan perbedaan budaya kerja sering menjadi tantangan awal bagi peserta Ausbildung. Kami membantu mempersiapkannya sejak di Medan."
                  : "Language barriers and unfamiliar workplace routines often slow down onboarding. We prepare learners systematically prior to arrival."}
              </p>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {challenges.map((ch: any, idx: number) => {
                const SectorIcon = sectorIcons[idx % sectorIcons.length];
                return (
                  <article
                    key={ch.id || idx}
                    className="flex flex-col justify-between rounded-[1.4rem] border border-[#173d3a]/15 bg-[#f5eee3] p-6"
                  >
                    <div>
                      <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#e7f0e9] text-[#d35f46]">
                        <SectorIcon size={20} />
                      </div>
                      <p className="mt-4 font-mono-ui text-[10px] font-bold uppercase tracking-[0.12em] text-[#d35f46]">
                        {ch.sector}
                      </p>
                      <h3 className="mt-2 font-['Fraunces'] text-2xl font-semibold leading-tight text-[#173d3a]">
                        {ch.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-[#66817a]">{ch.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Collaboration Workflow (4 Steps) */}
        <section className="mx-auto max-w-[1240px] px-5 py-20 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <EmployerLabel>
                {language === "de" ? "Zusammenarbeit" : language === "id" ? "Alur Kerja Sama" : "Cooperation Process"}
              </EmployerLabel>
              <h2 className="mt-5 font-['Fraunces'] text-3xl font-medium leading-[.98] tracking-[-0.055em] sm:text-5xl">
                {language === "de"
                  ? partnerCms?.processTitle || "Wie wir zusammenarbeiten"
                  : language === "id"
                  ? "Bagaimana Kami Bekerja Sama"
                  : "How We Cooperate"}
              </h2>
              <p className="mt-5 text-[15px] leading-7 text-[#66817a]">
                {language === "de"
                  ? partnerCms?.processSubtitle || "Strukturierte Abläufe vom ersten Bedarfgespräch bis zur Vorbereitung der Einreise."
                  : language === "id"
                  ? "Tahapan terstruktur mulai dari pemetaan kebutuhan perusahaan hingga kesiapan dokumen kandidat."
                  : "Clear workflows from initial requirements alignment to pre-departure readiness."}
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {processSteps.map((step: any, idx: number) => (
                <div
                  key={step.id || idx}
                  className="rounded-[1.3rem] border border-[#173d3a]/15 bg-[#fffaf2] p-6"
                >
                  <span className="font-mono-ui text-[11px] font-bold text-[#d35f46]">
                    {step.number || `0${idx + 1}`}
                  </span>
                  <h3 className="mt-3 font-['Fraunces'] text-2xl font-semibold leading-tight text-[#173d3a]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#66817a]">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Candidate Quality Advantages */}
        <section className="bg-[#173d3a] px-5 py-20 text-[#f5eee3] lg:px-8 lg:py-24">
          <div className="mx-auto max-w-[1240px]">
            <div className="max-w-2xl">
              <EmployerLabel light>
                {language === "de" ? "Qualität & Vorbereitung" : language === "id" ? "Keunggulan Persiapan" : "Preparation Standards"}
              </EmployerLabel>
              <h2 className="mt-5 font-['Fraunces'] text-3xl font-medium leading-[.96] tracking-[-0.055em] sm:text-5xl">
                {language === "de"
                  ? partnerCms?.qualityTitle || "Was unsere Kandidaten auszeichnet"
                  : language === "id"
                  ? "Kualitas Persiapan Kandidat Kami"
                  : "What Sets Our Candidates Apart"}
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-[#a9c5bb]">
                {language === "de"
                  ? partnerCms?.qualitySubtitle || "Keine pauschalen Versprechen – sondern nachvollziehbare Vorbereitung."
                  : language === "id"
                  ? "Tanpa janji berlebihan — mengutamakan kesiapan bahasa dan transparansi profil yang dapat diverifikasi."
                  : "No empty promises — verifiable language training and honest applicant documentation."}
              </p>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((b: any, idx: number) => {
                const icons = [MessageSquareText, Building2, ShieldCheck, FileCheck2];
                const Icon = icons[idx % icons.length];
                return (
                  <div
                    key={b.id || idx}
                    className="rounded-[1.3rem] border border-[#a9c5bb]/25 bg-[#244f4a] p-6"
                  >
                    <Icon size={22} className="text-[#f4c76b]" />
                    <h3 className="mt-5 font-['Fraunces'] text-2xl font-semibold leading-tight text-[#f5eee3]">
                      {b.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#cbe0d8]">{b.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Scope Do & Don't Transparency */}
        <section className="mx-auto max-w-[1240px] px-5 py-20 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <EmployerLabel>
              {language === "de" ? "Transparenz & Rahmenbedingungen" : language === "id" ? "Ruang Lingkup & Transparansi" : "Scope & Transparency"}
            </EmployerLabel>
            <h2 className="mt-5 font-['Fraunces'] text-3xl font-medium leading-[.98] tracking-[-0.055em] sm:text-5xl">
              {language === "de"
                ? partnerCms?.scopeTitle || "Was wir leisten – und was wir bewusst nicht versprechen"
                : language === "id"
                ? "Apa yang Kami Lakukan & Batasan Tanggung Jawab"
                : "What We Deliver – and What We Honestly Clarify"}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[1.5rem] border border-[#173d3a]/15 bg-[#e7f0e9] p-7 sm:p-9">
              <div className="flex items-center gap-3 text-[#173d3a]">
                <CheckCircle2 size={22} className="text-[#173d3a]" />
                <h3 className="font-['Fraunces'] text-2xl font-semibold">
                  {language === "de"
                    ? partnerCms?.scopeDoTitle || "Unsere Leistungen"
                    : language === "id"
                    ? "Layanan & Persiapan Kami"
                    : "Our Preparation Scope"}
                </h3>
              </div>
              <ul className="mt-6 space-y-4">
                {scopeDo.map((line, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm leading-6 text-[#315c54]">
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#173d3a] text-[#f5eee3]">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[1.5rem] border border-[#d35f46]/30 bg-[#fffaf2] p-7 sm:p-9">
              <div className="flex items-center gap-3 text-[#d35f46]">
                <ShieldAlert size={22} />
                <h3 className="font-['Fraunces'] text-2xl font-semibold text-[#173d3a]">
                  {language === "de"
                    ? partnerCms?.scopeDontTitle || "Wichtige Klarstellung (Transparenz)"
                    : language === "id"
                    ? "Klarifikasi Penting (Transparansi)"
                    : "Important Transparency Clarifications"}
                </h3>
              </div>
              <ul className="mt-6 space-y-4">
                {scopeDont.map((line, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm leading-6 text-[#55736b]">
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#d35f46]/15 text-[#d35f46]">
                      <AlertCircle size={13} />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 6. Direct Contact & Non-binding Inquiry Form */}
        <section className="mx-auto grid max-w-[1240px] gap-14 px-5 pb-24 lg:grid-cols-[.8fr_1.2fr] lg:px-8 lg:pb-32">
          <div>
            <EmployerLabel>{t("employer.contact_label", "Direktkontakt")}</EmployerLabel>
            <h2 className="mt-6 max-w-md font-['Fraunces'] text-4xl font-medium leading-[.95] tracking-[-0.065em] sm:text-5xl">
              {t("employer.contact_title", "Direkte Abstimmung für Ihren Ausbildungsbetrieb.")}
            </h2>
            <p className="mt-7 max-w-sm text-[15px] leading-7 text-[#66817a]">
              {t(
                "employer.contact_desc",
                "Nennen Sie uns Ihren Ausbildungsbereich oder einen konkreten Kandidatencode. Wir antworten persönlich auf Deutsch, Englisch oder Indonesisch."
              )}
            </p>
            <div className="mt-9 space-y-3 border-t border-[#173d3a]/20 pt-5">
              <p className="font-mono-ui text-[9px] font-bold uppercase tracking-[0.14em] text-[#829891]">
                {contact.location || "Jl. Ternak II No. 39, Medan Polonia, Kota Medan"}
              </p>
              <p className="font-['Fraunces'] text-2xl font-semibold sm:text-3xl">
                {contact.name || "ICH LIEBE DEUTSCH MEDAN"}
              </p>
              <a
                href={`tel:${targetPhone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3 text-sm font-semibold text-[#486961] hover:text-[#d35f46]"
              >
                <Phone size={16} className="text-[#d35f46]" /> {targetPhone}
              </a>
              <a
                href={`mailto:${targetEmail}`}
                className="flex items-center gap-3 text-sm font-semibold text-[#486961] hover:text-[#d35f46]"
              >
                <Mail size={16} className="text-[#d35f46]" /> {targetEmail}
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#e7f0e9] px-4 py-2.5 text-xs font-bold text-[#173d3a] hover:bg-[#173d3a] hover:text-[#f5eee3]"
              >
                <MessageCircle size={15} className="text-[#25d366]" /> WhatsApp: {targetPhone}
              </a>
            </div>
          </div>

          <div id="formulir-partner" className="rounded-[1.5rem] bg-[#173d3a] p-6 text-[#f5eee3] sm:p-9">
            <EmployerLabel light>{t("employer.form_label", "Unternehmensanfrage")}</EmployerLabel>
            <h2 className="mt-6 font-['Fraunces'] text-3xl font-medium leading-[.95] tracking-[-0.055em] sm:text-4xl">
              {language === "de"
                ? partnerCms?.formTitle || "Unverbindliche Unternehmensanfrage"
                : t("employer.form_heading", "Formulir Permintaan Informasi Perusahaan")}
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#a9c5bb]">
              {language === "de"
                ? partnerCms?.formSubtitle ||
                  "Nennen Sie uns Ihren Ausbildungsbereich oder einen konkreten Kandidatencode. Wir melden uns zeitnah persönlich bei Ihnen."
                : t("employer.contact_desc")}
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#a9c5bb]/30 bg-[#244f4a] p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f4c76b] text-[#173d3a]">
                  <Check size={24} strokeWidth={3} />
                </div>
                <h3 className="mt-5 font-['Fraunces'] text-2xl font-semibold text-[#f5eee3]">
                  {t("b2b.success_title", "Vielen Dank – Ihre Anfrage ist eingegangen")}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#cbe0d8]">
                  {t(
                    "b2b.success_desc",
                    "Wir haben Ihre Unternehmensanfrage erhalten und melden uns in Kürze persönlich per E-Mail bei Ihnen."
                  )}
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#f4c76b] px-5 py-2.5 font-mono-ui text-[10px] font-bold uppercase tracking-[0.12em] text-[#f4c76b] hover:bg-[#f4c76b] hover:text-[#173d3a]"
                >
                  {t("b2b.send_another", "Weitere Anfrage senden")}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8" noValidate>
                {formError && (
                  <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-[#e57c61]/60 bg-[#d35f46]/20 px-4 py-3 text-xs font-medium text-[#ffd8ce]">
                    <AlertCircle size={16} className="mt-0.5 shrink-0 text-[#f4c76b]" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="grid gap-2 font-mono-ui text-[9px] font-bold uppercase tracking-[0.12em]">
                    {t("form.company", "Unternehmensname")} *
                    <input
                      name="companyName"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="z. B. Seniorenzentrum Musterstadt GmbH"
                      className="rounded-xl border border-[#a9c5bb]/40 bg-transparent px-4 py-3 font-sans text-sm font-normal normal-case tracking-normal text-[#f5eee3] outline-none placeholder:text-[#a9c5bb]/60 focus:border-[#f4c76b]"
                    />
                  </label>
                  <label className="grid gap-2 font-mono-ui text-[9px] font-bold uppercase tracking-[0.12em]">
                    {t("form.surname", "Ansprechpartner / Position")} *
                    <input
                      name="contactPerson"
                      required
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      placeholder="z. B. Frau Anna Weber (Ausbildungsleitung)"
                      className="rounded-xl border border-[#a9c5bb]/40 bg-transparent px-4 py-3 font-sans text-sm font-normal normal-case tracking-normal text-[#f5eee3] outline-none placeholder:text-[#a9c5bb]/60 focus:border-[#f4c76b]"
                    />
                  </label>
                  <label className="grid gap-2 font-mono-ui text-[9px] font-bold uppercase tracking-[0.12em]">
                    {t("about.form_email", "E-Mail-Adresse")} *
                    <input
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="hr@unternehmen.de"
                      className="rounded-xl border border-[#a9c5bb]/40 bg-transparent px-4 py-3 font-sans text-sm font-normal normal-case tracking-normal text-[#f5eee3] outline-none placeholder:text-[#a9c5bb]/60 focus:border-[#f4c76b]"
                    />
                  </label>
                  <label className="grid gap-2 font-mono-ui text-[9px] font-bold uppercase tracking-[0.12em]">
                    {t("form.phone", "Telefon / WhatsApp (optional)")}
                    <input
                      name="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+49 ..."
                      className="rounded-xl border border-[#a9c5bb]/40 bg-transparent px-4 py-3 font-sans text-sm font-normal normal-case tracking-normal text-[#f5eee3] outline-none placeholder:text-[#a9c5bb]/60 focus:border-[#f4c76b]"
                    />
                  </label>
                  <label className="grid gap-2 font-mono-ui text-[9px] font-bold uppercase tracking-[0.12em]">
                    {t("b2b.field_label", "Ausbildungsbereich")} *
                    <select
                      name="ausbildungField"
                      value={ausbildungField}
                      onChange={(e) => setAusbildungField(e.target.value)}
                      className="rounded-xl border border-[#a9c5bb]/40 bg-[#173d3a] px-4 py-3 font-sans text-sm font-normal normal-case tracking-normal text-[#f5eee3] outline-none focus:border-[#f4c76b]"
                    >
                      {AUSBILDUNG_FIELDS.map((f) => (
                        <option key={f.value} value={f.value}>
                          {language === "de" ? f.labelDe : language === "en" ? f.labelEn : f.labelId}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="grid gap-2 font-mono-ui text-[9px] font-bold uppercase tracking-[0.12em]">
                    {t("b2b.candidate_code_label", "Kandidatencode (optional)")}
                    <input
                      name="candidateCode"
                      value={candidateCode}
                      onChange={(e) => setCandidateCode(e.target.value)}
                      placeholder={t("b2b.candidate_code_placeholder", "z. B. ILD-001")}
                      className="rounded-xl border border-[#a9c5bb]/40 bg-transparent px-4 py-3 font-sans text-sm font-normal normal-case tracking-normal text-[#f5eee3] outline-none placeholder:text-[#a9c5bb]/60 focus:border-[#f4c76b]"
                    />
                  </label>
                  <label className="grid gap-2 font-mono-ui text-[9px] font-bold uppercase tracking-[0.12em] sm:col-span-2">
                    {t("employer.form_message_label", "Ihre Nachricht / gesuchte Ausbildungsplätze")} *
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t(
                        "employer.form_message_placeholder",
                        "Nennen Sie uns Ihren Ausbildungsberuf, gewünschten Starttermin, Sprachniveau oder offene Fragen..."
                      )}
                      className="resize-y rounded-xl border border-[#a9c5bb]/40 bg-transparent px-4 py-3 font-sans text-sm font-normal normal-case tracking-normal text-[#f5eee3] outline-none placeholder:text-[#a9c5bb]/60 focus:border-[#f4c76b]"
                    />
                  </label>
                </div>

                <label className="mt-6 flex items-start gap-3 text-xs leading-5 text-[#a9c5bb]">
                  <input
                    name="privacyAccepted"
                    type="checkbox"
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#f4c76b]"
                  />
                  <span>
                    {t(
                      "b2b.privacy_label",
                      "Ich bin damit einverstanden, dass meine Angaben zur Beantwortung dieser Anfrage gemäß der Datenschutzerklärung verarbeitet werden."
                    )}{" "}
                    <Link href="/datenschutz" className="underline hover:text-[#f4c76b]">
                      Datenschutzerklärung
                    </Link>
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={createInquiry.isPending}
                  className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#f4c76b] px-5 py-3.5 font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#173d3a] transition-transform hover:-translate-y-1 disabled:opacity-60"
                >
                  {createInquiry.isPending
                    ? t("b2b.submitting", "Anfrage wird gesendet...")
                    : t("employer.form_submit", "Unverbindliche Anfrage senden")}
                  <Send size={15} />
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
