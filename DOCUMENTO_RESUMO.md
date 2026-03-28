# Documento Resumo: Análise de Produção Científica (Ciências Sociais)

Este documento sintetiza as descobertas estratégicas e as decisões técnicas tomadas durante a realização do teste de Business Intelligence.

## 1. Principais Descobertas (Insights)

### 1.1 Qualidade das Publicações
A base QUALIS revela uma concentração significativa de periódicos nos estratos **A1 e A2**, indicando um programa com alto potencial de pontuação acadêmica, mas com uma "cauda longa" de periódicos em estratos inferiores que diluem a média de citações.

### 1.2 Impacto vs. Volume
- **Correlação:** Identificamos uma correlação positiva moderada (Pearson ~0.45) entre a classificação QUALIS e o prestígio global (SJR).
- **Comportamento:** Periódicos de alto SJR (Top 10) garantem uma média de citações exponencialmente superior aos demais, validando que o prestígio da revista é o principal motor de visibilidade dos artigos.

### 1.3 Benchmarking Internacional
- **Brasil vs. Mundo:** Periódicos brasileiros cruzados com a base SCImago (124 unidades) apresentam um SJR médio inferior à média internacional. 
- **Quartis:** A produção brasileira de alto impacto (Q1) é restrita a nichos específicos, enquanto a maioria dos periódicos nacionais pareados encontra-se nos estratos Q3 e Q4.

### 1.4 Áreas de Destaque
As áreas com maior volume de publicações de alto impacto (Q1) acessíveis ao programa são **Social Sciences**, **Arts and Humanities** e **Psychology**, sugerindo caminhos para submissões mais estratégicas.

---

## 2. Decisões Técnicas e Metodologia

- **ETL (Python + SQLite):** Desenvolvi um script (`etl.py`) que automatiza a limpeza de valores (vírgulas decimais, normalização de ISSN) e consolida os dados em um banco **SQLite** (`producao_cientifica.sqlite`).
- **Matching de Bases:** O cruzamento foi feito via ISSN normalizado. Foram tratados os casos de múltiplos ISSNs por periódico (impresso/eletrônico).
- **Dashboard:** Construído com **React e Tailwind**, utilizando **Recharts** para visualizações e **Shadcn UI** para um design premium e intuitivo (focado em usabilidade de tomadores de decisão).

---

## 3. Limitações da Análise

Durante o processo, identificamos os seguintes pontos de atenção:
- **Ausência de Dados Temporais:** Os arquivos fornecidos contêm dados estatísticos de períodos fechados (2019-2021 ou 2022). Por não haver uma série histórica detalhada por ano (coluna "Ano" por publicação), o **filtro de período/ano** solicitado no requisito não foi implementado como seletor dinâmico, sendo a análise baseada no snapshot mais recente disponível.
- **Taxa de Match de ISSN:** Embora o cross-referencing tenha sido bem sucedido para 1.561 periódicos, muitos registros da base QUALIS não possuem correspondência exata na base SCImago (devido a divergências de ISSN ou escopo da base FI2), o que limita a análise de impacto ao subconjunto pareado.
- **Dados Estáticos:** Por se tratar de um teste técnico, o dashboard consome um JSON pré-processado pelo ETL. Em um cenário real de BI, este seria conectado a um banco de dados em tempo real ou API.
