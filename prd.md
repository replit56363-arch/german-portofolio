# Product Requirements Document (PRD)
# ICH LIEBE DEUTSCH MEDAN — Web Portal & Sistem Manajemen Portofolio Siswa ke Jerman

**Versi Dokumen:** 1.0  
**Tanggal Pembaruan:** 26 November 2026  
**Nama Produk:** ICH LIEBE DEUTSCH MEDAN (Workspace / Internal Brand: *Lernpfad Portfolio Office*)  
**Bahasa yang Didukung:** Bahasa Indonesia (`ID`), Deutsch (`DE`), English (`EN`)  

---

## 1. Ringkasan Eksekutif

**ICH LIEBE DEUTSCH MEDAN** adalah platform web terpadu yang menggabungkan **website profil lembaga publik**, **direktori portofolio & kesiapan siswa**, **portal kemitraan B2B perusahaan Jerman**, serta **Content Management System (CMS) & Admin Workspace** untuk mengelola seluruh konten publik dan data peserta secara *real-time*.

Lembaga ini berlokasi di Medan Polonia, Sumatera Utara (`Jl. Ternak II No. 39`), didirikan oleh lulusan Pendidikan Bahasa Jerman UNIMED yang memiliki pengalaman 6 tahun tinggal dan berkarir di Jerman. Website ini dirancang untuk mendampingi masyarakat Medan dan Indonesia dalam 5 jalur resmi ke Jerman:
1. **Ausbildung** (Sekolah kejuruan dual & praktik kerja bergaji)
2. **Au Pair** (Pertukaran budaya tinggal bersama keluarga asuh Jerman)
3. **FSJ / BFD** (*Freiwilliges Soziales Jahr / Bundesfreiwilligendienst*)
4. **G to G Perawat** (Program resmi antar-pemerintah penempatan tenaga perawat)
5. **Kuliah / Studium** (Persiapan Bachelor/Master, Studienkolleg, C1/TestDaF)

---

## 2. Tujuan Bisnis & Produk

1. **Transparansi & Kredibilitas Lembaga:** Menampilkan legalitas lembaga, fasilitas kelas fisik di Medan, liputan media, kisah sukses alumni, serta jaringan mitra resmi secara transparan.
2. **Etalase Portofolio Siswa Terverifikasi:** Memudahkan calon siswa, orang tua, serta mitra kerja/sponsor di Jerman untuk meninjau profil kompetensi bahasa Jerman (`A1`–`B2`), riwayat sertifikasi Goethe-Institut, dan status kesiapan keberangkatan.
3. **Konversi Konsultasi & Pendaftaran:** Mengarahkan calon peserta ke konsultasi cepat melalui WhatsApp terintegrasi (`FloatingWhatsApp`, CTA di hero, banner, dan navbar).
4. **Kemandirian Pengelolaan Konten (Zero-Code CMS):** Memberikan kendali penuh kepada tim admin untuk mengubah teks, gambar (upload langsung dari perangkat atau URL), daftar berita, foto alumni, ruangan kelas, logo partner, hingga struktur menu navigasi dan footer tanpa menyentuh kode sumber.
5. **Jangkauan Lintas Negara (3 Bahasa):** Menyajikan pengalaman browsing mulus dalam Bahasa Indonesia, Bahasa Jerman, dan Bahasa Inggris agar mudah dipahami baik oleh peserta lokal maupun partner/institusi di Jerman.

---

## 3. Target Pengguna & Persona

| Persona | Deskripsi | Kebutuhan Utama |
| :--- | :--- | :--- |
| **Calon Peserta / Siswa & Orang Tua** | Pelajar SMA/SMK, lulusan D3/S1 keperawatan, atau pencari peluang kerja/studi di Jerman. | Memahami 5 jalur program resmi, melihat transparansi biaya/proses, mengecek fasilitas ruang kelas di Medan, melihat bukti nyata alumni, dan berkonsultasi via WhatsApp. |
| **Mitra Perusahaan & Institusi Jerman (Employer / AG)** | HRD klinik, hotel, perusahaan teknik di Jerman yang mencari kandidat *Azubi* atau tenaga terampil dari Indonesia. | Meninjau kesiapan bahasa (`B1`/`B2`), etos kerja, portofolio siswa, alur pendampingan 7 tahap, dan menghubungi perwakilan kemitraan B2B. |
| **Admin / Staf Lembaga** | Pengelola internal ICH LIEBE DEUTSCH MEDAN. | Login aman ke portal admin, memantau statistik siswa di dashboard, menambah/mengedit portofolio siswa (beserta progres level), mengunggah foto alumni/logo mitra/berita, dan mengedit konten halaman publik via CMS. |

---

## 4. Arsitektur Sistem & Tech Stack

Aplikasi dibangun dengan arsitektur **Full-Stack Monorepo (Workspaces)** yang menyajikan frontend SPA dan REST API dari satu server Express terpadu:

### 4.1 Frontend (Client SPA)
- **Framework:** React 19 + TypeScript (`~5.9.3`)
- **Build Tool:** Vite 6 (`vite.config.ts`)
- **Routing:** `wouter` (`^3.5.0`)
- **State & Data Fetching:** `@tanstack/react-query` (`^5.90.21`) + generated API client (`@workspace/api-client-react`)
- **Styling & UI:** Tailwind CSS v4 (`@tailwindcss/vite`), Radix UI primitives, Lucide React icons, Framer Motion, Embla Carousel, Recharts, Sonner / Toast notifications.
- **Tipografi Publik & Admin:** Google Fonts (`Inter`, `Fraunces` untuk editorial serif pada website publik, serta utilitas `font-mono-ui` untuk label teknis/eyebrow).

### 4.2 Backend & API Server
- **Runtime:** Node.js + Express 5 (`^5.2.1`) dijalankan via `tsx server.ts` (development) dan dibundel dengan `esbuild` ke `dist/server.cjs` (production).
- **Port Konfigurasi:**
  - Port `3000` pada environment preview AI Studio.
  - Port `3001` (atau `process.env.PORT`) pada environment VPS / production.
- **Middleware:** `cors`, `cookie-parser`, `express.json({ limit: "50mb" })` (mendukung payload gambar Base64 terkompresi), Vite middleware mode (dev) / static file serving (prod).
- **Validasi Skema:** Zod v4 (`zod/v4`) dan `@workspace/api-zod` (`drizzle-zod`).

### 4.3 Database & Persistensi Dual-Layer
- **Utama:** PostgreSQL + Drizzle ORM (`drizzle-orm ^0.45.2`, `pg ^8.13.1`).
- **Fallback & Persistensi Lokal:** In-memory store (`memoryStore`) yang disinkronkan dan disimpan ke disk (`data_store.json`), memastikan aplikasi tetap berjalan penuh dan persisten meskipun koneksi PostgreSQL sedang tidak tersedia.

---

## 5. Identitas Visual & Pengalaman Pengguna (UI/UX)

Website memisahkan gaya visual antara **Halaman Publik** dan **Panel Admin** agar masing-masing memiliki karakter optimal:

1. **Tema Halaman Publik (Editorial Warm & Trustworthy):**
   - **Warna Utama:** Latar krem hangat (`#f5eee3`), hijau hutan tua (`#173d3a`) sebagai warna teks & aksen utama, terakota/coral (`#d35f46`) untuk penekanan/CTA, hijau sage lembut (`#e7f0e9` / `#9ccabc`), dan kuning mustard (`#f4c76b`).
   - **Karakter:** Tipografi editorial serif (`Fraunces`), garis pemisah tipis, kartu berbingkai tegas, efek hover halus, serta animasi masuk (`landing-rise`, `landing-drift`).
2. **Tema Panel Admin (Clean Portfolio Office):**
   - **Warna Utama:** Sidebar biru navy gelap (`#142b4e`), area kerja abu-abu kebiruan terang (`#f4f8fc`), aksen biru profesional (`#1b5a9f` / `#1c4b7e`), dan indikator cyan (`#70d6ef`).
   - **Karakter:** Navigasi sidebar responsif (drawer pada mobile, fixed 260px pada desktop), *quick navigation pills* antar halaman CMS, metrik *live*, serta modal editor dan konfirmasi yang konsisten.

---

## 6. Sistem Multi-Bahasa (Internationalization / i18n)

Disediakan melalui `LanguageProvider` (`src/lib/language-context.tsx`) dengan dukungan penuh pada:
- **`id` — Bahasa Indonesia 🇮🇩** (Default)
- **`de` — Deutsch 🇩🇪**
- **`en` — English 🇬🇧**

**Mekanisme Kerja:**
- Pengalih bahasa (*Language Switcher*) tersedia di **Public Navbar** (dropdown pada desktop; tombol siklus cepat & segmented control 3 bahasa di drawer mobile).
- Pilihan bahasa disimpan di state/storage dan langsung menerjemahkan:
  - Seluruh menu navigasi & sublabel dropdown (menggunakan pencocokan URL, kata kunci semantik, dan kamus ID agar tetap sinkron meskipun label diubah di CMS).
  - Konten halaman beranda (Hero, statistik, 5 kartu program, 5 langkah pendekatan, kesiapan kandidat, quote, FAQ, CTA banner).
  - Komponen `InfiniteLogoSlider` (eyebrow, subtitle, kategori partner, dan nama mitra generik).
  - Komponen `FloatingWhatsApp` dan `PublicFooter`.
  - Halaman publik lainnya (Berita via `news-translations.ts`, Layanan, Data Siswa, Alumni, dll.).

---

## 7. Fitur & Halaman Publik (Public Website)

Semua halaman publik menggunakan `PublicNavbar`, `PublicFooter`, dan widget `FloatingWhatsApp`.

### 7.1 Beranda / Landing Page (`/`)
1. **Alumni Hero Carousel (`AlumniHero`):**
   - Menampilkan headline lembaga (`ICH LIEBE DEUTSCH MEDAN`), deskripsi singkat pendiri (lulusan UNIMED, 6 tahun pengalaman di Jerman), tombol CTA Konsultasi WhatsApp, dan tombol gulir ke pendekatan kami.
   - **Carousel Interaktif Alumni:** Mengambil foto dan nama alumni secara dinamis dari CMS bagian `alumni`, berputar otomatis setiap 4,5 detik (berhenti saat *hover*), dilengkapi tombol Next/Prev, indikator thumbnail/avatar pill untuk memilih alumni secara langsung, serta kartu statistik ringkas (`Visabewilligungsrate 100%`, `25+ Kota Penempatan`, `5 Jalur Resmi`).
2. **Infinite Logo Slider (`InfiniteLogoSlider`):**
   - Pengganti bagian statis *"Trusted to lead the way by"*, menampilkan deretan logo klien, universitas, rumah sakit, hotel, dan mitra sponsor yang bergerak horizontal secara kontinu (*infinite marquee loop*).
   - **Sinkronisasi Ketat dengan CMS:** Kecepatan animasi (`speedSeconds`), perilaku *pause-on-hover*, tampilan nama/kategori, dan daftar item 100% mengikuti CMS `logos`. Jika admin mengosongkan/menonaktifkan semua logo (`activeItems.length === 0`), komponen otomatis menyembunyikan dirinya (`return null`) agar tampilan beranda tetap bersih.
3. **Pendekatan Kami (`#cara-kerja`):** 5 tahapan pendampingan terstruktur (01 Konsultasi & Pemetaan hingga 05 Kemandirian & Adaptasi).
4. **5 Program Kursus & Jalur Resmi (`#layanan`):** Kartu berwarna kontras untuk Ausbildung, Au Pair, FSJ/BFD, G to G Perawat, dan Kuliah/Studium.
5. **Sorotan Kesiapan Kandidat & Kemitraan:** Menjelaskan standar kualitas kandidat (`B1/B2`, praktik, motivasi, kesiapan mental) dengan tautan menuju konsultasi kemitraan (`/jakarta#formulir`).
6. **Suara Dari Jerman & Legalitas:** Kutipan testimoni alumni + 2 kartu keunggulan (Lembaga Berizin Resmi & Pengalaman Riil 6 Tahun di Jerman).
7. **Kabar Terkini (`#kabar`):** Menampilkan 3 berita/artikel terbaru dari CMS `news` yang terhubung ke halaman detail (`/berita/:id`).
8. **FAQ Akordeon:** Pertanyaan yang sering diajukan seputar perbedaan Ausbildung vs kuliah, durasi, syarat, dan status legalitas lembaga.
9. **Banner CTA Akhir:** Ajakan konsultasi langsung via WhatsApp.

### 7.2 Halaman Program & Layanan (`/layanan`)
- Menampilkan detail 5 program kursus, alur kerja interaktif **7 tahap** (dari rekrutmen hingga kedatangan & integrasi di Jerman), serta daftar keuntungan bagi peserta dan mitra.

### 7.3 Direktori Data Siswa (`/siswa`, `/data-siswa`)
- Mengambil data langsung dari endpoint publik `/api/public/students` (dengan fallback data showcase jika diperlukan).
- Fitur pencarian nama/bio, filter berdasarkan **Level Bahasa** (`A1`, `A2`, `B1`, `B2`), **Status** (`training`/`in_progress`, `ready`, `placed`), serta tampilan kartu profil yang memuat nilai skor kemampuan bahasa, milestone pencapaian, link video speaking, sertifikat, dan detail penempatan di Jerman.

### 7.4 Galeri Foto Alumni (`/alumni`, `/foto-alumni`)
- Menampilkan dokumentasi foto nyata alumni yang telah berangkat/berkarir di Jerman, lengkap dengan filter kategori program (Ausbildung, Au Pair, FSJ/BFD, G to G, Kuliah) dan statistik ringkas alumni.

### 7.5 Ruangan Kelas & Fasilitas (`/ruangan-kelas`, `/kelas`, `/kelas-fasilitas`)
- Menampilkan galeri ruangan belajar di kampus Medan Polonia (ruang kelas ber-AC, lab multimedia audio *Hören* standar Goethe-Institut, smart TV, lounge area), kapasitas, serta fasilitas penunjang.

### 7.6 Profil Lembaga, Lokasi Medan & Kontak (`/medan`, `/jakarta`)
- Informasi kantor resmi di `Jl. Ternak II No. 39, Medan Polonia, Kota Medan`, jam operasional, pilar nilai lembaga, kontak telepon/WhatsApp/email, serta formulir konsultasi/inquiry.

### 7.7 Konsultasi Partner B2B (`/ag-anfrage`)
- Halaman khusus untuk perusahaan Jerman (*Arbeitgeber*), klinik, atau hotel yang ingin bermitra merekrut kandidat dari Indonesia, termasuk kontak perwakilan di Jerman dan informasi kemitraan.

### 7.8 Kabar & Berita (`/berita` & `/berita/:id`)
- Daftar artikel, pengumuman pembukaan kelas, dan berita penempatan dengan filter kategori, sorotan berita utama, dan halaman baca detail (`/berita/:id`) yang mendukung terjemahan otomatis ID/DE/EN.

### 7.9 Media & Liputan TV (`/media`)
- Kumpulan liputan video, dokumenter, dan publikasi media (seperti liputan TV Jerman mengenai tenaga kerja & Azubi Indonesia) dengan filter kategori.

### 7.10 Kisah Referensi (`/referensi`) & Penempatan Berhasil (`/penempatan-berhasil`)
- **Referensi:** Cerita keberhasilan siswa dan pencapaian alumni di Jerman.
- **Penempatan Berhasil:** Penjelasan 4 pilar jaminan penempatan kerja/Ausbildung, verifikasi perusahaan di Jerman, dan pendampingan kontrak.

### 7.11 Widget Mengambang (`FloatingWhatsApp`)
- Selalu tersedia di pojok kanan bawah layar (tersembunyi saat print).
- Membuka *popover card* kontak interaktif berisi: Chat langsung via WhatsApp (`082127324453`), Telepon langsung, Kirim Email (`ichliebedtschmedan@gmail.com`), dan Alamat kantor beserta tombol **Salin Alamat** (*copy to clipboard*).

---

## 8. Fitur Panel Admin & CMS Workspace

Seluruh rute admin dibungkus dalam `AppShell` yang memverifikasi sesi login admin dan menyediakan sidebar navigasi terstruktur.

### 8.1 Autentikasi Admin (`/login`, `/admin/login`)
- Login berbasis email dan kata sandi menggunakan kredensial yang dikonfigurasi pada environment server (`ADMIN_EMAIL`, `ADMIN_PASSWORD`).
- Tidak menggunakan OAuth pihak ketiga untuk admin, menjaga akses eksklusif staf internal.

### 8.2 Dashboard Analitik (`/dashboard`, `/admin/dashboard`)
- **4 Kartu Metrik Utama (Live):** Total Siswa, Siap Ditempatkan (`ready`), Sudah Ditempatkan (`placed`), dan Placement Rate (%).
- **Aktivitas Siswa Terbaru:** Daftar 5 siswa yang terakhir diperbarui.
- **Grafik Komposisi Kemampuan & Cohort:** Bar distribusi level bahasa (`A1`–`B2`) dan grafik batang perkembangan per angkatan/cohort.
- **Pintasan Cepat CMS:** Grid akses langsung ke seluruh modul halaman CMS.

### 8.3 Manajemen Katalog Siswa (`/students`, `/students/:id`, `/admin/students/new`, `/admin/students/:id/edit`, `/admin/cms/students`, `/admin/siswa`)
- **Daftar & Filter:** Pencarian berdasarkan nama/email, filter level (`A1`–`B2`), filter status (`in_progress`, `ready`, `placed`), dan filter cohort.
- **Detail Portofolio Siswa (`/students/:id`):** Melihat profil lengkap, tautan video speaking, dokumen sertifikat, *timeline* riwayat kenaikan level (`levelHistory`), dan informasi penempatan perusahaan di Jerman (`placement`).
- **Tambah / Edit / Hapus Siswa:**
  - Upload foto profil siswa (via `ImageUploader`).
  - Otomatis mencatat entri baru di `levelHistory` setiap kali level bahasa siswa dinaikkan/diubah.
  - Pencatatan data penempatan (`country`, `program`, `company`, `placedAt`).

### 8.4 Pusat CMS / Content Management System (`/admin`, `/admin/overview`, `/admin/cms`)
Menyediakan **14 halaman/modul editor terdedikasi** dengan *Quick Navigation Pills*, tombol **Lihat Halaman Publik** di tab baru, **Simpan Perubahan**, dan **Reset Awal** per bagian:

| Modul CMS | Rute Admin | Target Publik | Kemampuan Pengelolaan |
| :--- | :--- | :--- | :--- |
| **Pusat CMS (Hub)** | `/admin/cms` | - | Ringkasan jumlah item & status seluruh halaman publik |
| **Halaman Utama** | `/admin/cms/home` | `/` | Hero eyebrow, judul, deskripsi, CTA, langkah pendekatan, statistik, kutipan, banner CTA |
| **Data Siswa** | `/admin/cms/students` | `/siswa` | Manajemen direktori siswa terintegrasi dengan database siswa |
| **Foto Alumni** | `/admin/cms/alumni` | `/alumni` & Hero | Upload foto & nama alumni, kategori program, statistik alumni |
| **Ruangan Kelas** | `/admin/cms/classrooms` | `/ruangan-kelas` | Upload foto ruangan kelas/lab, kapasitas, fasilitas & highlight |
| **Halaman Berita** | `/admin/cms/news` | `/berita` | CRUD artikel berita, kategori, tanggal, thumbnail gambar |
| **Halaman Media & TV** | `/admin/cms/media` | `/media` | CRUD liputan video/TV, kategori, URL embed/tautan |
| **Halaman Layanan** | `/admin/cms/services` | `/layanan` | Edit alur kerja 7 tahap & daftar benefit |
| **Halaman Medan** | `/admin/cms/medan` | `/medan` | Edit alamat Jl. Ternak II No. 39, jam operasional, kontak, pilar lembaga |
| **Halaman Referensi** | `/admin/cms/references` | `/referensi` | CRUD kisah sukses & kutipan referensi |
| **Penempatan Berhasil** | `/admin/cms/placements` | `/penempatan-berhasil` | Edit 4 pilar jaminan penempatan & prinsip kerja |
| **Halaman Partner (AG)** | `/admin/cms/partner` | `/ag-anfrage` | Edit info perwakilan Jerman, benefit B2B, teks formulir |
| **Logo Slider (Partner)** | `/admin/cms/logos` | `/` | **Live Pratinjau**, upload logo langsung dari perangkat (PNG/SVG/JPG/WebP), atur kecepatan loop (`12s`/`28s`/`60s`), toggle *pause on hover*, toggle tampilkan nama/kategori, reorder urutan, aktif/nonaktif & hapus logo |
| **Navbar Header** | `/admin/cms/navbar` | Global Header | Edit brand name/subtitle, tombol CTA, tambah/edit/reorder menu & submenu dropdown |
| **Footer** | `/admin/cms/footer` | Global Footer | Edit deskripsi, copyright, kontak, alamat Medan & Jerman, link kategori & sosial media |

### 8.5 Komponen Upload Gambar Terpadu (`ImageUploader`)
- Tersedia di berbagai modul CMS dan formulir siswa.
- Mendukung **2 Mode Input**:
  1. **Upload dari Perangkat** (*Drag & Drop* atau *File Picker* untuk JPG, PNG, WEBP, GIF, SVG maks. 15 MB) dengan kompresi otomatis sisi klien melalui `<canvas>` ke format WebP/JPEG teroptimasi (kecuali SVG yang dipertahankan vektornya sebagai DataURL Base64).
  2. **Tautan URL Eksternal** (`https://...`).
- Dilengkapi pratinjau thumbnail, info ukuran file hasil kompresi, modal *fullscreen preview*, tombol ganti & hapus gambar.

---

## 9. Skema Database (`PostgreSQL` + `Drizzle ORM`)

Terdapat 4 tabel utama di `lib/db/src/schema/`:

### 9.1 `admins`
| Kolom | Tipe | Keterangan |
| :--- | :--- | :--- |
| `id` | `serial` (PK) | ID unik admin |
| `email` | `text` (unique, not null) | Email login admin |
| `name` | `text` (not null) | Nama tampilan admin |
| `password_hash` | `text` (not null) | Hash kata sandi (`scrypt` + salt) |
| `created_at` | `timestamptz` | Waktu pembuatan |

### 9.2 `admin_sessions`
| Kolom | Tipe | Keterangan |
| :--- | :--- | :--- |
| `id` | `text` (PK) | Random 64-char hex session token |
| `admin_id` | `integer` (FK -> `admins.id`) | Referensi admin (cascade delete) |
| `expires_at` | `timestamptz` | Masa berlaku sesi (30 hari) |
| `created_at` | `timestamptz` | Waktu pembuatan sesi |

### 9.3 `students`
| Kolom | Tipe | Keterangan |
| :--- | :--- | :--- |
| `id` | `serial` (PK) | ID unik siswa |
| `name` | `text` (not null) | Nama lengkap siswa |
| `email` | `text` (not null) | Email siswa |
| `phone` | `text` | Nomor telepon/WhatsApp |
| `photo_url` | `text` | Foto profil (URL / Base64 DataURL) |
| `level` | `text` (not null) | Level bahasa saat ini (`A1`, `A2`, `B1`, `B2`) |
| `status` | `text` (not null) | Status kesiapan (`in_progress`, `ready`, `placed`) |
| `cohort` | `text` (not null) | Angkatan/Cohort (mis. `2024-Q3`) |
| `joined_at` | `date` (not null) | Tanggal bergabung |
| `bio` | `text` | Ringkasan profil & target karier |
| `speaking_video_url` | `text` | Tautan video kemampuan berbicara |
| `certificate_name` | `text` | Nama sertifikat (mis. `Goethe-Zertifikat B2`) |
| `certificate_url` | `text` | Tautan berkas sertifikat |
| `level_history` | `jsonb` (array) | Riwayat progres: `[{ level, completedAt, score }]` |
| `placement` | `jsonb` (nullable) | Detail penempatan: `{ country, program, company, placedAt }` |
| `created_at` | `timestamptz` | Timestamp dibuat |
| `updated_at` | `timestamptz` | Timestamp diperbarui |

### 9.4 `cms_sections`
| Kolom | Tipe | Keterangan |
| :--- | :--- | :--- |
| `id` | `serial` (PK) | ID unik bagian CMS |
| `section_key` | `text` (unique, not null) | Kunci bagian: `navbar`, `footer`, `home`, `news`, `media`, `services`, `jakarta`, `references`, `placements`, `partner`, `alumni`, `classrooms`, `logos` |
| `content` | `jsonb` (not null) | Payload konfigurasi & daftar item fleksibel per halaman |
| `updated_at` | `timestamptz` | Timestamp terakhir disimpan |

### 9.5 `site_content`
Tabel relasional legacy/sinkronisasi untuk konten beranda (`eyebrow`, `title`, `description`, `primary_cta`, `secondary_cta`, `intro_label`, `intro_text`, `stat_one..four`, `trust_title`, `trust_text`) yang otomatis disinkronkan saat section CMS `home` diperbarui.

---

## 10. Spesifikasi API Endpoints (`/api/*`)

Seluruh endpoint berada di bawah prefix `/api`:

### 10.1 Autentikasi (`/auth/*`)
- `POST /api/auth/login` — Validasi kredensial terhadap `.env`, membuat sesi 30 hari, mengembalikan data admin + token serta menyetel cookie `sprachraum_session`.
- `POST /api/auth/logout` — Menghapus sesi dari database dan menghapus cookie.
- `GET /api/auth/me` — Mengembalikan profil admin yang sedang login (`401` jika tidak terautentikasi).

### 10.2 Data Publik (Tanpa Login)
- `GET /api/health` — Cek kesehatan server API.
- `GET /api/landing-summary` — Ringkasan metrik publik (total siswa, siap ditempatkan, sudah ditempatkan, persentase keberhasilan, komposisi per level, top 3 program).
- `GET /api/public/students` — Daftar siswa publik dengan filter query (`level`, `status`, `cohort`, `search`).
- `GET /api/public/students/:id` — Detail profil publik satu siswa.
- `GET /api/site-content` — Mengambil data `site_content`.
- `GET /api/cms` — Mengambil seluruh 13 section CMS sekaligus.
- `GET /api/cms/:section` — Mengambil konten satu section CMS spesifik (mis. `/api/cms/logos`, `/api/cms/alumni`, `/api/cms/home`).

### 10.3 Endpoint Terproteksi Admin (`requireAdmin`)
- `GET /api/dashboard/summary` — Ringkasan dashboard lengkap (`totalStudents`, `readyToPlace`, `placedStudents`, `placementRate`, `byLevel`, `byPeriod`, `recentStudents`).
- `GET /api/students` — Daftar siswa admin dengan filter.
- `POST /api/students` — Menambah siswa baru (otomatis menginisialisasi `levelHistory`).
- `GET /api/students/:id` — Detail siswa.
- `PATCH /api/students/:id` — Memperbarui data siswa (otomatis menambah entri baru di `levelHistory` jika level berubah).
- `DELETE /api/students/:id` — Menghapus siswa.
- `PATCH /api/site-content` — Memperbarui tabel `site_content`.
- `PUT /api/cms/:section` — Memperbarui seluruh payload konfigurasi satu section CMS.
- `POST /api/cms/:section/items` — Menambahkan item baru ke array dalam section CMS (otomatis mendeteksi field array: `items`, `links`, `stages`, `stories`, `steps`, `stats`, `programCards`, `pillars` atau via `?field=`).
- `PUT /api/cms/:section/items/:itemId` — Memperbarui satu item berdasarkan ID di dalam section CMS.
- `DELETE /api/cms/:section/items/:itemId` — Menghapus satu item berdasarkan ID dari section CMS.
- `POST /api/cms/reset` — Mereset satu section (`?section=...`) atau seluruh CMS kembali ke nilai default bawaan (`defaultCmsData`).

---

## 11. Keamanan & Manajemen Sesi

1. **Multi-Transport Session Resolution:** Middleware `currentAdmin` memeriksa token sesi secara berurutan dari:
   - HttpOnly Cookie `sprachraum_session` (`sameSite: "none"` + `secure: true` pada HTTPS untuk mendukung iframe preview & reverse proxy).
   - Header `Authorization: Bearer <token>`.
   - Header kustom `x-session-id` atau `x-auth-token`.
2. **Validasi Ganda (DB + Memory Fallback):** Jika query sesi ke PostgreSQL gagal/kosong saat mode fallback, server memeriksa `memoryStore.sessions`.
3. **Kredensial Lingkungan:** Akun admin utama dikontrol melalui variabel `.env` (`ADMIN_EMAIL`, `ADMIN_PASSWORD`), dengan hashing `scryptSync` + 16-byte random salt untuk penyimpanan di database.
4. **Sanitasi Input:** Validasi request body & query parameters menggunakan skema Zod sebelum operasi database.

---

## 12. Alur Pengguna Utama (Key User Flows)

### 12.1 Alur Pengunjung Publik Mencari Program & Konsultasi
1. Pengunjung membuka `/` -> melihat Hero Carousel alumni dan statistik keberhasilan.
2. Pengunjung mengganti bahasa ke `DE` atau `EN` (jika mitra/penilai dari Jerman) -> seluruh halaman, navbar, logo slider, berita, dan footer langsung diterjemahkan.
3. Pengunjung mengeklik **Program Kursus** (`/layanan`) atau **Data Siswa** (`/siswa`) untuk memeriksa detail program dan kesiapan kandidat.
4. Pengunjung mengeklik tombol **Konsultasi WhatsApp** atau ikon `FloatingWhatsApp` -> diarahkan ke WhatsApp resmi (`082127324453`) dengan pesan konsultasi otomatis.

### 12.2 Alur Admin Mengunggah Logo Partner Baru ke Beranda
1. Admin login di `/login` -> masuk ke `/dashboard`.
2. Admin memilih **Logo Slider (Partner)** di sidebar (`/admin/cms/logos`).
3. Admin mengeklik **Tambah Logo Baru** -> mengunggah file logo (PNG/SVG/JPG/WebP) langsung dari komputer/HP melalui `ImageUploader` -> mengisi nama partner, kategori, dan tautan URL -> klik simpan.
4. Data tersimpan via `PUT /api/cms/logos`, cache React Query di-invalidate, dan **Infinite Logo Slider** di halaman beranda (`/`) langsung menampilkan logo bergerak tersebut secara otomatis. Jika semua logo dihapus/dinonaktifkan, slider di beranda otomatis disembunyikan.

### 12.3 Alur Admin Memperbarui Progres Level Bahasa Siswa
1. Admin membuka `/students` -> memilih profil siswa -> klik Edit (`/admin/students/:id/edit`).
2. Admin mengubah level bahasa misalnya dari `B1` ke `B2` dan mengisi detail penempatan (`placement`).
3. Backend otomatis menambahkan catatan kenaikan level beserta tanggal ke `levelHistory`, serta memperbarui metrik pada `/dashboard` dan `/api/landing-summary` secara otomatis.

---

## 13. Kriteria Penerimaan & Kesiapan Produksi

1. **Sinkronisasi CMS Real-Time:** Setiap perubahan pada 14 modul CMS (termasuk penghapusan seluruh item pada Logo Slider) tercermin akurat pada halaman publik tanpa sisa data statis yang bertentangan.
2. **Keandalan Build & Type Safety:** Seluruh codebase lolos `tsc --build` (`npm run lint`) dan build produksi (`npm run build`: Vite SPA + esbuild `dist/server.cjs`).
3. **Resiliensi Database:** Aplikasi mampu beroperasi penuh baik menggunakan PostgreSQL (`DATABASE_URL`) maupun fallback `data_store.json` tanpa crash.
4. **Responsivitas Penuh:** Tampilan desktop, tablet, dan mobile (termasuk drawer sidebar admin dan mobile menu publik dengan pengalih bahasa) berfungsi tanpa overflow horizontal maupun error rendering React.
