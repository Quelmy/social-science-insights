# Social Science Insights Dashboard

Dashboard interativo e automatizado para análise da produção científica em Ciências Sociais, integrando as bases QUALIS/CAPES (FI1) e SCImago/SJR (FI2).

🌍 **Acesse o Dashboard Online:** [https://social-science-insights.vercel.app/](https://social-science-insights.vercel.app/)

---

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
├── DOCUMENTO_RESUMO.md             # Relatório de Insights e Limitações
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

---

##  Como Rodar o Projeto (Guia de Instalação)

Siga os passos abaixo para executar o projeto em sua máquina local:

### 1. Clonar o Repositório
```bash
git clone https://github.com/Quelmy/social-science-insights.git
cd social-science-insights
```

### 2. Instalar Dependências (Frontend)
Certifique-se de ter o **Node.js** instalado em sua máquina.
```bash
npm install
```

### 3. Rodar o Dashboard
```bash
npm run dev
```
O dashboard estará acessível em: **`http://localhost:5173`** (ou `8080` dependendo do seu ambiente).

### 4. Processamento de Dados (Opcional)
Caso queira atualizar os dados ou visualizar o processo de limpeza e banco de dados, você precisará do **Python 3**:
```bash
python3 etl.py
```
Isso recalculará o arquivo `dashboardData.json` e o banco `producao_cientifica.sqlite`.

---

##  Entrega do Teste
- **🔗 Link Hospedado:** [social-science-insights.vercel.app](https://social-science-insights.vercel.app/)
- **Documento Resumo (Insights):** Confira os detalhes em **[DOCUMENTO_RESUMO.md](./DOCUMENTO_RESUMO.md)**.
- **Relatório Técnico:** Detalhes da limpeza de dados em **[CLEANING_REPORT.md](./CLEANING_REPORT.md)**.
