import { AnalysisForm } from '../analysis-form';

export default function AnalysisFormExample() {
  return (
    <div className="p-6 bg-background">
      <AnalysisForm onSubmit={(data) => console.log('Analysis submitted:', data)} />
    </div>
  );
}
