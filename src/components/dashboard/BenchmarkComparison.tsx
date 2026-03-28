import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";

interface BenchmarkData {
  brazil: {
    count: number;
    avgSJR: number;
    avgHIndex: number;
    quartileDistribution: Record<string, number>;
  };
  international: {
    count: number;
    avgSJR: number;
    avgHIndex: number;
    quartileDistribution: Record<string, number>;
  };
}

export const BenchmarkComparison = ({ data }: { data: BenchmarkData }) => {
  const quartiles = ["Q1", "Q2", "Q3", "Q4"];
  const chartData = quartiles.map((q) => ({
    quartile: q,
    Brasil: data.brazil.quartileDistribution[q] || 0,
    Internacional: data.international.quartileDistribution[q] || 0,
  }));

  const metrics = [
    { label: "Periódicos", brazil: data.brazil.count, intl: data.international.count },
    { label: "SJR Médio", brazil: data.brazil.avgSJR.toFixed(3), intl: data.international.avgSJR.toFixed(3) },
    { label: "H-Index Médio", brazil: data.brazil.avgHIndex.toFixed(1), intl: data.international.avgHIndex.toFixed(1) },
  ];

  return (
    <div className="chart-card">
      <h2 className="text-xl font-display mb-1">Brasil vs. Internacional</h2>
      <p className="text-sm text-muted-foreground mb-4">Benchmarking de periódicos por quartil</p>

      <div className="grid grid-cols-3 gap-3 mb-5">
        {metrics.map((m) => (
          <div key={m.label} className="text-center">
            <p className="text-xs text-muted-foreground mb-1">{m.label}</p>
            <div className="flex justify-center gap-2 text-sm">
              <span className="font-bold text-primary">{m.brazil}</span>
              <span className="text-muted-foreground">/</span>
              <span className="font-bold text-accent">{m.intl}</span>
            </div>
            <div className="flex justify-center gap-2 text-[10px] text-muted-foreground">
              <span>BR</span>
              <span></span>
              <span>Intl</span>
            </div>
          </div>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <XAxis dataKey="quartile" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid hsl(220, 15%, 88%)", fontSize: 13 }} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="Brasil" fill="hsl(215, 60%, 28%)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Internacional" fill="hsl(170, 50%, 40%)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
