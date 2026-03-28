import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

interface RegionItem {
  region: string;
  count: number;
  avgSJR: number;
  avgHIndex: number;
}

interface CountryItem {
  country: string;
  count: number;
  avgSJR: number;
  region?: string;
}

interface RegionChartProps {
  regionData: RegionItem[];
  countryData: CountryItem[];
  selectedRegion: string;
}

const COLOR_DEFAULT = "hsl(215, 60%, 28%)";
const COLOR_SELECTED = "hsl(45, 80%, 50%)";
const COLOR_COUNTRY = "hsl(170, 50%, 40%)";

export const RegionChart = ({ regionData, countryData, selectedRegion }: RegionChartProps) => {
  // Filter countries by the selected region using the 'region' field from the data
  const filteredCountries =
    selectedRegion === "all"
      ? countryData.slice(0, 15) // Top 15 when all regions
      : countryData
          .filter((c) => c.region === selectedRegion)
          .sort((a, b) => b.count - a.count);

  const sortedRegions = [...regionData].sort((a, b) => b.count - a.count);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="chart-card">
        <h2 className="text-xl font-display mb-1">Periódicos por Região</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Distribuição geográfica dos periódicos
          {selectedRegion !== "all" && (
            <span className="ml-2 text-primary font-medium">· selecionado: {selectedRegion}</span>
          )}
        </p>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={sortedRegions}
            layout="vertical"
            margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
          >
            <XAxis type="number" tick={{ fontSize: 11 }} />
            <YAxis dataKey="region" type="category" width={120} tick={{ fontSize: 11 }} />
            <Tooltip
              contentStyle={{ borderRadius: "8px", fontSize: 13 }}
              formatter={(value: number) => [value.toLocaleString("pt-BR"), "Periódicos"]}
            />
            <Bar dataKey="count" radius={[0, 4, 4, 0]}>
              {sortedRegions.map((entry, i) => (
                <Cell
                  key={i}
                  fill={entry.region === selectedRegion ? COLOR_SELECTED : COLOR_DEFAULT}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card">
        <h2 className="text-xl font-display mb-1">Top Países</h2>
        <p className="text-sm text-muted-foreground mb-4">
          {selectedRegion === "all"
            ? "Países com mais periódicos indexados"
            : `Países de: ${selectedRegion}`}
        </p>
        {filteredCountries.length === 0 ? (
          <div className="flex items-center justify-center h-48 text-muted-foreground text-sm">
            Nenhum país encontrado para esta região.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={filteredCountries}
              layout="vertical"
              margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
            >
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis dataKey="country" type="category" width={120} tick={{ fontSize: 11 }} />
              <Tooltip
                contentStyle={{ borderRadius: "8px", fontSize: 13 }}
                formatter={(value: number) => [value.toLocaleString("pt-BR"), "Periódicos"]}
              />
              <Bar dataKey="count" fill={COLOR_COUNTRY} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};
