import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSectorSchema, insertAnalysisSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Sector routes
  app.get("/api/sectors", async (req, res) => {
    try {
      const sectors = await storage.getSectors();
      res.json(sectors);
    } catch (error) {
      console.error("Error fetching sectors:", error);
      res.status(500).json({ error: "Failed to fetch sectors" });
    }
  });

  app.get("/api/sectors/:id", async (req, res) => {
    try {
      const sector = await storage.getSectorById(req.params.id);
      if (!sector) {
        return res.status(404).json({ error: "Sector not found" });
      }
      res.json(sector);
    } catch (error) {
      console.error("Error fetching sector:", error);
      res.status(500).json({ error: "Failed to fetch sector" });
    }
  });

  app.post("/api/sectors", async (req, res) => {
    try {
      const validatedData = insertSectorSchema.parse(req.body);
      const sector = await storage.createSector(validatedData);
      res.status(201).json(sector);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid sector data", details: error.errors });
      }
      console.error("Error creating sector:", error);
      res.status(500).json({ error: "Failed to create sector" });
    }
  });

  // Analysis routes
  app.get("/api/analyses", async (req, res) => {
    try {
      const analyses = await storage.getAnalyses();
      res.json(analyses);
    } catch (error) {
      console.error("Error fetching analyses:", error);
      res.status(500).json({ error: "Failed to fetch analyses" });
    }
  });

  app.get("/api/analyses/:id", async (req, res) => {
    try {
      const analysis = await storage.getAnalysisById(req.params.id);
      if (!analysis) {
        return res.status(404).json({ error: "Analysis not found" });
      }
      res.json(analysis);
    } catch (error) {
      console.error("Error fetching analysis:", error);
      res.status(500).json({ error: "Failed to fetch analysis" });
    }
  });

  app.get("/api/sectors/:sectorId/analyses", async (req, res) => {
    try {
      const analyses = await storage.getAnalysesBySector(req.params.sectorId);
      res.json(analyses);
    } catch (error) {
      console.error("Error fetching sector analyses:", error);
      res.status(500).json({ error: "Failed to fetch sector analyses" });
    }
  });

  app.post("/api/analyses", async (req, res) => {
    try {
      // Validate input data
      const inputSchema = z.object({
        sectorName: z.string().min(1),
        tariffRate: z.coerce.number().min(0).max(100),
        exportGrowth: z.coerce.number().min(-100).max(1000),
        importDependency: z.coerce.number().min(0).max(100),
        globalDemand: z.coerce.number().min(1).max(10),
        sectorId: z.string().optional().nullable(),
      });

      const validated = inputSchema.parse(req.body);

      // Calculate TECA (Tariff Export Competitiveness Algorithm)
      const T = validated.tariffRate;
      const EG = validated.exportGrowth;
      const IDR = validated.importDependency;
      const GDI = validated.globalDemand;
      
      const ci = (EG * GDI) / (T * IDR + 0.001);

      let suggestion = "";
      let interpretation = "";

      if (ci > 0.2) {
        suggestion = "Current tariffs are well balanced. Maintain or slightly increase exports.";
        interpretation = "High Competitiveness — Indian exports in this sector are globally strong.";
      } else if (ci > 0.1) {
        suggestion = "Consider reducing tariff rates by 3-5% to boost competitiveness.";
        interpretation = "Moderate Competitiveness — can improve with balanced tariffs.";
      } else {
        suggestion = "High tariffs or import dependence may be reducing export strength. Reassess policy.";
        interpretation = "Low Competitiveness — exports might suffer due to tariff impact.";
      }

      // Verify sector exists if sectorId provided
      if (validated.sectorId) {
        const sector = await storage.getSectorById(validated.sectorId);
        if (!sector) {
          return res.status(404).json({ error: "Sector not found" });
        }
      }

      // Build validated analysis data
      const analysisData = insertAnalysisSchema.parse({
        sectorId: validated.sectorId,
        sectorName: validated.sectorName,
        tariffRate: validated.tariffRate.toString(),
        exportGrowth: validated.exportGrowth.toString(),
        importDependency: validated.importDependency.toString(),
        globalDemand: validated.globalDemand.toString(),
        competitivenessIndex: ci.toFixed(3),
        suggestion,
        interpretation,
      });

      const analysis = await storage.createAnalysis(analysisData);
      res.status(201).json(analysis);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid analysis data", details: error.errors });
      }
      console.error("Error creating analysis:", error);
      res.status(500).json({ error: "Failed to create analysis" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
