import { useState, useEffect } from "react";
import { useCmsSection, useUpdateCmsSection, useResetCms } from "@/lib/use-cms";
import { CmsLayout } from "./cms-layout";
import { SectionEyebrow } from "@/components/portfolio-ui";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { Scale, ShieldCheck, Plus, Trash2 } from "lucide-react";

export default function LegalCms() {
  const { data, isLoading } = useCmsSection("legal");
  const updateMutation = useUpdateCmsSection("legal");
  const resetMutation = useResetCms();

  const [form, setForm] = useState<any>({});
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    if (data) setForm(data);
  }, [data]);

  const updateImpressum = (key: string, value: string) => {
    setSaved(false);
    setError("");
    setForm((prev: any) => ({
      ...prev,
      impressum: { ...(prev.impressum || {}), [key]: value },
    }));
  };

  const updateDatenschutz = (key: string, value: any) => {
    setSaved(false);
    setError("");
    setForm((prev: any) => ({
      ...prev,
      datenschutz: { ...(prev.datenschutz || {}), [key]: value },
    }));
  };

  const updatePrivacySection = (index: number, field: string, value: string) => {
    const sections = [...(form.datenschutz?.sections || [])];
    sections[index] = { ...sections[index], [field]: value };
    updateDatenschutz("sections", sections);
  };

  const addPrivacySection = () => {
    const sections = [
      ...(form.datenschutz?.sections || []),
      { id: Date.now(), title: `${(form.datenschutz?.sections?.length || 0) + 1}. Bagian Baru`, body: "" },
    ];
    updateDatenschutz("sections", sections);
  };

  const removePrivacySection = (index: number) => {
    const sections = [...(form.datenschutz?.sections || [])];
    sections.splice(index, 1);
    updateDatenschutz("sections", sections);
  };

  const handleSave = () => {
    setError("");
    updateMutation.mutate(form, {
      onSuccess: () => setSaved(true),
      onError: (err: any) => setError(err.message || "Gagal menyimpan data legal"),
    });
  };

  const handleReset = () => {
    resetMutation.mutate("legal", {
      onSuccess: (res: any) => {
        if (res?.data) setForm(res.data);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
        setShowResetConfirm(false);
      },
      onError: (err: any) => {
        setError(err.message || "Gagal mengembalikan data legal");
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
      title="Kelola Halaman Legal (Impressum & Datenschutz)"
      subtitle="Lengkapi seluruh kolom yang bertanda 'bitte ergänzen' dengan identitas pemilik, bentuk badan hukum, dan nomor izin resmi sebelum go-live ke perusahaan Jerman."
      publicHref="/impressum"
      isSaving={updateMutation.isPending}
      isSaved={saved}
      errorMessage={error}
      onSave={handleSave}
      onReset={() => setShowResetConfirm(true)}
      isResetting={resetMutation.isPending}
    >
      <div className="space-y-6">
        {/* Impressum */}
        <section className="rounded-2xl border border-[#dce7ef] bg-white p-6 shadow-sm sm:p-7">
          <div className="flex items-center gap-2 border-b border-[#eef4f8] pb-4">
            <Scale className="text-[#1b5a9f]" size={18} />
            <div>
              <SectionEyebrow>Pflichtangaben (/impressum)</SectionEyebrow>
              <h2 className="text-lg font-bold text-[#233d59]">1. Data Impressum</h2>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Nama Lembaga</label>
              <input
                type="text"
                value={form.impressum?.instituteName || ""}
                onChange={(e) => updateImpressum("instituteName", e.target.value)}
                className="field-input mt-1.5 font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Bentuk Badan Hukum (Rechtsform)</label>
              <input
                type="text"
                value={form.impressum?.legalForm || ""}
                onChange={(e) => updateImpressum("legalForm", e.target.value)}
                className="field-input mt-1.5"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Nama Pemilik / Direktur (Inhaberin)</label>
              <input
                type="text"
                value={form.impressum?.ownerName || ""}
                onChange={(e) => updateImpressum("ownerName", e.target.value)}
                className="field-input mt-1.5"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Nomor Registrasi / Izin (NIB / NPSN)</label>
              <input
                type="text"
                value={form.impressum?.licenseNumber || ""}
                onChange={(e) => updateImpressum("licenseNumber", e.target.value)}
                className="field-input mt-1.5 font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Telepon</label>
              <input
                type="text"
                value={form.impressum?.phone || ""}
                onChange={(e) => updateImpressum("phone", e.target.value)}
                className="field-input mt-1.5 font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Email Resmi</label>
              <input
                type="email"
                value={form.impressum?.email || ""}
                onChange={(e) => updateImpressum("email", e.target.value)}
                className="field-input mt-1.5 font-mono text-xs"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#45627c]">Alamat Lengkap</label>
              <input
                type="text"
                value={form.impressum?.address || ""}
                onChange={(e) => updateImpressum("address", e.target.value)}
                className="field-input mt-1.5"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#45627c]">Penanggung Jawab Konten (Redaktion)</label>
              <input
                type="text"
                value={form.impressum?.responsiblePerson || ""}
                onChange={(e) => updateImpressum("responsiblePerson", e.target.value)}
                className="field-input mt-1.5"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#45627c]">Catatan Klarifikasi Visa & Persiapan (Disclaimer)</label>
              <textarea
                rows={2}
                value={form.impressum?.disclaimerNote || ""}
                onChange={(e) => updateImpressum("disclaimerNote", e.target.value)}
                className="field-input mt-1.5 text-xs"
              />
            </div>
          </div>
        </section>

        {/* Datenschutz */}
        <section className="rounded-2xl border border-[#dce7ef] bg-white p-6 shadow-sm sm:p-7">
          <div className="flex items-center justify-between border-b border-[#eef4f8] pb-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-[#17705b]" size={18} />
              <div>
                <SectionEyebrow>Privasi & DSGVO (/datenschutz)</SectionEyebrow>
                <h2 className="text-lg font-bold text-[#233d59]">2. Kebijakan Privasi (Datenschutzerklärung)</h2>
              </div>
            </div>
            <button
              type="button"
              onClick={addPrivacySection}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#ebf4fa] px-3 py-1.5 text-xs font-bold text-[#1b5a9f] hover:bg-[#d8eaf6]"
            >
              <Plus size={14} /> Tambah Pasal
            </button>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Penanggung Jawab Data (Controller Owner)</label>
              <input
                type="text"
                value={form.datenschutz?.controllerOwner || ""}
                onChange={(e) => updateDatenschutz("controllerOwner", e.target.value)}
                className="field-input mt-1.5"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#45627c]">Email Permintaan Privasi</label>
              <input
                type="email"
                value={form.datenschutz?.controllerEmail || ""}
                onChange={(e) => updateDatenschutz("controllerEmail", e.target.value)}
                className="field-input mt-1.5 font-mono text-xs"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#45627c]">Status Pembaruan (Stand)</label>
              <input
                type="text"
                value={form.datenschutz?.lastUpdated || ""}
                onChange={(e) => updateDatenschutz("lastUpdated", e.target.value)}
                className="field-input mt-1.5"
              />
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {(form.datenschutz?.sections || []).map((sec: any, idx: number) => (
              <div key={sec.id || idx} className="rounded-xl border border-[#e2ecf4] bg-[#f8fbfd] p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={sec.title || ""}
                    onChange={(e) => updatePrivacySection(idx, "title", e.target.value)}
                    className="field-input bg-white text-xs font-bold flex-1"
                  />
                  <button
                    type="button"
                    onClick={() => removePrivacySection(idx)}
                    className="rounded-lg p-2 text-[#ab594d] hover:bg-white"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={sec.body || ""}
                  onChange={(e) => updatePrivacySection(idx, "body", e.target.value)}
                  className="field-input bg-white text-xs"
                />
              </div>
            ))}
          </div>
        </section>
      </div>

      <ConfirmDialog
        isOpen={showResetConfirm}
        title="Reset Data Legal"
        description="Kembalikan teks Impressum dan Datenschutzerklärung ke template standar awal?"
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
