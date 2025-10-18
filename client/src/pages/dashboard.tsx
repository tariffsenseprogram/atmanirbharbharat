import { useQuery } from "@tanstack/react-query";
import { MetricCard } from "@/components/metric-card";
import { SectorCard } from "@/components/sector-card";
import { AnalysisChart } from "@/components/analysis-chart";
import { TrendingUp, Package, FileText, Globe } from "lucide-react";
import { useLocation } from "wouter";
import type { Sector, Analysis } from "@shared/schema";

export default function Dashboard() {
  const [, setLocation] = useLocation();

  const { data: sectors = [] } = useQuery<Sector[]>({
    queryKey: ["/api/sectors"],
  });

  const { data: analyses = [] } = useQuery<Analysis[]>({
    queryKey: ["/api/analyses"],
  });

  // Calculate metrics from real data
  const totalAnalyses = analyses.length;
  const activeSectors = sectors.length;
  const avgCI = sectors.length > 0
    ? sectors.reduce((sum, s) => {
        const ci = (Number(s.baselineExportGrowth) * Number(s.baselineGlobalDemand)) / 
                   (Number(s.baselineTariff) * Number(s.baselineImportDependency) + 0.001);
        return sum + ci;
      }, 0) / sectors.length
    : 0;
  const avgExportGrowth = sectors.length > 0
    ? sectors.reduce((sum, s) => sum + Number(s.baselineExportGrowth || 0), 0) / sectors.length
    : 0;

  // Transform sectors for display
  const displaySectors = sectors.map(s => ({
    name: s.name,
    ci: Number(((Number(s.baselineExportGrowth) * Number(s.baselineGlobalDemand)) / 
               (Number(s.baselineTariff) * Number(s.baselineImportDependency) + 0.001)).toFixed(3)),
    exportGrowth: Number(s.baselineExportGrowth),
    tariffRate: Number(s.baselineTariff),
  }));

  // Recent analyses for trend chart
  const recentAnalyses = analyses.slice(0, 6).reverse();
  const trendData = recentAnalyses.length > 0
    ? recentAnalyses.map(a => ({
        name: new Date(a.createdAt!).toLocaleDateString('en-US', { month: 'short' }),
        ci: Number(a.competitivenessIndex),
        exportGrowth: Number(a.exportGrowth),
      }))
    : [
        { name: 'Jan', ci: 0.15, exportGrowth: 8.2 },
        { name: 'Feb', ci: 0.18, exportGrowth: 9.5 },
        { name: 'Mar', ci: 0.22, exportGrowth: 11.3 },
      ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Overview of India's export competitiveness and tariff analysis
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Analyses"
          value={totalAnalyses}
          description="All time"
          icon={TrendingUp}
        />
        <MetricCard
          title="Active Sectors"
          value={activeSectors}
          description="Under monitoring"
          icon={Package}
        />
        <MetricCard
          title="Avg CI Score"
          value={avgCI.toFixed(2)}
          description="Competitiveness Index"
          icon={FileText}
        />
        <MetricCard
          title="Export Growth"
          value={`${avgExportGrowth.toFixed(1)}%`}
          description="Average across sectors"
          icon={Globe}
        />
      </div>

      <AnalysisChart 
        data={trendData} 
        type="line"
        title="Monthly CI Trend"
        description="Average competitiveness index over recent analyses"
      />

      <div>
        <h2 className="text-xl font-semibold mb-4">Key Sectors</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displaySectors.map((sector) => (
            <SectorCard
              key={sector.name}
              {...sector}
              onAnalyze={() => setLocation('/analyze')}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
