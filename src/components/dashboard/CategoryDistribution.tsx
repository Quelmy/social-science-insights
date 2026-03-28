import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Legend,
} from "recharts";

interface CategoryItem {
  category: string;
  count: number;
}

interface CategoryDistributionProps {
  data: CategoryItem[];
}

const CATEGORY_COLORS = [
  "hsl(215, 60%, 35%)",
  "hsl(170, 50%, 40%)",
  "hsl(45, 80%, 50%)",
  "hsl(30, 70%, 50%)",
  "hsl(350, 65%, 55%)",
  "hsl(280, 45%, 50%)",
  "hsl(200, 55%, 45%)",
  "hsl(130, 45%, 40%)",
  "hsl(15, 75%, 50%)",
  "hsl(260, 50%, 55%)",
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    const total = payload[0].payload.__total;
    const pct = total ? ((d.count / total) * 100).toFixed(1) : "—";
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-lg text-sm">
        <p className="font-semibold text-foreground">{d.category}</p>
        <p className="text-muted-foreground">
          Periódicos: <span className="font-medium text-foreground">{d.count.toLocaleString("pt-BR")}</span>
        </p>
        <p className="text-muted-foreground">
          Participação: <span className="font-medium text-foreground">{pct}%</span>
        </p>
      </div>
    );
  }
  return null;
};

export const CategoryDistribution = ({ data }: CategoryDistributionProps) => {
  const total = data.reduce((acc, d) => acc + d.count, 0);
  const enriched = data.map((d) => ({ ...d, __total: total }));
  const sorted = [...enriched].sort((a, b) => b.count - a.count);
  const top5 = sorted.slice(0, 5);

  return (
    <div className="chart-card space-y-6">
      <div>
        <h2 className="text-xl font-display mb-1">Distribuição por Área do Conhecimento</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Periódicos distribuídos pelas grandes áreas das Ciências Sociais (base FI2)
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Bar Chart */}
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-2">Volume por Área</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart
                data={sorted}
                layout="vertical"
                margin={{ top: 0, right: 20, left: 100, bottom: 0 }}
              >
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis
                  type="category"
                  dataKey="category"
                  tick={{ fontSize: 11 }}
                  width={95}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                  {sorted.map((_, i) => (
                    <Cell key={i} fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-2">Proporção (%)</h3>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={sorted}
                  dataKey="count"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  innerRadius={40}
                  paddingAngle={2}
                  label={({ category, percent }) =>
                    percent > 0.06 ? `${(percent * 100).toFixed(0)}%` : ""
                  }
                  labelLine={false}
                >
                  {sorted.map((_, i) => (
                    <Cell key={i} fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number, _, props) => [
                    `${value.toLocaleString("pt-BR")} periódicos`,
                    props.payload.category,
                  ]}
                />
                <Legend
                  formatter={(value) => (
                    <span className="text-xs text-muted-foreground">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top 5 summary */}
      <div>
        <h3 className="text-base font-semibold mb-2">Top 5 Áreas com Maior Representação</h3>
        <div className="space-y-2">
          {top5.map((item, i) => {
            const pct = (item.count / total) * 100;
            return (
              <div key={item.category} className="flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ background: CATEGORY_COLORS[i] }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between text-sm mb-0.5">
                    <span className="font-medium truncate">{item.category}</span>
                    <span className="text-muted-foreground ml-2">
                      {item.count.toLocaleString("pt-BR")} ({pct.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${pct}%`,
                        background: CATEGORY_COLORS[i],
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
