# Live Code & PR Security Auditor

**Daraja:** Junior+ / Kuchli poydevor  
**Maqsad:** GitHub Pull Request ochilganda kodni real vaqtda tahlil qilish, xavfsizlik muammolarini topish va PR’ga structured inline izoh qoldirish.

## Stack

- FastAPI va GitHub Webhooks
- SSE (Server-Sent Events)
- Pydantic Structured Output
- Redis rate limit va idempotency uchun
- `google-genai` yoki `openai` rasmiy SDK

## Qanday quriladi

1. GitHub App yoki webhook endpoint yarating. Faqat `pull_request.opened` va `synchronize` eventlarini qabul qiling.
2. Webhook signature’ni tekshiring, event ID’ni Redis’da saqlang va duplicate eventni qayta ishlamang.
3. GitHub API’dan PR diff’ini oling va katta diff’ni fayl hamda chunk bo‘yicha tahlil qiling.
4. Finding schema yarating: severity, file, line, category, explanation va suggested_fix.
5. LLM javobini Pydantic bilan validate qiling. Xato JSON uchun auto-retry va schema fallback qo‘shing.
6. Tahlil progressini SSE orqali browserga uzating.
7. Validated finding’larni GitHub Review API orqali inline comment sifatida joylang.
8. Token, taxminiy narx, TTFT va umumiy latency’ni har bir PR uchun log qiling.

## Portfolio uchun WOW natija

README’da valid JSON ulushi, o‘rtacha tahlil vaqti, bitta PR narxi hamda 20 ta test PR’dagi false-positive foizini ko‘rsating. SQL injection, secret leak va authentication bypass uchun test PR’lar yarating.

## Tekshiruv

- webhook signature tekshiriladi;
- duplicate event bir marta ishlanadi;
- SSE oqimi uzilsa client qayta ulanadi;
- inline comment faqat valid finding uchun yaratiladi;
- rate limit va xarajat loglari mavjud.
