import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus } from "lucide-react";
import type { Sector } from "@shared/schema";

export default function Sectors() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: sectors = [], isLoading } = useQuery<Sector[]>({
    queryKey: ["/api/sectors"],
  });

  const filteredSectors = sectors.filter(sector =>
    sector.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sector.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getCIBadge = (sector: Sector) => {
    const ci = (Number(sector.baselineExportGrowth) * Number(sector.baselineGlobalDemand)) / 
               (Number(sector.baselineTariff) * Number(sector.baselineImportDependency) + 0.001);
    if (ci > 0.2) return { label: "High", variant: "default" as const };
    if (ci > 0.1) return { label: "Moderate", variant: "secondary" as const };
    return { label: "Low", variant: "destructive" as const };
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Sectors</h1>
            <p className="text-muted-foreground mt-1">Loading sectors...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sectors</h1>
          <p className="text-muted-foreground mt-1">
            Manage and monitor key Indian export sectors ({sectors.length} total)
          </p>
        </div>
        <Button data-testid="button-add-sector">
          <Plus className="h-4 w-4 mr-2" />
          Add Sector
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search sectors..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
          data-testid="input-search-sectors"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredSectors.map((sector) => {
          const badge = getCIBadge(sector);
          const ci = Number(((Number(sector.baselineExportGrowth) * Number(sector.baselineGlobalDemand)) / 
                            (Number(sector.baselineTariff) * Number(sector.baselineImportDependency) + 0.001)).toFixed(3));
          
          return (
            <Card key={sector.id} className="hover-elevate" data-testid={`card-sector-${sector.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <CardTitle className="text-lg">{sector.name}</CardTitle>
                      <Badge variant={badge.variant}>{badge.label}</Badge>
                    </div>
                    <CardDescription>{sector.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">CI Score</p>
                    <p className="font-semibold tabular-nums">{ci.toFixed(3)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Export Growth</p>
                    <p className="font-semibold tabular-nums">{Number(sector.baselineExportGrowth).toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Tariff Rate</p>
                    <p className="font-semibold tabular-nums">{Number(sector.baselineTariff).toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Import Dependency</p>
                    <p className="font-semibold tabular-nums">{Number(sector.baselineImportDependency).toFixed(1)}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredSectors.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No sectors found matching your search.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
