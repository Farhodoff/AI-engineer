# Function, scope va argumentlar

Funksiya — qayta ishlatiladigan, nomlangan kod bloki. Backend loyihalarida funksiyalar biznes mantiqini kichik, testlanadigan va tushunarli qismlarga ajratadi.

## Dars maqsadi

Dars yakunida siz funksiya yaratish, turli argumentlarni qabul qilish, qiymat qaytarish, scope’ni boshqarish va side effect’i kam bo‘lgan funksiyalar yozishni bilasiz.

## Nimani o‘rganasiz?

### 1. Funksiya asoslari

- `def` sintaksisi, funksiya nomi va tana qismi.
- Funksiyani e’lon qilish va chaqirish.
- Parameter va argument farqi.
- `return` va `print()` farqi.
- Funksiya chaqirilmasa tanasi ishlamasligi.

### 2. Return qiymati

- Bitta va bir nechta qiymat qaytarish.
- `return`dan keyingi kod bajarilmasligi.
- `return` yozilmasa `None` qaytishi.
- Early return va guard clause.
- Qaytgan natijani o‘zgaruvchiga saqlash.

### 3. Positional va keyword argumentlar

- Argumentlarning pozitsiya bo‘yicha moslanishi.
- Keyword orqali aniq parameter ko‘rsatish.
- Positional argument keyword’dan oldin kelishi.
- Funksiya chaqiruvini o‘qilishi oson qilish.

### 4. Default parameterlar

- Default qiymat yozish.
- Majburiy va ixtiyoriy parameterlar tartibi.
- Mutable default argument muammosi.
- `None` sentinel orqali xavfsiz default yaratish.

### 5. `*args` va `**kwargs`

- `*args` ortiqcha positional argumentlarni tuple’da yig‘ishi.
- `**kwargs` keyword argumentlarni dict’da yig‘ishi.
- Argument unpacking: `func(*items)` va `func(**data)`.
- Keraksiz universal signature’dan qochish.

### 6. Positional-only va keyword-only

- `/` orqali positional-only parameter.
- `*` orqali keyword-only parameter.
- Public API’ni noto‘g‘ri chaqiruvlardan himoyalash.
- Aniq va barqaror function contract.

### 7. Scope va LEGB

- Local, Enclosing, Global va Built-in scope.
- Nom qidirish tartibi.
- Local variable’ning funksiya tashqarisida ko‘rinmasligi.
- Global state’ning test va debugging’ga zarari.
- Built-in nomlarni qayta ishlatmaslik.

### 8. `global` va `nonlocal`

- Global o‘zgaruvchini o‘zgartirish.
- Enclosing scope uchun `nonlocal`.
- Qachon ishlatilishi va nima sababdan kam qo‘llanishi.
- State’ni parameter va return orqali boshqarish.

### 9. Function object

- Funksiya ham obyekt ekanligi.
- Funksiyani o‘zgaruvchiga berish.
- Funksiyani argument sifatida uzatish.
- Callback va higher-order function tushunchasi.

### 10. Lambda

- Kichik bir-expression funksiya.
- `sorted(key=...)` bilan ishlatish.
- Lambda ichida murakkab mantiq yozmaslik.
- Oddiy `def` qachon yaxshiroq ekanligi.

### 11. Closure

- Ichki funksiya va enclosing scope.
- Tashqi qiymatni eslab qolish.
- Function factory.
- Closure va global state farqi.

### 12. Recursion

- Funksiyaning o‘zini chaqirishi.
- Base case va recursive case.
- Call stack va recursion limit.
- Iterativ yechim qachon yaxshiroq.

### 13. Docstring va contract

- Funksiya vazifasi, parameter va return’ni yozish.
- Type hint bilan birgalikda ishlatish.
- Xato va edge case’larni hujjatlashtirish.
- Funksiya nomi fe’l bilan boshlanishi.

### 14. Pure function va side effect

- Bir xil input uchun bir xil output.
- Fayl, database va global state side effect ekanligi.
- Hisoblash va I/O’ni ajratish.
- Unit test yozishni osonlashtirish.

### 15. Function design

- Bitta funksiya — bitta vazifa.
- Juda uzun funksiyani kichik qismlarga ajratish.
- Parameterlar sonini nazorat qilish.
- Boolean flag o‘rniga aniq funksiyalar.
- Input validation va tushunarli xatolar.

## O‘rganish ketma-ketligi

- [ ] `def`, chaqirish va `return`.
- [ ] Positional, keyword va default argumentlar.
- [ ] `*args`, `**kwargs` va unpacking.
- [ ] LEGB scope.
- [ ] Function object, lambda va callback.
- [ ] Closure va recursion.
- [ ] Docstring, pure function va clean design.

## 6 soatlik dars rejasi

| Vaqt | O‘rganish | Natija |
|---|---|---|
| 1-soat | `def`, parameter, argument, return | Oddiy kalkulyator funksiyalari |
| 2-soat | Argument turlari va unpacking | Moslashuvchan report funksiyasi |
| 3-soat | LEGB, global, nonlocal | Scope laboratoriyasi |
| 4-soat | Lambda, callback, closure | Saralash va function factory |
| 5-soat | Recursion, pure function, design | Testlanadigan biznes mantiqi |
| 6-soat | Mashqlar va mini-loyiha | Xarajatlar analizatori |

## Kod misoli

```python
def calculate_total(
    prices: list[float],
    *,
    discount: float = 0,
    tax: float = 0,
) -> float:
    """Chegirma va soliqdan keyingi yakuniy narxni qaytaradi."""
    if not 0 <= discount <= 100:
        raise ValueError("Chegirma 0–100 oralig‘ida bo‘lishi kerak")

    subtotal = sum(prices)
    discounted = subtotal * (1 - discount / 100)
    return round(discounted * (1 + tax / 100), 2)


total = calculate_total([100, 50, 25], discount=10, tax=12)
print(total)
```

## Amaliy mashqlar

1. Ikki sondan kattasini qaytaradigan funksiya.
2. Matndagi so‘zlar sonini qaytaradigan funksiya.
3. Default greeting qabul qiladigan salomlashish funksiyasi.
4. `*args` orqali istalgan miqdordagi sonning o‘rtachasini hisoblash.
5. `**kwargs` orqali profil matnini yaratish.
6. Listni `key` callback orqali saralash.
7. Counter closure yaratish.
8. Factorial’ni recursive va iterative yozish.
9. Mutable default xatosini yaratib, `None` bilan tuzatish.
10. I/O va hisoblashni alohida funksiyalarga ajratish.

## Mini-loyiha — Xarajatlar analizatori

- Xarajat qo‘shish funksiyasi.
- Kategoriya bo‘yicha filtrlash.
- Jami va o‘rtacha xarajatni hisoblash.
- Eng katta xarajatni topish.
- Keyword-only filter parameterlari.
- Natijani dictionary sifatida qaytarish.
- Har biznes funksiyani alohida testlash.

## Ko‘p uchraydigan xatolar

- `return` o‘rniga faqat `print()` ishlatish.
- Funksiyani chaqirmasdan object’ning o‘zini chiqarish.
- Mutable default argument ishlatish.
- Positional va keyword argument tartibini buzish.
- Global state’ga haddan tashqari bog‘lanish.
- Built-in `list`, `str`, `sum` nomlarini o‘zgaruvchi qilish.
- Recursion’da base case yozmaslik.
- Bitta funksiyaga juda ko‘p vazifa yuklash.

## Yakuniy tekshiruv

- [ ] Parameter va argument farqini bilaman.
- [ ] `return` va `print()` farqini tushunaman.
- [ ] Positional, keyword va default argument ishlata olaman.
- [ ] `*args` va `**kwargs` yoza olaman.
- [ ] Argument unpacking qila olaman.
- [ ] LEGB qoidasini tushuntira olaman.
- [ ] Mutable default muammosini tuzata olaman.
- [ ] Lambda va callback ishlata olaman.
- [ ] Closure qanday ishlashini bilaman.
- [ ] Recursive funksiyaga base case yozaman.
- [ ] Pure function va side effect farqini bilaman.
- [ ] Mini-loyihani funksiyalarga to‘g‘ri ajratdim.

## Darsni tugatish mezoni

- Kamida 10 ta mashq bajarilgan.
- Xarajatlar analizatori ishlaydi.
- Mutable default va scope xatolari mustaqil tuzatiladi.
- Checklist’ning kamida 10 tasi bajarilgan.
- Kod test qilinib Git’ga commit qilingan.
