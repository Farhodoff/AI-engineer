# Exception handling

Exception handling — dastur ishlayotganda yuz beradigan xatolarni ushlab, dastur to‘xtab qolishining oldini olish usuli. Maqsad xatoni yashirish emas, uni tushunarli boshqarishdir.

## Mind map

### 1. Xato turlari

- **Syntax error** — kod yozish qoidasi buzilgan.
- **Runtime exception** — kod ishga tushganda yuz beradi.
- **Logic error** — dastur ishlaydi, lekin noto‘g‘ri natija beradi.

### 2. `try / except`

```python
try:
    age = int(input("Yoshingiz: "))
    print(100 / age)
except ValueError:
    print("Faqat son kiriting")
except ZeroDivisionError:
    print("Yosh 0 bo‘lishi mumkin emas")
```

`try` ichida xato chiqishi mumkin bo‘lgan kod yoziladi. `except` shu xatoni ushlab, mos javob beradi.

### 3. `else` va `finally`

```python
try:
    result = int("42")
except ValueError:
    print("Conversion failed")
else:
    print("Natija:", result)
finally:
    print("Bu qism har doim ishlaydi")
```

- `else` — xato chiqmasa ishlaydi.
- `finally` — xato bo‘lsa ham, bo‘lmasa ham ishlaydi. Fayl yoki database connection yopishda foydali.

### 4. Xatoni o‘zingiz chiqarish

```python
def withdraw(balance, amount):
    if amount > balance:
        raise ValueError("Mablag‘ yetarli emas")
    return balance - amount
```

`raise` noto‘g‘ri holatni oldindan to‘xtatib, aniq xabar bilan exception chiqaradi.

### 5. Custom exception

```python
class InsufficientFundsError(Exception):
    pass
```

Katta loyihalarda domain’ga xos xatolar uchun alohida exception class yaratish mumkin.

## Muhim qoidalar

- Umumiy `except Exception`ni sababsiz ishlatmang.
- Avval aniq exception turini ushlang.
- Foydalanuvchiga tushunarli xabar, log’ga esa texnik tafsilot yozing.
- Bo‘sh `except` yozmang, u xatoni yashirib yuboradi.
- `finally`ni cleanup uchun ishlating.

## Muhim / Core / Bonus

- **Muhim:** `try`, `except`, `ValueError`, `TypeError` va `finally`.
- **Core:** `else`, `raise`, custom exception va logging.
- **Bonus:** exception chaining, context manager va global error handler.

## Amaliy mashq

Foydalanuvchidan ikkita son oling va bo‘ling. Noto‘g‘ri input, nolga bo‘lish va boshqa xatolar uchun alohida xabar chiqaring. Har bir xatoni log’ga yozing.
