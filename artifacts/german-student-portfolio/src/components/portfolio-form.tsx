import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, Check, LoaderCircle, ShieldAlert, ShieldCheck } from "lucide-react";
import type {
  AusbildungField,
  PlacementProgram,
  Student,
  StudentInput,
  StudentInputLevel,
  StudentInputStatus,
} from "@workspace/api-client-react";
import { LevelBadge, SectionEyebrow } from "@/components/portfolio-ui";
import { ImageUploader } from "@/components/image-uploader";

export type PortfolioDraft = {
  name: string;
  email: string;
  phone: string;
  photoUrl: string;
  level: StudentInputLevel;
  status: StudentInputStatus;
  cohort: string;
  joinedAt: string;
  bio: string;
  speakingVideoUrl: string;
  certificateName: string;
  certificateUrl: string;
  // B2B fields
  ausbildungField: AusbildungField | "";
  desiredProfession: string;
  certificateType: string;
  certificateLevel: string;
  certificateDate: string;
  hasOfficialCertificate: boolean;
  schoolDegree: string;
  schoolGraduationYear: string;
  experienceNotes: string;
  strengths: string;
  motivation: string;
  desiredStart: string;
  onlineInterviewAvailable: boolean;
  documentsStatus: string;
  visaStatus: string;
  // Consent & Privacy
  publicConsent: boolean;
  publicConsentDate: string;
  publicDisplayName: string;
  publicCode: string;
  videoPublic: boolean;
  documentsPublic: boolean;
  // Placement
  hasPlacement: boolean;
  country: string;
  program: PlacementProgram;
  company: string;
  placedAt: string;
};

export const blankDraft: PortfolioDraft = {
  name: "",
  email: "",
  phone: "",
  photoUrl: "",
  level: "A1",
  status: "training",
  cohort: "",
  joinedAt: new Date().toISOString().slice(0, 10),
  bio: "",
  speakingVideoUrl: "",
  certificateName: "",
  certificateUrl: "",
  ausbildungField: "Pflege",
  desiredProfession: "",
  certificateType: "",
  certificateLevel: "",
  certificateDate: "",
  hasOfficialCertificate: false,
  schoolDegree: "",
  schoolGraduationYear: "",
  experienceNotes: "",
  strengths: "",
  motivation: "",
  desiredStart: "",
  onlineInterviewAvailable: true,
  documentsStatus: "in_vorbereitung",
  visaStatus: "noch_nicht_beantragt",
  publicConsent: false,
  publicConsentDate: "",
  publicDisplayName: "",
  publicCode: "",
  videoPublic: false,
  documentsPublic: false,
  hasPlacement: false,
  country: "Jerman",
  program: "Ausbildung",
  company: "",
  placedAt: new Date().toISOString().slice(0, 10),
};

export function draftFromStudent(student: Student): PortfolioDraft {
  return {
    name: student.name,
    email: student.email,
    phone: student.phone || "",
    photoUrl: student.photoUrl || "",
    level: student.level,
    status: student.status,
    cohort: student.cohort,
    joinedAt: student.joinedAt.slice(0, 10),
    bio: student.bio || "",
    speakingVideoUrl: student.speakingVideoUrl || "",
    certificateName: student.certificateName || "",
    certificateUrl: student.certificateUrl || "",
    ausbildungField: (student.ausbildungField as AusbildungField) || "Pflege",
    desiredProfession: student.desiredProfession || "",
    certificateType: student.certificateType || "",
    certificateLevel: student.certificateLevel || "",
    certificateDate: student.certificateDate || "",
    hasOfficialCertificate: Boolean(student.hasOfficialCertificate),
    schoolDegree: student.schoolDegree || "",
    schoolGraduationYear: student.schoolGraduationYear || "",
    experienceNotes: student.experienceNotes || "",
    strengths: student.strengths || "",
    motivation: student.motivation || "",
    desiredStart: student.desiredStart || "",
    onlineInterviewAvailable: student.onlineInterviewAvailable !== false,
    documentsStatus: student.documentsStatus || "in_vorbereitung",
    visaStatus: student.visaStatus || "noch_nicht_beantragt",
    publicConsent: Boolean(student.publicConsent),
    publicConsentDate: student.publicConsentDate ? student.publicConsentDate.slice(0, 10) : "",
    publicDisplayName: student.publicDisplayName || "",
    publicCode: student.publicCode || "",
    videoPublic: Boolean(student.videoPublic),
    documentsPublic: Boolean(student.documentsPublic),
    hasPlacement: Boolean(student.placement),
    country: student.placement?.country || "Jerman",
    program: student.placement?.program || "Ausbildung",
    company: student.placement?.company || "",
    placedAt: student.placement?.placedAt?.slice(0, 10) || new Date().toISOString().slice(0, 10),
  };
}

export function PortfolioForm({
  initial = blankDraft,
  mode,
  onSubmit,
  isPending,
  onCancel,
}: {
  initial?: PortfolioDraft;
  mode: "create" | "edit";
  onSubmit: (payload: StudentInput) => void;
  isPending: boolean;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState<PortfolioDraft>(initial);

  useEffect(() => {
    setDraft(initial);
  }, [initial]);

  const update = (key: keyof PortfolioDraft, value: string | boolean) => {
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload: StudentInput = {
      name: draft.name.trim(),
      email: draft.email.trim(),
      phone: draft.phone.trim() || undefined,
      photoUrl: draft.photoUrl.trim() || undefined,
      level: draft.level,
      status: draft.status,
      cohort: draft.cohort.trim(),
      joinedAt: draft.joinedAt,
      bio: draft.bio.trim() || undefined,
      speakingVideoUrl: draft.speakingVideoUrl.trim() || undefined,
      certificateName: draft.certificateName.trim() || undefined,
      certificateUrl: draft.certificateUrl.trim() || undefined,
      ausbildungField: (draft.ausbildungField || undefined) as AusbildungField | undefined,
      desiredProfession: draft.desiredProfession.trim() || undefined,
      certificateType: draft.certificateType.trim() || undefined,
      certificateLevel: draft.certificateLevel.trim() || undefined,
      certificateDate: draft.certificateDate.trim() || undefined,
      hasOfficialCertificate: draft.hasOfficialCertificate,
      schoolDegree: draft.schoolDegree.trim() || undefined,
      schoolGraduationYear: draft.schoolGraduationYear.trim() || undefined,
      experienceNotes: draft.experienceNotes.trim() || undefined,
      strengths: draft.strengths.trim() || undefined,
      motivation: draft.motivation.trim() || undefined,
      desiredStart: draft.desiredStart.trim() || undefined,
      onlineInterviewAvailable: draft.onlineInterviewAvailable,
      documentsStatus: draft.documentsStatus.trim() || undefined,
      visaStatus: draft.visaStatus.trim() || undefined,
      publicConsent: draft.publicConsent,
      publicConsentDate:
        draft.publicConsent
          ? draft.publicConsentDate.trim() || new Date().toISOString().slice(0, 10)
          : undefined,
      publicDisplayName: draft.publicDisplayName.trim() || undefined,
      publicCode: draft.publicCode.trim() || undefined,
      videoPublic: draft.videoPublic,
      documentsPublic: draft.documentsPublic,
      ...(draft.hasPlacement
        ? {
            placement: {
              country: draft.country.trim(),
              program: draft.program,
              company: draft.company.trim() || undefined,
              placedAt: draft.placedAt,
            },
          }
        : {}),
    };
    onSubmit(payload);
  };

  return (
    <form onSubmit={submit} className="space-y-7">
      {/* 01 · Identitas */}
      <section className="rounded-2xl border border-[#dfe8f0] bg-white p-5 soft-shadow sm:p-7">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <SectionEyebrow>01 · Identitas Internal</SectionEyebrow>
            <h2 className="mt-1 text-lg font-bold text-[#263e5b]">Profil siswa (data internal)</h2>
            <p className="mt-1 text-xs text-[#8193a7]">
              Email dan nomor telepon hanya tersimpan di admin internal dan tidak pernah dikirim ke halaman publik.
            </p>
          </div>
          <LevelBadge level={draft.level} large />
        </div>

        <div className="mb-6 rounded-xl border border-[#e4edf5] bg-[#fbfdff] p-4 sm:p-5">
          <ImageUploader
            id="student-photo-uploader"
            label="Foto Profil Siswa"
            value={draft.photoUrl}
            onChange={(url) => update("photoUrl", url)}
            aspectRatio="circle"
            maxDimension={800}
            helpText="Pilih atau tarik foto profil siswa dari perangkat komputer atau ponsel Anda."
            placeholder="https://images.unsplash.com/..."
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Nama lengkap" required>
            <input
              required
              minLength={2}
              value={draft.name}
              onChange={(event) => update("name", event.target.value)}
              placeholder="Contoh: Nadya Putri"
              className="field-input"
              data-testid="input-student-name"
            />
          </Field>
          <Field label="Email (Privat)" required>
            <input
              required
              type="email"
              value={draft.email}
              onChange={(event) => update("email", event.target.value)}
              placeholder="nadya@email.com"
              className="field-input"
              data-testid="input-student-email"
            />
          </Field>
          <Field label="Nomor telepon (Privat)">
            <input
              value={draft.phone}
              onChange={(event) => update("phone", event.target.value)}
              placeholder="+62 812…"
              className="field-input"
              data-testid="input-student-phone"
            />
          </Field>
          <Field label="Cohort / kelas" required>
            <input
              required
              value={draft.cohort}
              onChange={(event) => update("cohort", event.target.value)}
              placeholder="Cohort 2026 · Intensif B1/B2"
              className="field-input"
              data-testid="input-student-cohort"
            />
          </Field>
          <Field label="Tanggal bergabung" required>
            <input
              required
              type="date"
              value={draft.joinedAt}
              onChange={(event) => update("joinedAt", event.target.value)}
              className="field-input"
              data-testid="input-student-joined"
            />
          </Field>
        </div>

        <Field label="Bio singkat / Ringkasan profil">
          <textarea
            value={draft.bio}
            onChange={(event) => update("bio", event.target.value)}
            placeholder="Ceritakan fokus belajar, karakter kerja, atau kesiapan kandidat…"
            className="field-input mt-5 min-h-[96px] resize-y py-3"
            data-testid="input-student-bio"
          />
        </Field>
      </section>

      {/* 02 · Kesiapan Bahasa & Sertifikat */}
      <section className="rounded-2xl border border-[#dfe8f0] bg-white p-5 soft-shadow sm:p-7">
        <div className="mb-6">
          <SectionEyebrow>02 · Bahasa & Sertifikat</SectionEyebrow>
          <h2 className="mt-1 text-lg font-bold text-[#263e5b]">Status kursus dan verifikasi sertifikat</h2>
          <p className="mt-1 text-xs text-[#8193a7]">
            Pisahkan antara level kursus saat ini dan kepemilikan sertifikat resmi (Goethe-Zertifikat / telc / ÖSD) agar transparan bagi perusahaan Jerman.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Level bahasa saat ini" required>
            <select
              required
              value={draft.level}
              onChange={(event) => update("level", event.target.value)}
              className="field-input"
              data-testid="select-student-level"
            >
              <option value="A1">A1 · Pemula</option>
              <option value="A2">A2 · Dasar</option>
              <option value="B1">B1 · Menengah</option>
              <option value="B2">B2 · Mandiri</option>
            </select>
          </Field>
          <Field label="Status kesiapan" required>
            <select
              required
              value={draft.status}
              onChange={(event) => update("status", event.target.value)}
              className="field-input"
              data-testid="select-student-status"
            >
              <option value="training">Dalam pelatihan (training)</option>
              <option value="in_progress">Sedang kursus (in_progress)</option>
              <option value="ready">Siap ditempatkan (ready)</option>
              <option value="placed">Sudah ditempatkan (placed)</option>
            </select>
          </Field>

          <Field label="Jenis sertifikat (Goethe / telc / ÖSD)">
            <input
              value={draft.certificateType}
              onChange={(event) => update("certificateType", event.target.value)}
              placeholder="Contoh: Goethe-Zertifikat / telc Deutsch"
              className="field-input"
            />
          </Field>
          <Field label="Level sertifikat resmi">
            <select
              value={draft.certificateLevel}
              onChange={(event) => update("certificateLevel", event.target.value)}
              className="field-input"
            >
              <option value="">Belum ada / Dalam persiapan</option>
              <option value="A1">A1</option>
              <option value="A2">A2</option>
              <option value="B1">B1</option>
              <option value="B2">B2</option>
            </select>
          </Field>

          <Field label="Tanggal lulus sertifikat">
            <input
              type="date"
              value={draft.certificateDate}
              onChange={(event) => update("certificateDate", event.target.value)}
              className="field-input"
            />
          </Field>
          <Field label="Nama sertifikat (ringkas)">
            <input
              value={draft.certificateName}
              onChange={(event) => update("certificateName", event.target.value)}
              placeholder="Goethe-Zertifikat B1"
              className="field-input"
              data-testid="input-certificate-name"
            />
          </Field>
          <Field label="URL video speaking (YouTube / Google Drive)">
            <input
              type="url"
              value={draft.speakingVideoUrl}
              onChange={(event) => update("speakingVideoUrl", event.target.value)}
              placeholder="https://youtube.com/..."
              className="field-input"
              data-testid="input-speaking-video"
            />
          </Field>
          <div className="flex items-end pb-2">
            <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#dce7ef] bg-[#f8fbfd] px-4 py-2.5 text-xs font-bold text-[#2f5270]">
              <input
                type="checkbox"
                checked={draft.hasOfficialCertificate}
                onChange={(event) => update("hasOfficialCertificate", event.target.checked)}
                className="h-4 w-4 accent-[#1b5a9f]"
              />
              Memiliki sertifikat resmi (sudah lulus ujian)
            </label>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-[#e4edf5] bg-[#fbfdff] p-4 sm:p-5">
          <ImageUploader
            id="certificate-uploader"
            label="Bukti / Foto Sertifikat Bahasa"
            value={draft.certificateUrl}
            onChange={(url) => update("certificateUrl", url)}
            aspectRatio="banner"
            maxDimension={1600}
            helpText="Unggah scan atau foto sertifikat bahasa (Goethe/telc/ÖSD) langsung dari perangkat Anda."
            placeholder="https://..."
          />
        </div>
      </section>

      {/* 03 · Data Kandidat B2B (Ausbildung) */}
      <section className="rounded-2xl border border-[#dfe8f0] bg-white p-5 soft-shadow sm:p-7">
        <div className="mb-6">
          <SectionEyebrow>03 · Profil B2B Ausbildung</SectionEyebrow>
          <h2 className="mt-1 text-lg font-bold text-[#263e5b]">Data kandidat untuk perusahaan Jerman</h2>
          <p className="mt-1 text-xs text-[#8193a7]">
            Informasi profesional berbahasa Jerman atau Indonesia/Inggris yang tampil di modal profil kandidat (/kandidaten).
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Bidang Ausbildung utama">
            <select
              value={draft.ausbildungField}
              onChange={(event) => update("ausbildungField", event.target.value)}
              className="field-input"
            >
              <option value="Pflege">Pflege (Keperawatan)</option>
              <option value="Hotel und Gastronomie">Hotel und Gastronomie</option>
              <option value="Logistik">Logistik</option>
              <option value="Andere">Andere (Lainnya)</option>
            </select>
          </Field>
          <Field label="Profesi tujuan spesifik (DE)">
            <input
              value={draft.desiredProfession}
              onChange={(event) => update("desiredProfession", event.target.value)}
              placeholder="Contoh: Pflegefachfrau / Hotelfachmann / Fachkraft für Lagerlogistik"
              className="field-input"
            />
          </Field>
          <Field label="Pendidikan terakhir">
            <input
              value={draft.schoolDegree}
              onChange={(event) => update("schoolDegree", event.target.value)}
              placeholder="Contoh: SMA IPA / SMK Keperawatan / D3 Kebidanan"
              className="field-input"
            />
          </Field>
          <Field label="Tahun kelulusan sekolah">
            <input
              value={draft.schoolGraduationYear}
              onChange={(event) => update("schoolGraduationYear", event.target.value)}
              placeholder="Contoh: 2023"
              className="field-input"
            />
          </Field>
          <Field label="Rencana mulai Ausbildung (Desired Start)">
            <input
              value={draft.desiredStart}
              onChange={(event) => update("desiredStart", event.target.value)}
              placeholder="Contoh: August / September 2026 atau Ab sofort"
              className="field-input"
            />
          </Field>
          <Field label="Status kelengkapan dokumen">
            <select
              value={draft.documentsStatus}
              onChange={(event) => update("documentsStatus", event.target.value)}
              className="field-input"
            >
              <option value="vollstaendig">Vollständig (Lengkap & siap)</option>
              <option value="in_vorbereitung">In Vorbereitung (Dalam penyusunan/terjemahan)</option>
              <option value="teilweise">Teilweise vorhanden (Sebagian tersedia)</option>
            </select>
          </Field>
          <Field label="Status visa">
            <select
              value={draft.visaStatus}
              onChange={(event) => update("visaStatus", event.target.value)}
              className="field-input"
            >
              <option value="noch_nicht_beantragt">Noch nicht beantragt (Belum diajukan)</option>
              <option value="in_vorbereitung">In Vorbereitung (Persiapan dokumen visa)</option>
              <option value="beantragt">Beantragt (Sedang proses kedutaan)</option>
              <option value="erteilt">Erteilt (Disetujui)</option>
            </select>
          </Field>
          <div className="flex items-end pb-2">
            <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#dce7ef] bg-[#f8fbfd] px-4 py-2.5 text-xs font-bold text-[#2f5270]">
              <input
                type="checkbox"
                checked={draft.onlineInterviewAvailable}
                onChange={(event) => update("onlineInterviewAvailable", event.target.checked)}
                className="h-4 w-4 accent-[#1b5a9f]"
              />
              Siap mengikuti wawancara online (Zoom/Teams)
            </label>
          </div>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field label="Pengalaman relevan / Magang">
            <textarea
              value={draft.experienceNotes}
              onChange={(event) => update("experienceNotes", event.target.value)}
              placeholder="Contoh: Praktikum 6 Monate im Krankenhaus Medan, Patientenbetreuung..."
              className="field-input min-h-[88px] resize-y py-2.5"
            />
          </Field>
          <Field label="Kekuatan & karakter kerja (Stärken)">
            <textarea
              value={draft.strengths}
              onChange={(event) => update("strengths", event.target.value)}
              placeholder="Contoh: Zuverlässig, pünktlich, empathisch, teamfähig..."
              className="field-input min-h-[88px] resize-y py-2.5"
            />
          </Field>
        </div>
        <div className="mt-5">
          <Field label="Motivasi bekerja / Ausbildung di Jerman">
            <textarea
              value={draft.motivation}
              onChange={(event) => update("motivation", event.target.value)}
              placeholder="Ringkasan motivasi kandidat dalam bahasa Jerman/Indonesia..."
              className="field-input min-h-[88px] resize-y py-2.5"
            />
          </Field>
        </div>
      </section>

      {/* 04 · Publik-Consent & Datenschutz */}
      <section className="rounded-2xl border-2 border-[#c8dce8] bg-[#f8fcff] p-5 soft-shadow sm:p-7">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <SectionEyebrow>04 · Publik-Consent & Datenschutz</SectionEyebrow>
            <h2 className="mt-1 flex items-center gap-2 text-lg font-bold text-[#1f3d5a]">
              {draft.publicConsent ? (
                <ShieldCheck size={18} className="text-[#187962]" />
              ) : (
                <ShieldAlert size={18} className="text-[#b86d16]" />
              )}
              Persetujuan Tampil di Halaman Publik (/kandidaten)
            </h2>
            <p className="mt-1 text-xs text-[#647b92]">
              Hanya siswa yang telah memberikan persetujuan tertulis/tercatat yang boleh ditampilkan kepada perusahaan Jerman di `/kandidaten`.
            </p>
          </div>
          <label className="flex shrink-0 cursor-pointer items-center gap-2.5 rounded-xl border border-[#9cc4dc] bg-white px-4 py-2.5 text-xs font-bold text-[#1b5a9f] shadow-sm">
            <input
              type="checkbox"
              checked={draft.publicConsent}
              onChange={(event) => update("publicConsent", event.target.checked)}
              className="h-4 w-4 accent-[#1b5a9f]"
            />
            Aktifkan Profil Publik
          </label>
        </div>

        {!draft.publicConsent && (
          <div className="mb-5 rounded-xl border border-[#f0d49a] bg-[#fff9eb] px-4 py-3 text-xs font-semibold text-[#875812]">
            Perhatian: Karena persetujuan publik belum diaktifkan, profil siswa ini TIDAK akan muncul di halaman publik `/kandidaten` dan `/api/public/students`.
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="Nama tampilan publik (Display Name)">
            <input
              value={draft.publicDisplayName}
              onChange={(event) => update("publicDisplayName", event.target.value)}
              placeholder="Contoh: Nadya P. (atau nama singkat)"
              className="field-input bg-white"
            />
          </Field>
          <Field label="Kode kandidat publik (Public Code)">
            <input
              value={draft.publicCode}
              onChange={(event) => update("publicCode", event.target.value)}
              placeholder="Otomatis jika dikosongkan, misal ILD-001"
              className="field-input bg-white font-mono text-xs"
            />
          </Field>
          <Field label="Tanggal persetujuan (Consent Date)">
            <input
              type="date"
              value={draft.publicConsentDate}
              onChange={(event) => update("publicConsentDate", event.target.value)}
              className="field-input bg-white"
            />
          </Field>
        </div>

        <div className="mt-4 flex flex-wrap gap-4">
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#dbe7f0] bg-white px-3.5 py-2 text-xs font-semibold text-[#3f5d78]">
            <input
              type="checkbox"
              checked={draft.videoPublic}
              onChange={(event) => update("videoPublic", event.target.checked)}
              className="h-4 w-4 accent-[#1b5a9f]"
            />
            Izinkan link video perkenalan tampil di publik
          </label>
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#dbe7f0] bg-white px-3.5 py-2 text-xs font-semibold text-[#3f5d78]">
            <input
              type="checkbox"
              checked={draft.documentsPublic}
              onChange={(event) => update("documentsPublic", event.target.checked)}
              className="h-4 w-4 accent-[#1b5a9f]"
            />
            Izinkan lampiran sertifikat dilihat dari profil publik
          </label>
        </div>
      </section>

      {/* 05 · Penempatan */}
      <section className="rounded-2xl border border-[#dfe8f0] bg-white p-5 soft-shadow sm:p-7">
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <SectionEyebrow>05 · Penempatan</SectionEyebrow>
            <h2 className="mt-1 text-lg font-bold text-[#263e5b]">Detail perusahaan penerima</h2>
            <p className="mt-1 text-xs text-[#8193a7]">Isi jika kandidat sudah menandatangani kontrak atau memiliki penempatan di Jerman.</p>
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-[#52708c]">
            <input
              type="checkbox"
              checked={draft.hasPlacement}
              onChange={(event) => update("hasPlacement", event.target.checked)}
              className="h-4 w-4 accent-[#1b5a9f]"
              data-testid="checkbox-placement"
            />
            Ada penempatan
          </label>
        </div>

        {draft.hasPlacement && (
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label="Negara" required>
              <input
                required
                value={draft.country}
                onChange={(event) => update("country", event.target.value)}
                className="field-input"
                data-testid="input-placement-country"
              />
            </Field>
            <Field label="Program" required>
              <select
                required
                value={draft.program}
                onChange={(event) => update("program", event.target.value)}
                className="field-input"
                data-testid="select-placement-program"
              >
                <option value="Ausbildung">Ausbildung</option>
                <option value="Arbeit">Arbeit</option>
                <option value="Praktikum">Praktikum</option>
              </select>
            </Field>
            <Field label="Nama perusahaan (Privat di admin)">
              <input
                value={draft.company}
                onChange={(event) => update("company", event.target.value)}
                placeholder="Nama partner / rumah sakit / hotel"
                className="field-input"
                data-testid="input-placement-company"
              />
            </Field>
            <Field label="Tanggal penempatan" required>
              <input
                required
                type="date"
                value={draft.placedAt}
                onChange={(event) => update("placedAt", event.target.value)}
                className="field-input"
                data-testid="input-placement-date"
              />
            </Field>
          </div>
        )}
      </section>

      <div className="flex flex-col-reverse justify-between gap-3 border-t border-[#dfe8f0] pt-6 sm:flex-row">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold text-[#71869d] hover:bg-[#edf4f8] hover:text-[#315a79]"
          data-testid="button-cancel-form"
        >
          <ArrowLeft size={16} /> Batal
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#1b5a9f] px-5 text-sm font-bold text-white shadow-[0_8px_16px_rgba(27,90,159,.15)] hover:bg-[#154d8b] disabled:opacity-60"
          data-testid="button-submit-portfolio"
        >
          {isPending ? (
            <>
              <LoaderCircle size={16} className="animate-spin" />
              Menyimpan…
            </>
          ) : (
            <>
              <Check size={16} />
              {mode === "create" ? "Simpan portofolio" : "Simpan perubahan"}
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[11px] font-bold uppercase tracking-[.08em] text-[#748aa1]">
        {label}
        {required && <span className="ml-1 text-[#2f81a0]">*</span>}
      </span>
      {children}
    </label>
  );
}