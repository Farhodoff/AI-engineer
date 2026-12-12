# Iterator va generator

Iterator — collection ichidagi elementlarni birma-bir berib boradigan object. Generator esa iterator yaratishning sodda va xotirani tejaydigan usuli.

## Mind map

### 1. Iterable va iterator

```text
Iterator va generator
├── Iterable
│   ├── list, tuple, string, dict
│   └── iter() bilan iterator olinadi
├── Iterator
│   ├── __iter__()
│   ├── __next__()
│   └── next() tugaganda StopIteration
└── Generator
    ├── yield ishlatadi
    ├── lazy ishlaydi
    └── qiymatni birma-bir beradi
```

`list`, `tuple` va `string` iterable hisoblanadi. Ularni `iter()` orqali iteratorga aylantirish mumkin.

```python
numbers = [10, 20, 30]
iterator = iter(numbers)

print(next(iterator))  # 10
print(next(iterator))  # 20
```

### 2. Generator function

```python
def count_up_to(limit):
    number = 1
    while number <= limit:
        yield number
        number += 1

for number in count_up_to(3):
    print(number)
```

`yield` function’ni to‘xtatib, keyingi chaqiruvda aynan o‘sha joydan davom ettiradi. Generator barcha qiymatlarni birdan xotiraga yuklamaydi.

### 3. Generator expression

```python
squares = (number * number for number in range(1_000_000))
```

Bu yerda millionta son darhol yaratilmaydi. Har bir qiymat kerak bo‘lganda hisoblanadi.

## Iterator va generator farqi

| Tushuncha | Vazifasi |
|---|---|
| Iterable | `for` bilan aylanib chiqish mumkin bo‘lgan object |
| Iterator | `next()` orqali keyingi elementni beradi |
| Generator | `yield` bilan iterator yaratadi |

## Muhim qoidalar

- Katta file yoki katta dataset bilan ishlaganda generator xotirani tejaydi.
- `yield` bor function oddiy qiymat emas, generator qaytaradi.
- Iterator tugaganda `StopIteration` yuz beradi, `for` uni o‘zi boshqaradi.
- Generatorni bir marta aylanib chiqqandan keyin qayta yaratish kerak.

## Muhim / Core / Bonus

- **Muhim:** iterable, `iter`, `next`, `for` va `yield`.
- **Core:** generator function, generator expression va lazy evaluation.
- **Bonus:** custom iterator class, `send`, `close` va `itertools`.

## Amaliy mashq

Katta sonlar oralig‘idan faqat juft sonlarni `yield` qiladigan generator yozing. Keyin katta text file’ni `read()` bilan emas, qatorma-qator generator orqali o‘qing.
