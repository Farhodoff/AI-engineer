# Decorator

Decorator — mavjud function’ning kodini o‘zgartirmasdan, unga qo‘shimcha xatti-harakat qo‘shadigan function. Masalan, log yozish, vaqtni o‘lchash, permission tekshirish yoki cache qilish.

## Mind map

```text
Decorator
├── Asosiy g‘oya
│   ├── function ham object
│   ├── wrapper function
│   └── eski function’ni o‘rab oladi
├── Sintaksis
│   ├── decorator function
│   ├── @decorator
│   └── metadata: functools.wraps
└── Amaliy qo‘llanish
    ├── logging
    ├── timing
    ├── authorization
    └── caching
```

## Eng sodda decorator

```python
def log_call(function):
    def wrapper():
        print("Function boshlandi")
        result = function()
        print("Function tugadi")
        return result

    return wrapper

@log_call
def say_hello():
    print("Salom")

say_hello()
```

`@log_call` quyidagi yozuvning qisqa ko‘rinishi:

```python
say_hello = log_call(say_hello)
```

## Argumentlarni saqlash

Haqiqiy function turli argumentlar qabul qilishi mumkin. Shuning uchun wrapper’da `*args` va `**kwargs` ishlatiladi.

```python
from functools import wraps

def log_call(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        print(f"Calling {function.__name__}")
        return function(*args, **kwargs)

    return wrapper
```

`functools.wraps` original function nomi va documentation’ini saqlab qoladi.

## Qachon ishlatish kerak?

- Bir xil qo‘shimcha kod ko‘p function’da takrorlansa.
- Logging, timing yoki authorization barcha endpoint’larda kerak bo‘lsa.
- Function’ning asosiy kodini o‘zgartirmasdan yangi xatti-harakat qo‘shish kerak bo‘lsa.

## Muhim qoidalar

- Decorator function’ni o‘rab, yangi function qaytaradi.
- `@decorator` function definition’idan oldin yoziladi.
- `*args` va `**kwargs` turli argumentlarni qabul qilishga yordam beradi.
- `@wraps` metadata yo‘qolishining oldini oladi.
- Juda ko‘p decorator ishlatish kodni o‘qishni qiyinlashtirishi mumkin.

## Muhim / Core / Bonus

- **Muhim:** wrapper, `@decorator`, function’ni argument sifatida uzatish.
- **Core:** `*args`, `**kwargs`, `functools.wraps` va bir nechta decorator.
- **Bonus:** parametrli decorator, class decorator va built-in decorator’lar.

## Amaliy mashq

`measure_time` decorator yozing. U function qancha vaqtda ishlaganini o‘lchab, natijani chiqarib bersin. Keyin uni ikki xil function’ga qo‘llang.
