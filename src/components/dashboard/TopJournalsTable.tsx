interface TopJournalItem {
  journal: string;
  qualis: string;
  sjr: number;
  quartile?: string;
  hIndex: number;
  avgCitations: number;
  country?: string;
}

interface TopJournalsTableProps {
  data: TopJournalItem[];
}

const qualisBadgeClass = (q: string) => {
  const map: Record<string, string> = {
    A1: "badge-a1", A2: "badge-a2", A3: "badge-a3", A4: "badge-a4",
    B1: "badge-b1", B2: "badge-b2",
  };
  return `badge-qualis ${map[q] || "badge-default"}`;
};

export const TopJournalsTable = ({ data }: TopJournalsTableProps) => (
  <div className="chart-card">
    <h2 className="text-xl font-display mb-1">Top 10 Periódicos por SJR</h2>
    <p className="text-sm text-muted-foreground mb-4">Maior fator de impacto SCImago</p>
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-2 font-semibold text-muted-foreground">Periódico</th>
            <th className="text-center py-2 font-semibold text-muted-foreground">QUALIS</th>
            <th className="text-right py-2 font-semibold text-muted-foreground">SJR</th>
            <th className="text-right py-2 font-semibold text-muted-foreground">H-Index</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, i) => (
            <tr key={i} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
              <td className="py-2.5 pr-2">
                <div className="font-medium text-foreground truncate max-w-[200px]">{item.journal}</div>
                {item.country && <div className="text-xs text-muted-foreground">{item.country}</div>}
              </td>
              <td className="text-center py-2.5">
                <span className={qualisBadgeClass(item.qualis)}>{item.qualis}</span>
              </td>
              <td className="text-right py-2.5 font-mono font-medium text-foreground">{item.sjr.toFixed(2)}</td>
              <td className="text-right py-2.5 font-mono text-muted-foreground">{item.hIndex}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
