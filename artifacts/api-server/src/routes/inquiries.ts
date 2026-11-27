import { Router, type IRouter } from "express";
import { desc, eq } from "drizzle-orm";
import { db, inquiriesTable } from "@workspace/db";
import { CreateInquiryBody, UpdateInquiryBody } from "@workspace/api-zod";
import { requireAdmin } from "./portfolio-utils";

const router: IRouter = Router();

// Public B2B Inquiry Submission
router.post("/inquiries", async (request, response) => {
  const parsed = CreateInquiryBody.safeParse(request.body);
  if (!parsed.success) {
    response.status(400).json({
      error: "Bitte füllen Sie alle Pflichtfelder vollständig aus und bestätigen Sie die Datenschutzhinweise.",
      details: parsed.error.flatten(),
    });
    return;
  }

  try {
    const [created] = await db
      .insert(inquiriesTable)
      .values({
        companyName: parsed.data.companyName,
        contactPerson: parsed.data.contactPerson,
        email: parsed.data.email.toLowerCase(),
        phone: parsed.data.phone || null,
        ausbildungField: parsed.data.ausbildungField,
        candidateCode: parsed.data.candidateCode || null,
        message: parsed.data.message,
        privacyAccepted: true,
        status: "new",
      })
      .returning();

    response.status(201).json(created);
  } catch (err) {
    console.error("[Inquiries] Create error:", err);
    response.status(500).json({ error: "Anfrage konnte nicht gespeichert werden." });
  }
});

// Admin Inquiry Management
router.get("/inquiries", requireAdmin, async (_request, response) => {
  try {
    const rows = await db.select().from(inquiriesTable).orderBy(desc(inquiriesTable.createdAt));
    response.json(rows);
  } catch (err) {
    console.error("[Inquiries] List error:", err);
    response.status(500).json({ error: "Gagal memuat daftar pertanyaan perusahaan." });
  }
});

router.patch("/inquiries/:id", requireAdmin, async (request, response) => {
  const id = parseInt(request.params.id, 10);
  if (isNaN(id)) {
    response.status(400).json({ error: "ID tidak valid." });
    return;
  }
  const parsed = UpdateInquiryBody.safeParse(request.body);
  if (!parsed.success) {
    response.status(400).json({ error: "Status tidak valid." });
    return;
  }
  try {
    const [updated] = await db
      .update(inquiriesTable)
      .set({ status: parsed.data.status, updatedAt: new Date() })
      .where(eq(inquiriesTable.id, id))
      .returning();
    if (!updated) {
      response.status(404).json({ error: "Pertanyaan tidak ditemukan." });
      return;
    }
    response.json(updated);
  } catch (err) {
    console.error("[Inquiries] Update error:", err);
    response.status(500).json({ error: "Gagal memperbarui status." });
  }
});

router.delete("/inquiries/:id", requireAdmin, async (request, response) => {
  const id = parseInt(request.params.id, 10);
  if (isNaN(id)) {
    response.status(400).json({ error: "ID tidak valid." });
    return;
  }
  try {
    await db.delete(inquiriesTable).where(eq(inquiriesTable.id, id));
    response.status(204).send();
  } catch (err) {
    console.error("[Inquiries] Delete error:", err);
    response.status(500).json({ error: "Gagal menghapus pertanyaan." });
  }
});

export default router;
