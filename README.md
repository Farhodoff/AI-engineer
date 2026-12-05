# AI Engineer Roadmap

Backend-focused AI Engineer bo‘lish uchun bosqichma-bosqich o‘quv yo‘li, texnologik stack, amaliy loyihalar va saralangan resurslar jamlangan interaktiv veb-sayt.

Bu roadmap modelni noldan yaratadigan AI researcher uchun emas. U **Python backend yaratish, LLM modellarini API orqali ulash, RAG tizimlari qurish va AI servislarini production muhitida boshqarish**ni o‘rganmoqchi bo‘lgan dasturchilar uchun mo‘ljallangan.

## Asosiy maqsad

Roadmap yakunida quyidagi ishlarni mustaqil bajara olish:

- Python va FastAPI yordamida production REST API yaratish;
- PostgreSQL, Redis va background task’lar bilan ishlash;
- Docker orqali servislarni container qilish va deploy qilish;
- LLM API, structured output va tool calling’ni backendga integratsiya qilish;
- embedding va vector search yordamida RAG tizimi qurish;
- AI javoblarini baholash, monitoring qilish va himoyalash;
- ishga topshirish uchun uchta kuchli portfolio loyihasi tayyorlash.

## Nimalar o‘rganiladi?

### Stage 1 — Python va dasturlash poydevori

- Python sintaksisi va ma’lumot turlari;
- function, OOP, exception handling va modules;
- type hints, iterator, generator va decorator;
- `async/await` va concurrency asoslari;
- Git, GitHub, terminal va Linux;
- `pytest`, debugging va clean code.

**Amaliy loyiha:** JSON yoki SQLite bilan ishlaydigan CLI Task Manager.

### Stage 2 — Backend core

- HTTP, REST API va status code’lar;
- FastAPI routing, validation va dependency injection;
- Pydantic, SQLAlchemy va Alembic;
- PostgreSQL, relationship, JOIN, index va transaction;
- JWT, OAuth2 va role-based authorization;
- unit hamda integration testlar.

**Amaliy loyiha:** authentication, role, CRUD, pagination va testlarga ega REST API.

### Stage 3 — Production backend

- Docker, Docker Compose va environment variables;
- Redis cache, session va rate limiting;
- Celery yoki Dramatiq orqali background job’lar;
- retry, timeout, logging va health check;
- GitHub Actions orqali CI/CD;
- AWS EC2, RDS, S3, IAM va CloudWatch asoslari.

**Amaliy loyiha:** fayllarni background worker orqali qayta ishlaydigan Document Processing Service.

### Stage 4 — AI va Machine Learning asoslari

- train, validation va test dataset farqi;
- classification, regression va overfitting;
- precision, recall va F1 metrikalari;
- vector, embedding va cosine similarity;
- NumPy, Pandas va scikit-learn;
- model inference, latency va throughput;
- transformer va neural network’larning umumiy ishlashi.

Bu bosqichda maqsad modelni noldan yaratish emas, balki uning natijasini tushunish va backendga to‘g‘ri integratsiya qilishdir.

### Stage 5 — LLM Engineering

- token, context window va hallucination;
- prompt engineering va few-shot prompting;
- structured output va JSON schema;
- tool/function calling;
- streaming response;
- async LLM API integratsiyasi;
- retry, rate limit va model fallback;
- token xarajati va usage monitoring;
- prompt injection va guardrail asoslari.

**Amaliy natija:** framework’ga qaram bo‘lmagan LLM backend va tool ishlata oladigan AI agent.

### Stage 6 — RAG tizimlari

- document loading va text cleaning;
- chunking va metadata;
- embedding va vector database;
- PostgreSQL + `pgvector`;
- semantic va hybrid search;
- reranking va query rewriting;
- relevant context yig‘ish;
- manbali javob qaytarish;
- retrieval evaluation va access control.

**Amaliy loyiha:** PDF/DOCX yuklash, manba ko‘rsatish, streaming va permission’larga ega AI Knowledge Base.

### Stage 7 — Evaluation, security va observability

- AI output evaluation va test dataset;
- regression testing va prompt versioning;
- prompt injection himoyasi;
- PII va maxfiy ma’lumotlar xavfsizligi;
- structured logging va distributed tracing;
- OpenTelemetry, Sentry va Prometheus;
- cost va latency monitoring;
- Langfuse yoki Arize Phoenix bilan AI observability.

**Amaliy natija:** kuzatiladigan, baholanadigan va xavfsiz production AI tizimi.

## Bilim darajalari

Har bir mavzu o‘rganish chuqurligiga qarab to‘rt darajaga ajratilgan:

| Daraja | Talab |
| --- | --- |
| **A — chuqur bilish shart** | Mustaqil yozish, debugging qilish va tushuntira olish |
| **B — core** | Amaliy loyihada bemalol ishlata olish |
| **C — bilish yetarli** | Dokumentatsiya yordamida qo‘llay olish |
| **D — bilsa yaxshi** | Katta loyihalar va ishga kirishda qo‘shimcha ustunlik |

## Asosiy texnologik stack

| Yo‘nalish | Texnologiyalar |
| --- | --- |
| Dasturlash tili | Python |
| Backend | FastAPI, Pydantic |
| Database | PostgreSQL, SQLAlchemy, Alembic |
| Vector search | pgvector |
| Cache va queue | Redis, Celery yoki Dramatiq |
| AI | LLM API, Hugging Face, LangChain yoki LlamaIndex |
| Testing | Pytest, HTTPX |
| Infrastructure | Docker, GitHub Actions, AWS |
| Monitoring | OpenTelemetry, Sentry, Prometheus, Langfuse |

## Veb-sayt imkoniyatlari

- barcha 7 ta stage uchun tezkor navigatsiya;
- texnologiya yoki mavzu bo‘yicha qidiruv;
- dark va light rejim;
- PWA sifatida kompyuter yoki telefonga o‘rnatish;
- service worker orqali asosiy kontentdan offline foydalanish;
- ko‘rilgan stage’larni eslab qoluvchi progress;
- telefon, planshet va kompyuter uchun responsive dizayn;
- video, sayt va kitoblar uchun saralangan URL resurslar;
- framework va npm dependency’siz ishlaydigan static sayt.

## Loyihani ishga tushirish

Repository’ni clone qiling:

```bash
git clone https://github.com/Farhodoff/AI-engineer.git
cd AI-engineer/dist
```

Static serverni ishga tushiring:

```bash
python3 -m http.server 4173
```

Brauzerda quyidagi manzilni oching:

```text
http://localhost:4173
```

Loyiha uchun `npm install` yoki build jarayoni talab qilinmaydi.

## Loyiha tuzilmasi

```text
AI-engineer/
├── README.md
├── ai.md
├── scripts/
│   └── generate-pwa-icons.js
├── dist/
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   ├── content.md
│   ├── manifest.webmanifest
│   ├── sw.js
│   └── icons/
└── .openai/
    └── hosting.json
```

- `ai.md` — to‘liq roadmap va o‘rganish resurslari;
- `dist/content.md` — saytda ko‘rsatiladigan roadmap mazmuni;
- `dist/index.html` — sahifa strukturasi;
- `dist/styles.css` — responsive dizayn;
- `dist/app.js` — Markdown renderer, qidiruv, navigatsiya, theme va progress;
- `.openai/hosting.json` — hosting konfiguratsiyasi.

## Minimal portfolio

Roadmap davomida quyidagi uchta asosiy loyiha yaratiladi:

1. **Production REST API** — FastAPI, PostgreSQL, Redis, JWT, test va Docker.
2. **RAG Knowledge Base** — file upload, pgvector, citations, streaming va permission.
3. **AI Agent Backend** — tool calling, structured output, background job, tracing va evals.

Har bir portfolio loyihasida README, testlar, API dokumentatsiyasi, migration, logging, error handling va deploy qilingan demo bo‘lishi tavsiya etiladi.

## Tavsiya etilgan o‘rganish usuli

> **30% nazariya, 70% kod va amaliy loyiha.**

Bir vaqtning o‘zida barcha framework’larni o‘rganishga urinmang. Avval Python, FastAPI, PostgreSQL va Docker’ni mustahkamlang. Shundan keyin LLM API, RAG, evaluation va monitoring bosqichlariga o‘ting.

Batafsil mavzular, kitoblar, video kurslar va saytlar [ai.md](./ai.md) faylida mavjud.

## Muallif

GitHub: [Farhodoff](https://github.com/Farhodoff)
# AI-engineer
