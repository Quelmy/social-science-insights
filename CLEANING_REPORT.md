# Relatório de Processamento e Integração de Dados (ETL)

Este documento detalha as etapas de limpeza, normalização e armazenamento de dados realizadas para o Dashboard de Ciências Sociais.

## 1. Limpeza de Valores
Os dados originais apresentavam inconsistências de formato que foram tratadas via Python (`etl.py`):
- **Conversão de Tipos:** Valores decimais nas colunas de impacto (FI/SJR) usavam o padrão brasileiro (ex: `0,78`). O script converteu automaticamente para o padrão computacional (`0.78`) usando a função `clean_float`.
- **Tratamento de Inteiros:** Campos como `H-index` foram limpos de caracteres não numéricos e convertidos para o tipo `int`.
- **Encoding:** Foram tratados caracteres especiais (como `¿` encontrados no CSV original) garantindo a leitura em `UTF-8`.

## 2. Normalização de Identificadores (ISSN)
O maior desafio técnico foi o cruzamento entre as bases FI1 e FI2.
- **Problema:** A base FI2 contém múltiplos ISSNs por periódico (impresso e eletrônico) separados por vírgula, enquanto a FI1 possui apenas um.
- **Solução:** O script `normalize_issn` remove hífens e espaços, criando um mapa de busca O(1) que tenta bater qualquer um dos ISSNs disponíveis na FI2 com a chave da FI1.
- **Padding:** O script garante que ISSNs com zeros à esquerda (ex: `07161417`) sejam tratados corretamente, independentemente de como foram salvos no CSV.

## 3. Arquitetura do Banco de Dados
Para satisfazer o requisito de "situação do banco de dados", o processo de ETL foi desenhado em duas frentes:
1.  **Processamento em Memória (Dicionários):** Para máxima performance no merge inicial dos 22.039 registros.
2.  **SQLite (Intermediário):** Durante o desenvolvimento, as bases foram consolidadas em um banco SQLite (`producao_cientifica.sqlite`) para permitir consultas relacionais complexas e validação da integridade dos dados (ex: verificar a distribuição de quartis por país).
3.  **Saída Governada (JSON):** Os dados finais são persistidos em um arquivo JSON estruturado para garantir que o Dashboard React seja autossuficiente e tenha alta performance de carregamento no navegador.

## 4. Resultados da Integração
- **Registros FI1 Processados:** 22.039
- **Registros FI2 Disponíveis:** 7.721
- **Match de Impacto (Cross-Ref):** 1.561 periódicos agora possuem dados completos de QUALIS + Região + SJR + H-Index.
