# Context manager

Context manager — resursni ishlatishdan oldin tayyorlab, ish tugagach avtomatik tozalaydigan Python usuli. Eng mashhur ko‘rinishi `with` statement’idir.

## Mind map

```text
Context manager
├── Maqsad
│   ├── resursni ochish
│   ├── kodni bajarish
│   └── resursni yopish
├── with statement
│   ├── __enter__()
│   ├── with ichidagi kod
│   └── __exit__()
└── Ishlatilish joyi
    ├── file
    ├── database connection
    ├── lock
    └── temporary resource
```

## File bilan misol

```python
with open("notes.txt", "r", encoding="utf-8") as file:
    text = file.read()

# block tugagach file avtomatik yopiladi
```

`with` ishlatilmasa file’ni qo‘lda yopish kerak bo‘ladi. Context manager bu cleanup ishini ishonchli bajaradi.

## Class orqali yaratish

```python
class Connection:
    def __enter__(self):
        print("Connection ochildi")
        return self

    def __exit__(self, exc_type, exc_value, traceback):
        print("Connection yopildi")

with Connection() as connection:
    print("Query bajarildi")
```

- `__enter__` — context boshlanganda ishlaydi.
- `__exit__` — context tugaganda, hatto exception bo‘lsa ham ishlaydi.

## `contextmanager` decorator

Oddiy context manager’ni `contextlib` orqali ham yozish mumkin.

```python
from contextlib import contextmanager

@contextmanager
def managed_resource():
    print("Open")
    try:
        yield "resource"
    finally:
        print("Close")
```

`yield` oldidan tayyorlash, undan keyingi `finally` ichida tozalash bajariladi.

## Muhim qoidalar

- File, lock va connection kabi resurslarda `with` ishlating.
- Cleanup kodini `finally` ichida saqlang.
- `__exit__` exception ma’lumotlarini qabul qila oladi.
- Context manager resurs sizib chiqishi (resource leak) xavfini kamaytiradi.

## Muhim / Core / Bonus

- **Muhim:** `with`, `__enter__`, `__exit__` va avtomatik cleanup.
- **Core:** class context manager, exception bilan ishlash va `contextlib`.
- **Bonus:** nested context, async context manager va `async with`.

## Amaliy mashq

Log file’ni ochib, bir nechta qator yozadigan context manager yarating. Block tugagach file yopilganini tekshiring. Keyin ichkarida exception yuz berganda ham cleanup ishlashini sinang.
