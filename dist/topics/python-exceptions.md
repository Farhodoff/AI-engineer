# Exception handling

Exception handling dasturdagi kutiladigan nosozliklarni nazorat qilish, foydalanuvchiga aniq xabar berish va resurslarni xavfsiz yopish imkonini beradi.

## Dars maqsadi

Exception turlarini ajratish, aniq xatoni ushlash, custom exception yaratish, xatoni loglash va backend uchun barqaror error flow qurish.

## Nimani o‘rganasiz?

### 1. Xato turlari

- Syntax error, runtime exception va logical error.
- Exception yuz berganda normal oqim to‘xtashi.
- Traceback tuzilishi.
- Xato turi, xabar, fayl va qator.

### 2. `try` va `except`

- Xavfli kodni `try`ga joylash.
- Aniq exception’ni ushlash.
- Bir nechta `except` bloklari.
- Bir nechta turni tuple bilan ushlash.

### 3. `else` va `finally`

- Xato bo‘lmasa `else` ishlashi.
- Har holatda `finally` ishlashi.
- Cleanup va resurs yopish.
- `with` mavjud bo‘lsa undan foydalanish.

### 4. `raise`

- Xatoni ataylab ko‘tarish.
- Input va business rule validation.
- Tushunarli xabar yozish.
- Tutib olingan exception’ni qayta ko‘tarish.

### 5. Built-in exception’lar

- `ValueError`, `TypeError`, `KeyError`, `IndexError`.
- `FileNotFoundError`, `PermissionError`.
- `ZeroDivisionError`, `TimeoutError`.
- Vaziyatga mos exception tanlash.

### 6. Custom exception

- `Exception`dan meros olish.
- Domain-specific nomlash.
- Base domain exception.
- Qo‘shimcha context attribute’lari.

### 7. Exception chaining

- `raise NewError(...) from error`.
- Asl sababni yo‘qotmaslik.
- Abstraction qatlamida xatoni tarjima qilish.
- `from None`dan ehtiyotkor foydalanish.

### 8. Catch scope

- `try` blokini imkon qadar kichik tutish.
- `except Exception` qachon mumkin.
- Bare `except:` xavfi.
- `BaseException`ni ushlamaslik.

### 9. EAFP va LBYL

- “Avval bajar, xato bo‘lsa ushla”.
- “Avval tekshir, keyin bajar”.
- Race condition ehtimoli.
- Python’da EAFP uslubi.

### 10. Logging

- Exception’ni jim yutmaslik.
- `logger.exception()` stack trace saqlashi.
- User xabari va internal logni ajratish.
- Token, password va PII’ni loglamaslik.

### 11. API error mapping

- Domain exception’ni HTTP status’ga aylantirish.
- 400, 401, 403, 404, 409, 422, 500 farqi.
- Yagona error response schema.
- Internal tafsilotni client’ga bermaslik.

### 12. Retry qilinadigan xatolar

- Transient va permanent error.
- Timeout, network va rate limit.
- Validation xatosini retry qilmaslik.
- Retry limit va backoff tushunchasi.

### 13. Exception testlari

- `pytest.raises()`.
- Xato turi va message’ni tekshirish.
- Failure path testlari.
- Cleanup bajarilganini tekshirish.

## O‘rganish ketma-ketligi

- [ ] Traceback o‘qish.
- [ ] `try/except/else/finally`.
- [ ] Built-in va custom exception.
- [ ] `raise` va chaining.
- [ ] Logging va API mapping.
- [ ] Failure path testlari.

## 6 soatlik dars rejasi

| Vaqt | Mavzu | Natija |
|---|---|---|
| 1-soat | Xato turlari va traceback | Xato diagnostikasi |
| 2-soat | try/except/else/finally | Ishonchli input parser |
| 3-soat | raise va custom exception | Domain errorlar |
| 4-soat | Chaining, EAFP, logging | Saqlangan root cause |
| 5-soat | API error mapping va retry | Backend error contract |
| 6-soat | Test va mini-loyiha | Fayl import servisi |

## Kod misoli

```python
class InsufficientBalanceError(Exception):
    def __init__(self, balance: float, amount: float) -> None:
        self.balance = balance
        self.amount = amount
        super().__init__("Hisobda mablag‘ yetarli emas")


def withdraw(balance: float, amount: float) -> float:
    if amount <= 0:
        raise ValueError("Miqdor musbat bo‘lishi kerak")
    if amount > balance:
        raise InsufficientBalanceError(balance, amount)
    return balance - amount


try:
    new_balance = withdraw(100, 150)
except InsufficientBalanceError as error:
    print(f"Xato: {error}; balans={error.balance}")
else:
    print(f"Yangi balans: {new_balance}")
```

## Amaliy mashqlar

1. Xavfsiz son converter.
2. Nolga bo‘lishni boshqaruvchi calculator.
3. Mavjud bo‘lmagan dictionary key’ini boshqarish.
4. Fayl topilmasa default yaratish.
5. Yosh validation’i uchun `ValueError`.
6. `UserNotFoundError` custom exception.
7. Repository xatosini service xatosiga chain qilish.
8. Exception’ni stack trace bilan loglash.
9. Retry qilinadigan va qilinmaydigan xatolarni ajratish.
10. `pytest.raises()` testlari.

## Mini-loyiha — CSV import servisi

- Fayl mavjudligi va permission tekshiruvi.
- Har qator uchun validation.
- Noto‘g‘ri qatorlarni alohida error listga yig‘ish.
- Critical xatoda importni to‘xtatish.
- Custom `ImportValidationError`.
- Yakuniy success/error hisoboti.
- Log va failure testlari.

## Ko‘p uchraydigan xatolar

- Bare `except` ishlatish.
- Exception’ni jim yutish.
- Juda katta `try` blok.
- Xato bo‘lmagan holatni exception bilan boshqarish.
- Internal stack trace’ni foydalanuvchiga chiqarish.
- Asl sababni chaining’siz yo‘qotish.
- Validation xatosini retry qilish.
- Secret’larni loglash.

## Yakuniy tekshiruv

- [ ] Syntax, runtime va logical error farqini bilaman.
- [ ] Traceback o‘qiy olaman.
- [ ] Aniq exception ushlayman.
- [ ] `else` va `finally`ni to‘g‘ri ishlataman.
- [ ] Custom exception yarataman.
- [ ] Exception chaining qilaman.
- [ ] EAFP va LBYL farqini bilaman.
- [ ] Xatoni xavfsiz loglayman.
- [ ] Domain xatoni API response’ga map qilaman.
- [ ] Failure path testi yozaman.

## Darsni tugatish mezoni

- 10 ta mashq va CSV import loyihasi bajarilgan.
- Bare `except` ishlatilmagan.
- Custom exception va chaining mavjud.
- Checklist’ning kamida 9 tasi bajarilgan.
