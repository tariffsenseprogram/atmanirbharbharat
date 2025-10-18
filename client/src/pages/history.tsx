import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Download } from "lucide-react";
import type { Analysis } from "@shared/schema";

export default function History() {
  const { data: analyses = [], isLoading } = useQuery<Analysis[]>({
    queryKey: ["/api/analyses"],
  });

  const getCIBadge = (ci: number) => {
    if (ci > 0.2) return { label: "High", variant: "default" as const };
    if (ci > 0.1) return { label: "Moderate", variant: "secondary" as const };
    return { label: "Low", variant: "destructive" as const };
  };

  const exportToCSV = () => {
    const headers = ["Date", "Sector", "CI", "Tariff", "Export Growth", "Import Dependency", "Global Demand"];
    const rows = analyses.map(a => [
      new Date(a.createdAt!).toLocaleDateString(),
      a.sectorName,
      a.competitivenessIndex,
      a.tariffRate,
      a.exportGrowth,
      a.importDependency,
      a.globalDemand,
    ]);
    
    const csv = [headers, ...rows].map(row => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `tariffsense-analyses-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Analysis History</h1>
            <p className="text-muted-foreground mt-1">Loading analyses...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analysis History</h1>
          <p className="text-muted-foreground mt-1">
            View and export previous sector analyses ({analyses.length} total)
          </p>
        </div>
        <Button variant="outline" onClick={exportToCSV} disabled={analyses.length === 0} data-testid="button-export-history">
          <Download className="h-4 w-4 mr-2" />
          Export All
        </Button>
      </div>

      {analyses.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No analyses yet. Create your first analysis to get started.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {analyses.map((analysis) => {
            const badge = getCIBadge(Number(analysis.competitivenessIndex));
            return (
              <Card key={analysis.id} className="hover-elevate" data-testid={`card-analysis-${analysis.id}`}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-lg">{analysis.sectorName}</CardTitle>
                        <Badge variant={badge.variant}>{badge.label}</Badge>
                      </div>
                      <CardDescription>
                        Analyzed on {new Date(analysis.createdAt!).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </CardDescription>
                    </div>
                    <Button variant="ghost" size="icon" data-testid={`button-view-${analysis.id}`}>
                      <FileText className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">CI Score</p>
                      <p className="font-semibold tabular-nums text-base">{Number(analysis.competitivenessIndex).toFixed(3)}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Tariff Rate</p>
                      <p className="font-semibold tabular-nums text-base">{Number(analysis.tariffRate).toFixed(1)}%</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Export Growth</p>
                      <p className="font-semibold tabular-nums text-base">{Number(analysis.exportGrowth).toFixed(1)}%</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Status</p>
                      <p className="font-semibold text-base">{analysis.interpretation.split('—')[0].trim()}</p>
                    </div>
                  </div>
                  <div className="border-t pt-3">
                    <p className="text-xs text-muted-foreground mb-1">Recommendation</p>
                    <p className="text-sm">{analysis.suggestion}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
