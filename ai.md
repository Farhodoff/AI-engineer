# Backend-focused AI Engineer kim?

Bu yo‘nalishdagi muhandis:

- backend servislar yaratadi;
- LLM/AI modellarini API orqali ulaydi;
- RAG, embedding, agent va tool calling tizimlarini quradi;
- tizimni deploy, monitor va optimallashtiradi;
- odatda modelni noldan o‘qitmaydi, balki tayyor modellar asosida production mahsulot yaratadi.

Eng maqbul asosiy stack:

> **Python + FastAPI + PostgreSQL + Redis + Docker + AWS + LLM API**

---

# Bilim darajalari

| Daraja | Ma’nosi |
|---|---|
| **A — chuqur bilish shart** | Mustaqil yozish, debugging va tushuntirish kerak |
| **B — core** | Amaliy loyihada bemalol ishlata olish kerak |
| **C — bilish yetarli** | Dokumentatsiya yordamida qo‘llay olish |
| **D — bilsa yaxshi** | Ishga kirishda yoki katta loyihalarda ustunlik beradi |

---

# Stage 1 — Python va dasturlash poydevori

## A — chuqur bilish shart

- [Python sintaksisi](./topic.html?topic=python-syntax)
- [`list`, `dict`, `set`, `tuple`](./topic.html?topic=python-collections)
- [function, scope, argumentlar](./topic.html?topic=python-functions)
- [OOP: class, inheritance, composition](./topic.html?topic=python-oop)
- [exception handling](./topic.html?topic=python-exceptions)
- [modules va packages](./topic.html?topic=python-modules-packages)
- [file va JSON bilan ishlash](./topic.html?topic=python-files-json)
- [type hints](./topic.html?topic=python-type-hints)
- [iterator, generator](./topic.html?topic=python-iterators-generators)
- [decorator](./topic.html?topic=python-decorators)
- [context manager](./topic.html?topic=python-context-managers)
- **CPU-bound va I/O-bound** — vaqt asosan hisoblashga ketadimi yoki tarmoq, disk va ma’lumotlar bazasidan javob kutishgami?
- **Concurrency va parallelism** — bir nechta vazifani navbatlab yuritish va bir vaqtda bajarish farqi.
- **AsyncIO** — `async def` va `await` bilan coroutine yozish, event loop vazifalarni qanday boshqarishini tushunish, `asyncio.create_task()` bilan task rejalashtirish va `asyncio.gather()` bilan natijalarni kutish.
- **Blocking va non-blocking I/O** — sinxron chaqiruv event loop’ni to‘sib qo‘yishi mumkin. Async HTTP so‘rovlari va async ma’lumotlar bazasi drayveri bilan I/O kutayotgan paytda boshqa task’lar ishlashda davom etadi.
- clean code
- Git va GitHub
- terminal/Linux asoslari

## B — core

- **DSA asoslari** — massiv/list, hash map/dict, set, stack, queue, ikki pointer, sliding window, binary search va rekursiya; vaqt va xotira murakkabligini `Big O` bilan tahlil qilish.
- `venv`
- `pip`
- `pyproject.toml`
- environment variables
- logging
- debugging
- `pytest`
- unit test va integration test
- HTTP qanday ishlashi
- JSON serialization

## C — bilish yetarli

- **GIL (Global Interpreter Lock)** — GIL yoqilgan CPython’da bir interpreter ichida bir vaqtda faqat bitta thread Python baytkodini bajaradi.
- **Threading va multiprocessing** — bloklovchi I/O bilan ishlashda `threading`, CPU-heavy Python hisoblarini bir nechta yadroga taqsimlashda `multiprocessing` qachon mos kelishini bilish.
- **Python memory management** — obyektlarga havolalar, CPython’da reference counting va siklik havolalarni garbage collector orqali tozalash.
- **Profiling va benchmarking** — `cProfile` bilan vaqt qayerga ketayotganini aniqlash, `timeit` bilan kichik kod bo‘laklarini bir xil sharoitda takroriy o‘lchash.
- **Packaging** — loyiha metama’lumotlari va bog‘liqliklarini belgilash, `wheel` va `sdist` yaratish, tayyor paketni toza virtual muhitda o‘rnatib tekshirish.

## D — bilsa yaxshi

- Go yoki TypeScript
- Bash scripting
- design patternlar

### Stage yakunidagi loyiha

CLI Task Manager:

- task qo‘shish;
- o‘chirish;
- JSON yoki SQLite’da saqlash;
- test yozish;
- GitHub’ga joylash.

---

# Stage 2 — Backend core

## A — chuqur bilish shart

### HTTP va API

- TCP/IP asoslari: IP, port, socket va client-server aloqa
- DNS: domen nomi IP manzilga qanday aylanishi
- TCP connection, TLS/HTTPS va HTTP request yo‘li
- HTTP methodlar: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`
- status code’lar
- headers, cookies
- request/response
- REST API design
- pagination, filtering, sorting
- API versioning
- idempotency
- error handling
- authentication va authorization farqi

### FastAPI

- routing
- dependency injection
- request validation
- response models
- middleware
- exception handlers
- async endpointlar
- background tasklar
- OpenAPI/Swagger

FastAPI Pydantic orqali ma’lumotlarni tekshiradi va Starlette asosida async backend imkoniyatlarini beradi.

### PostgreSQL va SQL

- `SELECT`, `INSERT`, `UPDATE`, `DELETE`
- `JOIN`
- relationship
- primary key va foreign key
- index
- transaction
- normalization
- query optimization
- `EXPLAIN`
- connection pooling
- database migration

## B — core

- Pydantic
- SQLAlchemy
- Alembic
- JWT
- OAuth2 asoslari
- role-based access control
- password hashing
- CORS
- rate limiting
- API testlash

## C — bilish yetarli

- WebSocket
- Server-Sent Events
- file upload
- email yuborish
- object storage
- webhook
- GraphQL tushunchasi

## D — bilsa yaxshi

- Django va Django REST Framework
- gRPC
- event-driven architecture
- Domain-Driven Design

### Tavsiya qilinadigan stack

```text
Python
FastAPI
Pydantic
SQLAlchemy
Alembic
PostgreSQL
Pytest
HTTPX
```

### Stage yakunidagi loyiha

Auth + CRUD REST API:

- registration/login;
- JWT authentication;
- user role’lari;
- CRUD;
- PostgreSQL;
- migration;
- validation;
- pagination;
- unit va integration testlar.

---

# Stage 3 — Production backend

## A — chuqur bilish shart

- Dockerfile
- Docker image va container
- Docker Compose
- environment variables
- secrets bilan ishlash
- application logging
- health check
- retry va timeout
- caching
- API security
- deployment jarayoni

Docker yordamida ilova va uning dependency’larini izolyatsiyalangan container sifatida ishga tushirish mumkin.

## B — core

- **System design asoslari** — cache, queue, load balancing, horizontal scaling, database replication va bottlenecklarni aniqlash.

### Redis

- caching
- session storage
- TTL
- rate limiting
- distributed lock tushunchasi

### Background jobs

- Celery yoki Dramatiq
- Redis/RabbitMQ
- task queue
- retry
- scheduled jobs
- dead-letter queue tushunchasi

### CI/CD

- GitHub Actions
- lint
- tests
- Docker build
- automated deployment

## C — bilish yetarli

- Nginx
- reverse proxy
- load balancer
- AWS EC2
- AWS RDS
- AWS S3
- AWS IAM
- AWS CloudWatch

## D — bilsa yaxshi

- Kubernetes
- Terraform
- Kafka
- distributed systems
- service mesh

### Stage yakunidagi loyiha

Document Processing Service:

1. foydalanuvchi fayl yuklaydi;
2. fayl S3 yoki local storage’da saqlanadi;
3. background worker uni qayta ishlaydi;
4. holat PostgreSQL’da saqlanadi;
5. Redis orqali status cache qilinadi;
6. loyiha Docker orqali deploy qilinadi.

---

# Stage 4 — AI va Machine Learning asoslari

Backend AI Engineer uchun barcha matematikani professor darajasida bilish shart emas. Lekin modelning natijasini to‘g‘ri baholash uchun asoslarni tushunish kerak.

## A — chuqur bilish shart

- train, validation, test farqi
- overfitting va underfitting
- classification va regression
- feature va label
- precision, recall, F1
- cosine similarity
- vector va embedding tushunchasi
- model inference
- batch processing
- latency va throughput
- AI natijasi deterministic emasligi

## B — core

- NumPy
- Pandas
- scikit-learn
- Jupyter Notebook
- data cleaning
- basic visualization
- model evaluation

## C — bilish yetarli

- linear algebra asoslari
- probability va statistics
- gradient descent
- neural network qanday ishlashi
- transformer arxitekturasining umumiy ishlashi

## D — bilsa yaxshi

- PyTorch
- model training
- GPU/CUDA
- fine-tuning
- LoRA/QLoRA

### Muhim chegara

Backend-focused AI Engineer uchun:

- `scikit-learn` — ishlata olish kerak;
- `PyTorch` — tushunish foydali;
- modelni noldan o‘qitish — ko‘pincha shart emas;
- modelni backendga integratsiya qilish — chuqur talab qilinadi.

### Stage yakunidagi loyiha

Predictive Model API:

1. foydalanuvchi CSV fayl yuklaydi;
2. Pandas bilan ma’lumot tozalanadi va train/test qismlarga bo‘linadi;
3. scikit-learn modeli o‘qitilib, versiyasi saqlanadi;
4. `/predict` endpoint yangi ma’lumot uchun bashorat qaytaradi;
5. precision, recall va F1 hisoboti API hamda README’da ko‘rsatiladi.

---

# Stage 5 — LLM Engineering

Bu eng muhim AI bosqichidir.

## A — chuqur bilish shart

### LLM asoslari

- token
- context window
- system/user message
- temperature
- hallucination
- structured output
- tool/function calling
- streaming
- prompt injection
- token va API xarajatlari
- rate limit
- timeout va retry
- model fallback

### Prompt engineering

- aniq instruction yozish
- context ajratish
- few-shot misollar
- JSON schema
- prompt versioning
- output validation
- promptlarni testlash

### LLM API integration

- async API call
- streaming response
- structured JSON response
- error handling
- retry/backoff
- logging
- usage va cost tracking

### AI agentlar

- framework’siz agent loop yozish
- model qarori → tool chaqiruvi → tool natijasi → keyingi qaror oqimi
- tool chaining va tool xatolarini boshqarish
- short-term state va persistent state
- maksimal qadam va token/xarajat limiti
- timeout, retry, fallback va loopdan xavfsiz chiqish
- human-in-the-loop: xavfli amal oldidan odam tasdig‘i

Hozirgi LLM API’larda structured output, tool calling, embeddings, agentlar va eval tizimlari asosiy production imkoniyatlar hisoblanadi.

## B — core

- OpenAI API yoki boshqa model provider
- Hugging Face asoslari
- LangChain yoki LlamaIndex’dan bittasi
- prompt template
- conversation history
- tool calling
- guardrail
- output parser
- semantic caching
- prompt caching
- token optimizatsiyasi: promptni qisqartirish, kontekstni tanlash va model routing
- **Model Context Protocol (MCP)** — server, client, tools, resources va prompts tushunchalari

## C — bilish yetarli

- multi-agent tushunchasi
- local LLM
- Ollama
- model routing
- multimodal model
- speech-to-text

## D — bilsa yaxshi

- fine-tuning
- model quantization
- vLLM
- self-hosted inference
- GPU serving
- advanced agent orchestration

### Muhim tavsiya

Avval LLM API’ni framework’siz, oddiy Python bilan o‘rganing. Keyin LangChain yoki LlamaIndex ishlating. Framework ichida nima bo‘layotganini tushunmasdan faqat chain yig‘ish yetarli emas.

### Stage yakunidagi loyiha

Receipt-to-JSON API:

1. chek rasmi yoki matnini qabul qiladi;
2. LLM structured output orqali mahsulot, soni, narxi va jami summani ajratadi;
3. natija Pydantic schema bilan tekshiriladi;
4. hisoblangan jami chekdagi jami bilan solishtiriladi;
5. noto‘g‘ri JSON yoki vaqtinchalik API xatosida cheklangan retry ishlaydi;
6. validatsiyadan o‘tmagan natija foydalanuvchiga ishonchli xato sifatida qaytariladi.

---

# Stage 6 — RAG tizimlari

## A — chuqur bilish shart

- embedding
- vector similarity
- document loading
- text cleaning
- chunking
- metadata
- indexing
- retrieval
- context construction
- citation/source qaytarish
- hallucinationni kamaytirish
- retrieval evaluation
- retrieval eval metrikalari: `recall@k`, `precision@k` va `MRR`
- golden savol–hujjat datasetini yaratish

RAG oqimi:

```mermaid
flowchart TD
    A["Fayl yoki ma’lumot"] --> B["Tozalash va chunking"]
    B --> C["Embedding"]
    C --> D["Vector bazaga saqlash"]
    E["Foydalanuvchi savoli"] --> F["Relevant chunklarni topish"]
    D --> F
    F --> G["LLM uchun kontekst"]
    G --> H["Javob va manbalar"]
```

## B — core

- `pgvector`
- PostgreSQL full-text search
- hybrid search
- reranking
- query rewriting
- access control
- duplicate detection
- incremental indexing

## C — bilish yetarli

- Qdrant
- Pinecone
- Weaviate
- Elasticsearch/OpenSearch
- parent-child retrieval
- multi-query retrieval

## D — bilsa yaxshi

- knowledge graph
- GraphRAG
- multimodal RAG
- advanced reranker
- distributed vector search

### Qaysi vector database’dan boshlash kerak?

Birinchi tanlov:

> **PostgreSQL + pgvector**

Sababi bitta tizimda oddiy ma’lumot, metadata va embeddinglarni boshqarish mumkin. Katta ehtiyoj paydo bo‘lganda Qdrant yoki boshqa maxsus vector bazaga o‘tish mumkin.

### Stage yakunidagi loyiha

AI Knowledge Base:

- PDF/DOCX yuklash;
- background processing;
- chunking va embedding;
- pgvector’da saqlash;
- savol-javob;
- manbani ko‘rsatish;
- foydalanuvchilar bo‘yicha document permission;
- streaming response;
- feedback yig‘ish.

---

# Stage 7 — AI evaluation, security va observability

Ko‘pchilik aynan shu bosqichni tashlab ketadi. Lekin production AI Engineer’ni oddiy demo yaratuvchidan shu bilimlar ajratadi.

## A — chuqur bilish shart

- AI output evaluation
- test dataset yaratish
- regression testing
- prompt injection himoyasi
- input/output validation
- sensitive data va PII
- secret management
- authentication/authorization
- cost monitoring
- latency monitoring
- model va prompt versioning
- user feedback
- **LLM-as-judge** — rubric, reference answer va qat’iy structured score orqali javob sifatini boshqa LLM bilan baholash
- judge bias, position bias va inson bahosi bilan kalibratsiya
- **PII himoyasi** — email, telefon, pasport va boshqa maxfiy ma’lumotni aniqlash hamda maskalash
- loglarni tozalash: prompt, token, header va secretlarni raw holatda yozmaslik

## B — core

- OpenTelemetry
- Sentry
- Prometheus/Grafana asoslari
- structured logging
- tracing
- evaluation pipeline
- rate limiting
- audit log

## C — bilish yetarli

- adversarial testing
- red teaming
- data retention policy
- content moderation
- compliance asoslari

## D — bilsa yaxshi

- Arize Phoenix
- Langfuse
- MLflow
- Evidently
- model drift monitoring

### Stage yakunidagi loyiha

Observability qatlami — oldingi AI Knowledge Base loyihasiga:

- tracing;
- token cost tracking;
- eval dataset;
- automatic evaluation;
- prompt versioning;
- feedback dashboard;
- injection testlari;
- monitoring qo‘shiladi.

---

# Yakuniy texnologik stack

| Yo‘nalish | Asosiy tanlov |
|---|---|
| Til | Python |
| Backend | FastAPI |
| Validation | Pydantic |
| ORM | SQLAlchemy |
| Migration | Alembic |
| Database | PostgreSQL |
| Vector search | pgvector |
| Cache | Redis |
| Background job | Celery yoki Dramatiq |
| AI API | OpenAI yoki boshqa LLM provider |
| AI framework | LangChain yoki LlamaIndex |
| Testing | Pytest, HTTPX |
| Container | Docker, Docker Compose |
| CI/CD | GitHub Actions |
| Cloud | AWS |
| Monitoring | OpenTelemetry, Sentry, Prometheus |
| Infrastructure | Terraform — keyinroq |
| Orchestration | Kubernetes — keyinroq |

---

# O‘rganish tartibi

```mermaid
flowchart TD
    A["1. Python va Git"] --> B["2. FastAPI va PostgreSQL"]
    B --> C["3. Docker, Redis va AWS"]
    C --> D["4. ML va LLM asoslari"]
    D --> E["5. LLM API va tool calling"]
    E --> F["6. RAG va vector search"]
    F --> G["7. Evals, security va monitoring"]
```

Taxminiy reja:

| Bosqich | Vaqt | Natija |
|---|---:|---|
| Python foundation | 4–6 hafta | Toza va testlangan Python kod |
| Backend core | 6–8 hafta | To‘liq REST API |
| Production backend | 4–6 hafta | Docker va cloud deployment |
| ML/AI asoslari | 3–4 hafta | Model va metrikalarni tushunish |
| LLM engineering | 4–6 hafta | Production LLM API |
| RAG | 4–6 hafta | Manbali AI assistant |
| Evals va monitoring | 3–4 hafta | Ishonchli production tizim |

Jami: **taxminan 7–10 oy**. Agar Python va backendni allaqachon bilsangiz, **4–6 oy** ichida AI backend portfolio yig‘ish mumkin.

---

# Ishga kirish uchun minimal portfolio

Quyidagi **5 ta loyiha** portfolio uchun alohida yo‘nalish sifatida tuzilgan. Har bir nomni bosib, loyiha arxitekturasi, bosqichlari va stack yo‘riqnomasini ko‘ring.

1. [**Smart Resume & Job Matcher API — Junior / Poydevor**](./?project=resume-matcher)
   - Streaming, Structured Output, FastAPI, Pydantic va PDF parsing.

2. [**Multi-Tenant Hybrid RAG — Middle**](./?project=hybrid-rag)
   - pgvector, Full-Text Search, reranking, permission-aware filtering va citations.

3. [**Autonomous AI Pipeline — Senior / Production**](./?project=autonomous-pipeline)
   - end-to-end tracing, automated evals, feedback loop, alerting va CI/CD.

4. [**Live Code & PR Security Auditor — Junior+**](./?project=pr-security-auditor)
   - GitHub Webhook, SSE streaming, Structured Output, token va xarajat nazorati.

5. [**Log-to-Patch Incident Engine — Junior+**](./?project=log-to-patch)
   - webhook-driven incident triage, log deduplication, root cause va Git Patch.

Har bir loyihada quyidagilar bo‘lishi kerak:

- `README`: muammo, yechim, API contract va arxitektura sxemasi;
- bitta `docker compose up` buyrug‘i bilan ishga tushirish;
- `.env.example`; haqiqiy secret va API key GitHub’ga qo‘yilmaydi;
- unit, integration va security testlar;
- eval natijasi aniq raqam bilan;
- database migration, error handling va structured logging;
- 1 daqiqalik demo video yoki GIF;
- jonli demo havolasi.

### Portfolio qurish tartibi

Intervyuga eng tez tayyorlanish uchun:

1. **Smart Resume & Job Matcher API**;
2. **Multi-Tenant Hybrid RAG**;
3. **Live Code & PR Security Auditor**;
4. tajriba ortgach **Autonomous AI Pipeline**;
5. so‘ng **Log-to-Patch Incident Engine**.

Eng katta e’tiborni **Python, FastAPI, PostgreSQL, async, Docker, LLM API, RAG, testing va system design**ga qarating. LangChain, Kubernetes va fine-tuningni esa fundamental bilimlardan keyin o‘rganing.

---

# O‘rganish uchun resurslar

Quyidagi resurslarni yuqoridagi stage tartibida o‘rganish tavsiya qilinadi. Hammasini birdan ko‘rish shart emas: har bir bosqichda bitta asosiy kurs, rasmiy dokumentatsiya va amaliy loyiha yetarli.

> **Qoida:** har stage’da avval ⭐ **Asosiy** manbani tugating. Qolgan manbalarni faqat loyiha davomida kerak bo‘lganida oching. Vaqtlar dokumentatsiyani o‘qish va kichik misollarni bajarish uchun taxminiy hisoblangan.

## Stage 1 — tanlangan manbalar

| Texnologiya | Manba | Avval nimani o‘qish | Rol | Vaqt |
|---|---|---|---|---:|
| Python | [Rasmiy Python Tutorial](https://docs.python.org/3/tutorial/) | 3–9-boblar | ⭐ Asosiy | 12 soat |
| Git | [Pro Git](https://git-scm.com/book/en/v2) | 1–3-boblar: asoslar va branch | Qo‘shimcha | 8 soat |
| Linux/terminal | [Linux Journey](https://linuxjourney.com/) | Command Line, Permissions, Processes | Qo‘shimcha | 6 soat |
| uv | [uv Documentation](https://docs.astral.sh/uv/) | Getting started, Projects | Qo‘shimcha | 3 soat |
| pytest | [pytest Documentation](https://docs.pytest.org/en/stable/) | Get Started, fixtures, parametrization | Qo‘shimcha | 5 soat |
| DSA | [NeetCode Roadmap](https://neetcode.io/roadmap) | Arrays & Hashing, Two Pointers | Qo‘shimcha | 15 soat |

## Stage 2 — tanlangan manbalar

| Texnologiya | Manba | Avval nimani o‘qish | Rol | Vaqt |
|---|---|---|---|---:|
| FastAPI | [FastAPI Documentation](https://fastapi.tiangolo.com/) | Tutorial — User Guide boshidan oxirigacha | ⭐ Asosiy | 18 soat |
| HTTP | [MDN HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP) | Overview, Methods, Status codes, Headers | Qo‘shimcha | 5 soat |
| Pydantic | [Pydantic Documentation](https://docs.pydantic.dev/latest/) | Models, Fields, Validators, Serialization | Qo‘shimcha | 5 soat |
| SQL | [SQLBolt](https://sqlbolt.com/) | Barcha interaktiv darslar | Qo‘shimcha | 8 soat |
| PostgreSQL | [PostgreSQL Tutorial](https://www.postgresql.org/docs/current/tutorial.html) | Tutorial bo‘limi | Qo‘shimcha | 8 soat |
| SQLAlchemy | [Unified Tutorial](https://docs.sqlalchemy.org/en/20/tutorial/) | Engine, transactions, metadata, ORM | Qo‘shimcha | 10 soat |
| Alembic | [Alembic Tutorial](https://alembic.sqlalchemy.org/en/latest/tutorial.html) | Migration environment va autogenerate | Qo‘shimcha | 4 soat |
| HTTPX | [HTTPX Documentation](https://www.python-httpx.org/) | QuickStart, Async Support | Qo‘shimcha | 3 soat |
| JWT | [JWT Introduction](https://jwt.io/introduction) | Token tuzilishi va signature | Qo‘shimcha | 2 soat |
| OAuth 2.0 | [OAuth 2.0](https://oauth.net/2/) | Roles, grant va token tushunchalari | Qo‘shimcha | 4 soat |
| Django/DRF | [Django](https://docs.djangoproject.com/) va [DRF](https://www.django-rest-framework.org/) | Tutorial | Ixtiyoriy | 12 soat |

## Stage 3 — tanlangan manbalar

| Texnologiya | Manba | Avval nimani o‘qish | Rol | Vaqt |
|---|---|---|---|---:|
| Docker | [Docker Get Started](https://docs.docker.com/get-started/) | Get Started, keyin Compose | ⭐ Asosiy | 10 soat |
| Redis | [Redis Documentation](https://redis.io/docs/latest/) | Data types, caching va TTL | Qo‘shimcha | 5 soat |
| Celery | [Celery Documentation](https://docs.celeryq.dev/en/stable/) | First Steps with Celery | Qo‘shimcha | 5 soat |
| GitHub Actions | [GitHub Actions](https://docs.github.com/en/actions) | Quickstart, workflow syntax | Qo‘shimcha | 5 soat |
| AWS | [AWS Documentation](https://docs.aws.amazon.com/) | EC2, S3 va RDS Getting Started | Qo‘shimcha | 15 soat |
| Nginx | [Nginx Documentation](https://nginx.org/en/docs/) | Beginner’s Guide | Qo‘shimcha | 4 soat |
| API Security | [OWASP API Security](https://owasp.org/API-Security/) | Top 10 risklarning barchasi | Qo‘shimcha | 6 soat |

## Stage 4 — tanlangan manbalar

| Texnologiya | Manba | Avval nimani o‘qish | Rol | Vaqt |
|---|---|---|---|---:|
| scikit-learn | [User Guide](https://scikit-learn.org/stable/user_guide.html) | Supervised learning va model evaluation | ⭐ Asosiy | 15 soat |
| NumPy | [NumPy User Guide](https://numpy.org/doc/stable/user/) | Absolute Basics for Beginners | Qo‘shimcha | 5 soat |
| Pandas | [10 minutes to pandas](https://pandas.pydata.org/docs/user_guide/10min.html) | Sahifani kod bilan to‘liq bajarish | Qo‘shimcha | 4 soat |
| Jupyter | [Jupyter Documentation](https://docs.jupyter.org/en/latest/) | Notebook asoslari | Qo‘shimcha | 2 soat |
| PyTorch | [PyTorch Tutorials](https://pytorch.org/tutorials/) | Learn the Basics | Qo‘shimcha | 10 soat |

## Stage 5 — tanlangan manbalar

| Texnologiya | Manba | Avval nimani o‘qish | Rol | Vaqt |
|---|---|---|---|---:|
| OpenAI API | [OpenAI API Documentation](https://platform.openai.com/docs/) | Text generation, structured outputs va function calling | ⭐ Asosiy | 10 soat |
| Claude API | [Claude Documentation](https://docs.claude.com/) | Messages API, tool use va structured output | Qo‘shimcha | 8 soat |
| Hugging Face | [Hugging Face Learn](https://huggingface.co/learn) | LLM Course | Qo‘shimcha | 15 soat |
| LangChain/LangGraph | [LangChain Documentation](https://docs.langchain.com/) | Quickstart va LangGraph asoslari | Qo‘shimcha | 8 soat |
| LlamaIndex | [LlamaIndex Documentation](https://docs.llamaindex.ai/) | Starter Tutorial | Qo‘shimcha | 5 soat |
| Ollama | [Ollama](https://ollama.com/) | Download va Quickstart | Qo‘shimcha | 3 soat |
| MCP | [Model Context Protocol](https://modelcontextprotocol.io/) | Introduction, Quickstart, server va client | Qo‘shimcha | 6 soat |

## Stage 6 — tanlangan manbalar

| Texnologiya | Manba | Avval nimani o‘qish | Rol | Vaqt |
|---|---|---|---|---:|
| pgvector | [pgvector README](https://github.com/pgvector/pgvector) | O‘rnatish, query va indekslar | ⭐ Asosiy | 6 soat |
| Qdrant | [Qdrant Documentation](https://qdrant.tech/documentation/) | Quickstart | Qo‘shimcha | 4 soat |
| Pinecone | [Pinecone Documentation](https://docs.pinecone.io/) | Quickstart | Qo‘shimcha | 4 soat |
| Weaviate | [Weaviate Documentation](https://weaviate.io/developers/weaviate) | Quickstart | Qo‘shimcha | 4 soat |
| RAG usullari | [RAG Techniques](https://github.com/NirDiamant/RAG_Techniques) | Boshlang‘ich notebooklar | Qo‘shimcha | 10 soat |
| Retrieval evals | [Ragas Documentation](https://docs.ragas.io/) | Retrieval metrics va test dataset | Qo‘shimcha | 6 soat |

## Stage 7 — tanlangan manbalar

| Texnologiya | Manba | Avval nimani o‘qish | Rol | Vaqt |
|---|---|---|---|---:|
| OWASP LLM Top 10 | [OWASP GenAI Security](https://genai.owasp.org/llm-top-10/) | Barcha 10 ta risk | ⭐ Asosiy | 7 soat |
| Ragas | [Ragas Documentation](https://docs.ragas.io/) | Getting Started va metrics | Qo‘shimcha | 5 soat |
| promptfoo | [promptfoo Documentation](https://www.promptfoo.dev/docs/) | Getting Started va assertions | Qo‘shimcha | 5 soat |
| Langfuse | [Langfuse Documentation](https://langfuse.com/docs) | Tracing Quickstart | Qo‘shimcha | 5 soat |
| OpenTelemetry | [OpenTelemetry Documentation](https://opentelemetry.io/docs/) | Python Getting Started | Qo‘shimcha | 6 soat |
| Sentry | [Sentry for Python](https://docs.sentry.io/platforms/python/) | FastAPI integratsiyasi | Qo‘shimcha | 3 soat |
| Prometheus | [Prometheus Documentation](https://prometheus.io/docs/) | Getting Started | Qo‘shimcha | 4 soat |
| Grafana | [Grafana Documentation](https://grafana.com/docs/) | Getting Started | Qo‘shimcha | 4 soat |

## Bonus — keyinroq

| Texnologiya | Manba | Qachon o‘rganish | Vaqt |
|---|---|---|---:|
| TypeScript | [TypeScript Documentation](https://www.typescriptlang.org/docs/) | Backend va AI poydevoridan keyin | 12 soat |
| Kubernetes | [Kubernetes Tutorials](https://kubernetes.io/docs/tutorials/) | Docker va deployment mustahkam bo‘lgach | 15 soat |
| Terraform | [Terraform Tutorials](https://developer.hashicorp.com/terraform/tutorials) | AWS resurslarini qo‘lda yarata olgach | 12 soat |

---

# Qo‘shimcha kurslar va kitoblar

Quyidagi resurslar majburiy emas. Tanlangan asosiy manba va stage loyihasini tugatgandan keyingina foydalaning.

## Stage 1 — Python, Git va dasturlash asoslari

### Video va kurslar

- [CS50’s Introduction to Programming with Python](https://cs50.harvard.edu/python/) — Harvard’ning bepul Python kursi.
- [CS50P — Full University Course](https://www.youtube.com/watch?v=lK_ydZ7JiBk) — kursning YouTube videosi.
- [Git and GitHub for Beginners](https://www.freecodecamp.org/news/git-and-github-for-beginners/) — Git va GitHub asoslari.

### Saytlar

- [The Python Tutorial](https://docs.python.org/3/tutorial/) — Python’ning rasmiy qo‘llanmasi.
- [Exercism Python Track](https://exercism.org/tracks/python) — mashqlar va mentor tavsiyalari.
- [Real Python](https://realpython.com/) — Python bo‘yicha amaliy maqolalar.
- [pytest Documentation](https://docs.pytest.org/en/stable/) — test yozish uchun rasmiy dokumentatsiya.

### Kitoblar

- [Python Crash Course — Eric Matthes](https://nostarch.com/python-crash-course-3rd-edition) — boshlang‘ich va amaliy o‘rganish uchun.
- [Fluent Python — Luciano Ramalho](https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/) — Python’ni chuqur o‘rganish uchun; asoslardan keyin o‘qiladi.
- [Effective Python — Brett Slatkin](https://effectivepython.com/) — toza va idiomatik Python yozish uchun.

## Stage 2 — Backend, FastAPI va PostgreSQL

### Video va kurslar

- [Python API Development — Comprehensive Course for Beginners](https://www.freecodecamp.org/news/creating-apis-with-python-free-19-hour-course/) — FastAPI, PostgreSQL, auth, testing va deploymentni qamrab oladi.
- [FastAPI Course — Code APIs Quickly](https://www.freecodecamp.org/news/fastapi-helps-you-develop-apis-quickly/) — qisqa kirish kursi.
- [CS50’s Introduction to Databases with SQL](https://cs50.harvard.edu/sql/) — SQL va relational database asoslari.

### Saytlar

- [FastAPI Tutorial](https://fastapi.tiangolo.com/tutorial/) — asosiy rasmiy manba.
- [Pydantic Documentation](https://docs.pydantic.dev/latest/) — validation va data model’lar.
- [SQLAlchemy Unified Tutorial](https://docs.sqlalchemy.org/en/20/tutorial/) — ORM va SQLAlchemy Core.
- [PostgreSQL Tutorial](https://www.postgresql.org/docs/current/tutorial.html) — PostgreSQL rasmiy tutoriali.
- [SQLBolt](https://sqlbolt.com/) — brauzer ichida interaktiv SQL mashqlari.
- [Alembic Tutorial](https://alembic.sqlalchemy.org/en/latest/tutorial.html) — database migration.

### Kitoblar

- [Architecture Patterns with Python — Harry Percival, Bob Gregory](https://www.cosmicpython.com/) — bepul onlayn kitob; production backend arxitekturasi.
- [Designing Data-Intensive Applications — Martin Kleppmann](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781491903063/) — database va distributed systems uchun asosiy kitob.
- [The Art of PostgreSQL — Dimitri Fontaine](https://theartofpostgresql.com/) — PostgreSQL va SQL’ni chuqurlashtirish uchun.

## Stage 3 — Docker, Redis, CI/CD va AWS

### Video va kurslar

- [Docker Training](https://docs.docker.com/get-started/workshop/) — Docker’ning rasmiy amaliy workshop’i.
- [AWS Skill Builder](https://skillbuilder.aws/) — AWS’ning rasmiy kurslari.
- [GitHub Skills](https://skills.github.com/) — GitHub Actions va GitHub workflow’larini amaliy o‘rganish.

### Saytlar

- [Docker Get Started](https://docs.docker.com/get-started/) — Docker rasmiy qo‘llanmasi.
- [Redis Developer Documentation](https://redis.io/docs/latest/develop/) — cache, data structures va Redis ishlatish.
- [Celery First Steps](https://docs.celeryq.dev/en/stable/getting-started/first-steps-with-celery.html) — background job’lar.
- [GitHub Actions Documentation](https://docs.github.com/en/actions) — CI/CD uchun rasmiy dokumentatsiya.
- [AWS Documentation](https://docs.aws.amazon.com/) — EC2, RDS, S3, IAM va CloudWatch.
- [OWASP API Security Top 10](https://owasp.org/API-Security/) — API xavfsizligi.

### Kitoblar

- [Docker Deep Dive — Nigel Poulton](https://www.nigelpoulton.com/books/) — Docker’ni chuqur tushunish uchun.
- [Web Scalability for Startup Engineers — Artur Ejsmont](https://www.oreilly.com/library/view/web-scalability-for/9780071843669/) — scalable backend arxitekturasi.
- [System Design Interview — Alex Xu](https://bytebytego.com/books/system-design-interview) — system design asoslari va misollar.

## Stage 4 — Machine Learning asoslari

### Video va kurslar

- [Machine Learning Specialization — Andrew Ng](https://www.coursera.org/specializations/machine-learning-introduction) — ML asoslari uchun tartibli kurs.
- [Practical Deep Learning for Coders — fast.ai](https://course.fast.ai/) — amaliy deep learning kursi.
- [StatQuest](https://www.youtube.com/@statquest) — statistika va ML tushunchalarini sodda videolar bilan tushuntiradi.
- [3Blue1Brown: Essence of Linear Algebra](https://www.3blue1brown.com/topics/linear-algebra) — linear algebra’ni vizual o‘rganish.

### Saytlar

- [scikit-learn User Guide](https://scikit-learn.org/stable/user_guide.html) — klassik ML uchun rasmiy qo‘llanma.
- [Kaggle Learn](https://www.kaggle.com/learn) — Pandas, ML va data cleaning bo‘yicha qisqa amaliy kurslar.
- [PyTorch Tutorials](https://pytorch.org/tutorials/) — PyTorch rasmiy tutoriallari.

### Kitoblar

- [Hands-On Machine Learning with Scikit-Learn, Keras & TensorFlow — Aurélien Géron](https://www.oreilly.com/library/view/hands-on-machine-learning/9781098125967/) — nazariya va amaliyotni birlashtiradi.
- [An Introduction to Statistical Learning](https://www.statlearning.com/) — bepul PDF va statistik ML asoslari.
- [Mathematics for Machine Learning](https://mml-book.github.io/) — ML uchun kerakli matematika; bepul kitob.

## Stage 5 — LLM Engineering

### Video va kurslar

- [ChatGPT Prompt Engineering for Developers](https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/) — prompt va API asoslari.
- [Building Systems with the ChatGPT API](https://www.deeplearning.ai/courses/chatgpt-building-system) — ko‘p bosqichli LLM tizimlari va evaluation.
- [Hugging Face LLM Course](https://huggingface.co/learn/llm-course/chapter1/1) — transformer, tokenizer va LLM asoslari.
- [Full Stack Deep Learning: LLM Bootcamp](https://fullstackdeeplearning.com/llm-bootcamp/) — production LLM ilovalari.

### Saytlar

- [OpenAI Developer Documentation](https://platform.openai.com/docs/) — API, structured outputs, tools, embeddings va evals.
- [OpenAI Cookbook](https://cookbook.openai.com/) — tayyor kod misollari va patternlar.
- [Hugging Face Documentation](https://huggingface.co/docs) — Transformers, Datasets va model hub.
- [LangChain Academy](https://academy.langchain.com/) — LangChain va agent workflow kurslari.
- [LlamaIndex Documentation](https://docs.llamaindex.ai/) — data framework va RAG integratsiyasi.

### Kitoblar

- [AI Engineering — Chip Huyen](https://www.oreilly.com/library/view/ai-engineering/9781098166298/) — foundation model asosidagi production tizimlari.
- [Hands-On Large Language Models — Jay Alammar, Maarten Grootendorst](https://www.oreilly.com/library/view/hands-on-large-language/9781098150952/) — LLM tushunchalari va amaliy misollar.
- [Natural Language Processing with Transformers](https://www.oreilly.com/library/view/natural-language-processing/9781098136789/) — Hugging Face va transformerlar.

## Stage 6 — RAG va vector search

### Video va kurslar

- [Building and Evaluating Advanced RAG Applications](https://www.deeplearning.ai/short-courses/building-evaluating-advanced-rag/) — advanced retrieval va evaluation.
- [Retrieval Augmented Generation (RAG) Course](https://www.deeplearning.ai/courses/retrieval-augmented-generation-rag/) — RAG tizimlarini to‘liq o‘rganish.
- [LangChain Academy](https://academy.langchain.com/) — RAG va agent workflow’lari.

### Saytlar

- [pgvector](https://github.com/pgvector/pgvector) — PostgreSQL vector search extension’i va misollar.
- [Qdrant Documentation](https://qdrant.tech/documentation/) — vector database va semantic search.
- [Pinecone Learn](https://www.pinecone.io/learn/) — embedding, vector search va RAG maqolalari.
- [Weaviate Academy](https://weaviate.io/developers/academy) — vector database bo‘yicha bepul darslar.
- [RAG Techniques Repository](https://github.com/NirDiamant/RAG_Techniques) — turli RAG usullarining kod misollari.

### Kitoblar

- [Designing Large Language Model Applications — Suhas Pai](https://www.oreilly.com/library/view/designing-large-language/9781098150495/) — LLM ilovalarining arxitekturasi.
- [Relevant Search — Doug Turnbull, John Berryman](https://www.manning.com/books/relevant-search) — search relevance asoslarini chuqurlashtiradi.

## Stage 7 — Evaluation, security va observability

### Video va kurslar

- [Evaluating and Debugging Generative AI Models Using Weights & Biases](https://www.deeplearning.ai/short-courses/evaluating-debugging-generative-ai/) — LLM evaluation va debugging.
- [Quality and Safety for LLM Applications](https://www.deeplearning.ai/short-courses/quality-safety-llm-applications/) — AI ilovalarining xavfsizligi va sifati.
- [OpenTelemetry Demo](https://opentelemetry.io/docs/demo/) — observability’ni amalda o‘rganish.

### Saytlar

- [OpenAI Evals](https://github.com/openai/evals) — evaluation framework va misollar.
- [OpenTelemetry Documentation](https://opentelemetry.io/docs/) — traces, metrics va logs.
- [Sentry for Python](https://docs.sentry.io/platforms/python/) — error monitoring va tracing.
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) — LLM xavfsizlik risklari.
- [Langfuse Documentation](https://langfuse.com/docs) — LLM tracing, prompt management va evaluation.
- [Arize Phoenix Documentation](https://arize.com/docs/phoenix) — AI observability va evaluation.

### Kitoblar

- [Building Secure and Reliable Systems — Google](https://sre.google/books/building-secure-reliable-systems/) — bepul onlayn kitob.
- [Site Reliability Engineering — Google](https://sre.google/sre-book/table-of-contents/) — production reliability; bepul onlayn kitob.
- [Machine Learning Design Patterns](https://www.oreilly.com/library/view/machine-learning-design/9781098115777/) — production ML muammolari va yechim patternlari.

## Eng qisqa tavsiya etilgan yo‘l

Agar resurslar ko‘pligi chalg‘itsa, faqat mana shu ketma-ketlikdan boshlang:

1. [CS50 Python](https://cs50.harvard.edu/python/)
2. [FastAPI Tutorial](https://fastapi.tiangolo.com/tutorial/)
3. [CS50 SQL](https://cs50.harvard.edu/sql/)
4. [Python API Development Course](https://www.freecodecamp.org/news/creating-apis-with-python-free-19-hour-course/)
5. [Docker Get Started](https://docs.docker.com/get-started/)
6. [Machine Learning Specialization](https://www.coursera.org/specializations/machine-learning-introduction)
7. [Hugging Face LLM Course](https://huggingface.co/learn/llm-course/chapter1/1)
8. [OpenAI Developer Documentation](https://platform.openai.com/docs/)
9. [Building Systems with the ChatGPT API](https://www.deeplearning.ai/courses/chatgpt-building-system)
10. [pgvector](https://github.com/pgvector/pgvector) bilan RAG loyiha
11. [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
12. [OpenTelemetry Documentation](https://opentelemetry.io/docs/)

Asosiy qoida: **30% nazariya, 70% kod va loyiha**. Har bir stage tugaganda yuqorida ko‘rsatilgan stage loyihasini mustaqil yarating.
