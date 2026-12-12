# File va JSON bilan ishlash

Backend dasturlar konfiguratsiya, log, import/export va API ma’lumotlarini fayl hamda JSON orqali boshqaradi. Bu dars ma’lumotni xavfsiz o‘qish, yozish va tekshirishni o‘rgatadi.

## Dars maqsadi

Text/binary fayllar, path, encoding, context manager, JSON serialization va ishonchli file workflow’ni o‘zlashtirish.

## Nimani o‘rganasiz?

### 1. Fayl va filesystem

- Fayl, papka va path.
- Absolute va relative path.
- Current working directory.
- Platformaga bog‘liq path muammolari.

### 2. `pathlib`

- `Path` obyektini yaratish.
- `/` operatori bilan path birlashtirish.
- `exists`, `is_file`, `is_dir`.
- `mkdir`, `glob`, `iterdir`.

### 3. `open()`

- Read `r`, write `w`, append `a`, exclusive `x`.
- Text va binary `b`.
- Fayl handle va cursor.
- Noto‘g‘ri mode xavfi.

### 4. Context manager

- `with open(...) as file`.
- Xato bo‘lsa ham fayl yopilishi.
- Bir nechta faylni birga ochish.
- Manual `close()`dan qochish.

### 5. Text o‘qish

- `read`, `readline`, `readlines`.
- Fayl ustida line-by-line iteration.
- Katta faylni xotiraga to‘liq yuklamaslik.
- Newline’ni boshqarish.

### 6. Text yozish

- `write` va `writelines`.
- `w` mavjud kontentni o‘chirishi.
- Append orqali log qo‘shish.
- Flush va buffer tushunchasi.

### 7. Encoding

- UTF-8.
- `encoding="utf-8"`ni aniq berish.
- UnicodeDecodeError.
- O‘zbek, yapon va kirill matnlari.

### 8. Xavfsiz fayl operatsiyasi

- FileNotFound va PermissionError.
- User path’ini tekshirish.
- Path traversal xavfi.
- Ruxsat etilgan papka chegarasi.

### 9. Atomic write

- Yozish paytida process to‘xtash xavfi.
- Vaqtinchalik faylga yozish.
- Tekshirgach replace qilish.
- Backup nusxa.

### 10. CSV haqida boshlang‘ich tushuncha

- `csv.reader` va `DictReader`.
- Header va delimiter.
- Manual `split(',')` xavfi.
- Import validation.

### 11. JSON formati

- Object, array, string, number, boolean va null.
- JSON va Python type mosligi.
- JSON comment qabul qilmasligi.
- Trailing comma xatosi.

### 12. Serialization

- `json.dumps()` va `json.dump()`.
- `json.loads()` va `json.load()`.
- String va fayl operatsiyasi farqi.
- `indent` va `ensure_ascii=False`.

### 13. JSON validation

- Required key’lar.
- Type va qiymat tekshiruvi.
- Default qiymatlar.
- Noto‘g‘ri JSON uchun tushunarli xato.

### 14. Custom type

- Datetime va custom class JSON’da to‘g‘ridan-to‘g‘ri ishlamasligi.
- ISO datetime string.
- `default` encoder.
- Object’ni dict’ga aylantirish.

### 15. JSON API va xavfsizlik

- Ishonchsiz input sifatida ko‘rish.
- Juda katta payload limiti.
- Secret va PII’ni faylda saqlamaslik.
- Schema va version maydoni.

## O‘rganish ketma-ketligi

- [ ] Path va `pathlib`.
- [ ] File mode va context manager.
- [ ] Kichik va katta faylni o‘qish.
- [ ] UTF-8 bilan yozish.
- [ ] JSON load/dump.
- [ ] Validation va atomic write.

## 6 soatlik dars rejasi

| Vaqt | Mavzu | Natija |
|---|---|---|
| 1-soat | Pathlib va filesystem | Papka scanner |
| 2-soat | Text o‘qish/yozish | Notes fayli |
| 3-soat | Encoding, error, katta fayl | Log parser |
| 4-soat | JSON serialization | Config manager |
| 5-soat | Validation va atomic write | Ishonchli storage |
| 6-soat | Mashqlar va loyiha | JSON Task Manager |

## Kod misoli

```python
from pathlib import Path
import json

DATA_FILE = Path("data/tasks.json")


def load_tasks() -> list[dict]:
    if not DATA_FILE.exists():
        return []
    try:
        with DATA_FILE.open(encoding="utf-8") as file:
            data = json.load(file)
    except json.JSONDecodeError as error:
        raise ValueError("Tasks JSON fayli buzilgan") from error
    if not isinstance(data, list):
        raise ValueError("JSON root list bo‘lishi kerak")
    return data


def save_tasks(tasks: list[dict]) -> None:
    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
    temporary = DATA_FILE.with_suffix(".tmp")
    with temporary.open("w", encoding="utf-8") as file:
        json.dump(tasks, file, ensure_ascii=False, indent=2)
    temporary.replace(DATA_FILE)
```

## Amaliy mashqlar

1. Text fayl yaratish va o‘qish.
2. Faylga yangi qator append qilish.
3. So‘z va qator sonini hisoblash.
4. Papkadagi `.py` fayllarni topish.
5. Katta logni line-by-line filter qilish.
6. Dictionary’ni JSON stringga aylantirish.
7. JSON faylni o‘qib yangilash.
8. Buzilgan JSON’ni boshqarish.
9. UTF-8 yapon matnini saqlash.
10. Atomic save funksiyasi.

## Mini-loyiha — JSON Task Manager

- Task CRUD.
- Unique ID.
- Status va deadline validation.
- UTF-8 JSON storage.
- Atomic write va backup.
- Buzilgan fayl uchun tushunarli xato.
- Import/export va testlar.

## Ko‘p uchraydigan xatolar

- Path’ni string concatenation bilan yig‘ish.
- `w` mode eski ma’lumotni o‘chirishini unutish.
- Faylni yopmaslik.
- Encoding bermaslik.
- Katta faylni `read()` bilan to‘liq yuklash.
- JSON string va Python dict’ni aralashtirish.
- JSONDecodeError’ni boshqarmaslik.
- User bergan path’ga tekshiruvsiz yozish.

## Yakuniy tekshiruv

- [ ] Absolute va relative pathni bilaman.
- [ ] `Path` bilan ishlay olaman.
- [ ] File mode’larni farqlayman.
- [ ] Context manager ishlataman.
- [ ] Katta faylni qatorma-qator o‘qiyman.
- [ ] UTF-8 encoding beraman.
- [ ] JSON load/dump farqini bilaman.
- [ ] JSON inputni validate qilaman.
- [ ] Atomic write qila olaman.
- [ ] Mini-loyiha ishlaydi.

## Darsni tugatish mezoni

- 10 ta mashq va JSON Task Manager bajarilgan.
- Buzilgan JSON va yo‘q fayl testlari mavjud.
- Atomic save ishlaydi.
- Checklist’ning kamida 9 tasi bajarilgan.
