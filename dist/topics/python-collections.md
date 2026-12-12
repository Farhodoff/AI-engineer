# `list`, `dict`, `set`, `tuple`

Python’dagi bu to‘rtta collection turi bir nechta qiymatni bitta o‘zgaruvchida saqlaydi. Farqi ularning tartibi, o‘zgaruvchanligi va duplicate qiymatlarga munosabatida.

## Tree mind map

```text
Python collections
├── Tartibli ma’lumot
│   ├── list: o‘zgaradi, duplicate mumkin
│   └── tuple: o‘zgarmaydi, duplicate mumkin
├── Noyob ma’lumot
│   └── set: duplicate yo‘q
├── Key orqali ma’lumot
│   └── dict: key → value
└── Tanlash qoidasi
    ├── ketma-ketlik kerak → list
    ├── o‘zgarmas qiymat → tuple
    ├── unique qiymatlar → set
    └── nomlangan qiymat → dict
```

## Qachon qaysi birini ishlatish kerak?

- **`list`** — tartib muhim bo‘lsa va elementlarni qo‘shish, o‘chirish yoki o‘zgartirish kerak bo‘lsa.
- **`tuple`** — ma’lumot o‘zgarmas bo‘lishi kerak bo‘lsa, masalan koordinata yoki konfiguratsiya qiymati.
- **`set`** — faqat noyob qiymatlar kerak bo‘lsa yoki membership tekshiruvi tez bo‘lishi kerak bo‘lsa.
- **`dict`** — qiymatlarni nomlangan key orqali topish kerak bo‘lsa.

## Misol

```python
skills = ["Python", "SQL", "Python"]
unique_skills = set(skills)
profile = {"name": "Ali", "skills": list(unique_skills)}
coordinates = (41.3, 69.2)

profile["skills"].append("FastAPI")
```

Bu yerda `list` tartibni saqlaydi, `set` takrorlangan `Python`ni bitta qiymatga aylantiradi, `dict` profilni key orqali saqlaydi, `tuple` koordinatani o‘zgarmas holda ifodalaydi.

## Muhim metodlar

- `list`: `append`, `extend`, `insert`, `remove`, `pop`, `sort`, slicing.
- `dict`: `get`, `keys`, `values`, `items`, `update`, `pop`.
- `set`: `add`, `remove`, `union`, `intersection`, `difference`.
- `tuple`: indexing, slicing va unpacking.

## Muhim / Core / Bonus

- **Muhim:** indexing, iteration, qo‘shish/o‘chirish va qaysi collection qachon ishlatilishini bilish.
- **Core:** dictionary nesting, list comprehension, set operation va tuple unpacking.
- **Bonus:** `collections.defaultdict`, `Counter`, `deque` va immutable nested data.

## Amaliy mashq

Talabalar ro‘yxatidagi takroriy ismlarni `set` orqali olib tashlang. Har bir talabaning ismi va bahosini `dict`da saqlang, baholarni `list`da hisoblang va ism hamda bahoni `tuple` sifatida chiqarib bering.
