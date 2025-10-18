import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, ArrowRight } from "lucide-react";

interface SectorCardProps {
  name: string;
  ci: number;
  exportGrowth: number;
  tariffRate: number;
  onAnalyze?: () => void;
}

export function SectorCard({ name, ci, exportGrowth, tariffRate, onAnalyze }: SectorCardProps) {
  const getCIBadge = (value: number) => {
    if (value > 0.2) return { label: "High", variant: "default" as const };
    if (value > 0.1) return { label: "Moderate", variant: "secondary" as const };
    return { label: "Low", variant: "destructive" as const };
  };

  const badge = getCIBadge(ci);

  return (
    <Card className="hover-elevate" data-testid={`card-sector-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-3">
        <CardTitle className="text-base font-semibold">{name}</CardTitle>
        <Badge variant={badge.variant} data-testid={`badge-ci-${name.toLowerCase().replace(/\s+/g, '-')}`}>
          {badge.label}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-3 gap-2 text-sm">
          <div>
            <p className="text-muted-foreground text-xs">CI</p>
            <p className="font-semibold tabular-nums">{ci.toFixed(3)}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-xs">Growth</p>
            <p className="font-semibold tabular-nums">{exportGrowth}%</p>
          </div>
          <div>
            <p className="text-muted-foreground text-xs">Tariff</p>
            <p className="font-semibold tabular-nums">{tariffRate}%</p>
          </div>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full" 
          onClick={onAnalyze}
          data-testid={`button-analyze-${name.toLowerCase().replace(/\s+/g, '-')}`}
        >
          <TrendingUp className="h-3 w-3 mr-2" />
          Analyze
          <ArrowRight className="h-3 w-3 ml-auto" />
        </Button>
      </CardContent>
    </Card>
  );
}
