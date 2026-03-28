import { useState, useMemo } from "react";
import dashboardData from "@/data/dashboardData.json";
import { HeroBanner } from "@/components/dashboard/HeroBanner";
import { KPICards } from "@/components/dashboard/KPICards";
import { QualisChart } from "@/components/dashboard/QualisChart";
import { ScatterChart } from "@/components/dashboard/ScatterChart";
import { TopJournalsTable } from "@/components/dashboard/TopJournalsTable";
import { BenchmarkComparison } from "@/components/dashboard/BenchmarkComparison";
import { QualisMetricsChart } from "@/components/dashboard/QualisMetricsChart";
import { RegionChart } from "@/components/dashboard/RegionChart";
import { DashboardFilters } from "@/components/dashboard/DashboardFilters";
import { CorrelationHeatmap } from "@/components/dashboard/CorrelationHeatmap";
import { CategoryDistribution } from "@/components/dashboard/CategoryDistribution";

const Index = () => {
  const [selectedQualis, setSelectedQualis] = useState<string[]>([]);
  const [selectedRegion, setSelectedRegion] = useState<string>("all");

  // Filtering for Scatter and Heatmap
  const filteredScatter = useMemo(() => {
    let data = dashboardData.scatterData;
    if (selectedQualis.length > 0) {
      data = data.filter((d) => selectedQualis.includes(d.qualis));
    }
    if (selectedRegion !== "all") {
      data = data.filter((d) => d.region === selectedRegion);
    }
    return data;
  }, [selectedQualis, selectedRegion]);

  // Filtering for Top Journals (showing top 10 of selection)
  const filteredTopJournals = useMemo(() => {
    let data = dashboardData.scatterData;
    if (selectedQualis.length > 0) {
      data = data.filter((d) => selectedQualis.includes(d.qualis));
    }
    if (selectedRegion !== "all") {
      data = data.filter((d) => d.region === selectedRegion);
    }
    return data.sort((a, b) => b.sjr - a.sjr).slice(0, 10);
  }, [selectedQualis, selectedRegion]);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <HeroBanner />

        <DashboardFilters
          selectedQualis={selectedQualis}
          onQualisChange={setSelectedQualis}
          selectedRegion={selectedRegion}
          onRegionChange={setSelectedRegion}
        />

        <KPICards kpis={dashboardData.kpis} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <QualisChart data={dashboardData.qualisDistribution} />
          <QualisMetricsChart data={dashboardData.qualisMetrics} />
        </div>

        <ScatterChart data={filteredScatter} />

        <CorrelationHeatmap data={filteredScatter} />

        <CategoryDistribution data={dashboardData.categoriesDistribution} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TopJournalsTable data={filteredTopJournals} />
          <BenchmarkComparison data={dashboardData.benchmark} />
        </div>

        <RegionChart
          regionData={dashboardData.regionData}
          countryData={dashboardData.countryData}
          selectedRegion={selectedRegion}
        />

        <footer className="text-center py-6 text-muted-foreground text-sm">
          Dashboard de Análise de Produção Científica em Ciências Sociais · Dados: SCImago &amp; QUALIS/CAPES
        </footer>
      </div>
    </div>
  );
};

export default Index;
