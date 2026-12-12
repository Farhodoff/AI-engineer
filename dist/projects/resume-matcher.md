# Smart Resume & Job Matcher API

**Daraja:** Junior / Poydevor  
**Maqsad:** PDF yoki matnli rezyume va vakansiyani qabul qilib, moslik foizi, yetishmayotgan ko‘nikmalar va tavsiyalarni streaming hamda qat’iy JSON formatida qaytarish.

## Stack

- FastAPI va Server-Sent Events (SSE)
- Rasmiy LLM SDK (`google-genai` yoki `openai`)
- Pydantic Structured Output
- PyMuPDF yoki pdfplumber
- pytest, Docker va PostgreSQL

## Qanday quriladi

1. FastAPI’da resume va job description uchun `multipart/form-data` endpoint yarating.
2. PDF matnini ajrating, uzun matnni modelga mos hajmda qismlarga bo‘ling.
3. `MatchResult` Pydantic modelini yarating. Unda score, matched skills, missing skills va recommendations bo‘lsin.
4. LLM’dan JSON schema bilan javob so‘rang. Pydantic validation xatosida cheklangan retry qiling.
5. SSE endpointida model streamini `data:` eventlar ko‘rinishida yuboring va yakunda validated JSON yuboring.
6. Token soni, latency, TTFT va taxminiy narxni request logiga yozing.
7. API key yoki IP bo‘yicha rate limit qo‘shing, testlar yozing va Docker’da ishga tushiring.
8. 20 ta namunaviy rezyume-vakansiya juftligida schema validity va natija sifatini baholang.

## Portfolio uchun yakun

README’da API contract, SSE namunasi, validation retry oqimi, architecture diagram va 20 ta namunadagi eval natijasi bo‘lsin. Demo’da bir xil so‘rovning streaming va structured output javoblarini ko‘rsating.

## Tekshiruv

- noto‘g‘ri PDF rad etiladi;
- JSON har doim schema’dan o‘tadi;
- streaming ulanishi bloklanmaydi;
- token va narx logda ko‘rinadi;
- rate limit va asosiy endpoint testlari mavjud.
