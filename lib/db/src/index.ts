import { drizzle } from "drizzle-orm/node-postgres";
import { eq } from "drizzle-orm";
import pg from "pg";
import fs from "node:fs";
import path from "node:path";
import { scryptSync, randomBytes } from "node:crypto";
import * as schema from "./schema/index";
import { adminsTable, sessionsTable, studentsTable, siteContentTable, cmsSectionsTable, inquiriesTable } from "./schema/index";
import { defaultCmsData } from "./default-cms";

const { Pool } = pg;

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function getEnvAdminCredentials() {
  let emailRaw = process.env.ADMIN_EMAIL;
  let passRaw = process.env.ADMIN_PASSWORD;

  if (!emailRaw || !passRaw) {
    try {
      const envPath = path.resolve(process.cwd(), ".env");
      if (fs.existsSync(envPath)) {
        const content = fs.readFileSync(envPath, "utf-8");
        for (const line of content.split("\n")) {
          const trimmed = line.trim();
          if (!trimmed || trimmed.startsWith("#")) continue;
          const eqIdx = trimmed.indexOf("=");
          if (eqIdx !== -1) {
            const key = trimmed.slice(0, eqIdx).trim();
            const val = trimmed.slice(eqIdx + 1).trim();
            if (key === "ADMIN_EMAIL" && !emailRaw) emailRaw = val;
            if (key === "ADMIN_PASSWORD" && !passRaw) passRaw = val;
          }
        }
      }
    } catch (err) {
      console.warn("[DB] Note on .env reading:", err);
    }
  }

  emailRaw = emailRaw || "admin@co.id";
  passRaw = passRaw || "password123";

  const email = emailRaw.replace(/^["']|["']$/g, "").trim().toLowerCase();
  const password = passRaw.replace(/^["']|["']$/g, "").trim();
  return { email, password };
}

const { email: envAdminEmail, password: envAdminPassword } = getEnvAdminCredentials();

const initialAdmins = [
  {
    id: 1,
    email: envAdminEmail,
    name: "Admin Utama",
    passwordHash: hashPassword(envAdminPassword),
    createdAt: new Date("2024-01-01"),
  },
];

const initialSiteContent = [
  {
    id: 1,
    eyebrow: "Lembaga Kursus Bahasa Jerman · Medan Polonia",
    title: "Kursus Bahasa Jerman di Medan – Mempersiapkan Kandidat yang Siap Berkomunikasi untuk Ausbildung di Jerman",
    description: "Belajar bahasa Jerman, memahami dunia kerja Jerman, dan mempersiapkan kandidat hingga level B1/B2 bersama pendiri lulusan UNIMED yang berpengalaman 6 tahun tinggal dan menyelesaikan Ausbildung di Jerman.",
    primaryCta: "Konsultasi WhatsApp",
    secondaryCta: "Lihat 5 Program Kursus",
    introLabel: "Unsere Vision",
    introText: "“Deutsch lernen. Deutschland verstehen. Zukunft gestalten.” — Belajar bahasa Jerman, memahami kehidupan di Jerman, dan mempersiapkan masa depan dengan terstruktur.",
    statOneValue: "A1–B2",
    statOneLabel: "Kursus Bahasa Jerman",
    statTwoValue: "5 Program",
    statTwoLabel: "Jalur Ke Jerman",
    statThreeValue: "Sejak 2024",
    statThreeLabel: "Kampus Medan Polonia",
    statFourValue: "6 Tahun",
    statFourLabel: "Pengalaman Pendiri di DE",
    trustTitle: "Kehadiran Kami Berawal Dari Komitmen",
    trustText: "Ich Liebe Deutsch Medan siap mendampingi peserta di Medan agar memiliki kompetensi bahasa dan kesiapan kerja sebelum melangkah ke Jerman.",
    updatedAt: new Date(),
  },
];

const initialStudents = [
  {
    id: 1,
    name: "Ahmad Fauzi",
    email: "ahmad.fauzi@example.com",
    phone: "+6281234567890",
    photoUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&q=80",
    level: "B1",
    status: "ready",
    cohort: "2024-Q3",
    joinedAt: "2024-06-01",
    bio: "Fokus persiapan Ausbildung bidang perhotelan (Hotelfachmann) dengan kemampuan komunikasi aktif.",
    speakingVideoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    certificateName: "Goethe-Zertifikat B1",
    certificateUrl: "https://example.com/certificates/ahmad-b1.pdf",
    ausbildungField: "Hotel und Gastronomie",
    desiredProfession: "Hotelfachmann / Fachkraft für Gastronomie",
    certificateType: "Goethe-Zertifikat",
    certificateLevel: "B1",
    certificateDate: "2024-09-10",
    hasOfficialCertificate: true,
    schoolDegree: "SMA / SMK Pariwisata",
    schoolGraduationYear: "2023",
    experienceNotes: "Praktik kerja 6 bulan di hotel bintang 4 Medan",
    strengths: "Ramah, komunikatif, terbiasa kerja tim dan shift",
    motivation: "Ingin mempelajari standar perhotelan Jerman secara langsung melalui Ausbildung dual.",
    desiredStart: "August / September 2025",
    onlineInterviewAvailable: true,
    documentsStatus: "Lebenslauf, Ijazah, & Sertifikat B1 siap (terjemahan tersumpah dalam proses)",
    visaStatus: "Belum diajukan (menunggu kontrak Ausbildung)",
    publicConsent: true,
    publicConsentDate: "2025-01-10",
    publicDisplayName: "Ahmad F. (Medan)",
    publicCode: "ILD-001",
    videoPublic: true,
    documentsPublic: false,
    levelHistory: [
      { level: "A1", completedAt: "2024-04-15", score: 88 },
      { level: "A2", completedAt: "2024-07-20", score: 92 },
      { level: "B1", completedAt: "2024-09-10", score: 86 },
    ],
    placement: null,
    createdAt: new Date("2024-06-01"),
    updatedAt: new Date("2024-09-10"),
  },
  {
    id: 2,
    name: "Siti Rahmawati",
    email: "siti.rahma@example.com",
    phone: "+6281298765432",
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
    level: "B2",
    status: "placed",
    cohort: "2024-Q1",
    joinedAt: "2024-01-10",
    bio: "Lulusan D3 Keperawatan, menyelesaikan persiapan B2 Pflege termasuk kosakata komunikasi pasien.",
    speakingVideoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    certificateName: "Goethe-Zertifikat B2",
    certificateUrl: "https://example.com/certificates/siti-b2.pdf",
    ausbildungField: "Pflege",
    desiredProfession: "Pflegefachfrau",
    certificateType: "Goethe-Zertifikat",
    certificateLevel: "B2",
    certificateDate: "2024-08-20",
    hasOfficialCertificate: true,
    schoolDegree: "D3 Keperawatan",
    schoolGraduationYear: "2022",
    experienceNotes: "Pengalaman praktik klinik 1 tahun di rumah sakit umum",
    strengths: "Empati tinggi, teliti dalam dokumentasi, siap kerja shift",
    motivation: "Berkomitmen membangun karier jangka panjang di bidang keperawatan di Jerman.",
    desiredStart: "Herbst 2025",
    onlineInterviewAvailable: true,
    documentsStatus: "Dokumen lengkap & siap diverifikasi",
    visaStatus: "Dalam proses persiapan dokumen",
    publicConsent: true,
    publicConsentDate: "2025-01-12",
    publicDisplayName: "Siti R. (Medan)",
    publicCode: "ILD-002",
    videoPublic: false,
    documentsPublic: false,
    levelHistory: [
      { level: "A1", completedAt: "2024-02-01", score: 95 },
      { level: "A2", completedAt: "2024-04-10", score: 90 },
      { level: "B1", completedAt: "2024-06-15", score: 85 },
      { level: "B2", completedAt: "2024-08-20", score: 88 },
    ],
    placement: {
      country: "Jerman",
      program: "Ausbildung",
      company: "Klinik Kesehatan di Frankfurt",
      placedAt: "2024-09-01",
    },
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-09-01"),
  },
  {
    id: 3,
    name: "Budi Santoso",
    email: "budi.santoso@example.com",
    phone: "+6281355556789",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    level: "B1",
    status: "ready",
    cohort: "2024-Q2",
    joinedAt: "2024-03-01",
    bio: "Latar belakang SMK Teknik Otomotif, mempersiapkan diri untuk bidang Logistik atau Mechatroniker.",
    speakingVideoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    certificateName: "telc Deutsch B1",
    certificateUrl: "https://example.com/certificates/budi-b1.pdf",
    ausbildungField: "Logistik",
    desiredProfession: "Fachkraft für Lagerlogistik",
    certificateType: "telc",
    certificateLevel: "B1",
    certificateDate: "2024-08-10",
    hasOfficialCertificate: true,
    schoolDegree: "SMK Teknik",
    schoolGraduationYear: "2022",
    experienceNotes: "Asisten bengkel & administrasi gudang suku cadang 1 tahun",
    strengths: "Cepat memahami instruksi teknis, disiplin waktu, fisik prima",
    motivation: "Ingin menguasai sistem logistik modern di perusahaan Jerman.",
    desiredStart: "August 2025",
    onlineInterviewAvailable: true,
    documentsStatus: "CV & ijazah tersedia",
    visaStatus: "Belum diajukan",
    publicConsent: true,
    publicConsentDate: "2025-01-15",
    publicDisplayName: "Budi S. (Medan)",
    publicCode: "ILD-003",
    videoPublic: false,
    documentsPublic: false,
    levelHistory: [
      { level: "A1", completedAt: "2024-04-01", score: 84 },
      { level: "A2", completedAt: "2024-06-01", score: 86 },
      { level: "B1", completedAt: "2024-08-10", score: 82 },
    ],
    placement: null,
    createdAt: new Date("2024-03-01"),
    updatedAt: new Date("2024-08-10"),
  },
  {
    id: 4,
    name: "Dewi Lestari",
    email: "dewi.lestari@example.com",
    phone: "+6281987654321",
    photoUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80",
    level: "A1",
    status: "in_progress",
    cohort: "2024-Q4",
    joinedAt: "2024-08-15",
    bio: "Sedang mengikuti kelas bahasa Jerman intensif A1 dengan progres kosakatanya sangat baik.",
    speakingVideoUrl: null,
    certificateName: null,
    certificateUrl: null,
    ausbildungField: "Pflege",
    desiredProfession: "Pflegefachfrau",
    certificateType: null,
    certificateLevel: "A1",
    certificateDate: null,
    hasOfficialCertificate: false,
    schoolDegree: "SMA IPA",
    schoolGraduationYear: "2024",
    experienceNotes: null,
    strengths: "Rajin dan fokus pada latihan percakapan",
    motivation: "Mempersiapkan diri menuju level B1/B2 untuk program Ausbildung Pflege.",
    desiredStart: "2026",
    onlineInterviewAvailable: false,
    documentsStatus: "Dalam tahap persiapan awal",
    visaStatus: "Belum diajukan",
    publicConsent: false,
    publicConsentDate: null,
    publicDisplayName: "Dewi L.",
    publicCode: "ILD-004",
    videoPublic: false,
    documentsPublic: false,
    levelHistory: [
      { level: "A1", completedAt: "2024-08-15", score: null },
    ],
    placement: null,
    createdAt: new Date("2024-08-15"),
    updatedAt: new Date("2024-08-15"),
  },
  {
    id: 5,
    name: "Reza Pratama",
    email: "reza.pratama@example.com",
    phone: "+6281765432109",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    level: "B2",
    status: "placed",
    cohort: "2024-Q1",
    joinedAt: "2024-01-15",
    bio: "Peserta program FSJ (Freiwilliges Soziales Jahr) di bidang pelayanan lansia di Hamburg.",
    speakingVideoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    certificateName: "Goethe-Zertifikat B2",
    certificateUrl: "https://example.com/certificates/reza-b2.pdf",
    ausbildungField: "Pflege",
    desiredProfession: "Pflegefachmann",
    certificateType: "Goethe-Zertifikat",
    certificateLevel: "B2",
    certificateDate: "2024-08-10",
    hasOfficialCertificate: true,
    schoolDegree: "SMA",
    schoolGraduationYear: "2023",
    experienceNotes: "Relawan kegiatan sosial komunitas",
    strengths: "Sabar, adaptif, komunikasi baik",
    motivation: "Mengenal sistem pelayanan sosial Jerman sebelum melanjutkan Ausbildung.",
    desiredStart: "Sudah aktif",
    onlineInterviewAvailable: false,
    documentsStatus: "Lengkap",
    visaStatus: "Sudah berada di Jerman",
    publicConsent: false,
    publicConsentDate: null,
    publicDisplayName: "Reza P.",
    publicCode: "ILD-005",
    videoPublic: false,
    documentsPublic: false,
    levelHistory: [
      { level: "A1", completedAt: "2024-02-15", score: 90 },
      { level: "A2", completedAt: "2024-04-20", score: 92 },
      { level: "B1", completedAt: "2024-06-30", score: 88 },
      { level: "B2", completedAt: "2024-08-10", score: 91 },
    ],
    placement: {
      country: "Jerman",
      program: "Praktikum",
      company: "Fasilitas Sosial di Hamburg",
      placedAt: "2024-08-15",
    },
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-08-15"),
  },
  {
    id: 6,
    name: "Maya Indah",
    email: "maya.indah@example.com",
    phone: "+6281543210987",
    photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    level: "B1",
    status: "in_progress",
    cohort: "2024-Q2",
    joinedAt: "2024-04-01",
    bio: "Persiapan kelas B1 intensif untuk bidang administrasi/teknik.",
    speakingVideoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    certificateName: "Goethe-Zertifikat A2",
    certificateUrl: "https://example.com/certificates/maya-a2.pdf",
    ausbildungField: "Andere",
    desiredProfession: "Kauffrau für Büromanagement",
    certificateType: "Goethe-Zertifikat",
    certificateLevel: "A2",
    certificateDate: "2024-07-15",
    hasOfficialCertificate: true,
    schoolDegree: "SMA IPS",
    schoolGraduationYear: "2023",
    experienceNotes: "Pengalaman administrasi perkantoran dasar",
    strengths: "Terorganisir dan komunikatif",
    motivation: "Menyelesaikan B1 & B2 sebelum melamar posisi Ausbildung.",
    desiredStart: "Spring 2026",
    onlineInterviewAvailable: true,
    documentsStatus: "A2 tersertifikasi, B1 dalam persiapan ujian",
    visaStatus: "Belum diajukan",
    publicConsent: false,
    publicConsentDate: null,
    publicDisplayName: "Maya I.",
    publicCode: "ILD-006",
    videoPublic: false,
    documentsPublic: false,
    levelHistory: [
      { level: "A1", completedAt: "2024-05-15", score: 92 },
      { level: "A2", completedAt: "2024-07-15", score: 89 },
      { level: "B1", completedAt: "2024-09-01", score: null },
    ],
    placement: null,
    createdAt: new Date("2024-04-01"),
    updatedAt: new Date("2024-09-01"),
  },
];

const initialCmsSections = Object.entries(defaultCmsData).map(([key, value], idx) => ({
  id: idx + 1,
  sectionKey: key,
  content: value,
  updatedAt: new Date(),
}));

export const memoryStore = {
  admins: [...initialAdmins],
  sessions: [] as Array<{ id: string; adminId: number; expiresAt: Date; createdAt: Date }>,
  students: [...initialStudents],
  siteContent: [...initialSiteContent],
  cmsSections: [...initialCmsSections],
  inquiries: [] as Array<Record<string, any>>,
};

let studentAutoId = 7;
let siteContentAutoId = 2;
let adminAutoId = 3;
let cmsSectionAutoId = 20;
let inquiryAutoId = 1;

const DATA_STORE_PATH = path.resolve(process.cwd(), "data_store.json");

export function saveMemoryStoreToDisk() {
  try {
    const dataToSave = {
      seedCompleted: (memoryStore as any).seedCompleted || false,
      b2bV2Migrated: (memoryStore as any).b2bV2Migrated || false,
      admins: memoryStore.admins,
      sessions: memoryStore.sessions,
      students: memoryStore.students,
      siteContent: memoryStore.siteContent,
      cmsSections: memoryStore.cmsSections,
      inquiries: memoryStore.inquiries,
      studentAutoId,
      siteContentAutoId,
      adminAutoId,
      cmsSectionAutoId,
      inquiryAutoId,
    };
    fs.writeFileSync(DATA_STORE_PATH, JSON.stringify(dataToSave, null, 2), "utf-8");
  } catch (err) {
    console.warn("[DB] Error persisting memory store to disk:", err);
  }
}

export function loadMemoryStoreFromDisk() {
  try {
    if (fs.existsSync(DATA_STORE_PATH)) {
      const content = fs.readFileSync(DATA_STORE_PATH, "utf-8");
      const parsed = JSON.parse(content);
      if (parsed) {
        if (Array.isArray(parsed.students)) memoryStore.students = parsed.students;
        if (Array.isArray(parsed.siteContent)) memoryStore.siteContent = parsed.siteContent;
        if (Array.isArray(parsed.cmsSections)) memoryStore.cmsSections = parsed.cmsSections;
        if (Array.isArray(parsed.admins)) memoryStore.admins = parsed.admins;
        if (Array.isArray(parsed.sessions)) memoryStore.sessions = parsed.sessions;
        if (Array.isArray(parsed.inquiries)) memoryStore.inquiries = parsed.inquiries;
        if (parsed.seedCompleted) (memoryStore as any).seedCompleted = parsed.seedCompleted;
        if (parsed.b2bV2Migrated) (memoryStore as any).b2bV2Migrated = parsed.b2bV2Migrated;
        if (typeof parsed.studentAutoId === "number") studentAutoId = parsed.studentAutoId;
        if (typeof parsed.siteContentAutoId === "number") siteContentAutoId = parsed.siteContentAutoId;
        if (typeof parsed.adminAutoId === "number") adminAutoId = parsed.adminAutoId;
        if (typeof parsed.cmsSectionAutoId === "number") cmsSectionAutoId = parsed.cmsSectionAutoId;
        if (typeof parsed.inquiryAutoId === "number") inquiryAutoId = parsed.inquiryAutoId;
        console.log("[DB] Loaded persisted data_store.json with", memoryStore.students.length, "students and", memoryStore.cmsSections.length, "CMS sections.");
      }
    }
  } catch (err) {
    console.warn("[DB] Error loading memory store from disk:", err);
  }
}

// Immediately load disk store
loadMemoryStoreFromDisk();

function unwrapParens(cond: any) {
  if (
    cond?.queryChunks?.length === 3 &&
    Array.isArray(cond.queryChunks[0]?.value) &&
    cond.queryChunks[0].value.join("").trim() === "(" &&
    Array.isArray(cond.queryChunks[2]?.value) &&
    cond.queryChunks[2].value.join("").trim() === ")"
  ) {
    return cond.queryChunks[1];
  }
  return cond;
}

function getRowValue(row: any, colName: string): any {
  if (!row) return undefined;
  if (row[colName] !== undefined) return row[colName];
  const camel = colName.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
  if (row[camel] !== undefined) return row[camel];
  if (row.session) {
    const s: any = getRowValue(row.session, colName);
    if (s !== undefined) return s;
  }
  if (row.admin) {
    const a: any = getRowValue(row.admin, colName);
    if (a !== undefined) return a;
  }
  return undefined;
}

function evaluateSingleCondition(cond: any, row: any): boolean {
  let colName: string | null = null;
  let operator = "=";
  let paramVal: any = undefined;
  let foundParam = false;

  const walk = (c: any) => {
    if (!c) return;
    if (c.queryChunks && Array.isArray(c.queryChunks)) {
      for (const sub of c.queryChunks) walk(sub);
      return;
    }
    if ("name" in c && c.dataType) {
      colName = c.name;
    } else if ("value" in c && !Array.isArray(c.value)) {
      paramVal = c.value;
      foundParam = true;
    } else if ("value" in c && Array.isArray(c.value)) {
      const opStr = c.value.join("").trim();
      if (["=", ">", "<", ">=", "<=", "!=", "<>"].includes(opStr)) {
        operator = opStr;
      }
    }
  };

  walk(cond);

  if (colName && foundParam) {
    const actualVal = getRowValue(row, colName);
    if (operator === "=") {
      return actualVal == paramVal || String(actualVal) === String(paramVal);
    }
    if (operator === "!=" || operator === "<>") {
      return actualVal !== paramVal && String(actualVal) !== String(paramVal);
    }
    if (operator === ">") {
      return actualVal > paramVal;
    }
    if (operator === ">=") {
      return actualVal >= paramVal;
    }
    if (operator === "<") {
      return actualVal < paramVal;
    }
    if (operator === "<=") {
      return actualVal <= paramVal;
    }
  }
  return true;
}

function evaluateCondition(cond: any, row: any): boolean {
  if (!cond) return true;
  if (typeof cond === "function") {
    try {
      return cond(row);
    } catch {
      return true;
    }
  }
  if (cond.__test) {
    try {
      return cond.__test(row);
    } catch {
      return true;
    }
  }

  const unwrapped = unwrapParens(cond);
  if (!unwrapped || !unwrapped.queryChunks) return true;

  const subConditions: any[] = [];
  let currentOp = "and";

  for (const chunk of unwrapped.queryChunks) {
    if (chunk && chunk.queryChunks) {
      subConditions.push(chunk);
    } else if (chunk && Array.isArray(chunk.value)) {
      const text = chunk.value.join("").toLowerCase();
      if (text.includes(" or ")) currentOp = "or";
      else if (text.includes(" and ")) currentOp = "and";
    }
  }

  if (subConditions.length > 1) {
    if (currentOp === "or") {
      return subConditions.some((sc) => evaluateCondition(sc, row));
    }
    return subConditions.every((sc) => evaluateCondition(sc, row));
  }

  return evaluateSingleCondition(unwrapped, row);
}

function createOrderComparator(orderItem: any) {
  if (!orderItem) return () => 0;
  if (typeof orderItem === "function") return orderItem;

  if (orderItem.queryChunks) {
    let colName: string | null = null;
    let isDesc = false;

    for (const chunk of orderItem.queryChunks) {
      if (chunk && "name" in chunk && chunk.dataType) {
        colName = chunk.name;
      } else if (chunk && Array.isArray(chunk.value)) {
        const str = chunk.value.join("").toLowerCase();
        if (str.includes("desc")) isDesc = true;
      }
    }

    if (colName) {
      const camel = colName.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
      return (a: any, b: any) => {
        const valA = a[colName!] ?? a[camel];
        const valB = b[colName!] ?? b[camel];
        if (valA === valB) return 0;
        if (valA > valB) return isDesc ? -1 : 1;
        return isDesc ? 1 : -1;
      };
    }
  }

  return () => 0;
}

function createMockDb() {
  const getTableName = (table: any) => {
    if (table === adminsTable || table?._?.name === "admins") return "admins";
    if (table === sessionsTable || table?._?.name === "admin_sessions") return "sessions";
    if (table === studentsTable || table?._?.name === "students") return "students";
    if (table === siteContentTable || table?._?.name === "site_content") return "siteContent";
    if (table === cmsSectionsTable || table?._?.name === "cms_sections") return "cmsSections";
    if (table === inquiriesTable || table?._?.name === "inquiries") return "inquiries";
    return "students";
  };

  return {
    select: (_fields?: any) => ({
      from: (table: any) => {
        const tableName = getTableName(table);

        const executeQuery = (opts: { whereFilter?: any; orders?: any[]; limitNum?: number; joinTable?: any }) => {
          let data: any[] = (memoryStore as any)[tableName] || [];

          if (opts.joinTable && tableName === "sessions") {
            data = data
              .map((sess) => {
                const adm = memoryStore.admins.find((a) => a.id === sess.adminId);
                return { admin: adm, session: sess };
              })
              .filter((item) => item.admin != null);
          }

          if (opts.whereFilter) {
            data = data.filter((row) => evaluateCondition(opts.whereFilter, row));
          }

          if (opts.orders && opts.orders.length > 0) {
            for (const orderItem of opts.orders) {
              const comp = createOrderComparator(orderItem);
              data = [...data].sort(comp);
            }
          }

          if (typeof opts.limitNum === "number") {
            data = data.slice(0, opts.limitNum);
          }

          return data;
        };

        const queryState: any = {
          innerJoin: (joinTbl: any, _onCondition: any) => {
            queryState._joinTable = joinTbl;
            return queryState;
          },
          where: (condition: any) => {
            queryState._where = condition;
            return queryState;
          },
          orderBy: (...orders: any[]) => {
            queryState._orders = orders;
            return queryState;
          },
          limit: (n: number) => {
            queryState._limit = n;
            return queryState;
          },
          then: (resolve: any, reject?: any) => {
            try {
              const result = executeQuery({
                whereFilter: queryState._where,
                orders: queryState._orders,
                limitNum: queryState._limit,
                joinTable: queryState._joinTable,
              });
              return Promise.resolve(result).then(resolve, reject);
            } catch (err) {
              if (reject) return reject(err);
              throw err;
            }
          },
        };

        return queryState;
      },
    }),

    insert: (table: any) => ({
      values: (valOrVals: any) => ({
        returning: async () => {
          const items = Array.isArray(valOrVals) ? valOrVals : [valOrVals];
          const results: any[] = [];
          for (const item of items) {
            if (table === studentsTable || table?._?.name === "students") {
              const newRow = {
                id: studentAutoId++,
                createdAt: new Date(),
                updatedAt: new Date(),
                levelHistory: [],
                placement: null,
                ...item,
              };
              memoryStore.students.unshift(newRow);
              results.push(newRow);
            } else if (table === siteContentTable || table?._?.name === "site_content") {
              const newRow = {
                id: siteContentAutoId++,
                updatedAt: new Date(),
                ...item,
              };
              memoryStore.siteContent.unshift(newRow);
              results.push(newRow);
            } else if (table === cmsSectionsTable || table?._?.name === "cms_sections") {
              const newRow = {
                id: cmsSectionAutoId++,
                updatedAt: new Date(),
                ...item,
              };
              memoryStore.cmsSections.unshift(newRow);
              results.push(newRow);
            } else if (table === sessionsTable || table?._?.name === "admin_sessions") {
              const newRow = {
                createdAt: new Date(),
                ...item,
              };
              memoryStore.sessions.unshift(newRow);
              results.push(newRow);
            } else if (table === adminsTable || table?._?.name === "admins") {
              const newRow = {
                id: adminAutoId++,
                createdAt: new Date(),
                ...item,
              };
              memoryStore.admins.unshift(newRow);
              results.push(newRow);
            } else if (table === inquiriesTable || table?._?.name === "inquiries") {
              const newRow = {
                id: inquiryAutoId++,
                status: "new",
                createdAt: new Date(),
                updatedAt: new Date(),
                ...item,
              };
              memoryStore.inquiries.unshift(newRow);
              results.push(newRow);
            }
          }
          saveMemoryStoreToDisk();
          return results;
        },
        then: (resolve: any, reject?: any) => {
          const items = Array.isArray(valOrVals) ? valOrVals : [valOrVals];
          for (const item of items) {
            if (table === sessionsTable || table?._?.name === "admin_sessions") {
              memoryStore.sessions.unshift({ createdAt: new Date(), ...item });
            } else if (table === studentsTable || table?._?.name === "students") {
              memoryStore.students.unshift({ id: studentAutoId++, createdAt: new Date(), updatedAt: new Date(), ...item });
            } else if (table === siteContentTable || table?._?.name === "site_content") {
              memoryStore.siteContent.unshift({ id: siteContentAutoId++, updatedAt: new Date(), ...item });
            } else if (table === cmsSectionsTable || table?._?.name === "cms_sections") {
              memoryStore.cmsSections.unshift({ id: cmsSectionAutoId++, updatedAt: new Date(), ...item });
            } else if (table === adminsTable || table?._?.name === "admins") {
              memoryStore.admins.unshift({ id: adminAutoId++, createdAt: new Date(), ...item });
            } else if (table === inquiriesTable || table?._?.name === "inquiries") {
              memoryStore.inquiries.unshift({ id: inquiryAutoId++, status: "new", createdAt: new Date(), updatedAt: new Date(), ...item });
            }
          }
          saveMemoryStoreToDisk();
          return Promise.resolve(items).then(resolve, reject);
        },
      }),
    }),

    update: (table: any) => ({
      set: (updateData: any) => {
        const tableName = getTableName(table);

        const updateFn = (condition: any) => {
          const performUpdate = () => {
            const results: any[] = [];
            let data: any[] = (memoryStore as any)[tableName] || [];

            (memoryStore as any)[tableName] = data.map((item) => {
              if (evaluateCondition(condition, item)) {
                const updated = { ...item, ...updateData, updatedAt: new Date() };
                results.push(updated);
                return updated;
              }
              return item;
            });

            saveMemoryStoreToDisk();
            return results.length ? results : [updateData];
          };

          return {
            returning: async () => performUpdate(),
            then: (resolve: any, reject?: any) => {
              try {
                const res = performUpdate();
                return Promise.resolve(res).then(resolve, reject);
              } catch (err) {
                if (reject) return reject(err);
                throw err;
              }
            },
          };
        };

        return {
          where: updateFn,
        };
      },
    }),

    delete: (table: any) => ({
      where: (condition: any) => {
        const tableName = getTableName(table);

        const performDelete = () => {
          const initial = (memoryStore as any)[tableName] || [];
          (memoryStore as any)[tableName] = initial.filter(
            (item: any) => !evaluateCondition(condition, item)
          );
          saveMemoryStoreToDisk();
          return [];
        };

        return {
          returning: async () => performDelete(),
          then: (resolve: any, reject?: any) => {
            try {
              const res = performDelete();
              return Promise.resolve(res).then(resolve, reject);
            } catch (err) {
              if (reject) return reject(err);
              throw err;
            }
          },
        };
      },
    }),
  };
}

let pool: any = null;
let db: any = null;

if (process.env.DATABASE_URL) {
  try {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      connectionTimeoutMillis: 4000,
    });
    db = drizzle(pool, { schema });
  } catch (e) {
    console.warn("[DB] Could not initialize PostgreSQL connection, using in-memory store", e);
    db = createMockDb();
  }
} else {
  db = createMockDb();
}

async function ensurePostgresTables() {
  if (!pool) return;
  try {
    const client = await pool.connect();
    try {
      await client.query(`
        CREATE TABLE IF NOT EXISTS system_metadata (
          key TEXT PRIMARY KEY,
          value TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS admins (
          id SERIAL PRIMARY KEY,
          email TEXT NOT NULL UNIQUE,
          name TEXT NOT NULL,
          password_hash TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS admin_sessions (
          id TEXT PRIMARY KEY,
          admin_id INTEGER NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
          expires_at TIMESTAMPTZ NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS students (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          phone TEXT,
          photo_url TEXT,
          level TEXT NOT NULL,
          status TEXT NOT NULL,
          cohort TEXT NOT NULL,
          joined_at DATE NOT NULL,
          bio TEXT,
          speaking_video_url TEXT,
          certificate_name TEXT,
          certificate_url TEXT,
          ausbildung_field TEXT,
          desired_profession TEXT,
          certificate_type TEXT,
          certificate_level TEXT,
          certificate_date TEXT,
          has_official_certificate BOOLEAN NOT NULL DEFAULT FALSE,
          school_degree TEXT,
          school_graduation_year TEXT,
          experience_notes TEXT,
          strengths TEXT,
          motivation TEXT,
          desired_start TEXT,
          online_interview_available BOOLEAN NOT NULL DEFAULT FALSE,
          documents_status TEXT,
          visa_status TEXT,
          public_consent BOOLEAN NOT NULL DEFAULT FALSE,
          public_consent_date TEXT,
          public_display_name TEXT,
          public_code TEXT,
          video_public BOOLEAN NOT NULL DEFAULT FALSE,
          documents_public BOOLEAN NOT NULL DEFAULT FALSE,
          level_history JSONB NOT NULL DEFAULT '[]'::jsonb,
          placement JSONB,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        ALTER TABLE students ADD COLUMN IF NOT EXISTS ausbildung_field TEXT;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS desired_profession TEXT;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS certificate_type TEXT;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS certificate_level TEXT;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS certificate_date TEXT;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS has_official_certificate BOOLEAN NOT NULL DEFAULT FALSE;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS school_degree TEXT;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS school_graduation_year TEXT;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS experience_notes TEXT;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS strengths TEXT;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS motivation TEXT;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS desired_start TEXT;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS online_interview_available BOOLEAN NOT NULL DEFAULT FALSE;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS documents_status TEXT;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS visa_status TEXT;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS public_consent BOOLEAN NOT NULL DEFAULT FALSE;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS public_consent_date TEXT;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS public_display_name TEXT;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS public_code TEXT;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS video_public BOOLEAN NOT NULL DEFAULT FALSE;
        ALTER TABLE students ADD COLUMN IF NOT EXISTS documents_public BOOLEAN NOT NULL DEFAULT FALSE;
        CREATE TABLE IF NOT EXISTS site_content (
          id SERIAL PRIMARY KEY,
          eyebrow TEXT NOT NULL,
          title TEXT NOT NULL,
          description TEXT NOT NULL,
          primary_cta TEXT NOT NULL,
          secondary_cta TEXT NOT NULL,
          intro_label TEXT NOT NULL,
          intro_text TEXT NOT NULL,
          stat_one_value TEXT NOT NULL,
          stat_one_label TEXT NOT NULL,
          stat_two_value TEXT NOT NULL,
          stat_two_label TEXT NOT NULL,
          stat_three_value TEXT NOT NULL,
          stat_three_label TEXT NOT NULL,
          stat_four_value TEXT NOT NULL,
          stat_four_label TEXT NOT NULL,
          trust_title TEXT NOT NULL,
          trust_text TEXT NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS cms_sections (
          id SERIAL PRIMARY KEY,
          section_key TEXT NOT NULL UNIQUE,
          content JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS inquiries (
          id SERIAL PRIMARY KEY,
          company_name TEXT NOT NULL,
          contact_person TEXT NOT NULL,
          email TEXT NOT NULL,
          phone TEXT,
          ausbildung_field TEXT NOT NULL,
          candidate_code TEXT,
          message TEXT NOT NULL,
          privacy_accepted BOOLEAN NOT NULL DEFAULT FALSE,
          status TEXT NOT NULL DEFAULT 'new',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
      console.log("[DB] PostgreSQL tables checked/created successfully.");
    } finally {
      client.release();
    }
  } catch (err) {
    console.warn("[DB] Note on table check (non-fatal, fallback to memory if offline):", err);
  }
}

export async function seedDevelopmentData() {
  try {
    await ensurePostgresTables();

    // 1. Seed or Synchronize Admin credentials from .env
    const { email: envAdminEmail, password: envAdminPass } = getEnvAdminCredentials();
    const envAdminHash = hashPassword(envAdminPass);

    const [existingEnvAdmin] = await db
      .select({ id: adminsTable.id, email: adminsTable.email })
      .from(adminsTable)
      .where(eq(adminsTable.email, envAdminEmail))
      .limit(1);

    if (!existingEnvAdmin) {
      await db.insert(adminsTable).values({
        email: envAdminEmail,
        name: "Admin Utama",
        passwordHash: envAdminHash,
        createdAt: new Date(),
      });
    } else {
      // Always update passwordHash and name to guarantee synchronization with .env
      await db.update(adminsTable).set({
        passwordHash: envAdminHash,
        name: "Admin Utama",
      }).where(eq(adminsTable.id, existingEnvAdmin.id));
    }

    // Purge any other admins not matching .env so only the .env configured admin can login
    try {
      if (pool) {
        const client = await pool.connect();
        try {
          await client.query("DELETE FROM admins WHERE LOWER(email) != $1", [envAdminEmail]);
        } finally {
          client.release();
        }
      } else {
        memoryStore.admins = memoryStore.admins.filter(
          (a) => a.email.toLowerCase() === envAdminEmail
        );
      }
    } catch (cleanErr) {
      console.warn("[DB] Note on admin isolation:", cleanErr);
    }

    // 2. Check if initial seed has already run
    let isAlreadySeeded = false;
    try {
      if (pool) {
        const client = await pool.connect();
        try {
          const res = await client.query("SELECT value FROM system_metadata WHERE key = 'initial_seed_done' LIMIT 1");
          if (res.rows && res.rows.length > 0) {
            isAlreadySeeded = true;
          }
        } finally {
          client.release();
        }
      } else {
        isAlreadySeeded = Boolean((memoryStore as any).seedCompleted);
      }
    } catch (metaErr) {
      console.warn("[DB] Note on system_metadata check:", metaErr);
    }

    if (!isAlreadySeeded) {
      console.log("[DB] Performing initial one-time seed for students and CMS sections...");
      // Seed Students
      const [existingStudents] = await db.select({ id: studentsTable.id }).from(studentsTable).limit(1);
      if (!existingStudents) {
        await db.insert(studentsTable).values(initialStudents);
      }

      // Seed SiteContent
      const [existingContent] = await db.select({ id: siteContentTable.id }).from(siteContentTable).limit(1);
      if (!existingContent) {
        await db.insert(siteContentTable).values(initialSiteContent);
      }

      // Seed all CMS sections
      for (const [key, val] of Object.entries(defaultCmsData)) {
        const [existingSection] = await db
          .select({ id: cmsSectionsTable.id })
          .from(cmsSectionsTable)
          .where(eq(cmsSectionsTable.sectionKey, key))
          .limit(1);

        if (!existingSection) {
          await db.insert(cmsSectionsTable).values({
            sectionKey: key,
            content: val,
            updatedAt: new Date(),
          });
        }
      }

      // Mark seed as completed so future server boots will NOT re-seed deleted data
      (memoryStore as any).seedCompleted = true;
      try {
        if (pool) {
          const client = await pool.connect();
          try {
            await client.query("INSERT INTO system_metadata (key, value) VALUES ('initial_seed_done', 'true') ON CONFLICT (key) DO NOTHING");
          } finally {
            client.release();
          }
        }
      } catch (markErr) {
        console.warn("[DB] Note on marking seed completion:", markErr);
      }
      saveMemoryStoreToDisk();
      console.log("[DB] Initial seed completed successfully.");
    } else {
      console.log("[DB] Database already seeded previously. Preserving existing records and user deletions.");
    }

    // 3. Idempotent B2B & Factual Compliance Migration (runs once on existing DB / data_store.json)
    await runB2bV2Migration();

    console.log("[DB] PostgreSQL / in-memory database initialized successfully.");
  } catch (err) {
    console.warn("[DB] Error seeding data (non-fatal):", err);
  }
}

function sanitizeClaimString(str: unknown): string {
  if (typeof str !== "string") return "";
  return str
    .replace(/Lembaga Pendidikan Bahasa Jerman Terdaftar & Berizin Operasional/gi, "Lembaga Kursus Bahasa Jerman · Medan Polonia")
    .replace(/Lembaga Kursus Bahasa Jerman Terdaftar & Izin Operasional/gi, "Lembaga Kursus Bahasa Jerman di Medan")
    .replace(/Lembaga Kursus Bahasa Jerman Resmi · Medan/gi, "Lembaga Kursus Bahasa Jerman · Medan Polonia")
    .replace(/Lembaga Kursus Bahasa Jerman Resmi/gi, "Lembaga Kursus Bahasa Jerman")
    .replace(/Lembaga Kursus Bahasa Jerman Terdaftar/gi, "Deutschkursinstitut in Medan")
    .replace(/Lembaga Terdaftar & Berizin Operasional/gi, "Ich Liebe Deutsch Medan Polonia")
    .replace(/Lembaga Terdaftar & Berizin/gi, "Persiapan Bahasa Terstruktur")
    .replace(/Terdaftar & Berizin Operasional/gi, "Kampus Medan Polonia")
    .replace(/Terdaftar & Berizin/gi, "Kampus Medan Polonia")
    .replace(/standar Goethe-Institut/gi, "materi persiapan ujian bahasa yang diakui (Goethe-Zertifikat, telc)")
    .replace(/Standar Ujian Goethe/gi, "Latihan Mendengar")
    .replace(/Pojok Ujian Goethe/gi, "Perpustakaan & Latihan Ujian");
}

function inferField(text: string): string {
  const lower = (text || "").toLowerCase();
  if (lower.includes("pflege") || lower.includes("perawat") || lower.includes("klinik") || lower.includes("fsj")) return "Pflege";
  if (lower.includes("hotel") || lower.includes("gastro") || lower.includes("koch") || lower.includes("restoran")) return "Hotel und Gastronomie";
  if (lower.includes("logistik") || lower.includes("lager") || lower.includes("gudang")) return "Logistik";
  return "Andere";
}

async function runB2bV2Migration() {
  let alreadyMigrated = false;
  try {
    if (pool) {
      const client = await pool.connect();
      try {
        const res = await client.query("SELECT value FROM system_metadata WHERE key = 'b2b_v2_migrated' LIMIT 1");
        if (res.rows && res.rows.length > 0) alreadyMigrated = true;
      } finally {
        client.release();
      }
    } else {
      alreadyMigrated = Boolean((memoryStore as any).b2bV2Migrated);
    }
  } catch (err) {
    console.warn("[DB] Note checking b2b_v2_migrated:", err);
  }

  if (alreadyMigrated) return;

  console.log("[DB] Running idempotent B2B & compliance migration (b2b_v2)...");

  // 3a. Backfill existing students without clobbering user data
  try {
    const existingStudents: any[] = await db.select().from(studentsTable);
    for (const s of existingStudents) {
      const code = s.publicCode || `ILD-${String(s.id).padStart(3, "0")}`;
      const inferredField = s.ausbildungField || inferField(`${s.bio || ""} ${s.placement?.program || ""}`);
      const hasCert = typeof s.hasOfficialCertificate === "boolean"
        ? s.hasOfficialCertificate
        : Boolean(s.certificateName && s.certificateName.trim().length > 0);
      const certLevel = s.certificateLevel || s.level;
      const certType = s.certificateType || (s.certificateName?.toLowerCase().includes("telc") ? "telc" : s.certificateName ? "Goethe-Zertifikat" : null);
      const updates: Record<string, any> = {
        publicCode: code,
        publicDisplayName: s.publicDisplayName || s.name,
        ausbildungField: inferredField,
        hasOfficialCertificate: hasCert,
        certificateLevel: certLevel,
        certificateType: certType,
        publicConsent: typeof s.publicConsent === "boolean" ? s.publicConsent : false,
        onlineInterviewAvailable: typeof s.onlineInterviewAvailable === "boolean" ? s.onlineInterviewAvailable : false,
        videoPublic: typeof s.videoPublic === "boolean" ? s.videoPublic : false,
        documentsPublic: typeof s.documentsPublic === "boolean" ? s.documentsPublic : false,
      };
      await db.update(studentsTable).set(updates).where(eq(studentsTable.id, s.id));
    }
  } catch (stuErr) {
    console.warn("[DB] Student backfill warning:", stuErr);
  }

  // 3b. Sanitize siteContent
  try {
    const rows = await db.select().from(siteContentTable);
    for (const row of rows) {
      await db.update(siteContentTable).set({
        eyebrow: sanitizeClaimString(row.eyebrow),
        statThreeLabel: sanitizeClaimString(row.statThreeLabel),
        statThreeValue: row.statThreeValue === "2024" ? "Sejak 2024" : row.statThreeValue,
        updatedAt: new Date(),
      }).where(eq(siteContentTable.id, row.id));
    }
  } catch (scErr) {
    console.warn("[DB] siteContent cleanup warning:", scErr);
  }

  // 3c. Add new CMS sections (founder, legal) & sanitize existing CMS sections while preserving user logos/deletions
  try {
    const allCmsRows: any[] = await db.select().from(cmsSectionsTable);
    const byKey = new Map<string, any>(allCmsRows.map((r) => [r.sectionKey, r]));

    for (const key of ["founder", "legal"] as const) {
      if (!byKey.has(key)) {
        await db.insert(cmsSectionsTable).values({
          sectionKey: key,
          content: (defaultCmsData as any)[key],
          updatedAt: new Date(),
        });
      }
    }

    // Update home section safely
    const homeRow = byKey.get("home");
    if (homeRow && homeRow.content) {
      const c = { ...homeRow.content };
      c.eyebrow = sanitizeClaimString(c.eyebrow);
      if (c.title === "ICH LIEBE DEUTSCH MEDAN") {
        c.title = defaultCmsData.home.title;
      }
      if (!c.b2bCtaText) c.b2bCtaText = defaultCmsData.home.b2bCtaText;
      if (!c.b2bCtaHref) c.b2bCtaHref = defaultCmsData.home.b2bCtaHref;
      if (c.legalLicenseNumber === undefined) c.legalLicenseNumber = "";
      if (!c.b2bSection) c.b2bSection = defaultCmsData.home.b2bSection;
      if (Array.isArray(c.stats)) {
        c.stats = c.stats.map((st: any) => ({
          ...st,
          value: st.value === "2024" ? "Sejak 2024" : st.value,
          label: sanitizeClaimString(st.label),
          detail: sanitizeClaimString(st.detail),
          visible: st.visible !== undefined ? st.visible : true,
        }));
      }
      await db.update(cmsSectionsTable).set({ content: c, updatedAt: new Date() }).where(eq(cmsSectionsTable.sectionKey, "home"));
    }

    // Update navbar safely
    const navRow = byKey.get("navbar");
    if (navRow && navRow.content) {
      const c = { ...navRow.content };
      c.brandSubtitle = sanitizeClaimString(c.brandSubtitle);
      c.ctaText = defaultCmsData.navbar.ctaText;
      c.ctaHref = defaultCmsData.navbar.ctaHref;
      if (Array.isArray(c.links)) {
        c.links = c.links.map((lnk: any) => {
          const next = { ...lnk };
          if (next.href === "/siswa") {
            next.href = "/kandidaten";
            next.label = "Kandidat Kami";
            next.group = "companies";
          }
          if (Array.isArray(next.children)) {
            next.children = next.children.map((ch: any) => ({
              ...ch,
              sublabel: sanitizeClaimString(ch.sublabel),
              href: ch.href === "/ag-anfrage" ? "/fuer-unternehmen" : ch.href,
            }));
          }
          return next;
        });
        const hasB2b = c.links.some((l: any) => l.href === "/fuer-unternehmen" || l.href === "/ag-anfrage");
        if (!hasB2b) {
          c.links.push(defaultCmsData.navbar.links[6]);
        }
      }
      await db.update(cmsSectionsTable).set({ content: c, updatedAt: new Date() }).where(eq(cmsSectionsTable.sectionKey, "navbar"));
    }

    // Update footer safely
    const footerRow = byKey.get("footer");
    if (footerRow && footerRow.content) {
      const c = { ...footerRow.content };
      c.brandSubtitle = sanitizeClaimString(c.brandSubtitle);
      if (Array.isArray(c.links)) {
        const existingHrefs = new Set(c.links.map((l: any) => l.href));
        const extras = [
          { id: 101, label: "Profil Pendiri", href: "/ueber-die-gruenderin", category: "Tentang", order: 10 },
          { id: 102, label: "Untuk Perusahaan", href: "/fuer-unternehmen", category: "Perusahaan", order: 11 },
          { id: 103, label: "Impressum", href: "/impressum", category: "Legal", order: 12 },
          { id: 104, label: "Datenschutz", href: "/datenschutz", category: "Legal", order: 13 },
        ];
        for (const ex of extras) {
          if (!existingHrefs.has(ex.href)) c.links.push(ex);
        }
      }
      await db.update(cmsSectionsTable).set({ content: c, updatedAt: new Date() }).where(eq(cmsSectionsTable.sectionKey, "footer"));
    }

    // Upgrade partner section with 7-section B2B defaults while preserving custom contact email/phone
    const partnerRow = byKey.get("partner");
    if (partnerRow && partnerRow.content) {
      const merged = {
        ...defaultCmsData.partner,
        ...partnerRow.content,
        headerEyebrow: defaultCmsData.partner.headerEyebrow,
        headerTitle: defaultCmsData.partner.headerTitle,
        headerSubtitle: defaultCmsData.partner.headerSubtitle,
        contactPerson: {
          ...defaultCmsData.partner.contactPerson,
          ...(partnerRow.content.contactPerson || {}),
          role: defaultCmsData.partner.contactPerson.role,
        },
        challenges: partnerRow.content.challenges || defaultCmsData.partner.challenges,
        processSteps: partnerRow.content.processSteps || defaultCmsData.partner.processSteps,
        scopeDo: partnerRow.content.scopeDo || defaultCmsData.partner.scopeDo,
        scopeDont: partnerRow.content.scopeDont || defaultCmsData.partner.scopeDont,
      };
      await db.update(cmsSectionsTable).set({ content: merged, updatedAt: new Date() }).where(eq(cmsSectionsTable.sectionKey, "partner"));
    }

    // Alumni: hide unproven 100% / 25+ stats by default and add new fields to items
    const alumniRow = byKey.get("alumni");
    if (alumniRow && alumniRow.content) {
      const c = { ...alumniRow.content };
      if (Array.isArray(c.stats)) {
        c.stats = c.stats.map((st: any) => {
          const val = String(st.value || "");
          const isUnproven = val.includes("100%") || val.includes("25+");
          return {
            ...st,
            visible: isUnproven ? false : st.visible !== undefined ? st.visible : true,
          };
        });
      }
      if (Array.isArray(c.items)) {
        c.items = c.items.map((item: any) => ({
          ...item,
          courseYear: item.courseYear || item.year || "2024",
          germanLevel: item.germanLevel || "B1",
          postCourseAchievement: item.postCourseAchievement || item.program || "",
          ausbildungStatus: item.ausbildungStatus || item.workplace || "",
          publicConsent: item.publicConsent !== undefined ? item.publicConsent : true,
        }));
      }
      await db.update(cmsSectionsTable).set({ content: c, updatedAt: new Date() }).where(eq(cmsSectionsTable.sectionKey, "alumni"));
    }

    // Classrooms, jakarta, services, placements claim sanitization
    for (const secKey of ["classrooms", "jakarta", "services", "placements"] as const) {
      const row = byKey.get(secKey);
      if (row && row.content) {
        const sanitized = JSON.parse(
          sanitizeClaimString(JSON.stringify(row.content))
        );
        if (secKey === "jakarta" && sanitized.legalLicenseNumber === undefined) {
          sanitized.legalLicenseNumber = "";
        }
        await db.update(cmsSectionsTable).set({ content: sanitized, updatedAt: new Date() }).where(eq(cmsSectionsTable.sectionKey, secKey));
      }
    }

    // Logos: preserve deleted state (do NOT repopulate empty items), only strip Goethe Partner if present
    const logosRow = byKey.get("logos");
    if (logosRow && logosRow.content && Array.isArray(logosRow.content.items)) {
      const filtered = logosRow.content.items.filter(
        (it: any) => !String(it?.name || "").toLowerCase().includes("goethe-institut partner")
      );
      if (filtered.length !== logosRow.content.items.length) {
        await db
          .update(cmsSectionsTable)
          .set({ content: { ...logosRow.content, items: filtered }, updatedAt: new Date() })
          .where(eq(cmsSectionsTable.sectionKey, "logos"));
      }
    }
  } catch (cmsErr) {
    console.warn("[DB] CMS migration warning:", cmsErr);
  }

  (memoryStore as any).b2bV2Migrated = true;
  try {
    if (pool) {
      const client = await pool.connect();
      try {
        await client.query("INSERT INTO system_metadata (key, value) VALUES ('b2b_v2_migrated', 'true') ON CONFLICT (key) DO NOTHING");
      } finally {
        client.release();
      }
    }
  } catch (markErr) {
    console.warn("[DB] Note marking b2b_v2_migrated:", markErr);
  }
  saveMemoryStoreToDisk();
  console.log("[DB] B2B & compliance migration (b2b_v2) completed.");
}

export { pool, db };
export * from "./schema/index";
export * from "./default-cms";
