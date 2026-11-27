import { useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import {
  Building2,
  CheckCircle2,
  Inbox,
  Mail,
  Phone,
  ShieldCheck,
  Trash2,
  UserCheck,
} from "lucide-react";
import {
  InquiryStatus,
  useDeleteInquiry,
  useListInquiries,
  useUpdateInquiryStatus,
  type Inquiry,
} from "@workspace/api-client-react";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EmptyState, LoadingRows, SectionEyebrow } from "@/components/portfolio-ui";

const statusMeta: Record<InquiryStatus, { label: string; style: string }> = {
  new: { label: "Baru", style: "bg-[#fff4e0] text-[#9b6114] border-[#f4d7a1]" },
  contacted: { label: "Sudah Dihubungi", style: "bg-[#e1f7f2] text-[#18705c] border-[#b7e7db]" },
  archived: { label: "Diarsipkan", style: "bg-[#f1f5f9] text-[#5b6f84] border-[#d6e0ea]" },
};

const formatDateTime = (value?: string) => {
  if (!value) return "—";
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(value));
  } catch {
    return value;
  }
};

export default function AdminInquiries() {
  const queryClient = useQueryClient();
  const { data: inquiries = [], isLoading, isError, refetch } = useListInquiries();
  const updateStatus = useUpdateInquiryStatus();
  const deleteMutation = useDeleteInquiry();

  const [filterStatus, setFilterStatus] = useState<InquiryStatus | "all">("all");
  const [deleteTarget, setDeleteTarget] = useState<Inquiry | null>(null);

  const filtered = useMemo(() => {
    if (filterStatus === "all") return inquiries;
    return inquiries.filter((item) => item.status === filterStatus);
  }, [inquiries, filterStatus]);

  const counts = useMemo(() => {
    return {
      all: inquiries.length,
      new: inquiries.filter((i) => i.status === "new").length,
      contacted: inquiries.filter((i) => i.status === "contacted").length,
      archived: inquiries.filter((i) => i.status === "archived").length,
    };
  }, [inquiries]);

  const handleStatusChange = (id: number, status: InquiryStatus) => {
    updateStatus.mutate(
      { id, status },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["/api/inquiries"] });
        },
      },
    );
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    deleteMutation.mutate(deleteTarget.id, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["/api/inquiries"] });
      },
      onSettled: () => setDeleteTarget(null),
    });
  };

  return (
    <div className="space-y-7">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <SectionEyebrow>B2B Unternehmensanfragen</SectionEyebrow>
          <h1 className="mt-2 text-3xl font-bold tracking-[-.045em] text-[#213853] sm:text-4xl">
            Anfragen Perusahaan Jerman
          </h1>
          <p className="mt-2 text-sm text-[#73869d]">
            Daftar pesan dan permintaan kandidat yang dikirim oleh perusahaan Jerman melalui halaman{" "}
            <Link href="/fuer-unternehmen" target="_blank" className="font-semibold text-[#1b5a9f] underline">
              /fuer-unternehmen
            </Link>
            .
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(["all", "new", "contacted", "archived"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilterStatus(key)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors ${
                filterStatus === key
                  ? "border-[#1b5a9f] bg-[#1b5a9f] text-white"
                  : "border-[#d8e4ef] bg-white text-[#486580] hover:bg-[#f4f9fd]"
              }`}
            >
              {key === "all" ? "Semua" : statusMeta[key].label} ({counts[key]})
            </button>
          ))}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-[#dfe8f0] bg-white soft-shadow">
        {isLoading ? (
          <LoadingRows count={4} />
        ) : isError ? (
          <div className="px-6 py-14 text-center">
            <p className="text-sm font-semibold text-[#6e8094]">Gagal memuat daftar Anfragen perusahaan.</p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-4 rounded-xl bg-[#1b5a9f] px-4 py-2 text-xs font-bold text-white"
            >
              Coba lagi
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            title="Belum ada permintaan perusahaan"
            description="Permintaan yang masuk melalui formulir /fuer-unternehmen akan langsung tampil di sini."
            action={
              <Link
                href="/fuer-unternehmen"
                target="_blank"
                className="inline-flex items-center gap-2 rounded-xl border border-[#cbdce8] px-4 py-2.5 text-sm font-bold text-[#38637e] hover:bg-[#eff7fa]"
              >
                <Inbox size={15} />
                Lihat Halaman Perusahaan
              </Link>
            }
          />
        ) : (
          <div className="divide-y divide-[#e8eef4]">
            {filtered.map((item) => {
              const badge = statusMeta[item.status] || statusMeta.new;
              return (
                <article key={item.id} className="p-5 sm:p-6 hover:bg-[#fafcfe] transition-colors">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="space-y-2.5 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${badge.style}`}>
                          {badge.label}
                        </span>
                        <span className="rounded-md bg-[#eef5fb] px-2.5 py-0.5 text-[11px] font-bold text-[#1f598d]">
                          {item.ausbildungField}
                        </span>
                        {item.candidateCode && (
                          <Link
                            href={`/kandidaten?search=${encodeURIComponent(item.candidateCode)}`}
                            target="_blank"
                            className="rounded-md bg-[#fbeee6] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#b84f39] hover:underline"
                          >
                            Kandidat: {item.candidateCode}
                          </Link>
                        )}
                        {item.privacyAccepted && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#18705c]">
                            <ShieldCheck size={13} /> Datenschutz OK
                          </span>
                        )}
                        <span className="text-[11px] text-[#8396aa]">· {formatDateTime(item.createdAt)}</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                        <h3 className="flex items-center gap-2 text-base font-bold text-[#1e3753]">
                          <Building2 size={16} className="text-[#25639d]" />
                          {item.companyName}
                        </h3>
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-[#536d87]">
                          <UserCheck size={14} className="text-[#5689b3]" />
                          {item.contactPerson}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-[#4b6883]">
                        <a
                          href={`mailto:${item.email}`}
                          className="inline-flex items-center gap-1.5 font-mono hover:text-[#1b5a9f] hover:underline"
                        >
                          <Mail size={13} />
                          {item.email}
                        </a>
                        {item.phone && (
                          <span className="inline-flex items-center gap-1.5 font-mono">
                            <Phone size={13} />
                            {item.phone}
                          </span>
                        )}
                      </div>

                      <div className="rounded-xl border border-[#e3ecf4] bg-[#f8fbfd] p-3.5 text-xs leading-relaxed text-[#2d4761] whitespace-pre-line">
                        {item.message}
                      </div>
                    </div>

                    <div className="flex flex-row lg:flex-col items-center lg:items-end gap-2 shrink-0">
                      <select
                        value={item.status}
                        disabled={updateStatus.isPending}
                        onChange={(e) => handleStatusChange(item.id, e.target.value as InquiryStatus)}
                        className="h-9 rounded-xl border border-[#cfdce8] bg-white px-3 text-xs font-bold text-[#2b4966] outline-none focus:border-[#1b5a9f]"
                      >
                        <option value="new">Status: Baru</option>
                        <option value="contacted">Status: Sudah Dihubungi</option>
                        <option value="archived">Status: Diarsipkan</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#f2d0cc] bg-white px-3 py-2 text-xs font-bold text-[#b85349] hover:bg-[#fff5f4]"
                      >
                        <Trash2 size={13} />
                        Hapus
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <ConfirmDialog
        isOpen={deleteTarget !== null}
        title="Hapus Permintaan Perusahaan"
        description={`Hapus permintaan dari "${deleteTarget?.companyName || ""}"? Data yang dihapus tidak dapat dipulihkan.`}
        confirmText="Hapus Inquiry"
        cancelText="Batal"
        variant="danger"
        isLoading={deleteMutation.isPending}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
