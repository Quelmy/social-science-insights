#!/usr/bin/env python3
import csv
import json
import re
from collections import defaultdict
from pathlib import Path

DATA_DIR = Path(__file__).parent / "src" / "data"
OUT_JSON = DATA_DIR / "dashboardData.json"
FI1_CSV = DATA_DIR / "artigos_fi1.csv"
FI2_CSV = DATA_DIR / "artigos_fi2.csv"

def clean_float(val):
    if not val: return 0.0
    try: return float(str(val).replace(",", ".").strip())
    except: return 0.0

def clean_int(val):
    if not val: return 0
    try: return int(re.sub(r'[^\d]', '', str(val)))
    except:
        try: return int(float(str(val).replace(",", ".").strip()))
        except: return 0

def normalize_issn(issn):
    if not issn: return ""
    return re.sub(r'[^\dXx]', '', str(issn))

def main():
    print("Iniciando ETL otimizado...")
    
    # 1. Carregar FI2 em um dicionário
    fi2_map = {}
    with open(FI2_CSV, encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for r in reader:
            issns = r.get("Issn", "").split(",")
            for issn in issns:
                norm = normalize_issn(issn)
                if norm:
                    fi2_map[norm] = r

    # 2. Processar FI1 e fazer o Join
    all_data = []
    with open(FI1_CSV, encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for r in reader:
            issn_orig = r.get("ISSN", "")
            norm = normalize_issn(issn_orig)
            f2 = fi2_map.get(norm, {})
            
            sjr_fi1 = clean_float(r.get("FI (SJR)", 0))
            h_fi1 = clean_int(r.get("H-index", 0))
            cit_avg = clean_float(r.get("Citações (média)", 0))
            
            sjr = clean_float(f2.get("SJR", sjr_fi1))
            h_index = clean_int(f2.get("H index", h_fi1))
            
            all_data.append({
                "issn": issn_orig,
                "journal": r.get("PERIÓDICO", ""),
                "qualis": r.get("QUALIS", ""),
                "sjr": sjr,
                "hIndex": h_index,
                "avgCitations": cit_avg,
                "quartile": f2.get("SJR Best Quartile", ""),
                "country": f2.get("Country", ""),
                "region": f2.get("Region", ""),
                "areas": f2.get("Areas", ""),
                "categories": f2.get("Categories", "")
            })

    print(f"Processados {len(all_data)} registros.")

    # 3. Agregações
    QUALIS_ORDER = ["A1", "A2", "A3", "A4", "B1", "B2", "B3", "B4", "C", "NP"]
    q_counts = defaultdict(int)
    q_metrics_sum = defaultdict(lambda: {"sjr": 0.0, "cit": 0.0, "count": 0})
    reg_stats = defaultdict(lambda: {"count": 0, "sjr": 0.0, "h": 0})
    country_stats = defaultdict(lambda: {"count": 0, "sjr": 0.0, "region": ""})
    area_counts = defaultdict(int)
    area_q1_counts = defaultdict(int)
    
    for d in all_data:
        q = d['qualis']
        q_counts[q] += 1
        q_metrics_sum[q]["sjr"] += d['sjr']
        q_metrics_sum[q]["cit"] += d['avgCitations']
        q_metrics_sum[q]["count"] += 1
        
        if d['region']:
            reg_stats[d['region']]["count"] += 1
            reg_stats[d['region']]["sjr"] += d['sjr']
            reg_stats[d['region']]["h"] += d['hIndex']
        if d['country']:
            country_stats[d['country']]["count"] += 1
            country_stats[d['country']]["sjr"] += d['sjr']
            country_stats[d['country']]["region"] = d['region']
            
        if d['areas']:
            for a in d['areas'].split(";"):
                area = a.strip()
                if area:
                    area_counts[area] += 1
                    if d['quartile'] == 'Q1':
                        area_q1_counts[area] += 1

    # Formatando saídas
    qualis_dist = [{"qualis": q, "count": q_counts[q]} for q in QUALIS_ORDER if q in q_counts]
    
    qualis_metrics = []
    for q in QUALIS_ORDER:
        if q_metrics_sum[q]["count"] > 0:
            cnt = q_metrics_sum[q]["count"]
            qualis_metrics.append({
                "qualis": q,
                "avgSJR": round(q_metrics_sum[q]["sjr"] / cnt, 3),
                "avgCitations": round(q_metrics_sum[q]["cit"] / cnt, 2)
            })

    kpis = {
        "totalArticles": len(all_data),
        "avgCitations": round(sum(d['avgCitations'] for d in all_data) / len(all_data), 2) if all_data else 0,
        "pctQ1": round(sum(1 for d in all_data if d['quartile'] == 'Q1') / len(all_data) * 100, 1) if all_data else 0,
        "matchRate": round(sum(1 for d in all_data if d['country']) / len(all_data) * 100, 1) if all_data else 0
    }

    region_data = [
        {"region": k, "count": v["count"], "avgSJR": round(v["sjr"]/v["count"], 3), "avgHIndex": round(v["h"]/v["count"], 1)}
        for k, v in reg_stats.items()
    ]
    
    country_data = sorted([
        {"country": k, "count": v["count"], "avgSJR": round(v["sjr"]/v["count"], 3), "region": v["region"]}
        for k, v in country_stats.items()
    ], key=lambda x: x["count"], reverse=True)[:50]

    categories_dist = sorted([{"category": k, "count": v} for k, v in area_counts.items()], key=lambda x: -x["count"])[:12]
    categories_q1_dist = sorted([{"category": k, "count": v} for k, v in area_q1_counts.items()], key=lambda x: -x["count"])[:12]

    # Benchmark
    br_data = [d for d in all_data if d['country'] == 'Brazil']
    intl_data = [d for d in all_data if d['country'] and d['country'] != 'Brazil']
    
    def get_bench(subset):
        count = len(subset)
        if not count: return {"count": 0, "avgSJR": 0, "avgHIndex": 0, "avgCitations": 0, "quartileDistribution": {"Q1": 0, "Q2": 0, "Q3": 0, "Q4": 0}}
        q_dist = {"Q1": 0, "Q2": 0, "Q3": 0, "Q4": 0}
        for x in subset:
            if x['quartile'] in q_dist: q_dist[x['quartile']] += 1
        return {
            "count": count,
            "avgSJR": round(sum(x['sjr'] for x in subset) / count, 3),
            "avgHIndex": round(sum(x['hIndex'] for x in subset) / count, 1),
            "avgCitations": round(sum(x['avgCitations'] for x in subset) / count, 2),
            "quartileDistribution": q_dist
        }

    benchmark = {"brazil": get_bench(br_data), "international": get_bench(intl_data)}

    # Top 10
    top10 = sorted(all_data, key=lambda x: x["sjr"], reverse=True)[:10]

    # Final JSON
    final_output = {
        "kpis": kpis,
        "qualisDistribution": qualis_dist,
        "qualisMetrics": qualis_metrics,
        "scatterData": [d for d in all_data if d['sjr'] > 0 and d['region']], 
        "top10BySJR": top10,
        "regionData": region_data,
        "countryData": country_data,
        "benchmark": benchmark,
        "categoriesDistribution": categories_dist,
        "categoriesQ1Distribution": categories_q1_dist
    }

    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(final_output, f, ensure_ascii=False, indent=2)
    print(f"JSON gerado com sucesso em {OUT_JSON}")

if __name__ == "__main__":
    main()
