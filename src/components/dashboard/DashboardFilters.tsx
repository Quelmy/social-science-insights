import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const QUALIS_OPTIONS = ["A1", "A2", "A3", "A4", "B1", "B2", "B3", "B4", "C", "NP"];

const REGIONS = [
  { value: "all", label: "Todas as Regiões" },
  { value: "Western Europe", label: "Europa Ocidental" },
  { value: "Northern America", label: "América do Norte" },
  { value: "Eastern Europe", label: "Europa Oriental" },
  { value: "Latin America", label: "América Latina" },
  { value: "Asiatic Region", label: "Ásia" },
  { value: "Pacific Region", label: "Pacífico" },
  { value: "Middle East", label: "Oriente Médio" },
  { value: "Africa", label: "África" },
];

interface DashboardFiltersProps {
  selectedQualis: string[];
  onQualisChange: (val: string[]) => void;
  selectedRegion: string;
  onRegionChange: (val: string) => void;
}

export const DashboardFilters = ({
  selectedQualis,
  onQualisChange,
  selectedRegion,
  onRegionChange,
}: DashboardFiltersProps) => {
  const toggleQualis = (q: string) => {
    if (selectedQualis.includes(q)) {
      onQualisChange(selectedQualis.filter((x) => x !== q));
    } else {
      onQualisChange([...selectedQualis, q]);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-card rounded-xl p-4 border border-border" style={{ boxShadow: "var(--shadow-card)" }}>
      <div className="flex-1">
        <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">Filtrar por QUALIS</p>
        <div className="flex flex-wrap gap-1.5">
          {QUALIS_OPTIONS.map((q) => (
            <button
              key={q}
              onClick={() => toggleQualis(q)}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all ${
                selectedQualis.includes(q)
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : selectedQualis.length === 0
                  ? "bg-muted text-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {q}
            </button>
          ))}
          {selectedQualis.length > 0 && (
            <button
              onClick={() => onQualisChange([])}
              className="px-2.5 py-1 rounded-full text-xs font-medium text-destructive hover:bg-destructive/10 transition-colors"
            >
              Limpar
            </button>
          )}
        </div>
      </div>

      <div className="w-full sm:w-48">
        <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">Região</p>
        <Select value={selectedRegion} onValueChange={onRegionChange}>
          <SelectTrigger className="h-9 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {REGIONS.map((r) => (
              <SelectItem key={r.value} value={r.value}>
                {r.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
