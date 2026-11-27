import { useState, useEffect } from "react";
import { useCmsSection, useUpdateCmsSection, useResetCms } from "@/lib/use-cms";
import { CmsLayout } from "./cms-layout";
import { SectionEyebrow } from "@/components/portfolio-ui";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { ImageUploader } from "@/components/image-uploader";
import { UserCheck, Plus, Trash2 } from "lucide-react";

export default function FounderCms() {
  const { data, isLoading } = useCmsSection("founder");
  const updateMutation = useUpdateCmsSection("founder");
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

  const updateParagraph = (index: number, value: string) => {
    const list = [...(form.storyParagraphs || [])];
    list[index] = value;
    handleFieldChange("storyParagraphs", list);
  };

  const addParagraph = () => {
    const list = [...(form.storyParagraphs || []), ""];
    handleFieldChange("storyParagraphs", list);
  };

  const removeParagraph = (index: number) => {
    const list = [...(form.storyParagraphs || [])];
    list.splice(index, 1);
    handleFieldChange("storyParagraphs", list);
  };

  const handleSave = () => {
    setError("");
    updateMutation.mutate(form, {
      onSuccess: () => setSaved(true),
      onError: (err: any) => setError(err.message || "Gagal menyimpan profil pendiri"),
    });
  };

  const handleReset = () => {
    resetMutation.mutate("founder", {
      onSuccess: (res: any) => {
        if (res?.data) setForm(res.data);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
        setShowResetConfirm(false);
      },
      onError: (err: any) => {
        setError(err.message || "Gagal mengembalikan profil pendiri");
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
      title="Kelola Halaman Profil Pendiri (/ueber-die-gruenderin)"
      subtitle="Atur foto pendiri, riwayat pendidikan UNIMED, 6 tahun pengalaman di Jerman, prestasi Ausbildung 2020, dan narasi cerita lengkap."
      publicHref="/ueber-die-gruenderin"
      isSaving={updateMutation.isPending}
      isSaved={saved}
      errorMessage={error}
      onSave={handleSave}
      onReset={() => setShowResetConfirm(true)}
      isResetting={resetMutation.isPending}
    >
      <div className="space-y-6">
        {/* Header */}
        <section className="rounded-2xl border border-[#dce7ef] bg-white p-6 shadow-sm sm:p-7">
          <div className="border-b border-[#eef4f8] pb-4">
            <SectionEyebrow>Header Halaman</SectionEyebrow>
            <h2 className="text-lg font-bold text-[#233d59]">Judul & Pengantar</h2>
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
              <label className="block text-xs font-bold text-[#45627c]">Judul Utama</label>
              <input
                type="text"
                value={form.headerTitle || ""}
                onChange={(e) => handleFieldChange("headerTitle", e.target.value)}
                className="field-input mt-1.5 font-bold"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#45627c]">Subjudul</label>
              <textarea
                rows={2}
                value={form.headerSubtitle || ""}
                onChange={(e) => handleFieldChange("headerSubtitle", e.target.value)}
                className="field-input mt-1.5"
              />
            </div>
          </div>
        </section>

        {/* Identitas & Foto Pendiri */}
        <section className="rounded-2xl border border-[#dce7ef] bg-white p-6 shadow-sm sm:p-7">
          <div className="flex items-center gap-2 border-b border-[#eef4f8] pb-4">
            <UserCheck className="text-[#1b5a9f]" size={18} />
            <h2 className="text-base font-bold text-[#233d59]">Identitas, Foto & Kredensial Pendiri</h2>
          </div>

          <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
            <div className="space-y-4">
              <ImageUploader
                id="founder-photo-uploader"
                label="Foto Asli Pendiri (Disarankan untuk Kepercayaan B2B)"
                value={form.photoUrl || ""}
                onChange={(url) => handleFieldChange("photoUrl", url)}
                aspectRatio="square"
                maxDimension={1000}
                helpText="Unggah foto profesional pendiri. Jika kosong, halaman publik menampilkan placeholder rapi."
                placeholder="https://..."
              />
              <ImageUploader
                id="founder-cert-uploader"
                label="Foto Bukti Ijazah / Sertifikat (Opsional)"
                value={form.qualificationImageUrl || ""}
                onChange={(url) => handleFieldChange("qualificationImageUrl", url)}
                aspectRatio="banner"
                maxDimension={1200}
                helpText="Opsional: lampirkan dokumen kualifikasi yang ingin dibagikan."
                placeholder="https://..."
              />
            </div>

            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#45627c]">Nama Lengkap Pendiri</label>
                  <input
                    type="text"
                    value={form.name || ""}
                    onChange={(e) => handleFieldChange("name", e.target.value)}
                    placeholder="Isi nama lengkap pendiri..."
                    className="field-input mt-1.5 font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#45627c]">Jabatan / Peran</label>
                  <input
                    type="text"
                    value={form.role || ""}
                    onChange={(e) => handleFieldChange("role", e.target.value)}
                    className="field-input mt-1.5"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#45627c]">Latar Belakang Pendidikan (UNIMED)</label>
                <input
                  type="text"
                  value={form.education || ""}
                  onChange={(e) => handleFieldChange("education", e.target.value)}
                  className="field-input mt-1.5"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#45627c]">Pengalaman di Jerman</label>
                  <input
                    type="text"
                    value={form.germanyExperience || ""}
                    onChange={(e) => handleFieldChange("germanyExperience", e.target.value)}
                    className="field-input mt-1.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#45627c]">Prestasi Ausbildung</label>
                  <input
                    type="text"
                    value={form.ausbildungAchievement || ""}
                    onChange={(e) => handleFieldChange("ausbildungAchievement", e.target.value)}
                    className="field-input mt-1.5"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#45627c]">Fokus Pengajaran</label>
                <input
                  type="text"
                  value={form.teachingFocus || ""}
                  onChange={(e) => handleFieldChange("teachingFocus", e.target.value)}
                  className="field-input mt-1.5"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#45627c]">Kutipan Visi Pendiri</label>
                <textarea
                  rows={2}
                  value={form.visionQuote || ""}
                  onChange={(e) => handleFieldChange("visionQuote", e.target.value)}
                  className="field-input mt-1.5"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#45627c]">Catatan Kualifikasi Tambahan (Opsional)</label>
                <input
                  type="text"
                  value={form.qualificationNote || ""}
                  onChange={(e) => handleFieldChange("qualificationNote", e.target.value)}
                  className="field-input mt-1.5"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Story Paragraphs */}
        <section className="rounded-2xl border border-[#dce7ef] bg-white p-6 shadow-sm sm:p-7">
          <div className="flex items-center justify-between border-b border-[#eef4f8] pb-4">
            <div>
              <SectionEyebrow>Biografi</SectionEyebrow>
              <h2 className="text-lg font-bold text-[#233d59]">Paragraf Cerita Perjalanan</h2>
            </div>
            <button
              type="button"
              onClick={addParagraph}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#ebf4fa] px-3 py-1.5 text-xs font-bold text-[#1b5a9f] hover:bg-[#d8eaf6]"
            >
              <Plus size={14} /> Tambah Paragraf
            </button>
          </div>
          <div className="mt-5 space-y-3">
            {(form.storyParagraphs || []).map((para: string, idx: number) => (
              <div key={idx} className="flex items-start gap-2">
                <textarea
                  rows={3}
                  value={para}
                  onChange={(e) => updateParagraph(idx, e.target.value)}
                  className="field-input flex-1 text-xs"
                  placeholder={`Paragraf ${idx + 1}...`}
                />
                <button
                  type="button"
                  onClick={() => removeParagraph(idx)}
                  className="mt-1 rounded-lg p-2 text-[#ab594d] hover:bg-[#fff2f0]"
                  title="Hapus paragraf"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      <ConfirmDialog
        isOpen={showResetConfirm}
        title="Reset Data Profil Pendiri"
        description="Kembalikan teks halaman profil pendiri ke pengaturan awal?"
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
