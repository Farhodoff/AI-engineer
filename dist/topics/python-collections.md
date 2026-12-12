# `list`, `dict`, `set`, `tuple`

Python collection’lari bir nechta qiymatni tartibli, nomlangan, noyob yoki o‘zgarmas shaklda saqlash imkonini beradi. To‘g‘ri collection tanlash backend va AI loyihalarida kodning aniqligi hamda tezligiga bevosita ta’sir qiladi.

## Dars maqsadi

Dars yakunida siz:

- `list`, `dict`, `set`, `tuple` farqlarini tushuntira olasiz;
- vazifaga mos collection turini tanlaysiz;
- element qo‘shish, olish, yangilash va o‘chirishni bajarasiz;
- indexing, slicing, unpacking va iteration’dan foydalanasiz;
- nested collection’lar bilan ishlaysiz;
- comprehension yordamida yangi collection yaratasiz;
- mutability, reference va copy muammolarini aniqlaysiz;
- collection’larning asosiy vaqt murakkabligini tushunasiz.

## Tez taqqoslash

| Turi | Tartib saqlanadi | O‘zgaradi | Duplicate | Elementga murojaat |
|---|---|---|---|---|
| `list` | Ha | Ha | Mumkin | Index orqali |
| `tuple` | Ha | Yo‘q | Mumkin | Index orqali |
| `set` | Index yo‘q | Ha | Yo‘q | Membership orqali |
| `dict` | Kiritish tartibi | Ha | Key takrorlanmaydi | Key orqali |

## Nimani o‘rganasiz?

### 1. Collection tushunchasi

- Collection bir nechta qiymatni bitta obyektga birlashtirishi.
- Element, index, key va value tushunchalari.
- Ordered va unordered ishlash modeli.
- Mutable va immutable obyektlar.
- Duplicate qiymatlarning saqlanishi.
- Collection tanlashda ma’lumot modeli muhimligi.

### 2. `list` yaratish

- `[]` va `list()` sintaksisi.
- Bir xil va turli type’dagi elementlar.
- Bo‘sh list yaratish.
- Nested list.
- `range()`dan list yaratish.
- String’ni listga aylantirish.

### 3. List indexing va slicing

- Musbat index: `0`, `1`, `2`.
- Manfiy index: `-1`, `-2`.
- Slice: `start:stop:step`.
- Slice’da `stop` qiymati kirmasligi.
- List’ni teskari aylantirish: `[::-1]`.
- Index chegarasidan chiqish va `IndexError`.

### 4. List elementlarini o‘zgartirish

- Index orqali qiymat yangilash.
- Slice orqali bir nechta qiymatni almashtirish.
- `append()` — bitta element qo‘shish.
- `extend()` — iterable elementlarini qo‘shish.
- `insert()` — ma’lum indexga joylashtirish.
- `append()` va `extend()` farqi.

### 5. List’dan element o‘chirish

- `remove()` — qiymat orqali o‘chirish.
- `pop()` — index orqali olib tashlash va qaytarish.
- `del` — index yoki slice’ni o‘chirish.
- `clear()` — barcha elementlarni o‘chirish.
- Topilmagan qiymatda `ValueError`.
- Xavfsiz o‘chirish uchun membership tekshiruvi.

### 6. List qidirish va tartiblash

- `in` va `not in`.
- `index()` va `count()`.
- `sort()` list’ning o‘zini o‘zgartirishi.
- `sorted()` yangi list qaytarishi.
- `reverse()` va `reversed()`.
- `key=` va `reverse=True`.

### 7. List iteration

- Elementlar ustida `for` bilan aylanish.
- `enumerate()` orqali index va qiymat olish.
- Ikki listni `zip()` bilan birlashtirish.
- Iteration vaqtida listni o‘zgartirish xavfi.
- Filterlangan yangi list yaratish.
- `sum()`, `min()`, `max()`, `len()`.

### 8. List comprehension

- `[expression for item in iterable]`.
- Shartli comprehension.
- Expression ichidagi `if/else`.
- Nested comprehension haqida boshlang‘ich tushuncha.
- Comprehension va oddiy loop tanlovi.
- Juda murakkab comprehension’dan qochish.

### 9. `tuple` yaratish

- `()` va `tuple()` sintaksisi.
- Bir elementli tuple uchun vergul: `(5,)`.
- Parentheses’dan ko‘ra vergul tuple yaratishi.
- Indexing va slicing.
- Tuple immutable ekanligi.
- O‘zgarmas record va koordinata uchun qo‘llash.

### 10. Tuple packing va unpacking

- Bir nechta qiymatni tuple’ga packing qilish.
- `name, age = user` ko‘rinishida unpacking.
- Qiymatlar soni mos kelmasligi.
- `*rest` orqali qolgan qiymatlarni olish.
- Funksiyadan bir nechta natija qaytarish.
- O‘zgaruvchilar qiymatini almashtirish.

### 11. Tuple ichidagi mutable obyekt

- Tuple’ning o‘zi immutable bo‘lishi.
- Tuple ichidagi list o‘zgarishi mumkinligi.
- Shallow immutability tushunchasi.
- Hashable elementlar talabi.
- Qachon tuple dictionary key bo‘la olishi.

### 12. `set` yaratish

- `{value1, value2}` va `set()` sintaksisi.
- Bo‘sh set faqat `set()` bilan yaratilishi.
- `{}` bo‘sh dictionary ekanligi.
- Duplicate’larning avtomatik olib tashlanishi.
- Set elementlari hashable bo‘lishi.
- Indexing mavjud emasligi.

### 13. Set metodlari

- `add()` — bitta element qo‘shish.
- `update()` — bir nechta element qo‘shish.
- `remove()` — mavjud bo‘lmasa xato.
- `discard()` — mavjud bo‘lmasa ham xatosiz.
- `pop()` — ixtiyoriy elementni olib tashlash.
- `clear()` — set’ni tozalash.

### 14. Set amallari

- Union: `|` yoki `union()`.
- Intersection: `&` yoki `intersection()`.
- Difference: `-` yoki `difference()`.
- Symmetric difference: `^`.
- Subset va superset.
- Disjoint set tekshiruvi.

### 15. Set’dan amalda foydalanish

- Duplicate qiymatlarni olib tashlash.
- Tez membership tekshiruvi.
- Ikki guruhning umumiy elementlarini topish.
- Ruxsatlar va teglarni solishtirish.
- List tartibini saqlagan holda duplicate olib tashlash usuli.
- `frozenset` haqida tushuncha.

### 16. `dict` yaratish

- `{key: value}` va `dict()` sintaksisi.
- Key va value tushunchasi.
- Key unique va hashable bo‘lishi.
- Value istalgan type bo‘lishi.
- Kiritish tartibining saqlanishi.
- Nested dictionary.

### 17. Dictionary qiymatini olish

- `user["name"]` orqali qiymat olish.
- Mavjud bo‘lmagan key va `KeyError`.
- `get()` orqali xavfsiz olish.
- `get()` uchun default qiymat.
- `in` orqali key mavjudligini tekshirish.
- `keys()`, `values()`, `items()`.

### 18. Dictionary’ni o‘zgartirish

- Yangi key-value qo‘shish.
- Mavjud qiymatni yangilash.
- `update()` va `|=`.
- `setdefault()`dan ehtiyotkor foydalanish.
- `pop()`, `popitem()` va `del`.
- `clear()`.

### 19. Dictionary iteration

- Default iteration key’lar ustida bo‘lishi.
- `items()` bilan key va value olish.
- `values()` bilan qiymatlar ustida aylanish.
- Dictionary hajmini iteration vaqtida o‘zgartirmaslik.
- Key/value’larni tartiblash.
- Nested dictionary ichidan qiymat olish.

### 20. Dictionary comprehension

- `{key: value for item in iterable}`.
- List’dan dictionary yaratish.
- Qiymatlarni transformatsiya qilish.
- Shart orqali key-value filtrlash.
- Ikki list’dan `zip()` orqali dictionary yaratish.
- Key collision natijasini tushunish.

### 21. Mutability va reference

- List, set va dict mutable ekanligi.
- Tuple immutable ekanligi.
- Ikki o‘zgaruvchi bir obyektga murojaat qilishi.
- `is` va `==` farqi.
- Mutable obyektni funksiyaga uzatish.
- Kutilmagan side effect.

### 22. Copy qilish

- Assignment copy yaratmasligi.
- `list.copy()` va `dict.copy()`.
- Slicing orqali list nusxasi.
- Shallow copy va nested obyektlar.
- `copy.deepcopy()` qachon kerakligi.
- Keraksiz deep copy xarajati.

### 23. Collection conversion

- `list(tuple_value)`.
- `tuple(list_value)`.
- `set(list_value)`.
- `list(set_value)` va tartib masalasi.
- `dict()` uchun key-value juftliklari.
- Conversion paytida ma’lumot yo‘qolishi ehtimoli.

### 24. Performance asoslari

- List index orqali olish odatda `O(1)`.
- List ichidan qidirish odatda `O(n)`.
- List oxiriga append odatda `O(1)` amortized.
- Dict va set lookup odatda `O(1)` average.
- List boshiga insert/delete odatda `O(n)`.
- To‘g‘ri collection tanlash performance’ga ta’siri.

## Qachon qaysi collection tanlanadi?

- [ ] Tartibli va o‘zgaradigan ketma-ketlik kerak — `list`.
- [ ] Tartibli, lekin o‘zgarmas record kerak — `tuple`.
- [ ] Faqat noyob qiymatlar kerak — `set`.
- [ ] Qiymatga nomlangan key orqali murojaat qilish kerak — `dict`.
- [ ] Tez membership tekshiruvi kerak — `set`.
- [ ] JSON obyektiga o‘xshash model kerak — `dict`.

## 6 soatlik dars rejasi

| Vaqt | O‘rganish | Amaliy natija |
|---|---|---|
| 1-soat | List yaratish, indexing, slicing va metodlar | Xaridlar ro‘yxati |
| 2-soat | Tuple, packing, unpacking va immutability | Koordinata va record modeli |
| 3-soat | Set metodlari va matematik amallar | Duplicate va guruh tahlili |
| 4-soat | Dictionary CRUD, iteration va nesting | Foydalanuvchi profili |
| 5-soat | Comprehension, conversion, copy va performance | Data transformatsiyasi |
| 6-soat | Mashqlar, debugging va mini-loyiha | Talabalar boshqaruv tizimi |

## Asosiy kod misoli

```python
students = [
    {"name": "Ali", "score": 88, "skills": {"Python", "Git"}},
    {"name": "Zarina", "score": 94, "skills": {"Python", "SQL"}},
    {"name": "Ali", "score": 76, "skills": {"Git", "Linux"}},
]

# Noyob ismlar
unique_names = {student["name"] for student in students}

# 80 va undan yuqori natijalar
top_students = [
    student
    for student in students
    if student["score"] >= 80
]

# Ism → natija lug‘ati
score_by_name = {
    student["name"]: student["score"]
    for student in students
}

# O‘zgarmas koordinata
location = (41.3111, 69.2797)

print(f"Noyob talabalar: {unique_names}")
print(f"Yuqori natijalar: {top_students}")
print(f"Natijalar: {score_by_name}")
print(f"Koordinata: {location}")
```

## Muhim e’tibor

Yuqoridagi `score_by_name` dictionary comprehension’da `Ali` key’i ikki marta uchraydi. Dictionary key takrorlanmagani uchun oxirgi qiymat oldingi qiymatni almashtiradi. Real loyihada bir xil ism o‘rniga unique `student_id` ishlatish kerak.

## Amaliy mashqlar

### Boshlang‘ich

1. Beshta texnologiyadan iborat list yarating va oxiriga yangi element qo‘shing.
2. List’ning birinchi, oxirgi va o‘rtadagi elementini chiqaring.
3. Takroriy sonlarni set yordamida olib tashlang.
4. Ism, yosh va shahar uchun dictionary yarating.
5. Koordinatani tuple’da saqlab, unpacking qiling.

### O‘rta

1. Sonlar listidan faqat juft sonlar listini comprehension bilan yarating.
2. Ikki guruhdagi umumiy o‘quvchilarni set orqali toping.
3. Mahsulotlar dictionary’sida narxlarni 10% oshiring.
4. Eng yuqori ball olgan talabani toping.
5. So‘zlar ro‘yxatidan `so‘z → uzunlik` dictionary yarating.

### Chuqur

1. Matndagi har bir so‘z necha marta qatnashganini dictionary orqali hisoblang.
2. Nested dictionary ichidagi foydalanuvchi sozlamasini xavfsiz oling.
3. List ichidagi dictionary’larni ikki maydon bo‘yicha tartiblang.
4. Ikki dictionary’ni birlashtirib, collision holatini tekshiring.
5. Shallow copy xatosini namoyish qilib, `deepcopy()` bilan tuzating.

## Xatoni toping

```python
skills = {}
skills.add("Python")

user = {"name": "Ali"}
print(user["email"])

numbers = (1, 2, 3)
numbers[0] = 10
```

Xatolar:

- `{}` bo‘sh set emas, bo‘sh dictionary yaratadi;
- mavjud bo‘lmagan `email` key’i `KeyError` beradi;
- tuple elementini o‘zgartirib bo‘lmaydi.

To‘g‘ri variant:

```python
skills = set()
skills.add("Python")

user = {"name": "Ali"}
print(user.get("email", "Email kiritilmagan"))

numbers = (1, 2, 3)
updated_numbers = (10, *numbers[1:])
```

## Mini-loyiha — Talabalar boshqaruv tizimi

Dastur quyidagilarni bajarishi kerak:

1. Talabalarni list ichida saqlaydi.
2. Har bir talaba dictionary ko‘rinishida bo‘ladi.
3. Talabaning fanlari set ko‘rinishida saqlanadi.
4. Ism va natijani tuple sifatida qaytara oladi.
5. Yangi talaba qo‘shadi.
6. ID orqali talabani topadi.
7. Talaba natijasini yangilaydi.
8. Talabani o‘chiradi.
9. Duplicate fanlarni avtomatik yo‘qotadi.
10. O‘rtacha va eng yuqori natijani hisoblaydi.
11. Natija bo‘yicha talabalarni tartiblaydi.
12. Yakuniy hisobotni chiqaradi.

## Ko‘p uchraydigan xatolar

- Bo‘sh set uchun `{}` ishlatish.
- `append()` va `extend()`ni aralashtirish.
- `remove()` topilmagan qiymatda xato berishini unutish.
- Dictionary’da mavjud bo‘lmagan key’ni `[]` bilan olish.
- Tuple elementini o‘zgartirishga urinish.
- Set elementlariga index bilan murojaat qilish.
- Iteration vaqtida collection hajmini o‘zgartirish.
- Assignment’ni nusxa deb o‘ylash.
- Nested obyektlarda shallow copy muammosini unutish.
- Dictionary key collision natijasida qiymat yo‘qotish.
- List kerak bo‘lmagan joyda list ishlatib, lookup’ni sekinlashtirish.

## Yakuniy tekshiruv

- [ ] To‘rtta collection farqini tushuntira olaman.
- [ ] List indexing va slicing qila olaman.
- [ ] List elementlarini qo‘shish, yangilash va o‘chira olaman.
- [ ] `append()` va `extend()` farqini bilaman.
- [ ] Tuple packing va unpacking qila olaman.
- [ ] Set orqali duplicate olib tashlay olaman.
- [ ] Union, intersection va difference ishlata olaman.
- [ ] Dictionary’dan xavfsiz qiymat ola olaman.
- [ ] Dictionary ustida to‘g‘ri iteration qila olaman.
- [ ] List va dictionary comprehension yoza olaman.
- [ ] Nested collection bilan ishlay olaman.
- [ ] Mutable va immutable farqini bilaman.
- [ ] Shallow va deep copy farqini tushunaman.
- [ ] Vazifaga mos collection tanlay olaman.
- [ ] Asosiy time complexity’larni ayta olaman.
- [ ] Mini-loyihani mustaqil bajardim.

## Darsni tugatish mezoni

Dars bajarilgan hisoblanadi, agar:

- kamida 15 ta mashq bajarilgan bo‘lsa;
- to‘rtta collection’dan foydalanilgan mini-loyiha ishlasa;
- kamida 5 ta noto‘g‘ri collection ishlatilgan holatni tuzata olsangiz;
- yakuniy checklist’ning kamida 14 tasi bajarilgan bo‘lsa;
- kod test qilinib, Git repository’ga commit qilingan bo‘lsa.
