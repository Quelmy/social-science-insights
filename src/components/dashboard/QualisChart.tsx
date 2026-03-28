import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

interface QualisChartProps {
  data: Array<{ qualis: string; count: number }>;
}

const COLORS = [
  "hsl(215, 60%, 28%)", "hsl(170, 50%, 40%)", "hsl(45, 80%, 55%)", 
  "hsl(30, 70%, 50%)", "hsl(350, 65%, 55%)", "hsl(280, 45%, 50%)",
  "hsl(215, 40%, 50%)", "hsl(170, 35%, 55%)", "hsl(220, 10%, 60%)", "hsl(220, 10%, 70%)",
];

export const QualisChart = ({ data }: QualisChartProps) => (
  <div className="chart-card">
    <h2 className="text-xl font-display mb-1">Distribuição QUALIS</h2>
    <p className="text-sm text-muted-foreground mb-4">Classificação dos periódicos do programa</p>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
        <XAxis dataKey="qualis" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip
          contentStyle={{ borderRadius: "8px", border: "1px solid hsl(220, 15%, 88%)", fontSize: 13 }}
          formatter={(value: number) => [value.toLocaleString("pt-BR"), "Periódicos"]}
        />
        <Bar dataKey="count" radius={[6, 6, 0, 0]}>
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  </div>
);
