# OOP: class, inheritance, composition

Object-Oriented Programming ma’lumot va unga tegishli xatti-harakatni class ichida birlashtiradi. Backend’da model, service va domain obyektlarini aniq ifodalash uchun ishlatiladi.

## Dars maqsadi

Class va object yaratish, encapsulation, inheritance va composition’ni to‘g‘ri tanlash, SOLID’ga yaqin testlanadigan obyektlar loyihalash.

## Nimani o‘rganasiz?

### 1. Class va object

- Class blueprint, object esa instance ekanligi.
- `class` sintaksisi va nomlash.
- Attribute va method.
- Bir class’dan ko‘p object yaratish.

### 2. Constructor va `self`

- `__init__()` vazifasi.
- `self` joriy instance’ni ko‘rsatishi.
- Instance attribute yaratish.
- Majburiy va default parameterlar.

### 3. Instance va class attribute

- Har object’ga tegishli qiymat.
- Barcha instance’lar ulashadigan class attribute.
- Mutable class attribute xavfi.
- Attribute lookup tartibi.

### 4. Instance, class va static method

- Oddiy method va `self`.
- `@classmethod` va `cls`.
- Alternative constructor.
- `@staticmethod` qachon mos kelishi.

### 5. Encapsulation

- Public, protected `_name` va name mangling `__name`.
- Python’da privacy kelishuvga asoslanishi.
- Ichki holatni method orqali boshqarish.
- Noto‘g‘ri state’ni bloklash.

### 6. Property

- `@property` bilan computed attribute.
- Setter orqali validation.
- Method’dan property’ga API’ni buzmasdan o‘tish.
- Har narsaga setter yozmaslik.

### 7. Magic methodlar

- `__str__` va `__repr__`.
- `__eq__`, `__len__`, `__iter__` haqida tushuncha.
- Operator overloading’dan ehtiyotkor foydalanish.
- Debug uchun foydali representation.

### 8. Inheritance

- Parent va child class.
- Method override.
- `super()` orqali parent implementation.
- `is-a` munosabati.
- Chuqur inheritance hierarchy xavfi.

### 9. Polymorphism

- Bir xil interface, turli implementation.
- Duck typing.
- Base class’ga qattiq bog‘lanmaslik.
- Strategy’larni almashtirish.

### 10. Abstract Base Class

- `ABC` va `@abstractmethod`.
- Contract majburlash.
- To‘liq bo‘lmagan class’ni instance qilmaslik.
- Protocol bilan farqi haqida boshlang‘ich tushuncha.

### 11. Composition

- Obyekt ichida boshqa obyekt saqlash.
- `has-a` munosabati.
- Inheritance o‘rniga composition tanlash.
- Dependency’ni tashqaridan uzatish.

### 12. Aggregation va dependency

- Obyekt lifecycle’lari mustaqil bo‘lishi.
- Service’ga repository uzatish.
- Dependency injection poydevori.
- Test double qo‘llash imkoniyati.

### 13. Dataclass

- `@dataclass` bilan boilerplate’ni kamaytirish.
- Default value va `field()`.
- `frozen=True` orqali immutable model.
- Entity va oddiy data container farqi.

### 14. SOLID asoslari

- Single Responsibility.
- Open/Closed.
- Liskov Substitution.
- Interface Segregation.
- Dependency Inversion.

### 15. OOP design

- Domain noun’larini class sifatida aniqlash.
- God object’dan qochish.
- Business rule’ni modelga yaqin tutish.
- Inheritance’dan oldin composition’ni tekshirish.

## O‘rganish ketma-ketligi

- [ ] Class, object, attribute va method.
- [ ] Constructor, `self` va method turlari.
- [ ] Encapsulation, property va magic method.
- [ ] Inheritance, override va polymorphism.
- [ ] ABC va composition.
- [ ] Dataclass va SOLID.

## 6 soatlik dars rejasi

| Vaqt | Mavzu | Natija |
|---|---|---|
| 1-soat | Class, object, init, self | User va Product class’lari |
| 2-soat | Method turlari, property | Validatsiyali model |
| 3-soat | Magic method va dataclass | Toza data model |
| 4-soat | Inheritance va polymorphism | Payment hierarchy |
| 5-soat | Composition va SOLID | Service arxitekturasi |
| 6-soat | Mashqlar va loyiha | Kutubxona tizimi |

## Kod misoli

```python
from dataclasses import dataclass
from abc import ABC, abstractmethod


@dataclass(frozen=True)
class Product:
    id: int
    name: str
    price: float


class Discount(ABC):
    @abstractmethod
    def apply(self, price: float) -> float:
        raise NotImplementedError


class PercentageDiscount(Discount):
    def __init__(self, percent: float) -> None:
        self.percent = percent

    def apply(self, price: float) -> float:
        return price * (1 - self.percent / 100)


class PriceService:
    def __init__(self, discount: Discount) -> None:
        self.discount = discount

    def final_price(self, product: Product) -> float:
        return round(self.discount.apply(product.price), 2)
```

## Amaliy mashqlar

1. `BankAccount` class va deposit/withdraw methodlari.
2. Balance uchun read-only property.
3. `User.from_dict()` classmethod.
4. `Rectangle` uchun area property.
5. `__str__` va `__repr__` yozish.
6. `Employee`dan `Manager` inheritance qilish.
7. Notification interface va Email/SMS implementation.
8. Composition bilan `Order` va `PaymentService`.
9. Oddiy class’ni dataclass’ga o‘tkazish.
10. God object’ni kichik class’larga ajratish.

## Mini-loyiha — Kutubxona boshqaruvi

- `Book`, `Member`, `Loan` modellari.
- Kitob berish va qaytarish qoidalari.
- Muddati o‘tgan qarzni hisoblash strategy’si.
- Repository dependency’sini composition bilan uzatish.
- Custom representation va validation.
- Unit test qilinadigan service qatlam.

## Ko‘p uchraydigan xatolar

- `self`ni unutish.
- Class attribute’da mutable list saqlash.
- Hamma narsani private qilish.
- `__init__` ichida juda ko‘p ish bajarish.
- `is-a` bo‘lmagan joyda inheritance ishlatish.
- Chuqur inheritance hierarchy.
- Parent methodni noto‘g‘ri override qilish.
- Bitta class’ga juda ko‘p mas’uliyat yuklash.

## Yakuniy tekshiruv

- [ ] Class va instance farqini bilaman.
- [ ] `self` va `__init__`ni tushunaman.
- [ ] Instance/class/static method farqini bilaman.
- [ ] Property bilan validation yozaman.
- [ ] `__str__` va `__repr__` yoza olaman.
- [ ] Inheritance va composition orasidan tanlay olaman.
- [ ] Polymorphism ishlata olaman.
- [ ] ABC contract yarata olaman.
- [ ] Dataclass ishlata olaman.
- [ ] SOLID asoslarini misolda tushuntiraman.
- [ ] Mini-loyihani class’larga to‘g‘ri ajratdim.

## Darsni tugatish mezoni

- 10 ta mashq va kutubxona loyihasi bajarilgan.
- Inheritance o‘rniga composition tanlovi asoslangan.
- Kamida 5 ta model/service testi yozilgan.
- Checklist’ning kamida 9 tasi bajarilgan.
