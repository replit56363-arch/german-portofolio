import { Link } from "wouter";
import { useCms } from "@/lib/use-cms";
import { SectionEyebrow } from "@/components/portfolio-ui";
import {
  Home,
  Newspaper,
  Tv,
  Briefcase,
  MapPin,
  Trophy,
  CheckCircle2,
  Users,
  Compass,
  LayoutTemplate,
  ExternalLink,
  Sparkles,
  Layers,
  ArrowRight,
  SlidersHorizontal,
  UserCheck,
  Scale,
  Inbox,
} from "lucide-react";

export default function CmsOverviewPage() {
  const { data: cmsData } = useCms();

  const pages = [
    {
      id: "home",
      title: "Halaman Utama (Beranda)",
      description: "Hero banner, bagian B2B Für deutsche Ausbildungsunternehmen, statistik (dengan toggle), program, dan alur.",
      path: "/admin/cms/home",
      publicPath: "/",
      icon: Home,
      color: "bg-[#eaf3fa] text-[#1b5a9f] border-[#c2dcf0]",
      badge: "Utama",
      count: `${cmsData?.home?.stats?.filter((s: any) => s.visible !== false).length || 0} Stat Aktif · ${cmsData?.home?.programCards?.length || 5} Program`,
    },
    {
      id: "partner",
      title: "Untuk Perusahaan (B2B)",
      description: "Halaman khusus HR & Ausbildungsleiter Jerman, 4 sektor tantangan, alur kerja sama, dan form inquiry.",
      path: "/admin/cms/partner",
      publicPath: "/fuer-unternehmen",
      icon: Users,
      color: "bg-[#edf1f8] text-[#345885] border-[#cbd8eb]",
      badge: "B2B Jerman",
      count: `${cmsData?.partner?.challenges?.length || 4} Sektor · Form Inquiry`,
    },
    {
      id: "founder",
      title: "Profil Pendiri (Gründerin)",
      description: "Profil lulusan Pendidikan Bahasa Jerman UNIMED & 6 tahun pengalaman tinggal serta Ausbildung di Jerman.",
      path: "/admin/cms/founder",
      publicPath: "/ueber-die-gruenderin",
      icon: UserCheck,
      color: "bg-[#fbeee6] text-[#b4532c] border-[#f5d5bf]",
      badge: "Kredibilitas",
      count: `${cmsData?.founder?.storyParagraphs?.length || 3} Paragraf Cerita`,
    },
    {
      id: "students",
      title: "Halaman Kandidat Publik",
      description: "Pengaturan teks direktori kandidat B1–B2 (/kandidaten) yang hanya menampilkan siswa dengan persetujuan publik.",
      path: "/admin/cms/students",
      publicPath: "/kandidaten",
      icon: Users,
      color: "bg-[#eff6ff] text-[#1e40af] border-[#bfdbfe]",
      badge: "Kandidat B2B",
      count: "Filter Bidang & Sertifikat",
    },
    {
      id: "alumni",
      title: "Halaman Foto Alumni",
      description: "Dokumentasi alumni di Jerman dengan kontrol persetujuan (consent), tahun kursus, level Jerman, dan status.",
      path: "/admin/cms/alumni",
      publicPath: "/alumni",
      icon: Sparkles,
      color: "bg-[#fdf4ff] text-[#86198f] border-[#f5d0fe]",
      badge: "Galeri Alumni",
      count: `${cmsData?.alumni?.items?.length || 0} Foto Alumni`,
    },
    {
      id: "classrooms",
      title: "Halaman Ruangan Kelas",
      description: "Sarana belajar ber-AC, lab audio-visual Hörverstehen, smart screen TV kampus Medan Polonia.",
      path: "/admin/cms/classrooms",
      publicPath: "/ruangan-kelas",
      icon: Layers,
      color: "bg-[#f0fdf4] text-[#166534] border-[#bbf7d0]",
      badge: "Fasilitas Kampus",
      count: `${cmsData?.classrooms?.items?.length || 0} Ruangan & Lab`,
    },
    {
      id: "news",
      title: "Halaman Berita",
      description: "Daftar artikel kabar terkini, kategori (Program, Ausbildung, Tips Bahasa), sorotan featured.",
      path: "/admin/cms/news",
      publicPath: "/berita",
      icon: Newspaper,
      color: "bg-[#feece8] text-[#c04b34] border-[#fcd3c8]",
      badge: "Publikasi",
      count: `${cmsData?.news?.items?.length || 0} Artikel Berita`,
    },
    {
      id: "media",
      title: "Halaman Media & Video",
      description: "Video suasana belajar, edukasi Ausbildung, dan dokumentasi persiapan bahasa Jerman.",
      path: "/admin/cms/media",
      publicPath: "/media",
      icon: Tv,
      color: "bg-[#e2f7f3] text-[#1c7866] border-[#bfece2]",
      badge: "Dokumentasi",
      count: `${cmsData?.media?.items?.length || 0} Video`,
    },
    {
      id: "services",
      title: "Halaman Program Kursus",
      description: "5 program persiapan ke Jerman (Ausbildung, Au Pair, FSJ/BFD, G to G, Kuliah) dan syaratnya.",
      path: "/admin/cms/services",
      publicPath: "/layanan",
      icon: Briefcase,
      color: "bg-[#fdf4db] text-[#936b0d] border-[#fae7b1]",
      badge: "5 Program",
      count: `${cmsData?.services?.stages?.length || 5} Program Kursus`,
    },
    {
      id: "medan",
      title: "Halaman Tentang Lembaga (Medan)",
      description: "Informasi kampus Jl. Ternak II No. 39 Medan Polonia, jam kerja, WhatsApp, email, dan nomor izin (opsional).",
      path: "/admin/cms/medan",
      publicPath: "/jakarta",
      icon: MapPin,
      color: "bg-[#fbeee6] text-[#b4532c] border-[#f5d5bf]",
      badge: "Kantor & Kontak",
      count: "Jl. Ternak II No. 39, Medan",
    },
    {
      id: "references",
      title: "Halaman Referensi",
      description: "Pengalaman nyata pendiri dan perjalanan alumni belajar bahasa serta beradaptasi di Jerman.",
      path: "/admin/cms/references",
      publicPath: "/referensi",
      icon: Trophy,
      color: "bg-[#fbf4d9] text-[#8e6810] border-[#f5e49f]",
      badge: "Referensi",
      count: `${cmsData?.references?.stories?.length || 0} Kisah`,
    },
    {
      id: "placements",
      title: "Halaman Tahapan Persiapan",
      description: "4 tahap pendampingan terstruktur menuju Jerman secara transparan dan realistis.",
      path: "/admin/cms/placements",
      publicPath: "/penempatan-berhasil",
      icon: CheckCircle2,
      color: "bg-[#eaf4eb] text-[#2c753b] border-[#cce8d0]",
      badge: "Alur Persiapan",
      count: `${cmsData?.placements?.steps?.length || 4} Tahap`,
    },
    {
      id: "legal",
      title: "Legal (Impressum & Datenschutz)",
      description: "Lengkapi data pemilik, bentuk badan hukum, dan kebijakan privasi B2B sesuai standar Jerman.",
      path: "/admin/cms/legal",
      publicPath: "/impressum",
      icon: Scale,
      color: "bg-[#eef2ff] text-[#3730a3] border-[#c7d2fe]",
      badge: "Wajib Diisi",
      count: "Impressum & Datenschutz",
    },
    {
      id: "logos",
      title: "Infinite Logo Slider (Partner)",
      description: "Upload logo mitra/rekanan dari perangkat dan atur kecepatan gerak otomatis di beranda.",
      path: "/admin/cms/logos",
      publicPath: "/",
      icon: SlidersHorizontal,
      color: "bg-[#eaf5f0] text-[#1c6a46] border-[#bce2d0]",
      badge: "Slider Otomatis",
      count: `${cmsData?.logos?.items?.length || 0} Logo Partner`,
    },
    {
      id: "navbar",
      title: "Navbar & Navigasi Header",
      description: "Pengaturan link menu header, visibilitas tombol, label logo, dan tombol CTA Untuk Perusahaan.",
      path: "/admin/cms/navbar",
      publicPath: "/",
      icon: Compass,
      color: "bg-[#eaf2f9] text-[#1f568c] border-[#c2daee]",
      badge: "Global Header",
      count: `${cmsData?.navbar?.links?.length || 7} Menu Link`,
    },
    {
      id: "footer",
      title: "Footer & Kaki Halaman",
      description: "Pengaturan link footer (termasuk Impressum/Datenschutz), teks copyright, kontak, dan medsos.",
      path: "/admin/cms/footer",
      publicPath: "/",
      icon: LayoutTemplate,
      color: "bg-[#edf1f5] text-[#37526d] border-[#ccd9e6]",
      badge: "Global Footer",
      count: `${cmsData?.footer?.links?.length || 12} Link · ${cmsData?.footer?.socialLinks?.length || 3} Medsos`,
    },
  ];

  return (
    <div className="space-y-6">
      {/* HEADER BANNER */}
      <div className="rounded-2xl border border-[#d6e3ed] bg-gradient-to-r from-[#194b7e] to-[#25639d] p-6 text-white shadow-sm sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-white/20 px-2.5 py-0.5 font-mono text-xs font-bold text-white uppercase tracking-wider backdrop-blur-sm">
                CMS Studio
              </span>
              <span className="text-xs text-white/80">· Manajemen Konten & B2B Publik</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Pusat Pengelolaan Konten Website (CMS)
            </h1>
            <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
              Kelola seluruh halaman publik termasuk halaman B2B perusahaan Jerman, profil pendiri, legalitas Impressum/Datenschutz, katalog kandidat ber-consent, dan inbox Anfragen.
            </p>
          </div>
          <div className="flex flex-wrap shrink-0 items-center gap-2">
            <Link
              to="/admin/inquiries"
              className="inline-flex items-center gap-2 rounded-xl bg-[#f4bf68] px-4 py-2.5 text-xs font-bold text-[#1c324f] shadow hover:bg-[#eab256]"
            >
              <Inbox size={14} /> Anfragen Perusahaan
            </Link>
            <Link
              to="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#1b5a9f] shadow hover:bg-[#edf5fb]"
            >
              Lihat Website Publik <ExternalLink size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* PAGE CARDS GRID */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <SectionEyebrow>Halaman & Komponen</SectionEyebrow>
            <h2 className="text-base sm:text-lg font-bold text-[#1f3b58]">
              Pilih Halaman yang Ingin Dikelola
            </h2>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((page) => {
            const Icon = page.icon;
            return (
              <div
                key={page.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#dce7ef] bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#1b5a9f]/40 hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${page.color}`}>
                      <Icon size={20} />
                    </div>
                    <span className="rounded-full bg-[#edf4fa] px-2.5 py-0.5 text-[10px] font-bold text-[#3d6083]">
                      {page.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#1f3b58] group-hover:text-[#1b5a9f]">
                      {page.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#5d7a96] leading-relaxed line-clamp-2">
                      {page.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#edf3f7] flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#718da6]">
                    {page.count}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Link
                      to={page.publicPath}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg p-1.5 text-[#7390ab] hover:bg-[#edf5fb] hover:text-[#1b5a9f]"
                      title="Lihat halaman publik"
                    >
                      <ExternalLink size={14} />
                    </Link>
                    <Link
                      to={page.path}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#1b5a9f] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#154b85]"
                    >
                      Kelola <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
