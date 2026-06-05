import { Router } from "express";
import { db } from "@workspace/db";
import { businessesTable, categoriesTable, reviewsTable, productsTable } from "@workspace/db";
import { eq, sql, and, ilike, or, desc, asc } from "drizzle-orm";
import {
  CreateBusinessBody,
  UpdateBusinessBody,
  UpdateBusinessParams,
  UpdateBusinessStatusBody,
  UpdateBusinessStatusParams,
  DeleteBusinessParams,
  GetBusinessParams,
  ListBusinessesQueryParams,
} from "@workspace/api-zod";

const router = Router();

function buildBusinessSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

async function enrichBusiness(b: typeof businessesTable.$inferSelect, catName?: string) {
  const cat = catName ?? (await db.select({ name: categoriesTable.name }).from(categoriesTable).where(eq(categoriesTable.id, b.categoryId)))[0]?.name ?? "";
  const reviews = await db.select({ rating: reviewsTable.rating }).from(reviewsTable).where(and(eq(reviewsTable.businessId, b.id), eq(reviewsTable.status, "approved")));
  const avgRating = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : null;
  return {
    id: b.id, name: b.name, slug: b.slug, categoryId: b.categoryId, categoryName: cat,
    description: b.description, address: b.address, phone: b.phone, whatsapp: b.whatsapp,
    email: b.email, website: b.website, logo: b.logo, coverImage: b.coverImage,
    status: b.status, isPremium: b.isPremium, isVerified: b.isVerified,
    averageRating: avgRating, reviewCount: reviews.length, viewCount: b.viewCount,
    createdAt: b.createdAt?.toISOString(),
  };
}

router.get("/featured", async (_req, res) => {
  const approved = eq(businessesTable.status, "approved");
  const premium = await db.select().from(businessesTable).where(and(approved, eq(businessesTable.isPremium, true))).limit(8);
  const verified = await db.select().from(businessesTable).where(and(approved, eq(businessesTable.isVerified, true))).limit(8);
  const recent = await db.select().from(businessesTable).where(approved).orderBy(desc(businessesTable.createdAt)).limit(8);
  const popular = await db.select().from(businessesTable).where(approved).orderBy(desc(businessesTable.viewCount)).limit(8);
  const cats = await db.select().from(categoriesTable);
  const catMap = new Map(cats.map((c) => [c.id, c.name]));
  const enrich = (list: typeof businessesTable.$inferSelect[]) =>
    Promise.all(list.map((b) => enrichBusiness(b, catMap.get(b.categoryId))));
  return res.json({
    featured: await enrich(premium.slice(0, 4)),
    premium: await enrich(premium),
    verified: await enrich(verified),
    recent: await enrich(recent),
    popular: await enrich(popular),
  });
});

router.get("/", async (req, res) => {
  const parsed = ListBusinessesQueryParams.safeParse(req.query);
  if (!parsed.success) return res.status(400).json({ error: "Invalid query" });
  const { category, status, premium, verified, q, page = 1, limit = 20 } = parsed.data;
  const conditions = [];
  if (status) conditions.push(eq(businessesTable.status, status));
  else conditions.push(eq(businessesTable.status, "approved"));
  if (premium === "true") conditions.push(eq(businessesTable.isPremium, true));
  if (verified === "true") conditions.push(eq(businessesTable.isVerified, true));
  if (q) conditions.push(or(ilike(businessesTable.name, `%${q}%`), ilike(businessesTable.description, `%${q}%`))!);
  if (category) {
    const cat = await db.select({ id: categoriesTable.id }).from(categoriesTable).where(eq(categoriesTable.slug, category)).limit(1);
    if (cat[0]) conditions.push(eq(businessesTable.categoryId, cat[0].id));
  }
  const where = conditions.length > 0 ? and(...conditions as any) : undefined;
  const offset = ((page ?? 1) - 1) * (limit ?? 20);
  const [{ total }] = await db.select({ total: sql<number>`count(*)::int` }).from(businessesTable).where(where);
  const rows = await db.select().from(businessesTable).where(where)
    .orderBy(desc(businessesTable.isPremium), desc(businessesTable.isVerified), desc(businessesTable.createdAt))
    .limit(limit ?? 20).offset(offset);
  const cats = await db.select().from(categoriesTable);
  const catMap = new Map(cats.map((c) => [c.id, c.name]));
  const businesses = await Promise.all(rows.map((b) => enrichBusiness(b, catMap.get(b.categoryId))));
  return res.json({ businesses, total, page: page ?? 1, limit: limit ?? 20 });
});

router.get("/:slug", async (req, res) => {
  const p = GetBusinessParams.safeParse(req.params);
  if (!p.success) return res.status(400).json({ error: "Invalid" });
  const [b] = await db.select().from(businessesTable).where(eq(businessesTable.slug, p.data.slug));
  if (!b) return res.status(404).json({ error: "Not found" });
  // increment view count
  await db.update(businessesTable).set({ viewCount: sql`${businessesTable.viewCount} + 1` }).where(eq(businessesTable.id, b.id));
  const [cat] = await db.select().from(categoriesTable).where(eq(categoriesTable.id, b.categoryId));
  const reviews = await db.select().from(reviewsTable).where(and(eq(reviewsTable.businessId, b.id), eq(reviewsTable.status, "approved"))).orderBy(desc(reviewsTable.createdAt));
  const products = await db.select().from(productsTable).where(and(eq(productsTable.businessId, b.id), eq(productsTable.isActive, true)));
  const avgRating = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : null;
  return res.json({
    id: b.id, name: b.name, slug: b.slug, categoryId: b.categoryId, categoryName: cat?.name ?? "",
    description: b.description, address: b.address, phone: b.phone, whatsapp: b.whatsapp,
    email: b.email, website: b.website, mapEmbed: b.mapEmbed,
    socialLinks: b.socialLinksJson ? JSON.parse(b.socialLinksJson) : null,
    businessHours: b.businessHoursJson ? JSON.parse(b.businessHoursJson) : null,
    logo: b.logo, coverImage: b.coverImage,
    gallery: b.galleryJson ? JSON.parse(b.galleryJson) : [],
    services: b.servicesJson ? JSON.parse(b.servicesJson) : [],
    faqs: b.faqsJson ? JSON.parse(b.faqsJson) : [],
    status: b.status, isPremium: b.isPremium, isVerified: b.isVerified,
    averageRating: avgRating, reviewCount: reviews.length, viewCount: b.viewCount + 1,
    products: products.map((p) => ({ ...p, createdAt: p.createdAt?.toISOString() })),
    reviews: reviews.map((r) => ({ ...r, businessName: b.name, createdAt: r.createdAt?.toISOString() })),
    createdAt: b.createdAt?.toISOString(),
  });
});

router.post("/", async (req, res) => {
  const parsed = CreateBusinessBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid input", details: parsed.error });
  const { name, categoryId, description, address, phone, whatsapp, email, website, mapEmbed, socialLinks, businessHours, logo, coverImage, gallery, services, faqs } = parsed.data;
  let slug = buildBusinessSlug(name);
  const existing = await db.select({ slug: businessesTable.slug }).from(businessesTable).where(ilike(businessesTable.slug, `${slug}%`));
  if (existing.length > 0) slug = `${slug}-${Date.now()}`;
  const [biz] = await db.insert(businessesTable).values({
    name, slug, categoryId, description, address, phone, whatsapp, email, website,
    mapEmbed, logo, coverImage,
    socialLinksJson: socialLinks ? JSON.stringify(socialLinks) : null,
    businessHoursJson: businessHours ? JSON.stringify(businessHours) : null,
    galleryJson: gallery ? JSON.stringify(gallery) : null,
    servicesJson: services ? JSON.stringify(services) : null,
    faqsJson: faqs ? JSON.stringify(faqs) : null,
    status: "pending",
  }).returning();
  return res.status(201).json(await enrichBusiness(biz));
});

router.put("/:id", async (req, res) => {
  const p = UpdateBusinessParams.safeParse(req.params);
  const body = UpdateBusinessBody.safeParse(req.body);
  if (!p.success || !body.success) return res.status(400).json({ error: "Invalid input" });
  const { name, categoryId, description, address, phone, whatsapp, email, website, mapEmbed, socialLinks, businessHours, logo, coverImage, gallery, services, faqs } = body.data;
  const updates: Partial<typeof businessesTable.$inferInsert> = {};
  if (name) { updates.name = name; updates.slug = buildBusinessSlug(name); }
  if (categoryId) updates.categoryId = categoryId;
  if (description !== undefined) updates.description = description;
  if (address !== undefined) updates.address = address;
  if (phone !== undefined) updates.phone = phone;
  if (whatsapp !== undefined) updates.whatsapp = whatsapp;
  if (email !== undefined) updates.email = email;
  if (website !== undefined) updates.website = website;
  if (mapEmbed !== undefined) updates.mapEmbed = mapEmbed;
  if (logo !== undefined) updates.logo = logo;
  if (coverImage !== undefined) updates.coverImage = coverImage;
  if (socialLinks !== undefined) updates.socialLinksJson = JSON.stringify(socialLinks);
  if (businessHours !== undefined) updates.businessHoursJson = JSON.stringify(businessHours);
  if (gallery !== undefined) updates.galleryJson = JSON.stringify(gallery);
  if (services !== undefined) updates.servicesJson = JSON.stringify(services);
  if (faqs !== undefined) updates.faqsJson = JSON.stringify(faqs);
  const [biz] = await db.update(businessesTable).set(updates).where(eq(businessesTable.id, p.data.id)).returning();
  if (!biz) return res.status(404).json({ error: "Not found" });
  return res.json(await enrichBusiness(biz));
});

router.patch("/:id/status", async (req, res) => {
  const p = UpdateBusinessStatusParams.safeParse(req.params);
  const body = UpdateBusinessStatusBody.safeParse(req.body);
  if (!p.success || !body.success) return res.status(400).json({ error: "Invalid input" });
  const updates: Partial<typeof businessesTable.$inferInsert> = { status: body.data.status };
  if (body.data.isPremium !== undefined) updates.isPremium = body.data.isPremium;
  if (body.data.isVerified !== undefined) updates.isVerified = body.data.isVerified;
  if (body.data.premiumExpiresAt !== undefined) updates.premiumExpiresAt = body.data.premiumExpiresAt ? new Date(body.data.premiumExpiresAt) : null;
  const [biz] = await db.update(businessesTable).set(updates).where(eq(businessesTable.id, p.data.id)).returning();
  if (!biz) return res.status(404).json({ error: "Not found" });
  return res.json(await enrichBusiness(biz));
});

router.delete("/:id", async (req, res) => {
  const p = DeleteBusinessParams.safeParse(req.params);
  if (!p.success) return res.status(400).json({ error: "Invalid" });
  await db.delete(businessesTable).where(eq(businessesTable.id, p.data.id));
  return res.status(204).send();
});

export default router;
