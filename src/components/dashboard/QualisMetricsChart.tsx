import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";

interface QualisMetric {
  qualis: string;
  avgSJR: number;
  avgCitations: number;
  avgHIndex: number;
  count: number;
}

export const QualisMetricsChart = ({ data }: { data: QualisMetric[] }) => (
  <div className="chart-card">
    <h2 className="text-xl font-display mb-1">Impacto por QUALIS</h2>
    <p className="text-sm text-muted-foreground mb-4">SJR médio e citações médias por classificação</p>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
        <XAxis dataKey="qualis" tick={{ fontSize: 12 }} />
        <YAxis yAxisId="left" tick={{ fontSize: 12 }} label={{ value: "SJR", angle: -90, position: "insideLeft", fontSize: 11 }} />
        <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} label={{ value: "Citações", angle: 90, position: "insideRight", fontSize: 11 }} />
        <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid hsl(220, 15%, 88%)", fontSize: 13 }} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Bar yAxisId="left" dataKey="avgSJR" name="SJR Médio" fill="hsl(215, 60%, 28%)" radius={[4, 4, 0, 0]} />
        <Bar yAxisId="right" dataKey="avgCitations" name="Citações Médias" fill="hsl(45, 80%, 55%)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>
);
