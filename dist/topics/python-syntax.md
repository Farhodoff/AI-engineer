# Python sintaksisi

Python sintaksisi — Python kodini to‘g‘ri yozish, o‘qish va ishga tushirish qoidalari. Bu dars keyingi barcha Python mavzularining poydevori hisoblanadi.

## Dars maqsadi

Dars yakunida siz:

- Python faylini yaratib, terminal orqali ishga tushira olasiz;
- indentation va kod bloklarini to‘g‘ri yozasiz;
- o‘zgaruvchi va asosiy ma’lumot turlaridan foydalanasiz;
- operator, expression va statement farqini tushunasiz;
- foydalanuvchidan ma’lumot olib, natijani formatlab chiqarasiz;
- oddiy shart va sikl sintaksisini o‘qiy olasiz;
- `SyntaxError` sababini topib tuzata olasiz.

## Nimani o‘rganasiz?

### 1. Python fayli va kodni ishga tushirish

- `.py` fayl nima?
- Python interpreter vazifasi.
- REPL va `.py` fayl orqali ishlash farqi.
- `python file.py` va `python3 file.py` buyruqlari.
- Kodning yuqoridan pastga bajarilishi.
- `print()` orqali birinchi natijani chiqarish.

### 2. Indentation va kod bloklari

- Python’da indentation nima uchun majburiy?
- Standart 4 ta bo‘sh joy.
- Tab va space’ni aralashtirmaslik.
- `if`, `for`, `while`, `def`dan keyingi kod bloki.
- `IndentationError` va `TabError`.
- Ichma-ich bloklar.

### 3. Comment va kodni hujjatlashtirish

- Bir qatorli `# comment`.
- Kod nima qilayotganini emas, nima sababdan yozilganini izohlash.
- Vaqtincha kodni comment qilish.
- Docstring haqida boshlang‘ich tushuncha.
- Ortiqcha comment yozmaslik.

### 4. Identifier va nomlash qoidalari

- O‘zgaruvchi, funksiya va class nomi identifier ekanligi.
- Nom harf yoki `_` bilan boshlanishi.
- Nom ichida harf, raqam va `_` ishlatilishi.
- Nom raqam bilan boshlanmasligi.
- `snake_case` uslubi.
- Katta-kichik harf farqi: `name` va `Name`.
- Tushunarli va ma’noli nom tanlash.

### 5. Keywordlar

- Keyword Python tomonidan band qilingan so‘z ekanligi.
- `if`, `else`, `for`, `while`, `def`, `return`, `True`, `False`, `None`.
- Keyword’ni o‘zgaruvchi nomi sifatida ishlatib bo‘lmasligi.
- `keyword.kwlist` orqali keywordlarni ko‘rish.

### 6. O‘zgaruvchi va qiymat biriktirish

- `=` assignment operatori.
- O‘zgaruvchi yaratish va qiymatini yangilash.
- Bir nechta o‘zgaruvchiga qiymat berish.
- Unpacking haqida boshlang‘ich tushuncha.
- Constant uchun katta harfli nomlash kelishuvi.
- Dynamic typing tushunchasi.

### 7. Asosiy ma’lumot turlari

- `int` — butun son.
- `float` — kasr son.
- `str` — matn.
- `bool` — `True` yoki `False`.
- `None` — qiymat mavjud emasligi.
- `type()` orqali turni tekshirish.
- `int()`, `float()`, `str()` orqali type conversion.

### 8. Literal va string yozish

- Son, matn va boolean literal.
- Bir va ikki qo‘shtirnoq.
- Apostrof qatnashgan matn.
- Escape character: `\n`, `\t`, `\\`, `\"`.
- Ko‘p qatorli string.
- Unicode va o‘zbekcha matn.

### 9. Operatorlar

- Arifmetik: `+`, `-`, `*`, `/`, `//`, `%`, `**`.
- Taqqoslash: `==`, `!=`, `<`, `>`, `<=`, `>=`.
- Mantiqiy: `and`, `or`, `not`.
- Assignment: `=`, `+=`, `-=`, `*=`, `/=`.
- Membership: `in`, `not in`.
- Operator precedence va qavslar.
- `=` va `==` farqi.

### 10. Expression va statement

- Expression qiymat hosil qilishi.
- Statement amal bajarishi.
- Assignment statement.
- Function call expression.
- Murakkab ifodani kichik qismlarga ajratish.
- Bir qatorda bitta aniq amal yozish.

### 11. Input va output

- `print()` va bir nechta qiymat chiqarish.
- `sep` va `end` argumentlari.
- `input()` orqali matn qabul qilish.
- `input()` har doim `str` qaytarishi.
- Sonli input uchun type conversion.
- Foydalanuvchiga tushunarli prompt yozish.

### 12. String formatlash

- f-string sintaksisi.
- O‘zgaruvchini matn ichiga joylashtirish.
- Sonni yaxlitlash: `:.2f`.
- Eski `%` formatidan foydalanmaslik.
- Natijani foydalanuvchiga tushunarli ko‘rsatish.

### 13. Qatorni davom ettirish

- Uzun kodni qavs ichida bir nechta qatorga bo‘lish.
- `()`, `[]`, `{}` ichida implicit continuation.
- `\` orqali continuation va uning xavfi.
- PEP 8 bo‘yicha o‘qilishi oson kod yozish.
- Bir qatorga ko‘p amal joylashtirmaslik.

### 14. Asosiy boshqaruv sintaksisi

- `if`, `elif`, `else` yozilish shakli.
- `for` va `while` bloklari.
- Blok boshlanishidagi `:` belgisi.
- `break`, `continue` va `pass` keywordlari.
- Bu bo‘limda faqat sintaksis; chuqur ishlash keyingi darslarda o‘rganiladi.

### 15. Funksiya sintaksisi bilan tanishish

- `def` orqali funksiya e’lon qilish.
- Funksiya nomi va qavslar.
- Parameter yozilishi.
- `return` orqali natija qaytarish.
- Bu bo‘limda faqat yozilish shakli; function alohida darsda chuqurlashtiriladi.

### 16. Python xatolarini o‘qish

- `SyntaxError`.
- `IndentationError`.
- `NameError`.
- `TypeError`.
- Traceback’ni pastdan yuqoriga o‘qish.
- Xato ko‘rsatilgan fayl va qator raqamini topish.

## O‘rganish ketma-ketligi

- [ ] Python faylini yaratish va ishga tushirish.
- [ ] `print()` va comment.
- [ ] Indentation va kod bloklari.
- [ ] Identifier, keyword va nomlash.
- [ ] O‘zgaruvchi va assignment.
- [ ] Asosiy ma’lumot turlari.
- [ ] String va escape characterlar.
- [ ] Operator va expressionlar.
- [ ] `input()` va type conversion.
- [ ] f-string bilan natija chiqarish.
- [ ] `if`, sikl va funksiya sintaksisini o‘qish.
- [ ] Syntax xatolarini topish.

## 6 soatlik dars rejasi

| Vaqt | O‘rganish | Amaliy natija |
|---|---|---|
| 1-soat | Fayl, interpreter, comment, indentation | Birinchi to‘g‘ri Python fayli |
| 2-soat | Identifier, keyword, variable va type | Foydalanuvchi profili |
| 3-soat | String, operator va expression | Hisob-kitob dasturi |
| 4-soat | Input, conversion va f-string | Interaktiv kalkulyator |
| 5-soat | `if`, sikl va funksiya sintaksisi | Kichik boshqaruv dasturi |
| 6-soat | Debugging, mashqlar va mini-loyiha | “Talaba natijasi” dasturi |

## Kod misoli

```python
# Foydalanuvchidan ma'lumot olamiz
name = input("Ismingiz: ").strip()
age = int(input("Yoshingiz: "))
score = float(input("Natijangiz: "))

is_adult = age >= 18

if score >= 80:
    level = "A'lo"
elif score >= 60:
    level = "O'tdi"
else:
    level = "Yana mashq qilish kerak"

print(f"\nTalaba: {name}")
print(f"Yosh: {age}, voyaga yetgan: {is_adult}")
print(f"Natija: {score:.2f} — {level}")
```

## Kodni tushunish

- `input()` foydalanuvchidan matn oladi.
- `.strip()` matn chetidagi ortiqcha bo‘sh joyni olib tashlaydi.
- `int()` va `float()` matnni songa aylantiradi.
- `age >= 18` boolean qiymat hosil qiladi.
- `if/elif/else` mos yo‘lni tanlaydi.
- f-string o‘zgaruvchilarni matnga joylaydi.
- `:.2f` kasr sonni ikki xona bilan ko‘rsatadi.

## Amaliy mashqlar

### Boshlang‘ich

1. Ism va shaharni qabul qilib, tanishtiruvchi gap chiqaring.
2. Ikki son qabul qilib, yig‘indi, ayirma, ko‘paytma va bo‘linmani chiqaring.
3. Selsiy haroratni Farengeytga aylantiring.
4. To‘rtburchak yuzi va perimetrini hisoblang.
5. Berilgan son juft yoki toq ekanini aniqlang.

### O‘rta

1. Uchta bahoning o‘rtachasini hisoblang.
2. Foydalanuvchi yoshiga qarab `bola`, `o‘smir` yoki `katta` chiqaring.
3. Parol kamida 8 belgidan iboratligini tekshiring.
4. Xarid narxi va chegirma foizidan yakuniy narxni hisoblang.
5. Bir qator matndagi so‘zlar sonini aniqlang.

### Xatoni toping

```python
user-name = "Ali"
if age >= 18
print("Voyaga yetgan")
```

Topilishi kerak bo‘lgan xatolar:

- identifier ichida `-` ishlatilgan;
- `age` yaratilmagan;
- `if` qatoridan keyin `:` yo‘q;
- `print()` ichkariga surilmagan.

## Mini-loyiha — Talaba natijasi

Dastur quyidagilarni bajarishi kerak:

1. Talaba ismini oladi.
2. Uchta bahoni qabul qiladi.
3. O‘rtacha qiymatni hisoblaydi.
4. Natijani ikki kasr xonasi bilan chiqaradi.
5. O‘rtacha `80+` bo‘lsa `A’lo` chiqaradi.
6. `60–79.99` bo‘lsa `O‘tdi` chiqaradi.
7. `60`dan past bo‘lsa `Qayta tayyorlanish kerak` chiqaradi.
8. Natijani f-string yordamida chiroyli ko‘rsatadi.

## Ko‘p uchraydigan xatolar

- `=` va `==`ni aralashtirish.
- `:` belgisini unutish.
- Kod blokini indentation qilmaslik.
- Tab va space’ni aralashtirish.
- `input()` natijasini songa aylantirmaslik.
- Keyword’ni o‘zgaruvchi nomi qilish.
- `Name` va `name`ni bir xil deb o‘ylash.
- Qo‘shtirnoq yoki qavsni yopmaslik.
- Juda uzun va tushunarsiz o‘zgaruvchi nomlari.
- Bir qatorga bir nechta murakkab amal yozish.

## Yakuniy tekshiruv

- [ ] `.py` faylni terminaldan ishga tushira olaman.
- [ ] Indentation va kod blokini tushuntira olaman.
- [ ] To‘g‘ri identifier nomi tanlay olaman.
- [ ] Keyword va oddiy nomni ajrata olaman.
- [ ] `int`, `float`, `str`, `bool`, `None`ni bilaman.
- [ ] Type conversion qila olaman.
- [ ] Asosiy operatorlardan foydalana olaman.
- [ ] Expression va statement farqini bilaman.
- [ ] `input()` va `print()` bilan ishlay olaman.
- [ ] f-string yordamida formatlay olaman.
- [ ] Oddiy `if` blokini to‘g‘ri yoza olaman.
- [ ] Traceback’dan xato qatorini topa olaman.
- [ ] Mini-loyihani mustaqil bajardim.

## Darsni tugatish mezoni

Dars bajarilgan hisoblanadi, agar:

- kamida 10 ta mashq bajarilgan bo‘lsa;
- “Talaba natijasi” mini-loyihasi ishlasa;
- kamida 4 xil xatoni mustaqil tuzata olsangiz;
- yakuniy checklist’ning kamida 11 tasi bajarilgan bo‘lsa;
- kod Git repository’ga commit qilingan bo‘lsa.
