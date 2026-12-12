# Modules va packages

Python’da kodni bitta katta faylga yozib qo‘ymasdan, qayta ishlatiladigan qismlarga ajratish mumkin. **Module** — bitta `.py` fayl. **Package** — bir nechta module’ni bir papkada tartibli saqlaydigan loyiha qismi.

## Mind map

### 1. Module

```text
project/
├── main.py
└── helpers.py
```

`helpers.py` ichidagi function’ni `main.py`da ishlatish:

```python
from helpers import format_name

print(format_name("Ali"))
```

### 2. Import usullari

```python
import math
from math import sqrt
import math as m
```

- `import math` — module nomi bilan ishlatiladi.
- `from math import sqrt` — faqat kerakli nom olinadi.
- `as` — uzun nomga qisqa alias beradi.

`from module import *` ishlatishdan saqlaning, chunki qaysi nom qayerdan kelganini tushunish qiyinlashadi.

### 3. Package

```text
shop/
├── __init__.py
├── models.py
├── services.py
└── api.py
```

Package ichidagi module:

```python
from shop.services import create_order
```

`__init__.py` package’ni belgilashi mumkin. Zamonaviy Python’da ayrim holatlarda u bo‘lmasa ham package ishlaydi, lekin loyiha tuzilmasida uni aniq ko‘rsatish foydali.

### 4. Kod ishga tushganini tekshirish

```python
def main():
    print("Application started")

if __name__ == "__main__":
    main()
```

Bu kod file to‘g‘ridan-to‘g‘ri ishga tushirilganda ishlaydi. File boshqa module sifatida import qilinganda `main()` avtomatik chaqirilmaydi.

## Muhim qoidalar

- Har bir module bitta aniq vazifaga ega bo‘lsin.
- Importlarni fayl boshida yozing.
- Circular import’dan saqlaning.
- Package ichida absolute yoki izchil relative import ishlating.
- Umumiy helper’larni alohida module’ga ajrating.

## Muhim / Core / Bonus

- **Muhim:** `import`, `from ... import`, module va package farqi.
- **Core:** `__init__.py`, `__name__`, relative import va loyiha tuzilmasi.
- **Bonus:** `pyproject.toml`, installable package, `__all__` va namespace package.

## Amaliy mashq

`calculator.py` module yarating. Unda `add`, `subtract` va `multiply` function’lari bo‘lsin. `main.py`dan ularni import qilib, kichik calculator dasturini ishga tushiring.
