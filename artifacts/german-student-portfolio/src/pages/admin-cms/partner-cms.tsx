import { useState, useEffect } from "react";
import { useCmsSection, useUpdateCmsSection, useResetCms } from "@/lib/use-cms";
import { CmsLayout } from "./cms-layout";
import { SectionEyebrow } from "@/components/portfolio-ui";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { UserCheck, Building2, ShieldCheck, CheckCircle2, FileText } from "lucide-react";

export default function PartnerCms() {
  const { data, isLoading } = useCmsSection("partner");
  const updateMutation = useUpdateCmsSection("partner");
  const resetMutation = useResetCms();

  const [form, setForm] = useState<any>({});
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    if (data) setForm(data);
  }, [data]);

  const handleFieldChange = (key: string, value: any) => {
    setSaved(false);
    setError("");
    setForm((prev: any) => ({ ...prev, [key]: value }));
  };

  const handleContactPersonChange = (key: string, value: any) => {
    setSaved(false);
    setError("");
    setForm((prev: any) => ({
      ...prev,
      contactPerson: { ...(prev.contactPerson || {}), [key]: value },
    }));
  };

  const updateArrayItem = (arrayKey: string, idx: number, field: string, value: string) => {
    setSaved(false);
    const list = [...(form[arrayKey] || [])];
    list[idx] = { ...list[idx], [field]: value };
    setForm((prev: any) => ({ ...prev, [arrayKey]: list }));
  };

  const handleSave = () => {
    setError("");
    updateMutation.mutate(form, {
      onSuccess: () => setSaved(true),
      onError: (err: any) => setError(err.message || "Gagal menyimpan data Untuk Perusahaan"),
    });
  };

  const handleReset = () => {
    resetMutation.mutate("partner", {
      onSuccess: (res: any) => {
        if (res?.data) {
          setForm(res.data);
        }
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
        setShowResetConfirm(false);
      },
      onError: (err: any) => {
        setError(err.message || "Gagal mengembalikan konfigurasi partner");
        setShowResetConfirm(false);
      },
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-28 rounded-2xl shimmer" />
        <div className="h-96 rounded-2xl shimmer" />
      </div>
    );
  }

  return (
    <CmsLayout
      title="Kelola Halaman Untuk Perusahaan Jerman (/fuer-unternehmen)"
      subtitle="Atur 7 blok konten B2B Jerman: Hero, 4 Sektor Tantangan, 4 Langkah Kerja Sama, Keunggulan Kandidat, Batas Layanan, Kontak, dan Form Inquiry."
      publicHref="/fuer-unternehmen"
      isSaving={updateMutation.isPending}
      isSaved={saved}
      errorMessage={error}
      onSave={handleSave}
      onReset={() => setShowResetConfirm(true)}
      isResetting={resetMutation.isPending}
    >
      <div className="space-y-6">
        {/* 1. HERO & LEGAL BADGE */}
        <section className="rounded-2xl border border-[#dce7ef] bg-white p-6 shadow-sm sm:p-7">
          <div className="border-b border-[#eef4f8] pb-4">
            <SectionEyebrow>1. Hero B2B</SectionEyebrow>
            <h2 className="text-lg font-bold text-[#233d59]">Header & Banner Perusahaan Jerman</h2>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Eyebrow</label>
              <input
                type="text"
                value={form.headerEyebrow || ""}
                onChange={(e) => handleFieldChange("headerEyebrow", e.target.value)}
                className="field-input mt-1.5"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Nomor Izin Lembaga (Opsional)</label>
              <input
                type="text"
                value={form.legalLicenseNumber || ""}
                onChange={(e) => handleFieldChange("legalLicenseNumber", e.target.value)}
                placeholder="Kosongkan jika belum ada nomor izin"
                className="field-input mt-1.5 font-mono text-xs"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#45627c]">Judul Utama Hero (Bahasa Jerman Formal)</label>
              <input
                type="text"
                value={form.headerTitle || ""}
                onChange={(e) => handleFieldChange("headerTitle", e.target.value)}
                className="field-input mt-1.5 font-bold"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#45627c]">Subjudul / Deskripsi B2B</label>
              <textarea
                rows={2}
                value={form.headerSubtitle || ""}
                onChange={(e) => handleFieldChange("headerSubtitle", e.target.value)}
                className="field-input mt-1.5"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Teks CTA Utama</label>
              <input
                type="text"
                value={form.heroCtaPrimary || ""}
                onChange={(e) => handleFieldChange("heroCtaPrimary", e.target.value)}
                className="field-input mt-1.5"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Teks CTA Sekunder</label>
              <input
                type="text"
                value={form.heroCtaSecondary || ""}
                onChange={(e) => handleFieldChange("heroCtaSecondary", e.target.value)}
                className="field-input mt-1.5"
              />
            </div>
          </div>
        </section>

        {/* 2. CHALLENGES */}
        <section className="rounded-2xl border border-[#dce7ef] bg-white p-6 shadow-sm sm:p-7">
          <div className="flex items-center gap-2 border-b border-[#eef4f8] pb-4">
            <Building2 className="text-[#1b5a9f]" size={18} />
            <h2 className="text-base font-bold text-[#233d59]">2. Tantangan & 4 Sektor Utama</h2>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Judul Bagian</label>
              <input
                type="text"
                value={form.challengesTitle || ""}
                onChange={(e) => handleFieldChange("challengesTitle", e.target.value)}
                className="field-input mt-1.5"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Subjudul Bagian</label>
              <input
                type="text"
                value={form.challengesSubtitle || ""}
                onChange={(e) => handleFieldChange("challengesSubtitle", e.target.value)}
                className="field-input mt-1.5"
              />
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {(form.challenges || []).map((item: any, idx: number) => (
              <div key={item.id || idx} className="rounded-xl border border-[#e2ecf4] bg-[#f8fbfd] p-4 space-y-2">
                <input
                  type="text"
                  value={item.sector || ""}
                  onChange={(e) => updateArrayItem("challenges", idx, "sector", e.target.value)}
                  className="field-input bg-white text-xs font-bold"
                  placeholder="Sektor (e.g. Pflege)"
                />
                <input
                  type="text"
                  value={item.title || ""}
                  onChange={(e) => updateArrayItem("challenges", idx, "title", e.target.value)}
                  className="field-input bg-white text-xs font-semibold"
                  placeholder="Judul dukungan"
                />
                <textarea
                  rows={2}
                  value={item.description || ""}
                  onChange={(e) => updateArrayItem("challenges", idx, "description", e.target.value)}
                  className="field-input bg-white text-xs"
                  placeholder="Deskripsi..."
                />
              </div>
            ))}
          </div>
        </section>

        {/* 3. PROCESS STEPS */}
        <section className="rounded-2xl border border-[#dce7ef] bg-white p-6 shadow-sm sm:p-7">
          <div className="flex items-center gap-2 border-b border-[#eef4f8] pb-4">
            <CheckCircle2 className="text-[#1b5a9f]" size={18} />
            <h2 className="text-base font-bold text-[#233d59]">3. Alur Kerja Sama (4 Langkah)</h2>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Judul Alur</label>
              <input
                type="text"
                value={form.processTitle || ""}
                onChange={(e) => handleFieldChange("processTitle", e.target.value)}
                className="field-input mt-1.5"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Subjudul Alur</label>
              <input
                type="text"
                value={form.processSubtitle || ""}
                onChange={(e) => handleFieldChange("processSubtitle", e.target.value)}
                className="field-input mt-1.5"
              />
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {(form.processSteps || []).map((step: any, idx: number) => (
              <div key={step.id || idx} className="rounded-xl border border-[#e2ecf4] bg-[#f8fbfd] p-4 space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={step.number || ""}
                    onChange={(e) => updateArrayItem("processSteps", idx, "number", e.target.value)}
                    className="field-input bg-white w-16 font-mono text-xs text-center"
                  />
                  <input
                    type="text"
                    value={step.title || ""}
                    onChange={(e) => updateArrayItem("processSteps", idx, "title", e.target.value)}
                    className="field-input bg-white text-xs font-bold flex-1"
                  />
                </div>
                <textarea
                  rows={2}
                  value={step.description || ""}
                  onChange={(e) => updateArrayItem("processSteps", idx, "description", e.target.value)}
                  className="field-input bg-white text-xs"
                />
              </div>
            ))}
          </div>
        </section>

        {/* 4. BENEFITS & SCOPE DO/DONT */}
        <section className="rounded-2xl border border-[#dce7ef] bg-white p-6 shadow-sm sm:p-7">
          <div className="flex items-center gap-2 border-b border-[#eef4f8] pb-4">
            <ShieldCheck className="text-[#1b5a9f]" size={18} />
            <h2 className="text-base font-bold text-[#233d59]">4. Keunggulan & Klarifikasi Transparansi (Do / Don't)</h2>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Judul Keunggulan Kandidat</label>
              <input
                type="text"
                value={form.qualityTitle || ""}
                onChange={(e) => handleFieldChange("qualityTitle", e.target.value)}
                className="field-input mt-1.5"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Subjudul Keunggulan</label>
              <input
                type="text"
                value={form.qualitySubtitle || ""}
                onChange={(e) => handleFieldChange("qualitySubtitle", e.target.value)}
                className="field-input mt-1.5"
              />
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {(form.benefits || []).map((b: any, idx: number) => (
              <div key={b.id || idx} className="rounded-xl border border-[#e2ecf4] bg-[#f8fbfd] p-3.5 space-y-2">
                <input
                  type="text"
                  value={b.title || ""}
                  onChange={(e) => updateArrayItem("benefits", idx, "title", e.target.value)}
                  className="field-input bg-white text-xs font-bold"
                />
                <textarea
                  rows={2}
                  value={b.description || ""}
                  onChange={(e) => updateArrayItem("benefits", idx, "description", e.target.value)}
                  className="field-input bg-white text-xs"
                />
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 border-t border-[#eef4f8] pt-5">
            <div>
              <label className="block text-xs font-bold text-[#17705b]">Judul Kolom "Unsere Leistungen" (1 baris = 1 poin)</label>
              <input
                type="text"
                value={form.scopeDoTitle || ""}
                onChange={(e) => handleFieldChange("scopeDoTitle", e.target.value)}
                className="field-input mt-1.5 mb-2 font-bold"
              />
              <textarea
                rows={5}
                value={(form.scopeDo || []).join("\n")}
                onChange={(e) =>
                  handleFieldChange(
                    "scopeDo",
                    e.target.value.split("\n").map((s) => s.trim()).filter(Boolean),
                  )
                }
                className="field-input text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#b4532c]">Judul Kolom "Wichtige Klarstellung" (1 baris = 1 poin)</label>
              <input
                type="text"
                value={form.scopeDontTitle || ""}
                onChange={(e) => handleFieldChange("scopeDontTitle", e.target.value)}
                className="field-input mt-1.5 mb-2 font-bold"
              />
              <textarea
                rows={5}
                value={(form.scopeDont || []).join("\n")}
                onChange={(e) =>
                  handleFieldChange(
                    "scopeDont",
                    e.target.value.split("\n").map((s) => s.trim()).filter(Boolean),
                  )
                }
                className="field-input text-xs"
              />
            </div>
          </div>
        </section>

        {/* 5. KONTAK & FORM INQUIRY */}
        <section className="rounded-2xl border border-[#dce7ef] bg-white p-6 shadow-sm sm:p-7">
          <div className="flex items-center gap-2 border-b border-[#eef4f8] pb-4">
            <UserCheck className="text-[#1b5a9f]" size={18} />
            <h2 className="text-base font-bold text-[#233d59]">5. Kontak Koordinator & Teks Formulir Inquiry</h2>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Nama Lembaga / Narahubung</label>
              <input
                type="text"
                value={form.contactPerson?.name || ""}
                onChange={(e) => handleContactPersonChange("name", e.target.value)}
                className="field-input mt-1.5 font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Peran</label>
              <input
                type="text"
                value={form.contactPerson?.role || ""}
                onChange={(e) => handleContactPersonChange("role", e.target.value)}
                className="field-input mt-1.5"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Nomor Telepon / WhatsApp</label>
              <input
                type="text"
                value={form.contactPerson?.phone || ""}
                onChange={(e) => handleContactPersonChange("phone", e.target.value)}
                className="field-input mt-1.5 font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Email Korespondensi</label>
              <input
                type="email"
                value={form.contactPerson?.email || ""}
                onChange={(e) => handleContactPersonChange("email", e.target.value)}
                className="field-input mt-1.5 font-mono text-xs"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#45627c]">Deskripsi Kontak</label>
              <textarea
                rows={2}
                value={form.contactPerson?.description || ""}
                onChange={(e) => handleContactPersonChange("description", e.target.value)}
                className="field-input mt-1.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Judul Formulir Inquiry</label>
              <input
                type="text"
                value={form.formTitle || ""}
                onChange={(e) => handleFieldChange("formTitle", e.target.value)}
                className="field-input mt-1.5 font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Subjudul Formulir Inquiry</label>
              <input
                type="text"
                value={form.formSubtitle || ""}
                onChange={(e) => handleFieldChange("formSubtitle", e.target.value)}
                className="field-input mt-1.5"
              />
            </div>
          </div>
        </section>
      </div>

      <ConfirmDialog
        isOpen={showResetConfirm}
        title="Reset Data Halaman Perusahaan"
        description="Kembalikan semua teks B2B untuk perusahaan Jerman ke konfigurasi standar awal?"
        confirmText="Reset ke Bawaan"
        cancelText="Batal"
        variant="warning"
        isLoading={resetMutation.isPending}
        onConfirm={handleReset}
        onCancel={() => setShowResetConfirm(false)}
      />
    </CmsLayout>
  );
}
