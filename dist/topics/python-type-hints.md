# Type hints

Type hints — o‘zgaruvchi, parameter va function natijasi qanday type bo‘lishini kod ichida ko‘rsatish usuli. Python type hint’larni runtime’da majburan tekshirmaydi, lekin editor, linter va type checker kodni yaxshiroq tekshiradi.

## Mind map

### 1. Oddiy annotation

```python
name: str = "Ali"
age: int = 22
score: float = 95.5
active: bool = True
```

### 2. Function annotation

```python
def calculate_total(price: float, tax: float = 0.12) -> float:
    return price + price * tax
```

`price` va `tax` `float` qabul qiladi. `-> float` function natijasi `float` ekanini bildiradi.

### 3. Collection type’lar

```python
names: list[str] = ["Ali", "Vali"]
scores: dict[str, int] = {"Ali": 90}
unique_ids: set[int] = {1, 2, 3}
point: tuple[float, float] = (41.3, 69.2)
```

### 4. Murakkab type’lar

```python
from typing import Optional

def find_user(user_id: int) -> Optional[str]:
    if user_id == 1:
        return "Ali"
    return None
```

`Optional[str]` qiymat `str` yoki `None` bo‘lishi mumkinligini bildiradi. Yangi Python versiyalarida `str | None` yozish ham mumkin.

## Muhim qoidalar

- Type hint hujjat vazifasini ham bajaradi.
- Type hint yozish qiymatni avtomatik convert qilmaydi.
- Tashqi input’ni faqat type hint bilan himoyalab bo‘lmaydi, validation ham kerak.
- Oddiy kodda `list[str]` va `dict[str, int]` kabi aniq yozuvlardan foydalaning.
- Public function va API model’larida type hint ayniqsa foydali.

## Muhim / Core / Bonus

- **Muhim:** variable, parameter va return type hint.
- **Core:** `list`, `dict`, `Optional`, `str | None` va class annotation.
- **Bonus:** `TypeAlias`, `Protocol`, `TypeVar`, `Callable` va mypy/pyright.

## Amaliy mashq

`calculate_average(numbers: list[float]) -> float` function’ini yozing. U list’dagi o‘rtacha qiymatni qaytarsin va bo‘sh list uchun aniq yechim bersin. Keyin `dict[str, int]` orqali student baholarini type hint bilan saqlang.
