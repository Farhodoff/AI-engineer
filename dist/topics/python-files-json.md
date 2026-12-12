# File va JSON bilan ishlash

Python’da file bilan ishlash — ma’lumotni diskka yozish va keyin qayta o‘qish. JSON esa dictionary va list kabi ma’lumotlarni saqlash yoki API orqali yuborish uchun qulay format.

## Mind map

### 1. File oqimi

```text
File bilan ishlash
├── open()
│   ├── r · o‘qish
│   ├── w · qayta yozish
│   ├── a · oxiriga qo‘shish
│   └── rb / wb · binary file
├── with context manager
│   └── file avtomatik yopiladi
└── amallar
    ├── read()
    ├── readline()
    ├── write()
    └── encoding="utf-8"
```

```python
with open("notes.txt", "w", encoding="utf-8") as file:
    file.write("Python o‘rganilmoqda")

with open("notes.txt", "r", encoding="utf-8") as file:
    text = file.read()
```

`with` block tugaganda file avtomatik yopiladi. Shu sababli `open()` bilan ishlaganda eng xavfsiz usul shu hisoblanadi.

### 2. JSON

```text
JSON
├── Python → JSON
│   └── json.dump() / json.dumps()
└── JSON → Python
    └── json.load() / json.loads()
```

```python
import json

profile = {"name": "Ali", "skills": ["Python", "SQL"]}

with open("profile.json", "w", encoding="utf-8") as file:
    json.dump(profile, file, ensure_ascii=False, indent=2)

with open("profile.json", "r", encoding="utf-8") as file:
    loaded_profile = json.load(file)
```

- `dump` va `load` file bilan ishlaydi.
- `dumps` va `loads` string bilan ishlaydi.
- `indent=2` JSON’ni odam o‘qiy oladigan formatda saqlaydi.

## Muhim qoidalar

- Har doim `with open(...)` ishlating.
- Matnli fayllarda `encoding="utf-8"` yozing.
- `w` mavjud file ichidagi ma’lumotni o‘chirib qayta yozadi.
- `a` mavjud ma’lumot oxiriga qo‘shadi.
- File topilmasa `FileNotFoundError`, JSON noto‘g‘ri bo‘lsa `JSONDecodeError`ni boshqaring.
- Foydalanuvchi yuborgan JSON’ni ishlatishdan oldin validation qiling.

## Muhim / Core / Bonus

- **Muhim:** `open`, `with`, `read`, `write`, `json.load`, `json.dump`.
- **Core:** encoding, append, `loads`/`dumps`, JSON error handling.
- **Bonus:** CSV, pathlib, temporary files va atomic write.

## Amaliy mashq

Task Manager yarating. Task’larni `tasks.json`ga saqlang, dastur ishga tushganda qayta o‘qing, yangi task qo‘shing va o‘chirilgan task’larni yana JSON file’ga yozing.
