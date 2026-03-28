import { ScatterChart as RechartsScatter, Scatter, XAxis, YAxis, Tooltip, ResponsiveContainer, ZAxis } from "recharts";

interface ScatterItem {
  journal: string;
  qualis: string;
  sjr: number;
  avgCitations: number;
  quartile?: string;
  hIndex: number;
  country?: string;
}

const QUALIS_COLORS: Record<string, string> = {
  A1: "hsl(215, 60%, 28%)",
  A2: "hsl(170, 50%, 40%)",
  A3: "hsl(45, 80%, 55%)",
  A4: "hsl(30, 70%, 50%)",
  B1: "hsl(350, 65%, 55%)",
  B2: "hsl(280, 45%, 50%)",
  B3: "hsl(215, 40%, 55%)",
  B4: "hsl(170, 35%, 55%)",
  C: "hsl(220, 10%, 60%)",
  NP: "hsl(220, 10%, 75%)",
};

interface ScatterChartProps {
  data: ScatterItem[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-lg text-sm">
        <p className="font-semibold text-foreground truncate max-w-[250px]">{d.journal}</p>
        <p className="text-muted-foreground">QUALIS: <span className="font-medium text-foreground">{d.qualis}</span></p>
        <p className="text-muted-foreground">SJR: <span className="font-medium text-foreground">{d.sjr}</span></p>
        <p className="text-muted-foreground">Citações (média): <span className="font-medium text-foreground">{d.avgCitations}</span></p>
        {d.country && <p className="text-muted-foreground">País: <span className="font-medium text-foreground">{d.country}</span></p>}
      </div>
    );
  }
  return null;
};

export const ScatterChart = ({ data }: ScatterChartProps) => {
  const qualisGroups = Object.keys(QUALIS_COLORS);
  const grouped = qualisGroups
    .map((q) => ({ qualis: q, items: data.filter((d) => d.qualis === q) }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="chart-card">
      <h2 className="text-xl font-display mb-1">SJR vs. Citações Médias</h2>
      <p className="text-sm text-muted-foreground mb-2">Correlação entre fator de impacto e volume de citações por classificação QUALIS</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {grouped.map((g) => (
          <span key={g.qualis} className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: QUALIS_COLORS[g.qualis] }} />
            {g.qualis} ({g.items.length})
          </span>
        ))}
      </div>
      <ResponsiveContainer width="100%" height={400}>
        <RechartsScatter margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
          <XAxis
            type="number"
            dataKey="sjr"
            name="SJR"
            tick={{ fontSize: 12 }}
            label={{ value: "SJR (Fator de Impacto)", position: "insideBottom", offset: -5, fontSize: 12 }}
          />
          <YAxis
            type="number"
            dataKey="avgCitations"
            name="Citações"
            tick={{ fontSize: 12 }}
            label={{ value: "Citações Médias", angle: -90, position: "insideLeft", fontSize: 12 }}
          />
          <ZAxis range={[30, 80]} />
          <Tooltip content={<CustomTooltip />} />
          {grouped.map((g) => (
            <Scatter key={g.qualis} data={g.items} fill={QUALIS_COLORS[g.qualis]} opacity={0.7} />
          ))}
        </RechartsScatter>
      </ResponsiveContainer>
    </div>
  );
};
