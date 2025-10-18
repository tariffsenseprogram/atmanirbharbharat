import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnalysisChart } from "@/components/analysis-chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Sector } from "@shared/schema";

export default function Compare() {
  const { data: sectors = [] } = useQuery<Sector[]>({
    queryKey: ["/api/sectors"],
  });

  const [sector1Id, setSector1Id] = useState<string>("");
  const [sector2Id, setSector2Id] = useState<string>("");

  // Set defaults when sectors load
  useEffect(() => {
    if (sectors.length > 0 && !sector1Id) {
      setSector1Id(sectors[0].id);
      setSector2Id(sectors[1]?.id || sectors[0].id);
    }
  }, [sectors, sector1Id]);

  const sector1 = sectors.find(s => s.id === sector1Id);
  const sector2 = sectors.find(s => s.id === sector2Id);

  const getSectorData = (sector?: Sector) => {
    if (!sector) return null;
    return {
      ci: Number(((Number(sector.baselineExportGrowth) * Number(sector.baselineGlobalDemand)) / 
                 (Number(sector.baselineTariff) * Number(sector.baselineImportDependency) + 0.001)).toFixed(3)),
      exportGrowth: Number(sector.baselineExportGrowth),
      tariffRate: Number(sector.baselineTariff),
      importDependency: Number(sector.baselineImportDependency),
      globalDemand: Number(sector.baselineGlobalDemand),
    };
  };

  const data1 = getSectorData(sector1);
  const data2 = getSectorData(sector2);

  const chartData = data1 && data2 ? [
    { name: sector1?.name || "", ci: data1.ci, exportGrowth: data1.exportGrowth },
    { name: sector2?.name || "", ci: data2.ci, exportGrowth: data2.exportGrowth },
  ] : [];

  const getCIBadge = (ci: number) => {
    if (ci > 0.2) return { label: "High", variant: "default" as const };
    if (ci > 0.1) return { label: "Moderate", variant: "secondary" as const };
    return { label: "Low", variant: "destructive" as const };
  };

  if (sectors.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Compare Sectors</h1>
          <p className="text-muted-foreground mt-1">Loading sectors...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Compare Sectors</h1>
        <p className="text-muted-foreground mt-1">
          Side-by-side comparison of sector performance metrics
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Select Sectors to Compare</CardTitle>
          <CardDescription>Choose two sectors for detailed comparison</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Sector 1</label>
              <Select value={sector1Id} onValueChange={setSector1Id}>
                <SelectTrigger data-testid="select-sector-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sectors.map((s) => (
                    <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Sector 2</label>
              <Select value={sector2Id} onValueChange={setSector2Id}>
                <SelectTrigger data-testid="select-sector-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sectors.map((s) => (
                    <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {data1 && data2 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <CardTitle className="text-lg">{sector1?.name}</CardTitle>
                  <Badge variant={getCIBadge(data1.ci).variant}>
                    {getCIBadge(data1.ci).label}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">CI Score</p>
                    <p className="font-bold text-2xl tabular-nums">{data1.ci.toFixed(3)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Export Growth</p>
                    <p className="font-bold text-2xl tabular-nums">{data1.exportGrowth.toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Tariff Rate</p>
                    <p className="font-semibold text-lg tabular-nums">{data1.tariffRate.toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Import Dependency</p>
                    <p className="font-semibold text-lg tabular-nums">{data1.importDependency.toFixed(1)}%</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-muted-foreground text-xs mb-1">Global Demand Index</p>
                    <p className="font-semibold text-lg tabular-nums">{data1.globalDemand.toFixed(1)}/10</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <CardTitle className="text-lg">{sector2?.name}</CardTitle>
                  <Badge variant={getCIBadge(data2.ci).variant}>
                    {getCIBadge(data2.ci).label}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">CI Score</p>
                    <p className="font-bold text-2xl tabular-nums">{data2.ci.toFixed(3)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Export Growth</p>
                    <p className="font-bold text-2xl tabular-nums">{data2.exportGrowth.toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Tariff Rate</p>
                    <p className="font-semibold text-lg tabular-nums">{data2.tariffRate.toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Import Dependency</p>
                    <p className="font-semibold text-lg tabular-nums">{data2.importDependency.toFixed(1)}%</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-muted-foreground text-xs mb-1">Global Demand Index</p>
                    <p className="font-semibold text-lg tabular-nums">{data2.globalDemand.toFixed(1)}/10</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <AnalysisChart 
            data={chartData}
            type="bar"
            title="Comparative Analysis"
            description="Side-by-side sector metrics"
          />
        </>
      )}
    </div>
  );
}
