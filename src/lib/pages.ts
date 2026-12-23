import "server-only";
import { cache } from "react";
import { db } from "./db";
import { policiesPart1, type PageSeed } from "../../prisma/seed-data/policies-1";
import { policiesPart2 } from "../../prisma/seed-data/policies-2";

/**
 * CMS pages (policies, About us) with the built-in text as a fallback. A database that has not been
 * seeded, or cannot be reached, still serves every mandatory page: Terms & Conditions, Privacy,
 * Refund & Cancellation, Shipping, Pricing and About us. Rows in the database always win.
 */
export type CmsPage = Omit<PageSeed, "sortOrder"> & { sortOrder: number; updatedAt?: Date };

const builtIn: CmsPage[] = [...policiesPart1, ...policiesPart2];

export const getPage = cache(async (slug: string): Promise<CmsPage | null> => {
  try {
    const row = await db.page.findUnique({ where: { slug } });
    if (row) return row;
  } catch (e) {
    console.error(`[pages] failed to load ${slug}`, e);
  }
  return builtIn.find((p) => p.slug === slug) ?? null;
});

export const listPolicies = cache(async (): Promise<CmsPage[]> => {
  let rows: CmsPage[] = [];
  try {
    rows = await db.page.findMany({ where: { isPolicy: true } });
  } catch (e) {
    console.error("[pages] failed to list policies", e);
  }
  const have = new Set(rows.map((r) => r.slug));
  // Built-in policies the database lacks are added, so the footer always lists the mandatory set.
  return [...rows, ...builtIn.filter((p) => p.isPolicy && !have.has(p.slug))].sort((a, b) => a.sortOrder - b.sortOrder);
});
