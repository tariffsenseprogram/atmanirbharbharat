import { sectors, analyses, type Sector, type Analysis, type InsertSector, type InsertAnalysis } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Sector operations
  getSectors(): Promise<Sector[]>;
  getSectorById(id: string): Promise<Sector | undefined>;
  getSectorByName(name: string): Promise<Sector | undefined>;
  createSector(sector: InsertSector): Promise<Sector>;
  
  // Analysis operations
  getAnalyses(): Promise<Analysis[]>;
  getAnalysisById(id: string): Promise<Analysis | undefined>;
  getAnalysesBySector(sectorId: string): Promise<Analysis[]>;
  createAnalysis(analysis: InsertAnalysis): Promise<Analysis>;
}

export class DatabaseStorage implements IStorage {
  async getSectors(): Promise<Sector[]> {
    return await db.select().from(sectors);
  }

  async getSectorById(id: string): Promise<Sector | undefined> {
    const [sector] = await db.select().from(sectors).where(eq(sectors.id, id));
    return sector || undefined;
  }

  async getSectorByName(name: string): Promise<Sector | undefined> {
    const [sector] = await db.select().from(sectors).where(eq(sectors.name, name));
    return sector || undefined;
  }

  async createSector(insertSector: InsertSector): Promise<Sector> {
    const [sector] = await db
      .insert(sectors)
      .values(insertSector)
      .returning();
    return sector;
  }

  async getAnalyses(): Promise<Analysis[]> {
    return await db.select().from(analyses).orderBy(desc(analyses.createdAt));
  }

  async getAnalysisById(id: string): Promise<Analysis | undefined> {
    const [analysis] = await db.select().from(analyses).where(eq(analyses.id, id));
    return analysis || undefined;
  }

  async getAnalysesBySector(sectorId: string): Promise<Analysis[]> {
    return await db.select().from(analyses).where(eq(analyses.sectorId, sectorId)).orderBy(desc(analyses.createdAt));
  }

  async createAnalysis(insertAnalysis: InsertAnalysis): Promise<Analysis> {
    const [analysis] = await db
      .insert(analyses)
      .values(insertAnalysis)
      .returning();
    return analysis;
  }
}

export const storage = new DatabaseStorage();
