import { Router, type IRouter } from "express";
import { and, asc, desc, eq, ilike, or } from "drizzle-orm";
import { db, studentsTable, type Student } from "@workspace/db";
import {
  CreateStudentBody,
  GetStudentParams,
  ListStudentsQueryParams,
  UpdateStudentBody,
  UpdateStudentParams,
} from "@workspace/api-zod";
import { requireAdmin, sanitizeSafeUrl, serializePublicStudent, serializeStudent } from "./portfolio-utils";

const router: IRouter = Router();

function normalizePlacement(placement: typeof CreateStudentBody._output["placement"] | typeof UpdateStudentBody._output["placement"]) {
  if (placement === undefined || placement === null) return placement;
  return { ...placement, placedAt: placement.placedAt.toISOString().slice(0, 10) };
}

// Public API for Kandidaten Directory (STRICT: only publicConsent === true, zero PII)
router.get("/public/students", async (request, response) => {
  try {
    const { level, status, field, hasCertificate, onlineInterview, search } = request.query as Record<string, string>;
    const conditions: any[] = [eq(studentsTable.publicConsent, true)];
    if (level && level !== "all") conditions.push(eq(studentsTable.level, level));
    if (status && status !== "all") conditions.push(eq(studentsTable.status, status));
    if (field && field !== "all") conditions.push(eq(studentsTable.ausbildungField, field));
    if (hasCertificate === "true") conditions.push(eq(studentsTable.hasOfficialCertificate, true));
    if (onlineInterview === "true") conditions.push(eq(studentsTable.onlineInterviewAvailable, true));

    const rows: Student[] = await db
      .select()
      .from(studentsTable)
      .where(and(...conditions))
      .orderBy(desc(studentsTable.updatedAt), asc(studentsTable.id));

    // Double-enforce publicConsent === true and optional safe search (never match email/phone/private name)
    let safeRows = rows.filter((row) => Boolean(row.publicConsent));
    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      safeRows = safeRows.filter((row) => {
        const haystack = [
          row.publicCode,
          row.publicDisplayName,
          row.desiredProfession,
          row.ausbildungField,
          row.bio,
          row.level,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });
    }

    response.json(safeRows.map((row) => serializePublicStudent(row)));
  } catch (err: any) {
    console.error("[Students] Public students fetch error:", err);
    response.status(500).json({ error: "Gagal memuat profil kandidat." });
  }
});

router.get("/public/students/:id", async (request, response) => {
  try {
    const rawParam = request.params.id.trim();
    const numericId = parseInt(rawParam, 10);
    let student: Student | undefined;

    if (!isNaN(numericId) && String(numericId) === rawParam) {
      const [found] = await db.select().from(studentsTable).where(eq(studentsTable.id, numericId)).limit(1);
      student = found;
    } else {
      const [found] = await db.select().from(studentsTable).where(eq(studentsTable.publicCode, rawParam.toUpperCase())).limit(1);
      student = found;
    }

    if (!student || !student.publicConsent) {
      response.status(404).json({ error: "Profil kandidat tidak ditemukan." });
      return;
    }
    response.json(serializePublicStudent(student));
  } catch (err) {
    response.status(500).json({ error: "Gagal memuat profil kandidat." });
  }
});

// Admin-Protected routes
router.use("/students", requireAdmin);

router.get("/students", async (request, response) => {
  const filters = ListStudentsQueryParams.parse(request.query);
  const conditions = [];
  if (filters.level) conditions.push(eq(studentsTable.level, filters.level));
  if (filters.status) conditions.push(eq(studentsTable.status, filters.status));
  if (filters.cohort) conditions.push(eq(studentsTable.cohort, filters.cohort));
  if (filters.ausbildungField) conditions.push(eq(studentsTable.ausbildungField, filters.ausbildungField));
  if (filters.publicConsent === "true") conditions.push(eq(studentsTable.publicConsent, true));
  if (filters.publicConsent === "false") conditions.push(eq(studentsTable.publicConsent, false));
  if (filters.search) {
    conditions.push(
      or(
        ilike(studentsTable.name, `%${filters.search}%`),
        ilike(studentsTable.email, `%${filters.search}%`),
        ilike(studentsTable.publicCode, `%${filters.search}%`),
        ilike(studentsTable.desiredProfession, `%${filters.search}%`),
      ),
    );
  }
  const rows: Student[] = await db
    .select()
    .from(studentsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(studentsTable.updatedAt), asc(studentsTable.name));
  response.json(rows.map((row) => serializeStudent(row)));
});

router.post("/students", async (request, response) => {
  const parsed = CreateStudentBody.safeParse(request.body);
  if (!parsed.success) {
    response.status(400).json({ error: "Data siswa belum lengkap.", details: parsed.error.flatten() });
    return;
  }

  const allExisting: Student[] = await db.select().from(studentsTable);
  const nextSeq = allExisting.reduce((max, s) => Math.max(max, Number(s.id || 0)), 0) + 1;
  const generatedCode = parsed.data.publicCode?.trim() || `ILD-${String(nextSeq).padStart(3, "0")}`;

  const values = {
    name: parsed.data.name,
    email: parsed.data.email.toLowerCase(),
    phone: parsed.data.phone,
    photoUrl: sanitizeSafeUrl(parsed.data.photoUrl, true) ?? undefined,
    level: parsed.data.level,
    status: parsed.data.status,
    cohort: parsed.data.cohort,
    joinedAt: parsed.data.joinedAt.toISOString().slice(0, 10),
    bio: parsed.data.bio,
    speakingVideoUrl: sanitizeSafeUrl(parsed.data.speakingVideoUrl, false) ?? undefined,
    certificateName: parsed.data.certificateName,
    certificateUrl: sanitizeSafeUrl(parsed.data.certificateUrl, false) ?? undefined,
    ausbildungField: parsed.data.ausbildungField,
    desiredProfession: parsed.data.desiredProfession,
    certificateType: parsed.data.certificateType,
    certificateLevel: parsed.data.certificateLevel,
    certificateDate: parsed.data.certificateDate,
    hasOfficialCertificate: Boolean(parsed.data.hasOfficialCertificate),
    schoolDegree: parsed.data.schoolDegree,
    schoolGraduationYear: parsed.data.schoolGraduationYear,
    experienceNotes: parsed.data.experienceNotes,
    strengths: parsed.data.strengths,
    motivation: parsed.data.motivation,
    desiredStart: parsed.data.desiredStart,
    onlineInterviewAvailable: Boolean(parsed.data.onlineInterviewAvailable),
    documentsStatus: parsed.data.documentsStatus,
    visaStatus: parsed.data.visaStatus,
    publicConsent: Boolean(parsed.data.publicConsent),
    publicConsentDate: parsed.data.publicConsentDate,
    publicDisplayName: parsed.data.publicDisplayName,
    publicCode: generatedCode,
    videoPublic: Boolean(parsed.data.videoPublic),
    documentsPublic: Boolean(parsed.data.documentsPublic),
    placement: normalizePlacement(parsed.data.placement),
    levelHistory: [{ level: parsed.data.level, completedAt: parsed.data.joinedAt.toISOString().slice(0, 10), score: null }],
  };
  const [created] = await db.insert(studentsTable).values(values).returning();
  response.status(201).json(serializeStudent(created));
});

router.get("/students/:id", async (request, response) => {
  const parsed = GetStudentParams.safeParse(request.params);
  if (!parsed.success) {
    response.status(400).json({ error: "ID siswa tidak valid." });
    return;
  }
  const [student] = await db.select().from(studentsTable).where(eq(studentsTable.id, parsed.data.id)).limit(1);
  if (!student) {
    response.status(404).json({ error: "Siswa tidak ditemukan." });
    return;
  }
  response.json(serializeStudent(student));
});

router.patch("/students/:id", async (request, response) => {
  const params = UpdateStudentParams.safeParse(request.params);
  const parsed = UpdateStudentBody.safeParse(request.body);
  if (!params.success || !parsed.success) {
    response.status(400).json({ error: "Perubahan data belum valid." });
    return;
  }
  const [existing] = await db.select().from(studentsTable).where(eq(studentsTable.id, params.data.id)).limit(1);
  if (!existing) {
    response.status(404).json({ error: "Siswa tidak ditemukan." });
    return;
  }
  const d = parsed.data;
  const update: Partial<typeof studentsTable.$inferInsert> & { updatedAt: Date } = {
    updatedAt: new Date(),
    ...(d.name !== undefined && { name: d.name }),
    ...(d.email !== undefined && { email: d.email.toLowerCase() }),
    ...(d.phone !== undefined && { phone: d.phone }),
    ...(d.photoUrl !== undefined && { photoUrl: sanitizeSafeUrl(d.photoUrl, true) }),
    ...(d.level !== undefined && { level: d.level }),
    ...(d.status !== undefined && { status: d.status }),
    ...(d.cohort !== undefined && { cohort: d.cohort }),
    ...(d.joinedAt !== undefined && { joinedAt: d.joinedAt.toISOString().slice(0, 10) }),
    ...(d.bio !== undefined && { bio: d.bio }),
    ...(d.speakingVideoUrl !== undefined && { speakingVideoUrl: sanitizeSafeUrl(d.speakingVideoUrl, false) }),
    ...(d.certificateName !== undefined && { certificateName: d.certificateName }),
    ...(d.certificateUrl !== undefined && { certificateUrl: sanitizeSafeUrl(d.certificateUrl, false) }),
    ...(d.ausbildungField !== undefined && { ausbildungField: d.ausbildungField }),
    ...(d.desiredProfession !== undefined && { desiredProfession: d.desiredProfession }),
    ...(d.certificateType !== undefined && { certificateType: d.certificateType }),
    ...(d.certificateLevel !== undefined && { certificateLevel: d.certificateLevel }),
    ...(d.certificateDate !== undefined && { certificateDate: d.certificateDate }),
    ...(d.hasOfficialCertificate !== undefined && { hasOfficialCertificate: d.hasOfficialCertificate }),
    ...(d.schoolDegree !== undefined && { schoolDegree: d.schoolDegree }),
    ...(d.schoolGraduationYear !== undefined && { schoolGraduationYear: d.schoolGraduationYear }),
    ...(d.experienceNotes !== undefined && { experienceNotes: d.experienceNotes }),
    ...(d.strengths !== undefined && { strengths: d.strengths }),
    ...(d.motivation !== undefined && { motivation: d.motivation }),
    ...(d.desiredStart !== undefined && { desiredStart: d.desiredStart }),
    ...(d.onlineInterviewAvailable !== undefined && { onlineInterviewAvailable: d.onlineInterviewAvailable }),
    ...(d.documentsStatus !== undefined && { documentsStatus: d.documentsStatus }),
    ...(d.visaStatus !== undefined && { visaStatus: d.visaStatus }),
    ...(d.publicConsent !== undefined && { publicConsent: d.publicConsent }),
    ...(d.publicConsentDate !== undefined && { publicConsentDate: d.publicConsentDate }),
    ...(d.publicDisplayName !== undefined && { publicDisplayName: d.publicDisplayName }),
    ...(d.publicCode !== undefined && { publicCode: d.publicCode }),
    ...(d.videoPublic !== undefined && { videoPublic: d.videoPublic }),
    ...(d.documentsPublic !== undefined && { documentsPublic: d.documentsPublic }),
    ...(d.placement !== undefined && { placement: normalizePlacement(d.placement) }),
  };
  if (d.level && d.level !== existing.level) {
    update.levelHistory = [...(existing.levelHistory ?? []), { level: d.level, completedAt: new Date().toISOString().slice(0, 10), score: null }];
  }
  const [updated] = await db.update(studentsTable).set(update).where(eq(studentsTable.id, params.data.id)).returning();
  response.json(serializeStudent(updated));
});

router.delete("/students/:id", async (request, response) => {
  const parsed = GetStudentParams.safeParse(request.params);
  if (!parsed.success) {
    response.status(400).json({ error: "ID siswa tidak valid." });
    return;
  }
  await db.delete(studentsTable).where(eq(studentsTable.id, parsed.data.id));
  response.status(204).send();
});

export default router;