import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { CompetitivenessGauge } from "./competitiveness-gauge";
import { Calculator } from "lucide-react";

const formSchema = z.object({
  sectorName: z.string().min(2, "Sector name must be at least 2 characters"),
  tariffRate: z.coerce.number().min(0).max(100),
  exportGrowth: z.coerce.number().min(-100).max(1000),
  importDependency: z.coerce.number().min(0).max(100),
  globalDemand: z.coerce.number().min(1).max(10),
});

type FormValues = z.infer<typeof formSchema>;

interface AnalysisResult {
  ci: number;
  suggestion: string;
  interpretation: string;
}

interface AnalysisFormProps {
  onSubmit?: (data: FormValues & AnalysisResult) => void;
}

export function AnalysisForm({ onSubmit }: AnalysisFormProps) {
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sectorName: "",
      tariffRate: 0,
      exportGrowth: 0,
      importDependency: 0,
      globalDemand: 5,
    },
  });

  const calculateTECA = (values: FormValues): AnalysisResult => {
    const { tariffRate, exportGrowth, importDependency, globalDemand } = values;
    const ci = Number(((exportGrowth * globalDemand) / (tariffRate * importDependency + 0.001)).toFixed(3));

    let suggestion = "";
    let interpretation = "";

    if (ci > 0.2) {
      suggestion = "Current tariffs are well balanced. Maintain or slightly increase exports.";
      interpretation = "High Competitiveness — Indian exports in this sector are globally strong.";
    } else if (ci > 0.1) {
      suggestion = "Consider reducing tariff rates by 3-5% to boost competitiveness.";
      interpretation = "Moderate Competitiveness — can improve with balanced tariffs.";
    } else {
      suggestion = "High tariffs or import dependence may be reducing export strength. Reassess policy.";
      interpretation = "Low Competitiveness — exports might suffer due to tariff impact.";
    }

    return { ci, suggestion, interpretation };
  };

  const handleSubmit = (values: FormValues) => {
    const analysisResult = calculateTECA(values);
    setResult(analysisResult);
    onSubmit?.({ ...values, ...analysisResult });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-primary" />
            TECA Analysis Calculator
          </CardTitle>
          <CardDescription>
            Enter sector data to calculate the Tariff Export Competitiveness Algorithm
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="sectorName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sector Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Textiles" {...field} data-testid="input-sector-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="tariffRate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tariff Rate (%)</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.1" placeholder="0.0" {...field} data-testid="input-tariff-rate" />
                    </FormControl>
                    <FormDescription>Current import tariff percentage</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="exportGrowth"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Export Growth Rate (%)</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.1" placeholder="0.0" {...field} data-testid="input-export-growth" />
                    </FormControl>
                    <FormDescription>Year-over-year export growth</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="importDependency"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Import Dependency Ratio (%)</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.1" placeholder="0.0" {...field} data-testid="input-import-dependency" />
                    </FormControl>
                    <FormDescription>Percentage of imported raw materials</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="globalDemand"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Global Demand Index (1-10)</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.1" min="1" max="10" placeholder="5.0" {...field} data-testid="input-global-demand" />
                    </FormControl>
                    <FormDescription>International market demand rating</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" data-testid="button-calculate">
                Calculate Competitiveness
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {result && (
          <>
            <CompetitivenessGauge value={result.ci} />
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Policy Recommendations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-2">Interpretation</h4>
                  <p className="text-sm" data-testid="text-interpretation">{result.interpretation}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-2">Suggested Actions</h4>
                  <p className="text-sm" data-testid="text-suggestion">{result.suggestion}</p>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
