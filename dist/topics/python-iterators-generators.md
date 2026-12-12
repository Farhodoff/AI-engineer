# Iterator va generator

Iterator ma’lumotni bir elementdan ketma-ket beradi, generator esa shu mexanizmni `yield` bilan sodda va xotira-tejamkor qiladi. Katta fayl, streaming va pipeline’larda muhim.

## Dars maqsadi

Iterable/iterator protokoli, custom iterator, generator function/expression va lazy pipeline yaratishni o‘zlashtirish.

## Nimani o‘rganasiz?

### 1. Iterable

- `for` bilan aylanishi mumkin bo‘lgan obyekt.
- List, tuple, set, dict, string.
- `iter()` orqali iterator olish.
- Iterable va iterator farqi.

### 2. Iterator protokoli

- `__iter__()`.
- `__next__()`.
- `StopIteration`.
- `next()` bilan qo‘lda yurish.

### 3. `for` ichki ishlashi

- `iter(iterable)` chaqirilishi.
- `next()` takrorlanishi.
- `StopIteration`da sikl tugashi.
- Iterator bir marta sarflanishi.

### 4. Custom iterator

- State saqlaydigan class.
- `__iter__` va `__next__` implementation.
- Chegara va StopIteration.
- Iterator’ni qayta ishlatish masalasi.

### 5. Generator function

- `yield` mavjud funksiya generator bo‘lishi.
- Chaqirilganda kod darhol ishlamasligi.
- `next()`gacha bajarilish.
- Local state saqlanishi.

### 6. `yield` va `return`

- `yield` qiymat berib pauza qilishi.
- `return` generator’ni tugatishi.
- Bir nechta yield.
- Generator ichidagi finally.

### 7. Generator expression

- `(expression for item in iterable)`.
- List comprehension bilan farqi.
- Lazy evaluation.
- Bir marta consumption.

### 8. Xotira samaradorligi

- List hamma elementni saqlashi.
- Generator bittadan element berishi.
- Katta dataset uchun foyda.
- Generator har doim tezroq emasligi.

### 9. Pipeline

- Generatorlarni chain qilish.
- Filter, transform va aggregate.
- Har bosqichning alohida testlanishi.
- Backpressure haqida boshlang‘ich tushuncha.

### 10. `yield from`

- Ichki iterable’ni delegatsiya qilish.
- Nested loop’ni soddalashtirish.
- Recursive tree traversal.
- Subgenerator return qiymati haqida tushuncha.

### 11. Generator methodlari

- `send()`.
- `throw()`.
- `close()`.
- Oddiy backend kodida kam ishlatilishi.

### 12. Iterator vositalari

- `enumerate`, `zip`, `map`, `filter`.
- `reversed` va `sorted` farqi.
- `itertools` asoslari.
- `chain`, `islice`, `count`.

### 13. Fayl streaming

- File object iterator ekanligi.
- Qatorma-qator o‘qish.
- Chunk orqali qayta ishlash.
- Katta faylni RAMga yuklamaslik.

### 14. Async iteratorga kirish

- Sync va async iteration farqi.
- `__aiter__`, `__anext__`.
- `async for`.
- Network stream uchun qo‘llash.

## O‘rganish ketma-ketligi

- [ ] Iterable va iterator.
- [ ] `iter`, `next`, StopIteration.
- [ ] Custom iterator.
- [ ] Generator function va expression.
- [ ] Pipeline va `yield from`.
- [ ] Fayl streaming va itertools.

## 6 soatlik dars rejasi

| Vaqt | Mavzu | Natija |
|---|---|---|
| 1-soat | Iterator protokoli | Manual iteration |
| 2-soat | Custom iterator | Range-ga o‘xshash class |
| 3-soat | Generator va yield | Lazy sequence |
| 4-soat | Expression va pipeline | Filter-transform flow |
| 5-soat | Itertools va streaming | Katta log parser |
| 6-soat | Mashqlar va loyiha | Data pipeline |

## Kod misoli

```python
from collections.abc import Iterator
from pathlib import Path


def error_lines(path: Path) -> Iterator[str]:
    with path.open(encoding="utf-8") as file:
        for line in file:
            cleaned = line.strip()
            if "ERROR" in cleaned:
                yield cleaned


def messages(lines: Iterator[str]) -> Iterator[str]:
    for line in lines:
        yield line.split("ERROR", 1)[-1].strip()


for message in messages(error_lines(Path("app.log"))):
    print(message)
```

## Amaliy mashqlar

1. List iteratorini `next()` bilan yurish.
2. Countdown custom iterator.
3. Juft son generatori.
4. Fibonacci generatori.
5. Generator expression bilan kvadratlar.
6. `yield from` bilan nested list flatten.
7. `islice` bilan birinchi 10 element.
8. Katta fayldan kerakli qatorlarni filterlash.
9. Uch bosqichli generator pipeline.
10. List va generator xotirasini taqqoslash.

## Mini-loyiha — Streaming log analizatori

- Katta logni line-by-line o‘qish.
- Level bo‘yicha filter generatori.
- Matnni parse qilish generatori.
- Vaqt oralig‘i filteri.
- Xato soni va eng ko‘p message hisoboti.
- RAMga butun fayl yuklanmasligi.

## Ko‘p uchraydigan xatolar

- Iteratorni ikkinchi marta ishlatishga urinish.
- Generatorni print qilib natija kutish.
- `yield` o‘rniga list yig‘ish.
- Infinite generatorni cheklovsiz listga aylantirish.
- Generator ichida resurs lifecycle’ni unutish.
- Lazy xatolar faqat iteration vaqtida chiqishini unutish.

## Yakuniy tekshiruv

- [ ] Iterable va iterator farqini bilaman.
- [ ] `iter` va `next` ishlata olaman.
- [ ] StopIteration vazifasini bilaman.
- [ ] Custom iterator yoza olaman.
- [ ] Generator function va expression yozaman.
- [ ] Lazy evaluation’ni tushunaman.
- [ ] Generator pipeline yarataman.
- [ ] `yield from` ishlataman.
- [ ] It itertools vositalaridan foydalanaman.
- [ ] Katta faylni streaming qilaman.

## Darsni tugatish mezoni

- 10 ta mashq va log analizatori bajarilgan.
- Katta fayl to‘liq RAMga yuklanmaydi.
- Iteratorning bir martalik xususiyati tushuntiriladi.
- Checklist’ning kamida 9 tasi bajarilgan.
