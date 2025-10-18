import { AnalysisForm } from "@/components/analysis-form";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useLocation } from "wouter";

export default function Analyze() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();

  const createAnalysis = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch("/api/analyses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to create analysis");
      return response.json();
    },
    onSuccess: (data: any) => {
      queryClient.invalidateQueries({ queryKey: ["/api/analyses"] });
      toast({
        title: "Analysis Saved",
        description: `Competitiveness Index: ${data.competitivenessIndex}`,
      });
      setTimeout(() => setLocation("/history"), 1500);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to save analysis",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (data: any) => {
    createAnalysis.mutate(data);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">New Analysis</h1>
        <p className="text-muted-foreground mt-1">
          Calculate competitiveness index using the TECA algorithm
        </p>
      </div>

      <AnalysisForm onSubmit={handleSubmit} />
    </div>
  );
}
