# Multi-Tenant Hybrid RAG Qidiruv Tizimi

**Daraja:** Middle / RAG  
**Maqsad:** Bir nechta kompaniyaning hujjatlarini izolyatsiya qilib, xodimga faqat ruxsat berilgan manbalar asosida javob berish.

## Stack

- FastAPI, PostgreSQL, `pgvector` va `tsvector` Full-Text Search
- Redis va Celery yoki RabbitMQ
- Embedding modeli va Cohere Rerank yoki BGE reranker
- PyMuPDF, Markdown parser, Docker Compose

## Qanday quriladi

1. Tenant, user, role, document, chunk va permission jadvallarini migration bilan yarating.
2. Fayl yuklash endpointi faqat metadata saqlasin va ingestion job’ini navbatga qo‘ysin.
3. Worker semantic yoki Markdown chunking qilsin, embedding yaratsin va `pgvector` hamda `tsvector` ustunlarini to‘ldirsin.
4. Qidiruvda `tenant_id` va role filterini SQL darajasida qo‘llang. Begona chunk modelga yuborilmasin.
5. Vector Search va keyword FTS’dan top-20 natijani birlashtirib, reranker bilan top-5 ga tushiring.
6. LLM promptida manbalar, sahifa raqami va “Hujjatlarda bu haqda ma’lumot yo‘q” qoidasi bo‘lsin.
7. Javobga hujjat nomi, sahifa va chunk citation’larini qo‘shing. Ingestion retry va duplicate fayllarni boshqaring.
8. Kamida 50 ta savol uchun golden retrieval dataset yarating; `recall@5` va `MRR`ni o‘lchang.

## Portfolio uchun yakun

Ikki tenant bir xil savol berganda ma’lumotlar aralashmasligini test bilan isbotlang. README’da ingestion sequence, hybrid query, permission filter, citation namunasi, `recall@5` va `MRR` natijasi bo‘lsin.

## Tekshiruv

- worker API’ni bloklamaydi;
- tenant isolation integration test bilan tasdiqlanadi;
- keyword va vector qidiruv birga ishlaydi;
- top-5 natija reranker orqali tanlanadi;
- manbasiz javob qaytarilmaydi.
