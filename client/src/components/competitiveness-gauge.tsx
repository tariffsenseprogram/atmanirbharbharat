import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CompetitivenessGaugeProps {
  value: number;
  label?: string;
}

export function CompetitivenessGauge({ value, label = "Competitiveness Index" }: CompetitivenessGaugeProps) {
  const getColor = (ci: number) => {
    if (ci > 0.2) return "text-chart-2";
    if (ci > 0.1) return "text-chart-5";
    return "text-destructive";
  };

  const getLabel = (ci: number) => {
    if (ci > 0.2) return "High";
    if (ci > 0.1) return "Moderate";
    return "Low";
  };

  const percentage = Math.min((value / 0.5) * 100, 100);

  return (
    <Card data-testid="card-competitiveness-gauge">
      <CardHeader>
        <CardTitle className="text-sm font-medium">{label}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative h-32 flex items-end justify-center">
          <div className="relative w-48 h-24 overflow-hidden">
            <div className="absolute bottom-0 w-full h-24 border-8 border-muted rounded-t-full" />
            <div
              className={`absolute bottom-0 w-full h-24 border-8 rounded-t-full transition-all duration-500 ${
                value > 0.2 ? 'border-chart-2' : value > 0.1 ? 'border-chart-5' : 'border-destructive'
              }`}
              style={{
                clipPath: `polygon(0 100%, ${percentage}% 100%, ${percentage}% 0, 0 0)`,
              }}
            />
          </div>
          <div className="absolute bottom-4">
            <div className={`text-4xl font-bold tabular-nums ${getColor(value)}`} data-testid="text-ci-value">
              {value.toFixed(3)}
            </div>
          </div>
        </div>
        <div className="text-center">
          <span className={`text-sm font-semibold ${getColor(value)}`} data-testid="text-ci-label">
            {getLabel(value)} Competitiveness
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
