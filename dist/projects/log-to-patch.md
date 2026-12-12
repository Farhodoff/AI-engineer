# Log-to-Patch: Autonomous Incident & Root-Cause Engine

**Daraja:** Junior+ / Nostandart API va real-time workflow  
**Maqsad:** Sentry yoki Docker/Nginx logidan kelgan xatoni GitHub commit diff’i bilan solishtirib, root cause va tayyor patch taklifini chiqarish.

## Stack

- FastAPI webhook API
- Redis deduplication va rate limit uchun
- Sentry yoki Docker/Nginx log source
- GitHub API, `GitPython` va Pydantic patch schema
- Telegram yoki Slack interactive notification

## Qanday quriladi

1. Sentry yoki log collector webhook’ini qabul qiling, signature va event timestamp’ni tekshiring.
2. Stack trace, service, route va release ma’lumotlaridan deterministic fingerprint yarating.
3. Fingerprint’larni Redis’da TTL bilan guruhlang. Bir xil xato uchun faqat bitta LLM job ishlasin.
4. GitHub API orqali release’dan keyingi commitlar va tegishli fayllarning diff’ini oling.
5. Severity’ni `Critical`, `Warning` yoki `Noise` sifatida ajrating.
6. Root cause, evidence, affected files va patch hunks’ni Pydantic schema orqali generatsiya qiling.
7. Patch’ni vaqtinchalik branchda `git apply --check` va testlar bilan tekshiring.
8. Natijani Telegram yoki Slack’ka yuboring. Odam approve qilgandagina draft PR yarating; patch hech qachon avtomatik merge yoki production’ga apply qilinmaydi.
9. Har bir incident uchun processing time, token usage, dedup count va resolution status’ni saqlang.

## Portfolio uchun WOW natija

Kamida 10 ta sun’iy xato uchun nechta patch `git apply --check` va testlardan o‘tganini README jadvalida ko‘rsating. Katta benchmarkda deduplication, token tejalishi va root-cause latency’ni ham yozing.

## Tekshiruv

- signature tekshiriladi va replay event rad etiladi;
- deduplication bir xil xatoni bir marta tahlil qiladi;
- root cause evidence bilan bog‘langan;
- patch schema va testlar mavjud;
- Telegram yoki Slack action’lari audit logga yoziladi.
