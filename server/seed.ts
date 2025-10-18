import { db } from "./db";
import { sectors } from "@shared/schema";
import { eq } from "drizzle-orm";

const baseSectors = [
  {
    name: "Textiles",
    description: "Cotton, silk, and synthetic fabrics",
    baselineTariff: "8.2",
    baselineExportGrowth: "12.5",
    baselineImportDependency: "15.3",
    baselineGlobalDemand: "7.8",
  },
  {
    name: "Electronics",
    description: "Consumer electronics and components",
    baselineTariff: "15.6",
    baselineExportGrowth: "9.3",
    baselineImportDependency: "42.1",
    baselineGlobalDemand: "8.5",
  },
  {
    name: "Pharmaceuticals",
    description: "Generic drugs and active ingredients",
    baselineTariff: "10.8",
    baselineExportGrowth: "14.2",
    baselineImportDependency: "25.7",
    baselineGlobalDemand: "9.2",
  },
  {
    name: "Automotive",
    description: "Vehicles and auto components",
    baselineTariff: "18.5",
    baselineExportGrowth: "7.1",
    baselineImportDependency: "38.9",
    baselineGlobalDemand: "7.1",
  },
  {
    name: "Chemicals",
    description: "Specialty and bulk chemicals",
    baselineTariff: "12.3",
    baselineExportGrowth: "10.8",
    baselineImportDependency: "28.4",
    baselineGlobalDemand: "7.9",
  },
  {
    name: "Agriculture",
    description: "Rice, wheat, spices, and tea",
    baselineTariff: "14.2",
    baselineExportGrowth: "6.9",
    baselineImportDependency: "8.6",
    baselineGlobalDemand: "6.8",
  },
];

export async function seedDatabase() {
  console.log("Seeding database...");

  for (const sector of baseSectors) {
    const existing = await db.select().from(sectors).where(eq(sectors.name, sector.name));
    
    if (existing.length === 0) {
      await db.insert(sectors).values(sector);
      console.log(`✓ Created sector: ${sector.name}`);
    } else {
      console.log(`- Sector already exists: ${sector.name}`);
    }
  }

  console.log("Database seeding complete!");
}

// Run seed if called directly
seedDatabase()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exit(1);
  });
