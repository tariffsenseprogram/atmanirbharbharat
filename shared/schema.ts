import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const sectors = pgTable("sectors", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  description: text("description"),
  baselineTariff: decimal("baseline_tariff", { precision: 5, scale: 2 }),
  baselineExportGrowth: decimal("baseline_export_growth", { precision: 5, scale: 2 }),
  baselineImportDependency: decimal("baseline_import_dependency", { precision: 5, scale: 2 }),
  baselineGlobalDemand: decimal("baseline_global_demand", { precision: 4, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const analyses = pgTable("analyses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sectorId: varchar("sector_id").references(() => sectors.id),
  sectorName: text("sector_name").notNull(),
  tariffRate: decimal("tariff_rate", { precision: 5, scale: 2 }).notNull(),
  exportGrowth: decimal("export_growth", { precision: 5, scale: 2 }).notNull(),
  importDependency: decimal("import_dependency", { precision: 5, scale: 2 }).notNull(),
  globalDemand: decimal("global_demand", { precision: 4, scale: 2 }).notNull(),
  competitivenessIndex: decimal("competitiveness_index", { precision: 8, scale: 3 }).notNull(),
  suggestion: text("suggestion").notNull(),
  interpretation: text("interpretation").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertSectorSchema = createInsertSchema(sectors).omit({
  id: true,
  createdAt: true,
});

export const insertAnalysisSchema = createInsertSchema(analyses).omit({
  id: true,
  createdAt: true,
});

export type InsertSector = z.infer<typeof insertSectorSchema>;
export type Sector = typeof sectors.$inferSelect;
export type InsertAnalysis = z.infer<typeof insertAnalysisSchema>;
export type Analysis = typeof analyses.$inferSelect;
