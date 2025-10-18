import { SectorCard } from '../sector-card';

export default function SectorCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6 bg-background">
      <SectorCard
        name="Textiles"
        ci={0.245}
        exportGrowth={12.5}
        tariffRate={8.2}
        onAnalyze={() => console.log('Analyze Textiles')}
      />
      <SectorCard
        name="Electronics"
        ci={0.156}
        exportGrowth={9.3}
        tariffRate={15.6}
        onAnalyze={() => console.log('Analyze Electronics')}
      />
      <SectorCard
        name="Pharmaceuticals"
        ci={0.089}
        exportGrowth={5.1}
        tariffRate={22.4}
        onAnalyze={() => console.log('Analyze Pharmaceuticals')}
      />
    </div>
  );
}
