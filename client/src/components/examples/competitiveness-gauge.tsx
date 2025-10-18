import { CompetitivenessGauge } from '../competitiveness-gauge';

export default function CompetitivenessGaugeExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 bg-background">
      <CompetitivenessGauge value={0.25} label="High CI Example" />
      <CompetitivenessGauge value={0.15} label="Moderate CI Example" />
      <CompetitivenessGauge value={0.08} label="Low CI Example" />
    </div>
  );
}
