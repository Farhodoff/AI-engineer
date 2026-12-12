# OOP: class, inheritance, composition

OOP — dasturdagi ma’lumot va shu ma’lumot bilan ishlaydigan funksiyalarni bitta obyekt ichida tashkil qilish usuli. Python’da asosiy tushunchalar `class`, object, inheritance va composition hisoblanadi.

## Mind map

### 1. Class va object

- **Class** — object yaratish uchun qolip.
- **Object** — class’dan yaratilgan aniq nusxa.
- **Attribute** — object ichidagi ma’lumot.
- **Method** — object ichidagi function.

```python
class User:
    def __init__(self, name):
        self.name = name

    def greet(self):
        return f"Salom, {self.name}"

user = User("Ali")
print(user.greet())
```

`User` — class, `user` — object, `name` — attribute, `greet` — method.

### 2. Inheritance

Inheritance — yangi class oldingi class’dagi xususiyat va methodlarni meros qilib olishi.

```python
class Admin(User):
    def delete_user(self):
        return "User deleted"
```

`Admin` `User`dan `name` va `greet`ni oladi. Faqat haqiqatan “bu bir turdagi” munosabat bo‘lsa inheritance ishlating.

### 3. Composition

Composition — bir class ichida boshqa class object’idan foydalanish. Bu “bu narsa boshqa narsaga ega” munosabatidir.

```python
class Logger:
    def log(self, message):
        print(message)

class OrderService:
    def __init__(self, logger):
        self.logger = logger

    def create(self):
        self.logger.log("Order created")
```

`OrderService` logger’ning ichki kodini meros olmaydi. Unga tayyor `Logger` object’i beriladi. Shu sababli test yozish va keyin logger’ni almashtirish osonlashadi.

## Qachon qaysi biri?

- **Class** — bir xil tuzilishga ega object’lar ko‘p bo‘lsa.
- **Inheritance** — child class parent’ning haqiqiy maxsus turi bo‘lsa.
- **Composition** — class boshqa xizmat yoki komponentdan foydalansa.

## Muhim qoidalar

- Class’ni juda katta qilib yubormang.
- Har bir class bitta asosiy vazifaga ega bo‘lsin.
- Inheritance zanjirini chuqurlashtirmang.
- Ko‘pincha composition kodni moslashuvchanroq qiladi.
- `self` joriy object’ni bildiradi.

## Muhim / Core / Bonus

- **Muhim:** class, object, `__init__`, attribute va method.
- **Core:** inheritance, method override, `super()` va composition.
- **Bonus:** encapsulation, abstract class, protocol va dependency injection.

## Amaliy mashq

`Product`, `Cart` va `PaymentService` class’larini yarating. `Cart` product’larni saqlasin, `PaymentService` esa composition orqali to‘lovni amalga oshirsin. Keyin `AdminUser` class’ini `User`dan meros qiling.
