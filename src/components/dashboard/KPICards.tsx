import { FileText, Quote, Award, TrendingUp } from "lucide-react";

interface KPIProps {
  kpis: {
    totalArticles: number;
    avgCitations: number;
    pctQ1: number;
  };
}

export const KPICards = ({ kpis }: KPIProps) => {
  const cards = [
    {
      label: "Total de Periódicos",
      value: kpis.totalArticles.toLocaleString("pt-BR"),
      icon: FileText,
      description: "Base QUALIS completa",
    },
    {
      label: "Citações Médias",
      value: kpis.avgCitations.toFixed(2),
      icon: Quote,
      description: "Por periódico (2019-2021)",
    },
    {
      label: "% Periódicos Q1",
      value: `${kpis.pctQ1}%`,
      icon: Award,
      description: "Quartil superior SCImago",
    },
    {
      label: "Taxa de Match",
      value: "6.8%",
      icon: TrendingUp,
      description: "Periódicos cruzados FI1↔FI2",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <div
          key={card.label}
          className="kpi-card"
          style={{ animationDelay: `${i * 100}ms` }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-muted-foreground">{card.label}</span>
            <card.icon className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="text-3xl font-bold font-display text-foreground">{card.value}</div>
          <p className="text-xs text-muted-foreground mt-1">{card.description}</p>
        </div>
      ))}
    </div>
  );
};
