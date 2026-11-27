import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import type { NextFunction, Request, Response } from "express";
import { and, eq, gt } from "drizzle-orm";
import { db, adminsTable, sessionsTable, getEnvAdminCredentials, memoryStore } from "@workspace/db";

export const SESSION_COOKIE = "sprachraum_session";

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string) {
  const [salt, key] = stored.split(":");
  if (!salt || !key) return false;
  const derived = scryptSync(password, salt, 64);
  const expected = Buffer.from(key, "hex");
  return expected.length === derived.length && timingSafeEqual(expected, derived);
}

export function createSessionId() {
  return randomBytes(32).toString("hex");
}

export async function currentAdmin(request: Request) {
  let sessionId: string | undefined = request.cookies?.[SESSION_COOKIE];

  if (!sessionId) {
    const authHeader = (request.headers.authorization || request.headers.Authorization) as string | undefined;
    if (authHeader && typeof authHeader === "string" && authHeader.toLowerCase().startsWith("bearer ")) {
      sessionId = authHeader.slice(7).trim();
    }
  }

  if (!sessionId) {
    sessionId = (
      request.headers["x-session-id"] ||
      request.headers["X-Session-Id"] ||
      request.headers["x-auth-token"] ||
      request.headers["X-Auth-Token"]
    ) as string | undefined;
  }

  if (typeof sessionId === "string") {
    sessionId = sessionId.trim().replace(/^["']|["']$/g, "");
  }

  if (!sessionId || sessionId === "null" || sessionId === "undefined" || sessionId === "") {
    return null;
  }

  const { email: envAdminEmail, password: envAdminPassword } = getEnvAdminCredentials();

  const getFallbackAdmin = async () => {
    try {
      const [found] = await db.select().from(adminsTable).where(eq(adminsTable.email, envAdminEmail)).limit(1);
      if (found) return found;
      const [anyAdmin] = await db.select().from(adminsTable).limit(1);
      if (anyAdmin) return anyAdmin;
    } catch {}
    return {
      id: 1,
      email: envAdminEmail,
      name: "Admin Utama",
      passwordHash: hashPassword(envAdminPassword),
      createdAt: new Date(),
    };
  };

  // 1. Try PostgreSQL / DB query for session
  try {
    const [dbSession] = await db
      .select()
      .from(sessionsTable)
      .where(eq(sessionsTable.id, sessionId))
      .limit(1);

    if (dbSession) {
      const expTime = new Date(dbSession.expiresAt).getTime();
      if (expTime > Date.now()) {
        const [admin] = await db
          .select()
          .from(adminsTable)
          .where(eq(adminsTable.id, dbSession.adminId))
          .limit(1);
        if (admin) return admin;
        return await getFallbackAdmin();
      }
    }
  } catch (dbErr) {
    console.warn("[AUTH] Error querying database for session:", dbErr);
  }

  // 2. Fallback to memoryStore
  try {
    const now = Date.now();
    const memSession = (memoryStore as any)?.sessions?.find(
      (s: any) => s.id === sessionId && new Date(s.expiresAt).getTime() > now
    );
    if (memSession) {
      const memAdmin = (memoryStore as any)?.admins?.find((a: any) => a.id === memSession.adminId);
      if (memAdmin) return memAdmin;
      return await getFallbackAdmin();
    }
  } catch (memErr) {
    console.warn("[AUTH] Error checking in-memory session:", memErr);
  }

  return null;
}

export async function requireAdmin(request: Request, response: Response, next: NextFunction) {
  try {
    const admin = await currentAdmin(request);
    if (!admin) {
      response.status(401).json({ error: "Authentication required" });
      return;
    }
    response.locals.admin = admin;
    next();
  } catch (error) {
    if ((request as any).log?.error) {
      (request as any).log.error({ error }, "Unable to resolve admin session");
    } else {
      console.error("Unable to resolve admin session", error);
    }
    response.status(500).json({ error: "Unable to check authentication" });
  }
}

export function publicAdmin(admin: { id: number; email: string; name: string }) {
  return { id: admin.id, email: admin.email, name: admin.name };
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function sanitizeSafeUrl(value: unknown, allowImageData = false): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("/")) return trimmed;
  if (allowImageData && /^data:image\/(png|jpeg|jpg|webp|svg\+xml);base64,/i.test(trimmed)) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return trimmed;
    }
  } catch {
    return null;
  }
  return null;
}

export function serializeStudent(student: Record<string, unknown>) {
  const id = Number(student.id ?? 0);
  const name = String(student.name ?? "");
  return {
    ...student,
    initials: initials(name),
    ausbildungField: student.ausbildungField ?? null,
    desiredProfession: student.desiredProfession ?? null,
    certificateType: student.certificateType ?? null,
    certificateLevel: student.certificateLevel ?? null,
    certificateDate: student.certificateDate ?? null,
    hasOfficialCertificate: Boolean(student.hasOfficialCertificate),
    schoolDegree: student.schoolDegree ?? null,
    schoolGraduationYear: student.schoolGraduationYear ?? null,
    experienceNotes: student.experienceNotes ?? null,
    strengths: student.strengths ?? null,
    motivation: student.motivation ?? null,
    desiredStart: student.desiredStart ?? null,
    onlineInterviewAvailable: Boolean(student.onlineInterviewAvailable),
    documentsStatus: student.documentsStatus ?? null,
    visaStatus: student.visaStatus ?? null,
    publicConsent: Boolean(student.publicConsent),
    publicConsentDate: student.publicConsentDate ?? null,
    publicDisplayName: student.publicDisplayName ?? null,
    publicCode: student.publicCode ?? (id ? `ILD-${String(id).padStart(3, "0")}` : null),
    videoPublic: Boolean(student.videoPublic),
    documentsPublic: Boolean(student.documentsPublic),
    levelHistory: student.levelHistory ?? [],
    placement: student.placement ?? null,
  };
}

export function serializePublicStudent(student: Record<string, unknown>) {
  const id = Number(student.id ?? 0);
  const name = String(student.name ?? "");
  const code = String(student.publicCode || (id ? `ILD-${String(id).padStart(3, "0")}` : "ILD-000"));
  const displayNameRaw = typeof student.publicDisplayName === "string" ? student.publicDisplayName.trim() : "";
  const displayName = displayNameRaw || code;
  const videoPublic = Boolean(student.videoPublic);
  const documentsPublic = Boolean(student.documentsPublic);
  const rawPlacement = student.placement as Record<string, unknown> | null | undefined;

  return {
    id,
    publicCode: code,
    displayName,
    initials: initials(displayNameRaw || name) || "KD",
    photoUrl: sanitizeSafeUrl(student.photoUrl, true),
    level: String(student.level ?? "A1"),
    status: String(student.status ?? "in_progress"),
    cohort: String(student.cohort ?? ""),
    ausbildungField: (student.ausbildungField as string | null) ?? null,
    desiredProfession: (student.desiredProfession as string | null) ?? null,
    certificateType: (student.certificateType as string | null) ?? null,
    certificateLevel: (student.certificateLevel as string | null) ?? null,
    certificateDate: (student.certificateDate as string | null) ?? null,
    hasOfficialCertificate: Boolean(student.hasOfficialCertificate),
    schoolDegree: (student.schoolDegree as string | null) ?? null,
    schoolGraduationYear: (student.schoolGraduationYear as string | null) ?? null,
    experienceNotes: (student.experienceNotes as string | null) ?? null,
    strengths: (student.strengths as string | null) ?? null,
    motivation: (student.motivation as string | null) ?? null,
    desiredStart: (student.desiredStart as string | null) ?? null,
    onlineInterviewAvailable: Boolean(student.onlineInterviewAvailable),
    documentsStatus: (student.documentsStatus as string | null) ?? null,
    visaStatus: (student.visaStatus as string | null) ?? null,
    bio: (student.bio as string | null) ?? null,
    speakingVideoUrl: videoPublic ? sanitizeSafeUrl(student.speakingVideoUrl, false) : null,
    certificateName: (student.certificateName as string | null) ?? null,
    certificateUrl: documentsPublic ? sanitizeSafeUrl(student.certificateUrl, false) : null,
    levelHistory: Array.isArray(student.levelHistory) ? student.levelHistory : [],
    placement: rawPlacement
      ? {
          country: String(rawPlacement.country ?? "Deutschland"),
          program: String(rawPlacement.program ?? "Ausbildung"),
          placedAt: String(rawPlacement.placedAt ?? ""),
        }
      : null,
  };
}

export function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}