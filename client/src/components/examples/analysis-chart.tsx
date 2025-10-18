import { AnalysisChart } from '../analysis-chart';

const mockData = [
  { name: 'Jan', ci: 0.15, exportGrowth: 8.2 },
  { name: 'Feb', ci: 0.18, exportGrowth: 9.5 },
  { name: 'Mar', ci: 0.22, exportGrowth: 11.3 },
  { name: 'Apr', ci: 0.19, exportGrowth: 10.1 },
  { name: 'May', ci: 0.24, exportGrowth: 12.8 },
  { name: 'Jun', ci: 0.21, exportGrowth: 11.5 },
];

const sectorData = [
  { name: 'Textiles', ci: 0.245 },
  { name: 'Electronics', ci: 0.156 },
  { name: 'Pharma', ci: 0.189 },
  { name: 'Auto', ci: 0.134 },
  { name: 'Chemicals', ci: 0.201 },
];

export default function AnalysisChartExample() {
  return (
    <div className="space-y-6 p-6 bg-background">
      <AnalysisChart 
        data={mockData} 
        type="line"
        title="Monthly CI Trend"
        description="Competitiveness index over the last 6 months"
      />
      <AnalysisChart 
        data={sectorData} 
        type="bar"
        title="Sector Comparison"
        description="Current competitiveness by sector"
      />
    </div>
  );
}
