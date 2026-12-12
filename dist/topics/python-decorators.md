# Decorator

Decorator funksiya yoki class xatti-harakatini uning asosiy kodini o‘zgartirmasdan kengaytiradi. Logging, authorization, caching, retry va timing’da ko‘p ishlatiladi.

## Dars maqsadi

Function object, closure va wrapper asosida ishonchli, metadata’ni saqlaydigan, argumentli va async decorator yozish.

## Nimani o‘rganasiz?

### 1. Funksiya obyekt sifatida

- Funksiyani o‘zgaruvchiga berish.
- Argument sifatida uzatish.
- Ichki funksiyadan qaytarish.
- Higher-order function.

### 2. Closure takrorlash

- Enclosing scope.
- Tashqi qiymatni saqlash.
- Wrapper yaratish poydevori.
- State’li decorator.

### 3. Decorator mexanizmi

- `decorated = decorator(original)`.
- `@decorator` sintaktik shakar.
- Original funksiyani wrapper ichida chaqirish.
- Return qiymatini yo‘qotmaslik.

### 4. `*args` va `**kwargs`

- Turli signature’larni qabul qilish.
- Argumentlarni original funksiyaga uzatish.
- Return type haqida tushuncha.
- Wrapper’ni universal qilish.

### 5. `functools.wraps`

- `__name__`, `__doc__`, annotation’larni saqlash.
- Debug va dokumentatsiya uchun ahamiyati.
- Har wrapper’da ishlatish.
- `__wrapped__` orqali originalga kirish.

### 6. Argument qabul qiluvchi decorator

- Decorator factory.
- Uch qatlamli funksiya.
- Config’ni closure’da saqlash.
- `@retry(attempts=3)` ko‘rinishi.

### 7. Bir nechta decorator

- Pastdan yuqoriga qo‘llanish.
- Tashqaridan ichkariga bajarilish.
- Tartib natijaga ta’siri.
- Juda ko‘p qatlamdan qochish.

### 8. Timing va logging

- Bajarilish vaqtini o‘lchash.
- Funksiya nomi va duration logi.
- Secret argumentlarni loglamaslik.
- Exception bo‘lsa ham timing.

### 9. Authorization

- Role/permission tekshirish.
- Business logic’dan cross-cutting concern’ni ajratish.
- Request context dependency.
- Xavfsizlikni faqat decorator’ga topshirmaslik.

### 10. Caching

- `lru_cache`.
- Hashable argument talabi.
- Stale data va invalidation.
- Side effect’li funksiyani cache qilmaslik.

### 11. Retry decorator

- Faqat transient exception.
- Attempt limiti.
- Delay va backoff.
- Duplicate side effect xavfi.

### 12. Async decorator

- `async def wrapper`.
- Original coroutine’ni `await` qilish.
- Sync va async’ni aralashtirmaslik.
- FastAPI endpointlari.

### 13. Class decorator

- Class’ni qabul qilib qaytarish.
- Registry’ga qo‘shish.
- Dataclass decorator misoli.
- Metaclass bilan farqi haqida tushuncha.

### 14. Decorator typing va test

- Callable typing.
- ParamSpec haqida tushuncha.
- Original behavior’ni testlash.
- Decorator behavior’ni alohida testlash.

## O‘rganish ketma-ketligi

- [ ] Function object va closure.
- [ ] Oddiy wrapper.
- [ ] `wraps`, args va kwargs.
- [ ] Decorator factory.
- [ ] Timing, auth, cache, retry.
- [ ] Async decorator va test.

## 6 soatlik dars rejasi

| Vaqt | Mavzu | Natija |
|---|---|---|
| 1-soat | Function object va closure | Wrapper poydevori |
| 2-soat | Oddiy decorator va wraps | Metadata saqlash |
| 3-soat | Argumentli va stacked decorator | Configurable behavior |
| 4-soat | Logging, timing, auth | Backend utilities |
| 5-soat | Cache, retry, async | Production patternlar |
| 6-soat | Test va loyiha | Decorator toolkit |

## Kod misoli

```python
from collections.abc import Callable
from functools import wraps
from time import perf_counter
from typing import Any


def timed(function: Callable[..., Any]) -> Callable[..., Any]:
    @wraps(function)
    def wrapper(*args: Any, **kwargs: Any) -> Any:
        started = perf_counter()
        try:
            return function(*args, **kwargs)
        finally:
            duration = perf_counter() - started
            print(f"{function.__name__}: {duration:.4f}s")
    return wrapper


@timed
def calculate_total(prices: list[float]) -> float:
    return sum(prices)
```

## Amaliy mashqlar

1. Funksiya nomini chiqaradigan decorator.
2. Bajarilish vaqtini o‘lchash.
3. Chaqiruvlar sonini sanash.
4. Natijani uppercase qilish.
5. Role tekshiruvchi decorator.
6. Argumentli retry decorator.
7. Input validation decorator.
8. Ikki decorator tartibini sinash.
9. Async timing decorator.
10. Metadata saqlanishini testlash.

## Mini-loyiha — Backend Decorator Toolkit

- `@timed`.
- `@logged`.
- `@require_role`.
- `@retry`.
- Sync va async variantlar.
- `wraps` va typing.
- Unit test va xavfsiz log.

## Ko‘p uchraydigan xatolar

- Original funksiyani chaqirmaslik.
- Return qiymatini qaytarmaslik.
- `wraps` ishlatmaslik.
- Args/kwargs’ni uzatmaslik.
- Decorator factory qatlamlarini aralashtirish.
- Async funksiyani await qilmaslik.
- Har exception’ni retry qilish.
- Secret argumentlarni loglash.

## Yakuniy tekshiruv

- [ ] Funksiya obyekt ekanini tushunaman.
- [ ] Closure yoza olaman.
- [ ] Oddiy decorator yarataman.
- [ ] Args/kwargs’ni uzataman.
- [ ] `wraps` ishlataman.
- [ ] Argumentli decorator yozaman.
- [ ] Stack tartibini bilaman.
- [ ] Cache va retry xavflarini bilaman.
- [ ] Async decorator yozaman.
- [ ] Decorator testlarini yozaman.

## Darsni tugatish mezoni

- 10 ta mashq va toolkit bajarilgan.
- Barcha wrapper’larda metadata saqlanadi.
- Sync/async testlar o‘tadi.
- Checklist’ning kamida 9 tasi bajarilgan.
