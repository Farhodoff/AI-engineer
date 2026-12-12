# Type hints

Type hint Python kodida qaysi qiymat kutilishi va nima qaytishini aniq ko‘rsatadi. U runtime tekshiruv emas, lekin IDE, type checker va jamoa uchun kuchli contract hisoblanadi.

## Dars maqsadi

Funksiya, collection, class va async kodni tiplash; mypy/pyright xatolarini tushunish; public API uchun aniq type contract yozish.

## Nimani o‘rganasiz?

### 1. Type hint maqsadi

- Kodni o‘qishni osonlashtirish.
- IDE autocomplete va static analysis.
- Runtime type enforcement emasligi.
- Hintsiz kod ham ishlashi.

### 2. Oddiy type’lar

- `int`, `float`, `str`, `bool`, `bytes`.
- Parameter va return annotation.
- `None` return.
- O‘zgaruvchini annotate qilish.

### 3. Collection type’lari

- `list[str]`, `dict[str, int]`.
- `set[int]`, `tuple[str, int]`.
- Fixed va variadic tuple.
- Nested generic type.

### 4. Union va optional

- `str | int`.
- `str | None`.
- Optional qiymatni tekshirmasdan ishlatmaslik.
- Default `None` va return contract.

### 5. `Any` va `object`

- `Any` type checking’ni o‘chirishi.
- `object` xavfsiz umumiy type.
- `Any`ni boundary’da cheklash.
- Dynamic JSON data’ni validate qilish.

### 6. Type alias

- Murakkab type’ga tushunarli nom.
- `type` statement yoki assignment.
- Domain ma’nosini oshirish.
- Alias yangi runtime type emasligi.

### 7. `Literal` va `Final`

- Cheklangan qiymatlar.
- Status va mode uchun Literal.
- Qayta assign qilinmasligi kerak bo‘lgan nom.
- Enum qachon yaxshiroq.

### 8. `TypedDict`

- Ma’lum key’li dictionary shape.
- Required va optional key.
- API payload’ini tiplash.
- Runtime validation bermasligi.

### 9. Callable

- Funksiyani type sifatida ifodalash.
- Callback parameter.
- Argument va return signature.
- Higher-order function’lar.

### 10. Generic

- Type variable.
- Bir type’ni input va output’da saqlash.
- Generic container va function.
- Keraksiz generic murakkablikdan qochish.

### 11. Protocol

- Structural typing va duck typing.
- Kerakli method contract.
- Inheritance’siz interface.
- Test double va dependency injection.

### 12. Class typing

- Instance attribute annotation.
- Class variable.
- `Self` return type.
- Dataclass bilan typing.

### 13. Type narrowing

- `isinstance()`.
- `None` check.
- `match` va control flow.
- `assert`dan ehtiyotkor foydalanish.

### 14. Async typing

- Async function return annotation.
- Coroutine natijasi.
- Async iterator.
- Await qilinadigan object.

### 15. Type checker

- mypy yoki pyright.
- Strict mode.
- Error’ni ignore qilishdan oldin sababni tushunish.
- CI’da type check.

### 16. Library boundary

- Tashqi untyped data.
- Parsing va validation.
- `cast()` runtime conversion qilmasligi.
- Stub file va third-party typing.

## O‘rganish ketma-ketligi

- [ ] Parameter va return type.
- [ ] Collection va union.
- [ ] Alias, Literal va TypedDict.
- [ ] Callable va generic.
- [ ] Protocol va class typing.
- [ ] Type checker va strict mode.

## 6 soatlik dars rejasi

| Vaqt | Mavzu | Natija |
|---|---|---|
| 1-soat | Basic va collection types | Typed utilities |
| 2-soat | Union, optional, Any | Xavfsiz nullable flow |
| 3-soat | Alias, Literal, TypedDict | API payload contract |
| 4-soat | Callable va generic | Reusable helpers |
| 5-soat | Protocol va class typing | Typed dependencies |
| 6-soat | Checker va loyiha | Strict typed service |

## Kod misoli

```python
from typing import Callable, Literal, Protocol, TypedDict

Status = Literal["active", "blocked"]


class UserPayload(TypedDict):
    id: int
    name: str
    status: Status


class UserRepository(Protocol):
    def get(self, user_id: int) -> UserPayload | None: ...


def find_user(
    repository: UserRepository,
    user_id: int,
    formatter: Callable[[UserPayload], str],
) -> str | None:
    user = repository.get(user_id)
    if user is None:
        return None
    return formatter(user)
```

## Amaliy mashqlar

1. Besh oddiy funksiyaga hints qo‘shing.
2. Nested collection’ni tiplang.
3. Optional qiymatni xavfsiz boshqaring.
4. Status uchun Literal yozing.
5. API payload uchun TypedDict.
6. Callback uchun Callable.
7. Generic `first()` funksiyasi.
8. Repository Protocol.
9. `Any`ni aniq type bilan almashtirish.
10. Strict checker xatolarini tuzatish.

## Mini-loyiha — Typed User Service

- User, repository va service contract.
- TypedDict yoki dataclass model.
- Literal status.
- Protocol dependency.
- Optional user flow.
- Callback formatter.
- Strict mypy/pyright tekshiruvi.

## Ko‘p uchraydigan xatolar

- Hamma joyda `Any` ishlatish.
- `Optional`ni tekshirmasdan method chaqirish.
- Type hint runtime validation deb o‘ylash.
- `cast()` ma’lumotni aylantiradi deb o‘ylash.
- Juda murakkab generic yaratish.
- Type error’ni ko‘r-ko‘rona ignore qilish.
- Tashqi JSON’ga ishonish.

## Yakuniy tekshiruv

- [ ] Parameter va return’ni tiplay olaman.
- [ ] Collection generic’larini bilaman.
- [ ] Union va optional farqini bilaman.
- [ ] Any’ni cheklayman.
- [ ] Type alias va Literal ishlataman.
- [ ] TypedDict yarata olaman.
- [ ] Callable va generic yozaman.
- [ ] Protocol bilan contract yarataman.
- [ ] Type narrowing qilaman.
- [ ] Strict type checker’dan o‘taman.

## Darsni tugatish mezoni

- 10 ta mashq bajarilgan.
- Typed User Service strict check’dan o‘tadi.
- Public function’lar to‘liq annotated.
- Checklist’ning kamida 9 tasi bajarilgan.
