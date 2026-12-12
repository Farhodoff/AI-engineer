# Function, scope, argumentlar

Function — ma’lum bir vazifani bajaradigan, qayta-qayta chaqiriladigan kod bloki. Argumentlar function’ga tashqaridan qiymat beradi. Scope esa o‘zgaruvchi qayerda ko‘rinishini belgilaydi.

## Tree mind map

```text
Function, scope, argumentlar
├── Function
│   ├── def bilan yaratiladi
│   ├── vazifani nomlaydi
│   ├── return bilan natija qaytaradi
│   └── chaqirish: calculate(5, 2)
├── Argumentlar
│   ├── positional: calculate(5, 2)
│   ├── keyword: calculate(a=5, b=2)
│   ├── default: b=0
│   └── *args va **kwargs
└── Scope
    ├── local: function ichida
    ├── global: fayl darajasida
    ├── enclosing: tashqi function ichida
    └── built-in: Python tayyor nomlari
```

## Oddiy misol

```python
def calculate_total(price, tax=0.12):
    total = price + price * tax
    return round(total, 2)

result = calculate_total(100, tax=0.15)
print(result)
```

Bu yerda `price` va `tax` parameter hisoblanadi. `100` va `0.15` argument hisoblanadi. `tax=0.12` default qiymatdir. `total` function ichidagi local variable, `return` esa natijani tashqariga qaytaradi.

## Scope’ni sodda tushunish

```python
name = "Ali"  # global

def greet():
    message = f"Salom, {name}"  # local function ichida yaratiladi
    return message
```

Function ichida yaratilgan `message` tashqarida mavjud emas. Global o‘zgaruvchini function ichida o‘zgartirish uchun `global` ishlatish mumkin, lekin amaliy kodda qiymatni argument qilib uzatish xavfsizroq va tushunarliroq.

## Muhim qoidalar

- Function bitta aniq vazifani bajarsin.
- Argument nomlari ma’noli bo‘lsin.
- Natija kerak bo‘lsa `return` yozing. `print` natijani qaytarmaydi.
- Default argumentlar majburiy bo‘lmagan qiymatlar uchun ishlatiladi.
- Mutable default qiymat, masalan `items=[]`, ishlatishdan saqlaning.
- Scope muammosini kamaytirish uchun global state’ni kamaytiring.

## Muhim / Core / Bonus

- **Muhim:** `def`, chaqirish, parameter, argument va `return`.
- **Core:** positional va keyword argumentlar, default qiymat, local/global scope.
- **Bonus:** `*args`, `**kwargs`, lambda, closure va decorator.

## Amaliy mashq

`calculate_average(numbers)` function’ini yozing. U list’dagi o‘rtacha qiymatni qaytarsin. List bo‘sh bo‘lsa `0` qaytarsin. Keyin function’ga default `round_digits=2` argumentini qo‘shing.
