import { MetricCard } from '../metric-card';
import { TrendingUp, Package, DollarSign, Globe } from 'lucide-react';

export default function MetricCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6 bg-background">
      <MetricCard
        title="Total Analyses"
        value="1,234"
        description="Last 30 days"
        icon={TrendingUp}
        trend={{ value: 12.5, isPositive: true }}
      />
      <MetricCard
        title="Active Sectors"
        value="24"
        description="Under monitoring"
        icon={Package}
      />
      <MetricCard
        title="Avg CI Score"
        value="0.18"
        description="Competitiveness Index"
        icon={DollarSign}
        trend={{ value: 3.2, isPositive: true }}
      />
      <MetricCard
        title="Export Growth"
        value="8.4%"
        description="Year over year"
        icon={Globe}
        trend={{ value: 1.8, isPositive: false }}
      />
    </div>
  );
}
