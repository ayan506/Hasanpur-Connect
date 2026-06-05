import { Router } from "express";
import { db } from "@workspace/db";
import { businessesTable, categoriesTable } from "@workspace/db";
import { eq, ilike, or, and, desc } from "drizzle-orm";
import { SearchQueryParams } from "@workspace/api-zod";

const router = Router();

router.get("/", async (req, res) => {
  const parsed = SearchQueryParams.safeParse(req.query);
  if (!parsed.success) return res.status(400).json({ error: "Invalid query" });
  const { q, category } = parsed.data;
  const conditions = [
    eq(businessesTable.status, "approved"),
    or(ilike(businessesTable.name, `%${q}%`), ilike(businessesTable.description, `%${q}%`))!,
  ];
  if (category) {
    const cats = await db.select({ id: categoriesTable.id }).from(categoriesTable).where(eq(categoriesTable.slug, category));
    if (cats[0]) conditions.push(eq(businessesTable.categoryId, cats[0].id));
  }
  const rows = await db.select().from(businessesTable).where(and(...(conditions as any)))
    .orderBy(desc(businessesTable.isPremium), desc(businessesTable.isVerified), desc(businessesTable.viewCount))
    .limit(50);
  const cats = await db.select().from(categoriesTable);
  const catMap = new Map(cats.map((c) => [c.id, c.name]));
  const businesses = rows.map((b) => ({
    id: b.id, name: b.name, slug: b.slug, categoryId: b.categoryId, categoryName: catMap.get(b.categoryId) ?? "",
    description: b.description, address: b.address, phone: b.phone, whatsapp: b.whatsapp,
    email: b.email, website: b.website, logo: b.logo, coverImage: b.coverImage,
    status: b.status, isPremium: b.isPremium, isVerified: b.isVerified,
    averageRating: null, reviewCount: 0, viewCount: b.viewCount,
    createdAt: b.createdAt?.toISOString(),
  }));
  return res.json({ businesses, total: businesses.length, query: q });
});

export default router;
