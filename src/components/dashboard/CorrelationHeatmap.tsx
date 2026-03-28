import { useMemo } from "react";

interface ScatterItem {
  qualis: string;
  sjr: number;
  hIndex: number;
  avgCitations: number;
}

interface CorrelationHeatmapProps {
  data: ScatterItem[];
}

const QUALIS_ORDER = ["A1", "A2", "A3", "A4", "B1", "B2", "B3", "B4", "C", "NP"];

const QUALIS_NUMERIC: Record<string, number> = {
  A1: 10, A2: 9, A3: 8, A4: 7, B1: 6, B2: 5, B3: 4, B4: 3, C: 2, NP: 1,
};

function pearsonCorrelation(xs: number[], ys: number[]): number {
  const n = xs.length;
  if (n === 0) return 0;
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = ys.reduce((a, b) => a + b, 0) / n;
  const num = xs.reduce((acc, x, i) => acc + (x - mx) * (ys[i] - my), 0);
  const dx = Math.sqrt(xs.reduce((acc, x) => acc + (x - mx) ** 2, 0));
  const dy = Math.sqrt(ys.reduce((acc, y) => acc + (y - my) ** 2, 0));
  if (dx === 0 || dy === 0) return 0;
  return num / (dx * dy);
}

function getColor(value: number): string {
  // -1 to 1 → red to blue via white
  if (value > 0) {
    const intensity = Math.round(value * 200);
    return `rgb(${255 - intensity}, ${255 - Math.round(intensity * 0.5)}, 255)`;
  }
  const intensity = Math.round(Math.abs(value) * 200);
  return `rgb(255, ${255 - Math.round(intensity * 0.5)}, ${255 - intensity})`;
}

function getTextColor(value: number): string {
  return Math.abs(value) > 0.6 ? "white" : "hsl(var(--foreground))";
}

export const CorrelationHeatmap = ({ data }: CorrelationHeatmapProps) => {
  const { matrix, variables } = useMemo(() => {
    const vars = [
      {
        key: "qualisNumeric",
        label: "QUALIS",
        values: data.map((d) => QUALIS_NUMERIC[d.qualis] ?? 0),
      },
      {
        key: "sjr",
        label: "SJR",
        values: data.map((d) => d.sjr),
      },
      {
        key: "hIndex",
        label: "H-Index",
        values: data.map((d) => d.hIndex),
      },
      {
        key: "avgCitations",
        label: "Citações",
        values: data.map((d) => d.avgCitations),
      },
    ];

    const matrix = vars.map((v1) =>
      vars.map((v2) => pearsonCorrelation(v1.values, v2.values))
    );

    return { matrix, variables: vars };
  }, [data]);

  // Per-QUALIS averages for SJR and H-Index
  const qualisStats = useMemo(() => {
    return QUALIS_ORDER.map((q) => {
      const items = data.filter((d) => d.qualis === q);
      const avgSJR =
        items.length > 0
          ? items.reduce((acc, d) => acc + d.sjr, 0) / items.length
          : 0;
      const avgH =
        items.length > 0
          ? items.reduce((acc, d) => acc + d.hIndex, 0) / items.length
          : 0;
      return { qualis: q, count: items.length, avgSJR, avgH };
    }).filter((s) => s.count > 0);
  }, [data]);

  return (
    <div className="chart-card space-y-6">
      <div>
        <h2 className="text-xl font-display mb-1">Matriz de Correlação</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Correlação de Pearson entre QUALIS, SJR, H-Index e Citações (azul = positiva, vermelho = negativa)
        </p>

        <div className="overflow-x-auto">
          <table className="mx-auto border-separate border-spacing-1">
            <thead>
              <tr>
                <th className="w-20" />
                {variables.map((v) => (
                  <th
                    key={v.key}
                    className="text-center text-xs font-semibold text-muted-foreground pb-1 px-2 w-24"
                  >
                    {v.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {variables.map((v1, i) => (
                <tr key={v1.key}>
                  <td className="text-xs font-semibold text-muted-foreground pr-2 text-right">
                    {v1.label}
                  </td>
                  {variables.map((_, j) => {
                    const corr = matrix[i][j];
                    return (
                      <td key={j} className="text-center">
                        <div
                          className="rounded-lg p-3 w-24 h-14 flex flex-col items-center justify-center transition-transform hover:scale-105 cursor-default"
                          style={{
                            background: getColor(corr),
                            color: getTextColor(corr),
                          }}
                          title={`${v1.label} × ${variables[j].label}: r = ${corr.toFixed(3)}`}
                        >
                          <span className="font-bold text-sm">{corr.toFixed(2)}</span>
                          {Math.abs(corr) > 0.3 && (
                            <span className="text-[10px] opacity-80">
                              {Math.abs(corr) > 0.6
                                ? "forte"
                                : "moderada"}
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-3 mt-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 rounded" style={{ background: getColor(-1) }} />
            <span>−1 (negativa forte)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 rounded" style={{ background: getColor(0) }} />
            <span>0 (sem correlação)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 rounded" style={{ background: getColor(1) }} />
            <span>+1 (positiva forte)</span>
          </div>
        </div>
      </div>

      {/* QUALIS × Métricas table */}
      <div>
        <h3 className="text-base font-semibold mb-2">Médias por Classificação QUALIS</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 font-semibold text-muted-foreground">QUALIS</th>
                <th className="text-right py-2 font-semibold text-muted-foreground">Periódicos</th>
                <th className="text-right py-2 font-semibold text-muted-foreground">SJR médio</th>
                <th className="text-right py-2 font-semibold text-muted-foreground">H-Index médio</th>
              </tr>
            </thead>
            <tbody>
              {qualisStats.map((row) => (
                <tr key={row.qualis} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                  <td className="py-2 font-semibold text-primary">{row.qualis}</td>
                  <td className="py-2 text-right font-mono text-muted-foreground">{row.count}</td>
                  <td className="py-2 text-right font-mono">{row.avgSJR.toFixed(3)}</td>
                  <td className="py-2 text-right font-mono">{row.avgH.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
