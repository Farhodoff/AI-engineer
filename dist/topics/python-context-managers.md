# Context manager

Context manager resursni olish va har qanday natijada to‘g‘ri bo‘shatishni kafolatlaydi. Fayl, database transaction, lock va vaqtinchalik resurslarda qo‘llanadi.

## Dars maqsadi

`with` protokoli, class/function context manager, exception flow, nested va async context manager yaratishni o‘zlashtirish.

## Nimani o‘rganasiz?

### 1. Resurs lifecycle

- Acquire, use va release.
- Cleanup unutish oqibatlari.
- Exception bo‘lsa ham release.
- Deterministic cleanup.

### 2. `with` sintaksisi

- Context expression.
- `as` orqali resource olish.
- Block tugaganda cleanup.
- Bir nechta context manager.

### 3. Context manager protokoli

- `__enter__()`.
- `__exit__()`.
- Return qilingan resource.
- Exception ma’lumotlari.

### 4. Class-based manager

- State saqlash.
- Resursni enter’da ochish.
- Exit’da yopish.
- Manager’ni qayta ishlatish masalasi.

### 5. Exception suppression

- `__exit__` True qaytarsa xato yutilishi.
- Default False/None.
- Faqat aniq va xavfsiz xatoni suppress qilish.
- Xatoni yashirmaslik.

### 6. `contextlib.contextmanager`

- Generator asosidagi manager.
- `yield`gacha setup.
- `yield`dan keyin cleanup.
- `try/finally` majburiyligi.

### 7. Fayl context manager

- `open()` tayyor manager ekanligi.
- Faylning avtomatik yopilishi.
- Bir nechta fayl bilan ishlash.
- Encoding va exception.

### 8. Database transaction

- Connection/session lifecycle.
- Success’da commit.
- Exception’da rollback.
- Finally’da close.

### 9. Lock

- Thread lock context manager.
- Acquire/release.
- Deadlock xavfi.
- Critical section’ni kichik tutish.

### 10. Vaqtinchalik resurs

- `tempfile`.
- Temporary directory.
- Test cleanup.
- Platform farqlari.

### 11. `ExitStack`

- Dinamik miqdordagi context manager.
- Callback registration.
- Qisman setup bo‘lsa rollback.
- Murakkab resource orchestration.

### 12. Async context manager

- `async with`.
- `__aenter__`, `__aexit__`.
- `asynccontextmanager`.
- HTTP client va async DB session.

### 13. Context manager design

- Bitta aniq resource.
- Idempotent cleanup.
- Enter’da yarim xato holati.
- Cleanup xatosini boshqarish.

### 14. Testlash

- Enter/exit chaqirilishi.
- Xato holatida cleanup.
- Commit va rollback flow.
- Resource leak testi.

## O‘rganish ketma-ketligi

- [ ] Resource lifecycle va `with`.
- [ ] Enter/exit protokoli.
- [ ] Class manager.
- [ ] `contextmanager`.
- [ ] Transaction, lock va ExitStack.
- [ ] Async manager va test.

## 6 soatlik dars rejasi

| Vaqt | Mavzu | Natija |
|---|---|---|
| 1-soat | With va lifecycle | Xavfsiz fayl flow |
| 2-soat | Enter/exit | Class timer |
| 3-soat | contextmanager | Generator manager |
| 4-soat | Transaction va lock | Commit/rollback flow |
| 5-soat | ExitStack va async | Dynamic resources |
| 6-soat | Test va loyiha | Transaction manager |

## Kod misoli

```python
from contextlib import contextmanager
from collections.abc import Iterator


class DatabaseSession:
    def commit(self) -> None: ...
    def rollback(self) -> None: ...
    def close(self) -> None: ...


@contextmanager
def transaction(session: DatabaseSession) -> Iterator[DatabaseSession]:
    try:
        yield session
        session.commit()
    except Exception:
        session.rollback()
        raise
    finally:
        session.close()
```

## Amaliy mashqlar

1. Faylni `with` bilan o‘qish.
2. Class-based timer manager.
3. Working directory’ni vaqtincha almashtirish.
4. Temporary file manager.
5. Aniq exception’ni suppress qilish.
6. Generator timer manager.
7. Lock bilan shared counter.
8. Transaction commit/rollback.
9. ExitStack bilan bir nechta fayl.
10. Async HTTP client manager maketi.

## Mini-loyiha — Transaction va audit manager

- Transaction boshlash.
- Success’da commit.
- Exception’da rollback.
- Har holatda close.
- Duration va status audit log.
- Sync va async interface.
- Success/failure testlari.

## Ko‘p uchraydigan xatolar

- Resursni manual close qilishni unutish.
- Exit’da barcha xatoni True bilan yutish.
- Generator manager’da `try/finally` yozmaslik.
- Cleanup xatosi original xatoni yashirishi.
- Lock ichida uzoq operatsiya.
- Async resource’ni oddiy `with` bilan ishlatish.
- Manager’ni noto‘g‘ri qayta ishlatish.

## Yakuniy tekshiruv

- [ ] Resource lifecycle’ni tushunaman.
- [ ] `with` qanday ishlashini bilaman.
- [ ] Enter/exit yozaman.
- [ ] Exception suppression’ni tushunaman.
- [ ] `contextmanager` ishlataman.
- [ ] Transaction manager yozaman.
- [ ] ExitStack vazifasini bilaman.
- [ ] Async context manager yozaman.
- [ ] Cleanup testini yozaman.
- [ ] Resource leak’ni oldini olaman.

## Darsni tugatish mezoni

- 10 ta mashq va transaction manager bajarilgan.
- Success/failure’da cleanup isbotlangan.
- Xatolar sababsiz suppress qilinmaydi.
- Checklist’ning kamida 9 tasi bajarilgan.
