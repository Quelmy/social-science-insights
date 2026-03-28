# Social Science Insights Dashboard

Dashboard interativo e automatizado para análise da produção científica em Ciências Sociais, integrando as bases QUALIS/CAPES (FI1) e SCImago/SJR (FI2).

##  Visualização do Dashboard

![Dashboard Geral](./screenshots/dashboard_main.png)
*Exemplo do dashboard com filtros de região (América Latina) e indicadores de impacto.*

![Matriz de Correlação](./screenshots/correlation_heatmap.png)
*Mapa de calor mostrando a correlação estatística entre QUALIS, SJR e H-Index.*

---

##  Estrutura do Projeto

```text
social-science-insights/
├── src/
│   ├── components/dashboard/      # Componentes visuais (Charts, Tables, KPIs)
│   ├── data/
│   │   ├── artigos_fi1.csv         # Dados originais (QUALIS)
│   │   ├── artigos_fi2.csv         # Dados originais (SCImago)
│   │   ├── dashboardData.json      # Dados consolidados para o Dashboard
│   │   └── producao_cientifica.sqlite # Banco de dados SQLite (ETL/View Unificada)
│   ├── pages/Index.tsx             # Página principal do Dashboard
│   └── main.tsx                    # Ponto de entrada da aplicação
├── screenshots/                    # Capturas de tela para o README
├── etl.py                          # Script Python para Limpeza e Cruzamento de Bases
├── DOCUMENTO_RESUMO.md             # Relatório de Insights e Limitações (Obra Principal)
├── CLEANING_REPORT.md              # Documentação técnica do tratamento de dados
├── README.md                       # Instruções e Visão Geral
├── package.json                    # Dependências e Scripts
└── vite.config.ts                  # Configuração de Build
```

---

##  Funcionalidades
- **KPIs Estratégicos:** Total de artigos, média de citações, % no Quartil Q1 e taxa de match.
- **Distribuição QUALIS:** Gráfico de barras com as classificações oficiais.
- **Análise de Impacto:** Gráfico de dispersão entre prestígio (SJR) e citações.
- **Matriz de Correlação:** Heatmap estatístico entre métricas-chave.
- **Filtros Avançados:** Filtro por classificação QUALIS e Drill-down por Região/País.

##  Processamento de Dados (ETL)
- O script **`etl.py`** automatiza a limpeza (vírgulas decimais, normalização de ISSN) e consolida os dados em um banco **SQLite** (`producao_cientifica.sqlite`).
- **Para rodar o ETL:** `python3 etl.py`

##  Como Rodar o Dashboard
1.  **Instalar dependências:** `npm install`
2.  **Iniciar desenvolvimento:** `npm run dev`
3.  **Acesse:** `http://localhost:5173`

##  Entrega do Teste
- **Documento Resumo:** Confira os detalhes em **[DOCUMENTO_RESUMO.md](./DOCUMENTO_RESUMO.md)**.
