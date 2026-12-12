# Autonomous AI Pipeline

**Daraja:** Senior / Production  
**Maqsad:** AI tizimini kuzatiladigan, o‘lchanadigan va o‘zgarishlarni avtomatik tekshiradigan production platformaga aylantirish.

## Stack

- Langfuse yoki Arize Phoenix, OpenTelemetry
- Prometheus va Grafana
- pytest eval runner
- Docker Compose, GitHub Actions CI/CD
- PostgreSQL, Redis va avvalgi RAG yoki agent loyihasi

## Qanday quriladi

1. Avval frameworksiz agent loop yozing: tool registry, state, qadam limiti, timeout, fallback va human approval.
2. Har bir requestga `trace_id` bering. Tool, retrieval, prompt, LLM, token va latency spanlarini bitta trace ostida yozing.
3. 40–100 ta golden savol-javob dataset tuzing. Expected answer, source va permission metadata’larini saqlang.
4. CI’da oddiy deterministic tekshiruvlar va rubric asosidagi `LLM-as-judge` bahosini hisoblang. Threshold’dan past natijada build to‘xtasin.
5. 👍/👎 feedback’ni yozing. Yomon baholangan so‘rovni review queue’ga va keyingi eval case’ga aylantiring.
6. Error rate, latency, quality score va daily cost uchun Prometheus metric va Grafana dashboard yarating.
7. Sifat pasaysa, xato yoki xarajat oshsa alert yuboring; secrets, retry, rollback va audit logni CI/CD’da tekshiring.

## Portfolio uchun yakun

Dashboard screenshotlari, trace misoli, eval report va CI run linkini README’ga qo‘shing. “Prompt yaxshilandi” o‘rniga oldingi va yangi accuracy, latency hamda cost raqamlarini ko‘rsating.

## Tekshiruv

- bitta trace butun request oqimini ko‘rsatadi;
- eval threshold’lari merge’ni himoya qiladi;
- feedback yangi test case bo‘la oladi;
- alertlar ishlaydigan kanalga keladi;
- fallback va rollback sinovdan o‘tgan.
