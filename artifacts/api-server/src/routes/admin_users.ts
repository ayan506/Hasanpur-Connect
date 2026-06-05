import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { UpdateUserRoleBody, UpdateUserRoleParams } from "@workspace/api-zod";

const router = Router();

router.get("/", async (_req, res) => {
  const rows = await db.select().from(usersTable).orderBy(usersTable.createdAt);
  return res.json(rows.map((u) => ({ ...u, createdAt: u.createdAt?.toISOString() })));
});

router.patch("/:id/role", async (req, res) => {
  const p = UpdateUserRoleParams.safeParse(req.params);
  const body = UpdateUserRoleBody.safeParse(req.body);
  if (!p.success || !body.success) return res.status(400).json({ error: "Invalid input" });
  const [user] = await db.update(usersTable).set({ role: body.data.role }).where(eq(usersTable.id, p.data.id)).returning();
  if (!user) return res.status(404).json({ error: "Not found" });
  return res.json({ ...user, createdAt: user.createdAt?.toISOString() });
});

export default router;
