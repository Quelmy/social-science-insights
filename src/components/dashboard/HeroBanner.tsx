import { BookOpen, GraduationCap } from "lucide-react";

export const HeroBanner = () => (
  <div className="hero-banner flex flex-col md:flex-row items-center justify-between gap-6">
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <GraduationCap className="h-8 w-8" />
        <span className="text-sm font-medium opacity-80 uppercase tracking-wider">Pós-Graduação em Ciências Sociais</span>
      </div>
      <h1 className="text-3xl md:text-4xl font-display leading-tight">
        Análise de Produção Científica
      </h1>
      <p className="text-sm opacity-80 max-w-lg">
        Dashboard interativo com indicadores de qualidade, impacto e posicionamento internacional
        dos periódicos do programa.
      </p>
    </div>
    <BookOpen className="h-20 w-20 opacity-20 hidden md:block" />
  </div>
);
